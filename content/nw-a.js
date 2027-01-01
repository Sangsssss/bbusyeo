window.BB_CONTENT.push(
{
 "file": "nw-a",
 "concepts": [
  {
   "id": "nw1-u01-c02",
   "summary": "운영체제는 글자로 명령하는 CLI와 그림으로 조작하는 GUI를 제공한다. 같은 일을 하는 Windows 명령과 UNIX/Linux 명령을 짝지어 외우고, chmod 권한 표기와 리다이렉션·파이프의 결과를 읽을 수 있어야 한다.",
   "body": "## CLI와 GUI\n| 구분 | 조작 방법 | 특징 |\n|---|---|---|\n| CLI(Command Line Interface) | 명령어를 글자로 입력한다 | 명령을 알아야 하지만 반복 작업을 자동화하기 쉽다 |\n| GUI(Graphical User Interface) | 아이콘·메뉴를 마우스로 선택한다 | 배우기 쉽다 |\n\n## 같은 일을 하는 명령 짝짓기\n| 하는 일 | Windows | UNIX/Linux |\n|---|---|---|\n| 파일 목록 보기 | `dir` | `ls` |\n| 디렉터리 이동 | `cd` | `cd` |\n| 현재 위치 표시 | `cd` (인수 없이) | `pwd` |\n| 디렉터리 만들기 | `md` | `mkdir` |\n| 빈 디렉터리 삭제 | `rd` | `rmdir` |\n| 파일 복사 | `copy` | `cp` |\n| 하위 디렉터리까지 복사 | `xcopy /s` | `cp -r` |\n| 파일 삭제 | `del` | `rm` |\n| 이름 바꾸기 | `ren` | `mv` (이동도 한다) |\n| 파일 내용 출력 | `type` | `cat` |\n| 화면 지우기 | `cls` | `clear` |\n| 파일 안에서 문자열 찾기 | `find` | `grep` |\n| 프로세스 목록 | `tasklist` | `ps` |\n| 프로세스 종료 | `taskkill` | `kill` |\n\n- Windows에만 나오는 것: `attrib`는 파일 속성을 보거나 바꾼다(`+r` 읽기 전용, `+h` 숨김, `-`는 해제). `ipconfig`는 IP 주소 등 네트워크 설정을 보여 준다.\n- `xcopy /s`는 비어 있지 않은 하위 디렉터리까지, `/s /e`는 빈 디렉터리까지 복사한다.\n- `taskkill /pid 1234 /f`는 번호가 1234인 프로세스를 강제로 종료한다. `/im`을 쓰면 프로그램 이름으로 지정한다.\n- UNIX/Linux의 `chown`은 파일 소유자를 바꾼다. `df`는 파일 시스템별 디스크 사용량과 남은 공간을, `du`는 디렉터리·파일이 차지하는 용량을 보여 준다.\n\n> 이름이 같은 `find`에 주의한다. Windows의 `find`는 파일 안의 문자열을 찾고, UNIX/Linux의 `find`는 조건에 맞는 파일을 찾는다.\n\n## 경로와 와일드카드\n절대 경로는 최상위(`/` 또는 `C:\\`)부터 모두 적은 경로이고, 상대 경로는 현재 위치를 기준으로 적은 경로다. `.`은 현재 디렉터리, `..`은 상위 디렉터리, `~`는 홈 디렉터리(UNIX/Linux)다. 현재 위치가 `/home/kim/docs`일 때 `cd ../img`를 실행하면 `/home/kim/img`로 간다.\n\n와일드카드 `*`는 길이에 상관없는 문자열, `?`는 문자 하나를 대신한다. `ls *.txt`는 이름이 .txt로 끝나는 파일을 보여 준다.\n\n## 리다이렉션과 파이프\n| 기호 | 동작 |\n|---|---|\n| `>` | 출력을 파일에 저장한다. 기존 내용은 지워진다 |\n| `>>` | 출력을 파일 끝에 덧붙인다 |\n| `<` | 파일 내용을 입력으로 쓴다 |\n| `|` | 앞 명령의 출력을 뒤 명령의 입력으로 넘긴다 |\n\n예: `cat app.log | grep ERROR | wc -l`은 app.log에서 ERROR가 든 줄만 골라 그 줄 수를 센다(`wc -l`은 줄 수 세기).\n\n## chmod: 권한 바꾸기\n권한은 소유자(u)·그룹(g)·기타 사용자(o) 순서로 세 자리씩 적는다. 읽기 r=4, 쓰기 w=2, 실행 x=1을 더해 8진수 한 자리를 만든다.\n\n- 8진수 표기: `chmod 754 a.sh` → 7=rwx, 5=r-x, 4=r-- 이므로 `rwxr-xr--`\n- 기호 표기: `+`는 추가, `-`는 제거, `=`는 그대로 지정. `chmod g+w a.sh`는 그룹에 쓰기 권한을 더한다.\n\n풀이 예: 권한이 644(`rw-r--r--`)인 파일에 `chmod u+x,o-r`을 실행하면 소유자는 6+1=7, 그룹은 4, 기타는 4-4=0이 되어 740(`rwxr-----`)이다.",
   "keyPoints": [
    "dir–ls, copy–cp, del–rm, ren–mv, type–cat, tasklist–ps, taskkill–kill 이 서로 짝이다.",
    "Windows의 find는 파일 안의 문자열을 찾으므로 UNIX/Linux의 grep과 짝이다.",
    "chmod 8진수는 r=4, w=2, x=1을 더하며 소유자·그룹·기타 순서로 적는다.",
    ">는 파일을 새로 쓰고 >>는 파일 끝에 덧붙인다.",
    "파이프(|)는 앞 명령의 출력을 뒤 명령의 입력으로 넘긴다.",
    "df는 파일 시스템별 사용량과 남은 공간, du는 디렉터리·파일의 용량을 보여 준다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn - xcopy",
     "url": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/xcopy"
    },
    {
     "title": "Microsoft Learn - taskkill",
     "url": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/taskkill"
    },
    {
     "title": "GNU Coreutils - Numeric Modes",
     "url": "https://www.gnu.org/software/coreutils/manual/html_node/Numeric-Modes.html"
    }
   ]
  },
  {
   "id": "nw1-u01-c16",
   "summary": "개발을 시작하려면 언어 실행 환경과 개발도구를 설치하고 환경변수를 잡은 뒤, 필요한 라이브러리 패키지를 패키지 관리자로 받는다. JDK·JRE·JVM의 포함 관계와 언어별 패키지 관리자를 구별하는 문제가 중심이다.",
   "body": "## 개발자 개발환경의 구성\n| 구성 요소 | 예 |\n|---|---|\n| 운영체제 | Windows, macOS, Linux |\n| 언어 실행·개발 환경 | JDK, Python 인터프리터, Node.js |\n| 통합 개발 환경(IDE) | Eclipse, IntelliJ IDEA, Visual Studio Code |\n| DBMS | MySQL, PostgreSQL, Oracle |\n| 버전관리 도구 | Git, SVN |\n\n개발자마다 버전이 다르면 '내 컴퓨터에서는 되는데' 하는 문제가 생긴다. 그래서 언어와 도구의 버전을 팀에서 맞춘다.\n\n## JDK, JRE, JVM\n| 구분 | 내용 |\n|---|---|\n| JVM(Java Virtual Machine) | 바이트코드(.class)를 실행하는 가상 기계 |\n| JRE(Java Runtime Environment) | JVM + 기본 클래스 라이브러리. 자바 프로그램을 **실행**하는 데 필요하다 |\n| JDK(Java Development Kit) | 실행 환경 + 컴파일러(`javac`) 등 개발 도구. 자바 프로그램을 **개발**하는 데 필요하다 |\n\n> 포함 관계는 JDK ⊃ JRE ⊃ JVM 이다. Oracle은 JDK 11부터 JRE를 따로 내려받게 제공하지 않지만, 개념 구분은 그대로 쓰인다.\n\n## 환경변수 설정과 설치 확인\n- **PATH**: 명령을 입력했을 때 실행 파일을 찾아볼 디렉터리 목록이다. JDK의 `bin` 디렉터리를 넣으면 어느 위치에서나 `javac`, `java`를 실행할 수 있다.\n- **JAVA_HOME**: JDK가 설치된 최상위 디렉터리를 가리킨다(`bin`까지 적지 않는다). Maven, Tomcat 같은 도구가 JDK 위치를 찾을 때 쓴다.\n\n| 확인 명령 | 확인하는 것 |\n|---|---|\n| `java -version` | 자바 실행 환경의 버전 |\n| `javac -version` | 자바 컴파일러의 버전 |\n| `python --version` | Python 버전 |\n| `node --version`, `npm --version` | Node.js와 npm 버전 |\n\n설치했는데도 '명령을 찾을 수 없다'는 메시지가 나오면 먼저 PATH를 확인한다.\n\n## 패키지 관리자\n패키지 관리자는 라이브러리를 내려받아 설치하고, 그 라이브러리가 필요로 하는 다른 라이브러리(**의존성**, dependency)까지 함께 설치해 준다.\n\n| 도구 | 대상 | 설치할 목록을 적는 파일 |\n|---|---|---|\n| pip | Python | requirements.txt |\n| npm | JavaScript(Node.js) | package.json |\n| Maven | Java | pom.xml |\n| Gradle | Java 등 | build.gradle |\n| apt | Debian·Ubuntu 계열 Linux의 프로그램 | |\n| dnf | Fedora·RHEL 계열 Linux의 프로그램 | |\n\n```\npip install requests                 # 패키지 설치\npip install requests==2.31.0         # 버전을 고정해 설치\npip install -r requirements.txt      # 목록에 적힌 패키지를 모두 설치\npip freeze > requirements.txt        # 지금 설치된 패키지와 버전을 목록으로 저장\nnpm install                          # package.json에 적힌 의존성 설치\nsudo apt install git                 # Ubuntu에 git 설치\n```\n\nnpm으로 설치한 패키지는 기본적으로 프로젝트의 `node_modules` 폴더에 들어가고, 실제로 설치된 정확한 버전은 `package-lock.json`에 기록된다.\n\n## 버전 고정과 가상 환경\n같은 라이브러리도 버전에 따라 동작이 달라질 수 있으므로 버전을 파일에 적어 두고 모두 같은 버전을 설치한다. 프로젝트마다 필요한 버전이 다를 때는 **가상 환경**을 만든다. Python의 `venv`는 프로젝트별로 패키지를 따로 설치하는 공간을 만들어 서로 충돌하지 않게 한다.\n\n```\npython -m venv .venv            # 가상 환경 만들기\n.venv\\Scripts\\activate          # 켜기 (Windows)\nsource .venv/bin/activate       # 켜기 (Linux, macOS)\ndeactivate                      # 끄기\n```",
   "keyPoints": [
    "JDK는 JRE를, JRE는 JVM을 포함한다. 컴파일러 javac는 JDK에 들어 있다.",
    "PATH에는 실행 파일이 있는 디렉터리(JDK의 bin)를, JAVA_HOME에는 JDK의 설치 디렉터리를 적는다.",
    "pip은 Python, npm은 JavaScript, Maven·Gradle은 Java의 패키지와 의존성을 관리한다.",
    "apt는 Debian·Ubuntu 계열, dnf는 Fedora·RHEL 계열 Linux의 패키지 관리자다.",
    "venv는 프로젝트별로 Python 패키지를 분리해 버전 충돌을 막는 가상 환경이다."
   ],
   "sources": [
    {
     "title": "Oracle JDK 11 Migration Guide",
     "url": "https://docs.oracle.com/en/java/javase/11/migrate/index.html"
    },
    {
     "title": "Python 3.12 문서 - venv",
     "url": "https://docs.python.org/3.12/library/venv.html"
    },
    {
     "title": "npm Docs - npm install",
     "url": "https://docs.npmjs.com/cli/v10/commands/npm-install"
    }
   ]
  },
  {
   "id": "nw1-u03-c02",
   "summary": "디버깅은 이미 드러난 결함의 원인을 찾아 고치는 작업으로, 결함을 찾아내는 테스트와 구별된다. 구문·실행 시간·논리 오류의 구별, 디버깅 기법, 디버거의 step 기능을 묻는다.",
   "body": "## 디버깅이란\n디버깅(Debugging)은 프로그램 오류의 **원인을 찾아 수정**하는 작업이다. 테스트와 목적이 다르다.\n\n| 구분 | 테스트(Test) | 디버깅(Debugging) |\n|---|---|---|\n| 목적 | 결함이 있음을 발견한다 | 결함의 원인 위치를 찾아 고친다 |\n| 하는 사람 | 테스터, 개발자 | 주로 개발자 |\n| 순서 | 먼저 한다 | 테스트에서 실패가 나온 뒤에 한다 |\n\n수정한 뒤에는 결함이 없어졌는지 다시 테스트하고, 고친 부분이 다른 기능을 망가뜨리지 않았는지도 확인한다.\n\n## 오류의 종류\n| 종류 | 드러나는 때 | 예 |\n|---|---|---|\n| 구문 오류(Syntax Error) | 컴파일(해석)할 때. 실행이 시작되지 않는다 | 세미콜론 누락, 괄호 짝이 맞지 않음 |\n| 실행 시간 오류(Runtime Error) | 실행 중에 비정상 종료한다 | 정수를 0으로 나눔, 배열 범위를 벗어남, 없는 파일 열기 |\n| 논리 오류(Logic Error) | 끝까지 실행되지만 결과가 틀리다 | 계산식이나 조건식을 잘못 씀 |\n\nC나 Java처럼 컴파일하는 언어에서는 선언하지 않은 변수를 쓰거나 자료형이 맞지 않는 것도 컴파일할 때 잡히는 컴파일 오류다.\n\n논리 오류는 오류 메시지가 나오지 않아 찾기 가장 어렵다. 예를 들어 두 수의 평균을 `(a + b) / 2`가 아니라 `a + b / 2`로 쓰면 a=4, b=6일 때 5가 아니라 7이 나온다.\n\n## 디버깅 기법\n| 기법 | 방법 |\n|---|---|\n| 맹목적 강요(Brute Force) | 메모리 덤프, 로그, 곳곳에 넣은 출력문을 모두 뒤져 단서를 찾는다. 단순하지만 비효율적이다 |\n| 역추적(Backtracking) | 오류가 나타난 지점에서 시작해 실행 경로를 거꾸로 따라간다. 작은 프로그램에 알맞다 |\n| 원인 제거(Cause Elimination) | 원인 후보(가설)를 세우고 시험 데이터로 하나씩 확인해 지워 나간다. 범위를 반씩 줄이는 이진 분할을 쓴다 |\n\n## IDE 디버거 기능\n| 기능 | 동작 |\n|---|---|\n| 중단점(Breakpoint) | 지정한 줄에서 실행을 멈춘다. 그 줄은 **아직 실행되지 않은** 상태다 |\n| Step Over | 현재 줄을 실행하고 다음 줄로 간다. 함수 호출이 있어도 안으로 들어가지 않는다 |\n| Step Into | 현재 줄에서 호출하는 함수 안으로 들어간다 |\n| Step Out | 현재 함수의 나머지를 실행하고 호출한 곳으로 돌아간다 |\n| Continue | 다음 중단점까지 계속 실행한다 |\n| 변수 감시(Watch) | 지정한 변수나 식의 값을 멈출 때마다 보여 준다 |\n| 호출 스택(Call Stack) | 어떤 함수들을 거쳐 현재 위치에 왔는지 보여 준다 |\n\n풀이 예: 아래 코드의 3행에 중단점을 걸면, 처음 멈췄을 때 `i`는 1이고 `total`은 아직 0이다. 계속 실행해 두 번째로 멈추면 `i`는 2, `total`은 1이다.\n\n```\n1  total = 0\n2  for i in range(1, 5):\n3      total = total + i\n4  print(total)\n```\n\n## 로그와 assert\n- **출력문·로그 디버깅**: `print`나 로그 도구로 변수 값과 실행 흐름을 남긴다. 디버거를 붙이기 어려운 운영 서버에서는 로그가 중요한 단서다.\n- **assert**: 반드시 참이어야 하는 조건을 적어 두고, 거짓이면 즉시 오류를 낸다. 예: Python의 `assert price >= 0`. Java의 assert는 기본으로 꺼져 있어 `-ea` 옵션을 주어야 동작한다.",
   "keyPoints": [
    "테스트는 결함을 발견하는 작업, 디버깅은 결함의 원인을 찾아 고치는 작업이다.",
    "구문 오류는 컴파일할 때, 실행 시간 오류는 실행 중에 드러나고, 논리 오류는 끝까지 실행되지만 결과가 틀리다.",
    "역추적은 오류가 나타난 지점에서 실행 경로를 거꾸로 따라가는 기법이다.",
    "Step Over는 함수 안으로 들어가지 않고, Step Into는 들어가며, Step Out은 현재 함수를 마치고 호출한 곳으로 돌아간다.",
    "중단점에서 멈췄을 때 그 줄은 아직 실행되지 않은 상태다."
   ],
   "sources": [
    {
     "title": "UCT Software Engineering Notes - Debugging",
     "url": "https://www.cs.uct.ac.za/mit_notes/software/htmls/ch09s07.html"
    },
    {
     "title": "Visual Studio Code 문서 - Debugging",
     "url": "https://code.visualstudio.com/docs/debugtest/debugging"
    },
    {
     "title": "Python 3.12 문서 - pdb",
     "url": "https://docs.python.org/3.12/library/pdb.html"
    }
   ]
  },
  {
   "id": "nw1-u03-c10",
   "summary": "UI 테스트는 사용자가 화면을 쉽고 정확하게 쓸 수 있는지 평가해 문제를 찾는 활동이다. 전문가가 하는 평가와 사용자가 하는 평가를 구분하고, 기법의 이름과 설명을 짝짓는 문제가 나온다.",
   "body": "## UI 테스트의 목적\nUI 테스트는 화면이 기능대로 동작하는지를 넘어, **사용자가 쉽고 정확하게, 만족스럽게 쓸 수 있는지**(사용성, Usability)를 확인해 개선할 점을 찾는 활동이다. 개발이 끝난 뒤에 고치면 비용이 크므로 설계 초기부터 반복해서 한다.\n\n## 누가 평가하는가\n| 구분 | 기법 | 특징 |\n|---|---|---|\n| 전문가 평가 | 휴리스틱 평가 | 사용자를 모집하지 않아 빠르고 비용이 적다. 다만 실제 사용자의 행동은 알 수 없다 |\n| 사용자 평가 | 사용성 테스트, 페이퍼 프로토타입 평가, 선호도 평가, 성능 평가, 인터뷰, 설문, 포커스 그룹, 카드 소팅, A/B 테스트 | 실제 사용자의 행동과 의견을 얻는다 |\n\n## 주요 기법\n| 기법 | 내용 |\n|---|---|\n| 사용성 테스트(Usability Test) | 참가자에게 과업(Task)을 주고 수행하는 모습을 관찰해 문제를 찾는다 |\n| 휴리스틱 평가(Heuristic Evaluation) | 전문가가 미리 정한 사용성 원칙을 기준으로 화면을 점검한다. 여러 명(3~5명 권장)이 따로 평가한 뒤 결과를 모은다 |\n| 페이퍼 프로토타입(Paper Prototype) 평가 | 종이에 그린 화면으로 흐름을 시험한다. 빠르고 싸게 고칠 수 있어 초기에 알맞다 |\n| 선호도 평가(Preference) | 사용자의 선호에 영향을 주는 속성을 파악하고 선호도를 예측한다 |\n| 성능 평가(Performance) | 사용자가 과업을 수행하게 하고 학습성, 효율성, 기억 용이성, 오류, 만족도를 측정한다 |\n| 사용자 인터뷰 | 한 사람과 1:1로 묻고 답하며 깊은 의견을 듣는다 |\n| 설문(Survey) | 같은 질문지로 많은 사람의 응답을 모은다 |\n| 포커스 그룹(Focus Group) | 진행자가 6~9명 정도를 모아 토론하게 해 의견을 얻는다 |\n| 카드 소팅(Card Sorting) | 항목이 적힌 카드를 사용자가 직접 묶게 해 메뉴 구조를 정한다 |\n| A/B 테스트 | 두 가지 안을 사용자 집단에 나누어 보여 주고 클릭률·전환율 같은 지표로 비교한다 |\n\n## 닐슨의 10가지 사용성 원칙\n휴리스틱 평가의 기준으로 가장 널리 쓰인다.\n\n| 원칙 | 뜻 |\n|---|---|\n| 시스템 상태의 가시성 | 지금 무슨 일이 일어나는지 알려 준다 (진행률 표시) |\n| 시스템과 현실 세계의 일치 | 사용자에게 익숙한 말과 개념을 쓴다 |\n| 사용자 제어와 자유 | 실수했을 때 쉽게 빠져나오게 한다 (실행 취소, 취소 버튼) |\n| 일관성과 표준 | 같은 말과 동작은 같은 뜻으로 쓴다 |\n| 오류 예방 | 오류가 생기기 전에 막는다 (삭제 전 확인) |\n| 기억보다 인식 | 외우지 않아도 보고 고를 수 있게 한다 (최근 검색어 표시) |\n| 유연성과 효율성 | 숙련자를 위한 단축키 등을 제공한다 |\n| 심미적이고 간결한 디자인 | 필요 없는 정보를 빼서 중요한 것이 보이게 한다 |\n| 오류의 인식·진단·복구 지원 | 쉬운 말로 문제와 해결 방법을 알려 준다 |\n| 도움말과 문서 | 필요할 때 찾기 쉬운 도움말을 제공한다 |\n\n> '오류 예방'은 오류가 나기 **전**, '오류의 인식·진단·복구 지원'은 오류가 난 **뒤**의 원칙이다.\n\n## 정량 자료와 정성 자료\n- **정량 자료**: 숫자로 측정한 것. 과업 성공률, 수행 시간, 오류 횟수, 클릭률\n- **정성 자료**: 말과 행동의 관찰 기록. 인터뷰 답변, 포커스 그룹 토론 내용, 사용 중 망설인 이유\n\n정량 자료는 문제가 얼마나 큰지를, 정성 자료는 왜 그런지를 알려 주므로 함께 쓴다.",
   "keyPoints": [
    "휴리스틱 평가는 사용자가 아니라 전문가가 사용성 원칙을 기준으로 점검하는 기법이다.",
    "사용성 테스트는 참가자에게 과업을 주고 수행하는 모습을 관찰한다.",
    "페이퍼 프로토타입은 종이 화면으로 흐름을 시험해 초기에 빠르고 싸게 고칠 수 있다.",
    "카드 소팅은 사용자가 항목을 직접 묶게 해 메뉴 구조를 정하는 기법이다.",
    "A/B 테스트는 두 안을 사용자 집단에 나누어 보여 주고 지표로 비교한다.",
    "과업 성공률·수행 시간은 정량 자료, 인터뷰 답변·관찰 기록은 정성 자료다."
   ],
   "sources": [
    {
     "title": "Nielsen Norman Group - 10 Usability Heuristics for User Interface Design",
     "url": "https://www.nngroup.com/articles/ten-usability-heuristics/"
    },
    {
     "title": "Nielsen Norman Group - UX Research Methods Glossary",
     "url": "https://www.nngroup.com/articles/research-methods-glossary/"
    },
    {
     "title": "NCS 모듈 정리: UI 테스트",
     "url": "https://velog.io/@ansalstmd/NCS-모듈-정리UI-테스트"
    }
   ]
  },
  {
   "id": "nw1-u03-c13",
   "summary": "빌드는 소스 코드를 실행 가능한 결과물로 만드는 과정이고, 배포는 그 결과물을 사용 환경에 올리는 과정이다. 빌드 순서와 롤링·블루-그린·카나리 배포의 차이를 구별할 수 있어야 한다.",
   "body": "## 빌드와 배포\n- **빌드(Build)**: 소스 코드를 컴파일하고 필요한 파일과 묶어 실행할 수 있는 결과물로 만드는 과정이다.\n- **배포(Deployment)**: 빌드 결과물을 서버 같은 실행 환경에 설치해 사용할 수 있게 하는 과정이다.\n\n## 절차\n1. 소스 체크아웃: 버전관리 저장소에서 빌드할 버전의 소스를 가져온다.\n2. 컴파일: 소스 코드를 기계어나 바이트코드로 바꾼다.\n3. 테스트: 단위 테스트 등을 자동으로 실행한다. 실패하면 여기서 멈춘다.\n4. 패키징: 실행에 필요한 파일을 하나로 묶는다.\n5. 배포: 결과물을 대상 환경에 올리고 정상 동작을 확인한다.\n\n## 빌드 산출물\n| 산출물 | 내용 |\n|---|---|\n| jar(Java Archive) | 자바 클래스와 자원을 묶은 파일. 라이브러리나 단독 실행 프로그램에 쓴다 |\n| war(Web Application Archive) | 자바 웹 애플리케이션을 묶은 파일. Tomcat 같은 웹 애플리케이션 서버에 올린다 |\n| exe | Windows에서 바로 실행하는 파일 |\n\n## 환경의 구분\n| 환경 | 용도 |\n|---|---|\n| 개발 환경 | 개발자가 코드를 작성하고 단위 테스트를 한다 |\n| 검증(스테이징) 환경 | 운영과 비슷하게 꾸며 배포 전에 마지막으로 시험한다 |\n| 운영 환경 | 실제 사용자가 쓴다 |\n\n데이터베이스 주소처럼 환경마다 다른 값은 코드에 적지 않고 설정 파일이나 환경변수로 분리한다. 그래야 같은 빌드 결과물을 여러 환경에 그대로 배포할 수 있다.\n\n## 배포 방식\n| 방식 | 방법 | 장점 | 주의할 점 |\n|---|---|---|---|\n| 롤링(Rolling) | 여러 서버를 몇 대씩 차례로 새 버전으로 바꾼다 | 서버를 추가로 많이 두지 않고 중단 없이 바꾼다 | 배포 중 구버전과 신버전이 함께 서비스된다 |\n| 블루-그린(Blue-Green) | 같은 환경을 두 벌 두고, 새 버전을 쉬는 쪽에 올려 시험한 뒤 트래픽을 한 번에 전환한다 | 문제가 생기면 이전 환경으로 바로 되돌린다 | 환경이 두 벌 필요해 자원이 많이 든다 |\n| 카나리(Canary) | 일부 사용자에게만 먼저 새 버전을 보내고, 문제가 없으면 비율을 늘린다 | 문제가 생겨도 영향을 받는 사용자가 적다 | 지표를 지켜보며 비율을 조절해야 한다 |\n\n**롤백(Rollback)**은 배포한 버전에 문제가 있을 때 이전의 정상 버전으로 되돌리는 것이다. 되돌릴 수 있도록 버전 번호, 이전 빌드 결과물, 배포 이력을 보관한다.\n\n## 지속적 통합과 지속적 배포\n| 용어 | 뜻 |\n|---|---|\n| CI(Continuous Integration, 지속적 통합) | 개발자들의 변경을 자주 합치고, 그때마다 자동으로 빌드·테스트한다 |\n| CD(Continuous Delivery, 지속적 제공) | 언제든 배포할 수 있는 상태까지 자동으로 준비한다. 운영 배포는 사람이 승인한다 |\n| CD(Continuous Deployment, 지속적 배포) | 검증을 통과한 변경을 운영 환경까지 자동으로 배포한다 |\n\n이렇게 체크아웃부터 배포까지 자동으로 이어지는 흐름을 **파이프라인**이라고 한다. 지속적 통합은 체크아웃·컴파일·테스트를, 지속적 제공·배포는 그 뒤의 패키징·배포를 맡는 자리에 있다.\n\n> 암기: 롤링은 '차례로', 블루-그린은 '두 벌을 한 번에 전환', 카나리는 '일부에게 먼저'.",
   "keyPoints": [
    "빌드와 배포의 순서는 소스 체크아웃 → 컴파일 → 테스트 → 패키징 → 배포다.",
    "롤링 배포는 서버를 차례로 바꾸며, 배포 중 구버전과 신버전이 함께 서비스된다.",
    "블루-그린 배포는 환경을 두 벌 두고 트래픽을 한 번에 전환하며 되돌리기가 빠르다.",
    "카나리 배포는 일부 사용자에게 먼저 적용하고 점차 비율을 늘린다.",
    "롤백은 이전의 정상 버전으로 되돌리는 것이다.",
    "war는 웹 애플리케이션 서버에 올리는 자바 웹 애플리케이션 묶음이다."
   ],
   "sources": [
    {
     "title": "Martin Fowler - Blue Green Deployment",
     "url": "https://martinfowler.com/bliki/BlueGreenDeployment.html"
    },
    {
     "title": "Martin Fowler - Canary Release",
     "url": "https://martinfowler.com/bliki/CanaryRelease.html"
    },
    {
     "title": "Kubernetes 문서 - Performing a Rolling Update",
     "url": "https://kubernetes.io/docs/tutorials/kubernetes-basics/update/update-intro/"
    }
   ]
  },
  {
   "id": "nw2-u01-c10",
   "summary": "프로그램이 끝나도 데이터를 남기려면 파일에 저장해야 한다. 파일은 열기 → 읽기·쓰기 → 닫기 순서로 다루며, 열기 모드(r, w, a)의 차이와 C·Java·Python의 파일 입출력 코드를 읽는 문제가 나온다.",
   "body": "## 텍스트 파일과 바이너리 파일\n| 구분 | 내용 | 예 |\n|---|---|---|\n| 텍스트 파일 | 문자로 저장해 메모장으로 읽을 수 있다 | .txt, .csv, 소스 코드 |\n| 바이너리 파일 | 바이트 값을 그대로 저장한다 | 이미지, 실행 파일 |\n\n모든 언어에서 순서는 **열기 → 읽기·쓰기 → 닫기**다. 닫지 않으면 버퍼에 남은 내용이 파일에 기록되지 않을 수 있다.\n\n## 열기 모드\n| 모드 | 용도 | 파일이 있을 때 | 파일이 없을 때 |\n|---|---|---|---|\n| r | 읽기 | 처음부터 읽는다 | 실패 |\n| w | 쓰기 | **기존 내용을 지운다** | 새로 만든다 |\n| a | 추가 | 끝에 덧붙인다 | 새로 만든다 |\n| r+ | 읽기+쓰기 | 내용을 유지한다 | 실패 |\n| w+ | 읽기+쓰기 | 기존 내용을 지운다 | 새로 만든다 |\n| a+ | 읽기+추가 | 끝에 덧붙인다 | 새로 만든다 |\n\n`rb`, `wb`처럼 b를 붙이면 바이너리 모드다. C와 Python이 같은 글자를 쓴다.\n\n## C 언어\n| 함수 | 기능 |\n|---|---|\n| `fopen(이름, 모드)` | 파일을 열고 `FILE *`를 돌려준다. 실패하면 **NULL** |\n| `fprintf`, `fscanf` | 서식에 맞춰 쓰기, 읽기 |\n| `fputs`, `fgets` | 문자열 쓰기, 한 줄 읽기. fgets는 더 읽을 것이 없으면 NULL |\n| `fputc`, `fgetc` | 문자 하나 쓰기, 읽기. fgetc는 파일 끝에서 EOF |\n| `feof(fp)` | 파일 끝을 넘어 읽으려고 한 적이 있으면 참 |\n| `fclose(fp)` | 파일 닫기 |\n\n```c\nFILE *fp = fopen(\"score.txt\", \"r\");\nif (fp == NULL) {              // 파일이 없으면 NULL\n    printf(\"파일 열기 실패\\n\");\n    return 1;\n}\nchar buf[100];\nwhile (fgets(buf, sizeof(buf), fp) != NULL)   // 한 줄씩 끝까지\n    printf(\"%s\", buf);\nfclose(fp);\n```\n\n> `feof`는 마지막 줄을 읽은 직후가 아니라 **더 읽으려다 실패한 뒤** 참이 된다. 그래서 `while (!feof(fp))`로 반복하면 마지막 줄을 한 번 더 처리하기 쉽다. 읽기 함수의 반환값으로 검사하는 것이 안전하다.\n\n## Java\n| 클래스 | 용도 |\n|---|---|\n| FileReader, FileWriter | 텍스트 파일을 문자 단위로 읽기, 쓰기 |\n| BufferedReader | 버퍼를 써서 효율적으로 읽는다. `readLine()`으로 한 줄씩 읽는다 |\n| FileInputStream, FileOutputStream | 바이너리 파일을 바이트 단위로 읽기, 쓰기 |\n\n```java\ntry (BufferedReader br = new BufferedReader(new FileReader(\"in.txt\"))) {\n    String line;\n    while ((line = br.readLine()) != null) {\n        System.out.println(line);\n    }\n} catch (IOException e) {\n    System.out.println(\"오류\");\n}\n```\n\n- `readLine()`은 줄바꿈 문자를 **뺀** 문자열을 돌려주고, 파일 끝이면 `null`을 돌려준다.\n- `try (...)` 괄호 안에서 연 자원은 블록이 끝날 때 자동으로 닫힌다(**try-with-resources**).\n- `new FileWriter(\"a.txt\", true)`처럼 두 번째 인수를 true로 주면 이어쓰기가 된다.\n\n## Python\n```python\nwith open(\"n.txt\", \"w\") as f:      # 블록이 끝나면 자동으로 닫힌다\n    f.write(\"10\\n20\\n30\\n\")        # write는 줄바꿈을 붙여 주지 않는다\n\nwith open(\"n.txt\") as f:           # 모드를 생략하면 \"r\"\n    first = f.readline()           # \"10\\n\"\n    rest = f.readlines()           # [\"20\\n\", \"30\\n\"]\n```\n\n| 메서드 | 반환값 |\n|---|---|\n| `read()` | 파일 전체(남은 부분)를 문자열 하나로 |\n| `readline()` | 한 줄. 줄바꿈을 포함하며, 파일 끝이면 빈 문자열 |\n| `readlines()` | 남은 줄 전체를 리스트로 |\n| `write(s)` | 문자열을 쓰고, 쓴 글자 수를 돌려준다 |\n\n읽기는 이어서 진행된다. `readline()`으로 첫 줄을 읽었으면 그다음 `readlines()`는 둘째 줄부터 돌려준다. 없는 파일을 `r`로 열면 FileNotFoundError가 발생한다.",
   "keyPoints": [
    "파일은 열기 → 읽기·쓰기 → 닫기 순서로 다룬다.",
    "w는 기존 내용을 지우고 새로 쓰며, a는 끝에 덧붙인다. 둘 다 파일이 없으면 새로 만든다.",
    "C의 fopen은 파일을 열지 못하면 NULL을 돌려준다.",
    "Java의 readLine()은 줄바꿈을 뺀 한 줄을 돌려주고, 파일 끝이면 null을 돌려준다.",
    "Java의 try-with-resources와 Python의 with 문은 블록이 끝날 때 파일을 자동으로 닫는다.",
    "Python의 readline()은 줄바꿈을 포함한 한 줄, readlines()는 남은 줄 전체의 리스트를 돌려준다."
   ],
   "sources": [
    {
     "title": "The Open Group - fopen",
     "url": "https://pubs.opengroup.org/onlinepubs/9699919799/functions/fopen.html"
    },
    {
     "title": "Java SE 21 API - BufferedReader",
     "url": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/BufferedReader.html"
    },
    {
     "title": "Python 3.12 자습서 - Input and Output",
     "url": "https://docs.python.org/3.12/tutorial/inputoutput.html"
    }
   ]
  },
  {
   "id": "nw2-u02-c05",
   "summary": "UI 프레임워크는 화면을 만드는 데 자주 쓰는 구조와 구성 요소를 미리 갖춘 도구다. 프레임워크와 라이브러리의 차이, Bootstrap·jQuery·React·Vue·Angular의 성격, SPA와 반응형 웹의 뜻을 구별하면 된다.",
   "body": "## 프레임워크와 라이브러리\n| 구분 | 프레임워크(Framework) | 라이브러리(Library) |\n|---|---|---|\n| 뜻 | 프로그램의 뼈대와 규칙을 제공한다 | 필요한 기능을 모아 둔 코드 묶음이다 |\n| 흐름의 주도권 | 프레임워크가 개발자의 코드를 호출한다(제어의 역전) | 개발자의 코드가 라이브러리를 호출한다 |\n\nUI 프레임워크를 쓰면 화면을 빠르고 일관되게 만들 수 있고, 여러 사람이 같은 구조로 협업하기 쉽다. 대신 사용법을 배워야 하고 정해진 구조를 따라야 한다.\n\n## 대표 도구의 성격\n| 도구 | 성격 |\n|---|---|\n| Bootstrap | CSS 중심의 UI 프레임워크. 버튼·메뉴 같은 부품과 **12칸 그리드**로 반응형 화면을 만든다 |\n| jQuery | DOM 조작, 이벤트 처리, Ajax 통신을 짧은 코드로 쓰게 해 주는 JavaScript 라이브러리. `$`로 요소를 선택한다 |\n| React | Facebook(현 Meta)이 만든 UI 라이브러리. 컴포넌트, JSX, 가상 DOM이 특징이다 |\n| Vue | HTML 템플릿 문법을 쓰는 프레임워크. 필요한 만큼 조금씩 도입할 수 있고 가상 DOM을 쓴다 |\n| Angular | Google이 주도하는 프레임워크. TypeScript를 쓰며 필요한 기능을 폭넓게 갖추고 있다 |\n\n- **컴포넌트**: 화면을 이루는 독립적인 조각. 한 번 만들어 여러 곳에서 다시 쓴다.\n- **가상 DOM(Virtual DOM)**: 화면 구조를 메모리에 복사해 둔 것. 상태가 바뀌면 이전 것과 비교해 **달라진 부분만** 실제 DOM에 반영한다.\n\n## SPA와 MPA\n| 구분 | SPA(Single Page Application) | MPA(Multi Page Application) |\n|---|---|---|\n| 화면 전환 | 처음에 문서 하나를 받고, 이후에는 필요한 데이터만 받아 내용을 바꾼다 | 화면이 바뀔 때마다 새 HTML 문서를 받는다 |\n| 장점 | 전환이 부드럽다 | 구조가 단순하고 검색 엔진에 잘 노출된다 |\n| 단점 | 첫 로딩이 느려질 수 있고 검색 엔진 최적화에 신경 써야 한다 | 화면 전환마다 전체를 다시 불러온다 |\n\n**클라이언트 렌더링(CSR)**은 브라우저가 JavaScript로 화면을 만들고, **서버 렌더링(SSR)**은 서버가 완성된 HTML을 만들어 보낸다. SSR은 첫 화면이 빨리 보이고 검색 엔진이 읽기 쉽다.\n\n## 반응형 웹과 미디어 쿼리\n**반응형 웹(Responsive Web)**은 하나의 HTML로 화면 너비에 맞게 배치를 바꾸는 방식이다. 이때 쓰는 CSS 규칙이 **미디어 쿼리**(`@media`)다.\n\n```\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n\n@media (max-width: 768px) {\n  .menu { display: none; }\n}\n```\n\n위 CSS는 화면 너비가 768px **이하**일 때만 메뉴를 숨긴다. `min-width: 768px`이면 768px 이상일 때 적용된다. `viewport` 메타 태그는 모바일 브라우저가 기기 너비에 맞춰 화면을 그리게 한다.\n\n반응형 웹은 화면을 확대하거나 작은 기기로 보는 사람도 내용을 이용하게 하므로 웹 접근성에 도움이 된다. 다만 대체 텍스트, 키보드 조작 같은 접근성 항목은 따로 지켜야 한다.",
   "keyPoints": [
    "프레임워크는 개발자의 코드를 호출하고(제어의 역전), 라이브러리는 개발자의 코드가 호출한다.",
    "Bootstrap은 12칸 그리드를 쓰는 CSS 중심의 UI 프레임워크다.",
    "React는 컴포넌트와 가상 DOM을 쓰는 UI 라이브러리, Angular는 TypeScript를 쓰는 Google 주도의 프레임워크다.",
    "SPA는 문서 하나를 받은 뒤 필요한 데이터만 받아 화면 내용을 바꾼다.",
    "반응형 웹은 미디어 쿼리(@media)로 화면 너비에 맞게 배치를 바꾼다."
   ],
   "sources": [
    {
     "title": "MDN - Introduction to client-side frameworks",
     "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/Introduction"
    },
    {
     "title": "Bootstrap 5.3 문서 - Grid system",
     "url": "https://getbootstrap.com/docs/5.3/layout/grid/"
    },
    {
     "title": "Vue.js 문서 - Rendering Mechanism",
     "url": "https://vuejs.org/guide/extras/rendering-mechanism.html"
    }
   ]
  },
  {
   "id": "nw2-u02-c06",
   "summary": "HTML은 웹 문서의 구조와 내용을 태그로 나타내는 마크업 언어다. 문서의 기본 구조, 블록·인라인 요소, 시맨틱 태그, form의 GET·POST 차이를 묻는다.",
   "body": "## HTML 문서의 구조\nHTML(HyperText Markup Language)은 태그로 웹 문서의 구조와 내용을 나타낸다. 모양은 CSS, 동작은 JavaScript가 맡는다.\n\n```\n<!DOCTYPE html>\n<html lang=\"ko\">\n  <head>\n    <meta charset=\"UTF-8\">\n    <title>창 제목</title>\n  </head>\n  <body>\n    <!-- 주석: 화면에 나오지 않는다 -->\n    <h1>본문 제목</h1>\n    <p>문단</p>\n  </body>\n</html>\n```\n\n| 부분 | 역할 |\n|---|---|\n| `<!DOCTYPE html>` | HTML5 문서임을 알린다 |\n| `<html>` | 문서 전체를 감싸는 최상위 요소 |\n| `<head>` | 문자 집합, 제목, CSS 연결 등 문서에 대한 정보 |\n| `<body>` | 화면에 보이는 내용 |\n\n## 자주 쓰는 태그\n| 태그 | 기능 |\n|---|---|\n| `<h1>`~`<h6>` | 제목. 숫자가 작을수록 상위 제목이다 |\n| `<p>`, `<br>` | 문단, 줄바꿈 |\n| `<ul>`, `<ol>`, `<li>` | 순서 없는 목록, 순서 있는 목록, 목록 항목 |\n| `<a href=\"주소\">` | 링크. `target=\"_blank\"`면 새 창(탭)에서 연다 |\n| `<img src=\"경로\" alt=\"설명\">` | 이미지. `alt`는 이미지를 볼 수 없을 때 대신하는 글이다 |\n| `<table>`, `<tr>`, `<th>`, `<td>` | 표, 행, 제목 칸, 내용 칸. `colspan`은 열, `rowspan`은 행을 합친다 |\n\n## 시맨틱 태그\n의미가 드러나는 태그를 **시맨틱(Semantic) 태그**라고 한다. 검색 엔진과 화면 낭독기가 문서 구조를 이해하기 쉽다.\n\n| 태그 | 의미 |\n|---|---|\n| `<header>` / `<footer>` | 머리말 / 꼬리말(저작권, 연락처) |\n| `<nav>` | 주요 이동 메뉴 |\n| `<main>` | 문서의 핵심 내용 |\n| `<section>` | 주제별 구역 |\n| `<article>` | 기사·게시글처럼 따로 떼어도 완결되는 내용 |\n\n`<div>`와 `<span>`은 의미 없이 묶기만 하는 태그다.\n\n## 블록 요소와 인라인 요소\n| 구분 | 특징 | 예 |\n|---|---|---|\n| 블록(Block) | 새 줄에서 시작하고 가로 전체를 차지한다 | div, p, h1~h6, ul, li, form, section |\n| 인라인(Inline) | 줄을 바꾸지 않고 내용만큼만 차지한다 | span, a, strong, img |\n\n## 폼과 입력 요소\n```\n<form action=\"/join\" method=\"post\">\n  <label for=\"uid\">아이디</label>\n  <input type=\"text\" id=\"uid\" name=\"uid\">\n  <input type=\"password\" name=\"pw\">\n  <input type=\"radio\" name=\"lv\" value=\"1\"> 초급\n  <input type=\"radio\" name=\"lv\" value=\"2\"> 고급\n  <select name=\"city\"><option value=\"seoul\">서울</option></select>\n  <textarea name=\"memo\"></textarea>\n  <button type=\"submit\">가입</button>\n</form>\n```\n\n- `action`은 데이터를 보낼 주소, `method`는 보내는 방식이다.\n- `input`의 type: text, password, checkbox(여러 개 선택), radio(하나만 선택), file, hidden, number, email, date, submit 등. 생략하면 text다.\n- radio는 `name`이 같은 것끼리 한 묶음이 되어 그중 하나만 고를 수 있다.\n\n| 구분 | GET | POST |\n|---|---|---|\n| 데이터 위치 | URL 뒤에 `?이름=값&이름=값` | 요청 본문(body) |\n| 노출 | 주소창에 보인다 | 주소창에 보이지 않는다 |\n| 알맞은 용도 | 검색, 조회 | 로그인, 등록, 파일 올리기, 많은 데이터 |\n\n`method`를 생략하면 GET이다. POST도 내용이 암호화되는 것은 아니므로 보호하려면 HTTPS를 쓴다.\n\n## id, class, name\n| 속성 | 용도 |\n|---|---|\n| id | 문서에서 하나뿐인 이름. CSS·JavaScript로 특정 요소를 가리킬 때 쓴다 |\n| class | 여러 요소에 같이 붙일 수 있는 묶음 이름 |\n| name | 폼 데이터를 서버로 보낼 때의 이름. **name이 없는 입력값은 전송되지 않는다** |",
   "keyPoints": [
    "head에는 문서에 대한 정보, body에는 화면에 보이는 내용을 쓴다.",
    "블록 요소(div, p)는 새 줄에서 시작하고, 인라인 요소(span, a)는 내용만큼만 차지한다.",
    "시맨틱 태그에서 nav는 이동 메뉴, main은 핵심 내용, article은 독립적으로 완결되는 내용을 뜻한다.",
    "GET은 데이터를 URL에 붙여 보내고, POST는 요청 본문에 담아 보낸다.",
    "폼 데이터는 name 속성의 이름으로 전송되며, name이 없는 입력값은 전송되지 않는다.",
    "img의 alt는 이미지를 볼 수 없을 때 대신하는 글이다."
   ],
   "sources": [
    {
     "title": "MDN - Sending form data",
     "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Sending_and_retrieving_form_data"
    },
    {
     "title": "MDN - input element",
     "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input"
    },
    {
     "title": "MDN - Inline-level content",
     "url": "https://developer.mozilla.org/en-US/docs/Glossary/Inline-level_content"
    }
   ]
  },
  {
   "id": "nw2-u02-c07",
   "summary": "CSS는 HTML 요소의 모양과 배치를 정하는 언어다. 선택자의 우선순위로 어떤 스타일이 적용되는지 고르고, 박스 모델로 요소의 실제 너비를 계산하는 문제가 나온다.",
   "body": "## CSS 적용 방법 3가지\nCSS(Cascading Style Sheets)는 `선택자 { 속성: 값; }` 형태로 쓴다.\n\n| 방법 | 쓰는 곳 | 예 |\n|---|---|---|\n| 인라인(Inline) | 태그의 style 속성 | `<p style=\"color: red\">` |\n| 내부(Internal) | head 안의 style 태그 | `<style> p { color: red; } </style>` |\n| 외부(External) | 별도의 .css 파일을 link로 연결 | `<link rel=\"stylesheet\" href=\"style.css\">` |\n\n외부 방식은 여러 페이지가 같은 파일을 함께 쓰므로 관리하기 쉽다.\n\n## 선택자\n| 선택자 | 예 | 고르는 대상 |\n|---|---|---|\n| 태그 | `p` | 모든 p 요소 |\n| 클래스 | `.note` | class가 note인 요소 |\n| 아이디 | `#top` | id가 top인 요소 |\n| 자손 | `div p` | div 안에 있는 모든 p (깊이에 상관없음) |\n| 자식 | `div > p` | div **바로 아래**의 p만 |\n| 가상 클래스 | `a:hover` | 마우스를 올린 상태의 a |\n\n## 우선순위\n같은 요소에 여러 규칙이 겹치면 다음 순서로 이긴다.\n\n> `!important` → 인라인 스타일 → `#id` → `.class`·가상 클래스 → 태그\n\n우선순위가 같으면 **나중에 쓴 규칙**이 적용된다. 선택자가 여러 개 이어지면 id 수, 클래스 수, 태그 수를 차례로 비교한다.\n\n풀이 예: `<p id=\"a\" class=\"b\">`에 `#a { color: blue; }`, `.b { color: red; }`, `p { color: green; }`이 차례로 있으면 글자는 파란색이다. 맨 나중에 쓴 것은 p 규칙이지만 id 선택자의 우선순위가 더 높다.\n\n## 박스 모델\n모든 요소는 안쪽부터 **내용(content) → 안쪽 여백(padding) → 테두리(border) → 바깥 여백(margin)** 순서의 상자로 그려진다.\n\n기본값(`box-sizing: content-box`)에서 `width`는 **내용의 너비만** 뜻한다.\n\n- 테두리까지의 너비 = width + 좌우 padding + 좌우 border\n- 차지하는 공간 = 위 값 + 좌우 margin\n\n풀이 예: `width: 300px; padding: 10px; border: 2px solid; margin: 15px;`이면 테두리까지의 너비는 300 + 10×2 + 2×2 = 324px이고, margin까지 더하면 354px이다. `box-sizing: border-box`로 바꾸면 width가 padding과 border를 포함하므로 테두리까지의 너비가 300px이 된다.\n\n여백 값을 여러 개 쓰면 위부터 시계 방향이다. `margin: 1px 2px 3px 4px`은 위·오른쪽·아래·왼쪽, `margin: 10px 20px`은 위아래 10px, 좌우 20px이다.\n\n## 색·글꼴·배치 속성\n| 속성 | 기능 |\n|---|---|\n| color / background-color | 글자색 / 배경색. `red`, `#ff0000`, `rgb(255,0,0)`으로 적는다 |\n| font-size / font-weight / font-family | 글자 크기 / 굵기 / 글꼴 |\n| text-align | 글자 정렬 (left, center, right) |\n| display | 표시 방식. block, inline, inline-block, flex, none(숨기고 자리도 차지하지 않음) |\n\n`display: flex`를 주면 자식 요소가 기본으로 가로로 나란히 놓인다. `justify-content`는 주축(기본은 가로), `align-items`는 교차축(기본은 세로) 정렬을 정한다.\n\n## position\n| 값 | 기준 |\n|---|---|\n| static | 기본값. 문서 흐름대로 놓이며 top·left가 적용되지 않는다 |\n| relative | **자기 원래 자리**를 기준으로 옮긴다. 원래 자리는 비워 둔다 |\n| absolute | static이 아닌 **가장 가까운 조상**을 기준으로 놓는다. 문서 흐름에서 빠진다 |\n| fixed | **브라우저 화면(뷰포트)**을 기준으로 고정한다. 스크롤해도 움직이지 않는다 |\n\n## 단위\n| 단위 | 기준 |\n|---|---|\n| px | 고정된 크기 |\n| % | 부모 요소의 크기에 대한 비율 |\n| em | 글꼴 크기에 쓰면 **부모** 요소의 글꼴 크기의 배수 |\n| rem | **루트(html)** 요소의 글꼴 크기의 배수 |\n\nhtml이 10px, 부모가 20px일 때 `font-size: 2em`은 40px, `2rem`은 20px이다.",
   "keyPoints": [
    "우선순위는 !important → 인라인 → id → class → 태그 순이며, 같으면 나중에 쓴 규칙이 적용된다.",
    "박스 모델은 안쪽부터 content → padding → border → margin 순서다.",
    "기본 상태에서 width는 내용의 너비이므로 테두리까지의 너비는 좌우 padding과 border를 더한다.",
    "div p는 모든 자손 p를, div > p는 바로 아래 자식 p만 고른다.",
    "relative는 자기 원래 자리, absolute는 static이 아닌 가장 가까운 조상, fixed는 화면을 기준으로 한다.",
    "em은 부모의 글꼴 크기, rem은 루트(html)의 글꼴 크기를 기준으로 한다."
   ],
   "sources": [
    {
     "title": "MDN - Specificity",
     "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade/Specificity"
    },
    {
     "title": "MDN - The box model",
     "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model"
    },
    {
     "title": "MDN - position",
     "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/position"
    }
   ]
  },
  {
   "id": "nw2-u02-c08",
   "summary": "JavaScript는 웹 페이지의 동작을 만드는 언어다. var·let·const의 차이, == 와 === 의 차이, 문자열과 숫자의 자동 변환, DOM 요소를 찾아 바꾸는 코드의 결과를 묻는다.",
   "body": "## 넣는 방법과 출력\nJavaScript는 `<script>` 태그 안에 쓰거나 `<script src=\"app.js\"></script>`로 외부 파일을 불러온다. `console.log()`는 개발자 도구의 콘솔에, `alert()`는 알림 창에 출력한다.\n\n## 변수 선언\n| 키워드 | 다시 대입 | 같은 범위에서 다시 선언 | 유효 범위 |\n|---|---|---|---|\n| var | 가능 | 가능 | 함수 |\n| let | 가능 | 불가 | 블록 `{ }` |\n| const | 불가 | 불가 | 블록 `{ }` |\n\n`const`로 선언한 변수에 다시 대입하면 TypeError가 발생한다. 다만 const 배열이나 객체의 **내용을 바꾸는 것**은 된다.\n\n## 자료형과 typeof\n| 값 | typeof 결과 |\n|---|---|\n| `10`, `3.5`, `NaN` | \"number\" |\n| `\"abc\"` | \"string\" |\n| `true` | \"boolean\" |\n| `undefined` | \"undefined\" |\n| `null` | \"object\" (언어 초기부터 이어진 예외) |\n| `[1, 2]`, `{a: 1}` | \"object\" |\n| 함수 | \"function\" |\n\n정수와 실수를 나누지 않고 모두 number다. 변수의 자료형은 대입한 값에 따라 정해진다.\n\n## 비교와 자동 형 변환\n- `==`는 자료형이 다르면 **변환한 뒤** 비교하고, `===`는 **자료형까지** 같아야 참이다. `1 == \"1\"`은 true, `1 === \"1\"`은 false다.\n- `+`는 한쪽이 문자열이면 **연결**한다. `\"5\" + 3`은 \"53\"이다.\n- `-`, `*`, `/`는 문자열을 **숫자로 바꾸어** 계산한다. `\"5\" - 3`은 2다.\n- 계산은 왼쪽부터 한다. `1 + 2 + \"3\"`은 3 + \"3\"이 되어 \"33\"이다.\n- `Number(\"12\")`는 12, `parseInt(\"12px\")`는 12, `Number(\"12px\")`는 NaN이다.\n\n화면에서 입력받은 값은 항상 문자열이므로 더하기 전에 `Number()`로 바꾼다.\n\n## 배열\n```javascript\nconst a = [1, 2, 3];\na.push(4);              // 끝에 추가 → [1, 2, 3, 4]\na.pop();                // 끝에서 꺼냄 → [1, 2, 3]\nconsole.log(a.length);  // 3\nconsole.log(a[0]);      // 1  (인덱스는 0부터)\n```\n\n## 함수, 객체, JSON\n```javascript\nfunction add(x, y) { return x + y; }\nconst add2 = (x, y) => x + y;          // 화살표 함수\n\nconst user = { name: \"Kim\", age: 20 }; // 객체 리터럴\nconsole.log(user.name);                // Kim\n\nconst s = JSON.stringify(user);        // 객체 → JSON 문자열 {\"name\":\"Kim\",\"age\":20}\nconst o = JSON.parse(s);               // JSON 문자열 → 객체\n```\n\nJSON(JavaScript Object Notation)은 데이터를 주고받는 텍스트 형식이며, 이름을 반드시 **큰따옴표**로 감싼다.\n\n## DOM 다루기\nDOM(Document Object Model)은 브라우저가 HTML 문서를 객체의 트리로 만든 것이다. JavaScript는 DOM을 통해 화면을 바꾼다.\n\n| 코드 | 기능 |\n|---|---|\n| `document.getElementById(\"msg\")` | id가 msg인 요소를 찾는다 (#을 붙이지 않는다) |\n| `document.querySelector(\"#msg\")` | CSS 선택자에 맞는 **첫 번째** 요소를 찾는다 |\n| `document.querySelectorAll(\"li\")` | 선택자에 맞는 요소를 모두 찾는다 |\n| `요소.innerHTML` | 요소 안의 HTML 내용을 읽거나 바꾼다 |\n| `요소.value` | 입력란의 값을 읽거나 바꾼다 |\n\n## 이벤트\n```html\n<button id=\"btn\">확인</button>\n<script>\n  const btn = document.getElementById(\"btn\");\n  btn.addEventListener(\"click\", () => {\n    alert(\"눌렀습니다\");\n  });\n</script>\n```\n\n태그에 `onclick=\"함수()\"`로 적는 방법도 있다. `addEventListener`는 이벤트 이름에 on을 붙이지 않고(`click`), 한 요소에 같은 이벤트의 처리 함수를 여러 개 등록할 수 있다.\n\n> 사용자가 입력한 글을 그대로 `innerHTML`에 넣으면 그 안의 HTML이 그대로 해석되어 악성 코드가 실행될 수 있다. 글자만 넣을 때는 `textContent`를 쓴다.",
   "keyPoints": [
    "let과 const는 블록 범위이며, const는 다시 대입할 수 없지만 배열·객체의 내용은 바꿀 수 있다.",
    "==는 자료형을 변환해 비교하고 ===는 자료형까지 비교한다.",
    "문자열과 +를 쓰면 연결되고, -는 숫자로 바꾸어 계산한다. \"5\" + 3은 \"53\", \"5\" - 3은 2다.",
    "typeof null과 typeof 배열의 결과는 \"object\"다.",
    "getElementById에는 #을 붙이지 않고, querySelector에는 CSS 선택자를 쓴다.",
    "JSON.stringify는 객체를 문자열로, JSON.parse는 문자열을 객체로 바꾼다."
   ],
   "sources": [
    {
     "title": "MDN - Equality comparisons and sameness",
     "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness"
    },
    {
     "title": "MDN - typeof",
     "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof"
    },
    {
     "title": "MDN - Document: getElementById()",
     "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById"
    }
   ]
  },
  {
   "id": "nw3-u01-c01",
   "summary": "데이터베이스는 여러 사람이 함께 쓰도록 통합해 저장한 운영 데이터의 모음이고, DBMS는 이를 관리하는 소프트웨어다. 데이터베이스의 정의와 특징, DBMS의 필수 기능, 데이터베이스 유형과 대표 제품, 데이터 독립성을 묻는다.",
   "body": "## 데이터베이스의 정의\n| 정의 | 뜻 |\n|---|---|\n| 통합된 데이터(Integrated Data) | 중복을 최소화해 모은 데이터 |\n| 저장된 데이터(Stored Data) | 컴퓨터가 접근할 수 있는 저장 매체에 저장한 데이터 |\n| 운영 데이터(Operational Data) | 조직의 고유한 업무를 수행하는 데 꼭 필요한 데이터 |\n| 공용 데이터(Shared Data) | 여러 사용자와 응용 프로그램이 함께 쓰는 데이터 |\n\n## 데이터베이스의 특징\n| 특징 | 뜻 |\n|---|---|\n| 실시간 접근성(Real-Time Accessibility) | 사용자의 질의에 바로 처리해 응답한다 |\n| 계속적인 변화(Continuous Evolution) | 삽입·삭제·갱신으로 항상 최신 데이터를 유지한다 |\n| 동시 공용(Concurrent Sharing) | 여러 사용자가 같은 데이터를 동시에 이용한다 |\n| 내용에 의한 참조(Content Reference) | 저장 위치나 주소가 아니라 **데이터의 내용(값)**으로 찾는다 |\n\n## 파일 시스템의 문제와 DBMS의 등장\n응용 프로그램마다 자기 파일을 따로 두던 방식에는 두 가지 문제가 있었다.\n\n- **데이터 종속성**: 파일의 저장 구조나 접근 방법을 바꾸면 그 파일을 쓰는 프로그램도 고쳐야 한다.\n- **데이터 중복성**: 같은 데이터가 여러 파일에 저장되어 저장 공간이 낭비되고, 일부만 고치면 값이 서로 달라진다(일관성 문제).\n\nDBMS(Database Management System)는 응용 프로그램과 데이터 사이에서 데이터베이스를 정의하고 관리해 이 문제를 줄이는 소프트웨어다.\n\n## DBMS의 필수 기능\n| 기능 | 내용 | 관련 언어 |\n|---|---|---|\n| 정의 기능(Definition) | 데이터의 구조, 자료형, 제약조건을 정의한다 | DDL (CREATE 등) |\n| 조작 기능(Manipulation) | 데이터를 검색·삽입·갱신·삭제한다 | DML (SELECT 등) |\n| 제어 기능(Control) | 무결성 유지, 보안과 권한 검사, 병행 제어를 한다 | DCL (GRANT 등) |\n\n### DBMS의 장단점\n| 장점 | 단점 |\n|---|---|\n| 데이터 중복을 줄이고 일관성을 유지한다 | 도입·운영 비용이 많이 든다 |\n| 데이터를 함께 쓰고 표준화할 수 있다 | 시스템이 복잡하고 전문가가 필요하다 |\n| 무결성과 보안을 유지한다 | 백업과 회복이 복잡하다 |\n| 데이터 독립성을 얻는다 | 장애가 나면 전체 업무에 영향을 준다 |\n\n## 데이터베이스의 유형\n| 유형 | 구조 | 대표 제품 |\n|---|---|---|\n| 계층형 | 트리 구조. 부모-자식의 1:N 관계이며 자식은 부모를 하나만 가진다 | IMS |\n| 네트워크형(망형) | 그래프 구조. 한 레코드가 여러 부모(오너)를 가질 수 있다 | IDMS |\n| 관계형 | 행과 열로 된 표(릴레이션). 키로 표를 연결하고 SQL을 쓴다 | Oracle, MySQL, SQL Server |\n| 객체지향형 | 데이터를 객체로 저장한다. 상속, 캡슐화를 지원한다 | Objectivity/DB |\n| 객체관계형 | 관계형에 객체 개념(사용자 정의 타입 등)을 더했다 | PostgreSQL |\n\n계층형과 네트워크형은 데이터의 연결 경로를 따라가며 찾고, 관계형은 값으로 표를 연결한다.\n\n### NoSQL\nNoSQL은 고정된 표 구조에 얽매이지 않고 많은 데이터를 여러 서버에 나누어 저장하기 쉽게 만든 데이터베이스다.\n\n| 유형 | 저장 방식 | 대표 제품 |\n|---|---|---|\n| 키-값(Key-Value) | 키 하나에 값 하나를 짝지어 저장한다. 캐시, 세션에 알맞다 | Redis, DynamoDB |\n| 문서(Document) | JSON과 비슷한 문서로 저장한다 | MongoDB, Couchbase |\n| 칼럼(Wide-Column) | 행마다 칼럼 구성이 다를 수 있다 | Cassandra, HBase |\n| 그래프(Graph) | 노드와 간선으로 관계를 저장한다. 친구 관계, 추천에 알맞다 | Neo4j |\n\n## 데이터 독립성\n| 구분 | 뜻 | 예 |\n|---|---|---|\n| 논리적 독립성 | 데이터베이스의 논리적 구조가 바뀌어도 응용 프로그램은 영향을 받지 않는다 | 테이블에 칼럼을 추가해도 기존 프로그램을 고치지 않는다 |\n| 물리적 독립성 | 저장 구조가 바뀌어도 논리적 구조와 응용 프로그램은 영향을 받지 않는다 | 데이터 파일을 다른 디스크로 옮기거나 인덱스를 추가한다 |\n\n> 바뀌는 것이 '테이블의 논리적 구조'면 논리적 독립성, '디스크·파일·인덱스'면 물리적 독립성이다.",
   "keyPoints": [
    "데이터베이스는 통합된·저장된·운영·공용 데이터의 모음이다.",
    "데이터베이스의 특징은 실시간 접근성, 계속적인 변화, 동시 공용, 내용에 의한 참조다.",
    "파일 시스템의 문제는 데이터 종속성과 중복성이며, 이를 줄이려고 DBMS가 등장했다.",
    "DBMS의 필수 기능은 정의, 조작, 제어이며, 무결성·보안·병행 제어는 제어 기능이다.",
    "계층형은 트리, 네트워크형은 그래프, 관계형은 표 구조다.",
    "논리적 구조가 바뀌면 논리적 독립성, 저장 구조가 바뀌면 물리적 독립성이다."
   ],
   "sources": [
    {
     "title": "IT위키 - 데이터베이스",
     "url": "https://itwiki.kr/w/DB"
    },
    {
     "title": "IT위키 - DBMS",
     "url": "https://itwiki.kr/w/DBMS"
    },
    {
     "title": "MongoDB - NoSQL Databases Explained",
     "url": "https://www.mongodb.com/resources/basics/databases/nosql-explained"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "nw1-u01-c02-q1",
   "conceptId": "nw1-u01-c02",
   "type": "mc",
   "stem": "같은 일을 하는 Windows 명령과 UNIX/Linux 명령을 짝지은 것으로 옳지 않은 것은?",
   "choices": [
    "dir – ls",
    "type – cat",
    "ren – rm",
    "tasklist – ps"
   ],
   "answer": 2,
   "explanation": "ren은 파일 이름을 바꾸는 명령이므로 mv와 짝이다. rm은 파일을 삭제하는 명령이라 Windows의 del과 짝이다. dir와 ls는 목록 보기, type과 cat은 내용 출력, tasklist와 ps는 프로세스 목록 보기다.",
   "difficulty": 1
  },
  {
   "id": "nw1-u01-c02-q2",
   "conceptId": "nw1-u01-c02",
   "type": "mc",
   "stem": "권한이 rw-r--r-- 인 파일 run.sh에 다음 명령을 실행했다. 실행 후의 권한을 8진수로 나타낸 것은?",
   "code": "chmod u+x,g+w,o-r run.sh",
   "choices": [
    "764",
    "760",
    "750",
    "660"
   ],
   "answer": 1,
   "explanation": "처음 권한은 644다. u+x로 소유자는 6+1=7, g+w로 그룹은 4+2=6, o-r로 기타는 4-4=0이 되어 760(rwxrw----)이다. 764는 o-r을 빠뜨린 값이고, 660은 u+x를 빠뜨린 값이다.",
   "difficulty": 3
  },
  {
   "id": "nw1-u01-c02-q3",
   "conceptId": "nw1-u01-c02",
   "type": "mc",
   "stem": "UNIX/Linux에서 다음 명령을 차례로 실행했을 때 마지막 명령이 출력하는 내용은?",
   "code": "echo A >  e.txt\necho B >> e.txt\necho C >  e.txt\necho D >> e.txt\ncat e.txt",
   "choices": [
    "A, B, C, D가 한 줄에 하나씩",
    "D",
    "B, D가 한 줄에 하나씩",
    "C, D가 한 줄에 하나씩"
   ],
   "answer": 3,
   "explanation": ">는 기존 내용을 지우고 새로 쓰므로 세 번째 명령에서 A와 B가 사라지고 C만 남는다. 이어서 >>가 끝에 D를 덧붙여 C와 D가 출력된다. 네 줄이 모두 나오려면 세 번째 명령도 >>여야 한다.",
   "difficulty": 2
  },
  {
   "id": "nw1-u01-c02-q4",
   "conceptId": "nw1-u01-c02",
   "type": "mc",
   "stem": "현재 작업 디렉터리가 /home/kim/docs 일 때 다음 명령을 차례로 실행하면 출력되는 경로는?",
   "code": "cd ../img\npwd",
   "choices": [
    "/home/kim/img",
    "/home/kim/docs/img",
    "/home/img",
    "/img"
   ],
   "answer": 0,
   "explanation": "..은 상위 디렉터리이므로 /home/kim/docs에서 한 단계 올라간 /home/kim 아래의 img로 이동한다. pwd는 현재 작업 디렉터리의 절대 경로를 출력한다. /home/kim/docs/img는 cd img를 실행했을 때의 위치다.",
   "difficulty": 1
  },
  {
   "id": "nw1-u01-c02-q5",
   "conceptId": "nw1-u01-c02",
   "type": "mc",
   "stem": "Windows 명령 프롬프트에서 응답이 없는 프로그램의 프로세스 번호(PID)가 4820임을 확인했다. 이 프로세스를 강제로 종료하는 명령은?",
   "choices": [
    "tasklist /pid 4820 /f",
    "attrib -r 4820",
    "taskkill /pid 4820 /f",
    "del /pid 4820"
   ],
   "answer": 2,
   "explanation": "taskkill은 프로세스를 종료하는 명령이며 /pid로 번호를 지정하고 /f로 강제 종료한다. tasklist는 프로세스 목록을 보여 줄 뿐 종료하지 않는다. attrib는 파일 속성을 다루고 del은 파일을 삭제한다.",
   "difficulty": 2
  },
  {
   "id": "nw1-u01-c02-q6",
   "conceptId": "nw1-u01-c02",
   "type": "short",
   "stem": "UNIX/Linux에서 파일의 권한을 rwxr-x--- 로 만들려고 한다. 빈칸에 들어갈 세 자리 8진수를 쓰시오.",
   "code": "chmod (     ) deploy.sh",
   "answers": [
    [
     "750",
     "0750"
    ]
   ],
   "explanation": "소유자 rwx는 4+2+1=7, 그룹 r-x는 4+1=5, 기타 ---는 0이므로 750이다. 소유자·그룹·기타 순서로 적는다.",
   "difficulty": 2
  },
  {
   "id": "nw1-u01-c16-q1",
   "conceptId": "nw1-u01-c16",
   "type": "mc",
   "stem": "JDK, JRE, JVM에 대한 설명으로 옳은 것은?",
   "choices": [
    "JVM은 JDK를 포함하며 소스 코드를 바이트코드로 컴파일한다",
    "JDK는 JRE에 컴파일러 등 개발 도구를 더한 것이다",
    "JRE만 설치하면 javac로 소스 코드를 컴파일할 수 있다",
    "JRE는 JVM 없이 기본 클래스 라이브러리로만 구성된다"
   ],
   "answer": 1,
   "explanation": "JDK는 실행 환경(JRE)에 javac 같은 개발 도구를 더한 것이다. 포함 관계는 JDK ⊃ JRE ⊃ JVM이다. JVM은 바이트코드를 실행하고, 컴파일은 JDK에 들어 있는 javac가 맡는다. JRE는 JVM과 기본 클래스 라이브러리로 이루어진다.",
   "difficulty": 1
  },
  {
   "id": "nw1-u01-c16-q2",
   "conceptId": "nw1-u01-c16",
   "type": "mc",
   "stem": "JDK를 설치한 뒤 명령 프롬프트에서 javac를 실행했더니 명령을 찾을 수 없다는 메시지가 나왔다. JDK 폴더 안에는 javac 실행 파일이 있다. 가장 먼저 할 조치로 적절한 것은?",
   "choices": [
    "소스 파일의 확장자를 .class로 바꾼다",
    "프로젝트에 가상 환경(venv)을 만든다",
    "pom.xml에 javac 의존성을 추가한다",
    "PATH 환경변수에 JDK의 bin 디렉터리를 추가한다"
   ],
   "answer": 3,
   "explanation": "PATH는 명령을 입력했을 때 실행 파일을 찾아볼 디렉터리 목록이다. 실행 파일이 있는데도 찾지 못하면 그 파일이 든 bin 디렉터리가 PATH에 없는 것이다. venv는 Python 패키지를 분리하는 기능이고, pom.xml은 Maven이 라이브러리를 관리하는 파일이다.",
   "difficulty": 2
  },
  {
   "id": "nw1-u01-c16-q3",
   "conceptId": "nw1-u01-c16",
   "type": "mc",
   "stem": "패키지 관리자와 주로 관리하는 대상을 짝지은 것으로 옳지 않은 것은?",
   "choices": [
    "apt – Fedora·RHEL 계열 Linux의 프로그램",
    "npm – JavaScript(Node.js) 패키지",
    "pip – Python 패키지",
    "Gradle – Java 프로젝트의 의존성"
   ],
   "answer": 0,
   "explanation": "apt는 Debian·Ubuntu 계열 Linux에서 쓰는 패키지 관리자다. Fedora·RHEL 계열에서는 dnf를 쓴다. npm, pip, Gradle의 짝은 바르다.",
   "difficulty": 2
  },
  {
   "id": "nw1-u01-c16-q4",
   "conceptId": "nw1-u01-c16",
   "type": "mc",
   "stem": "팀원 모두가 Python 패키지 requests의 2.31.0 버전을 똑같이 설치하도록 하려고 한다. 이에 맞는 명령은?",
   "choices": [
    "pip freeze requests 2.31.0",
    "pip install requests",
    "pip install requests==2.31.0",
    "python --version requests==2.31.0"
   ],
   "answer": 2,
   "explanation": "pip은 패키지 이름 뒤에 ==와 버전을 붙이면 그 버전을 설치한다. 버전을 적지 않으면 설치하는 시점에 따라 다른 버전이 들어올 수 있다. pip freeze는 이미 설치된 패키지와 버전을 출력하는 명령이다.",
   "difficulty": 2
  },
  {
   "id": "nw1-u01-c16-q5",
   "conceptId": "nw1-u01-c16",
   "type": "short",
   "stem": "Python에서 프로젝트별로 패키지를 따로 설치하는 가상 환경을 .venv 폴더에 만들려고 한다. 빈칸에 들어갈 표준 모듈 이름을 쓰시오.",
   "code": "python -m (      ) .venv",
   "answers": [
    [
     "venv"
    ]
   ],
   "explanation": "python -m venv 폴더이름 으로 가상 환경을 만든다. 가상 환경을 켠 뒤 설치한 패키지는 그 환경 안에만 들어가므로 다른 프로젝트와 버전이 충돌하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "nw1-u03-c02-q1",
   "conceptId": "nw1-u03-c02",
   "type": "mc",
   "stem": "테스트와 디버깅에 대한 설명으로 옳은 것은?",
   "choices": [
    "디버깅은 결함이 있는지 알아내는 작업이고, 테스트는 결함을 고치는 작업이다",
    "테스트는 디버깅이 끝난 뒤에 처음 시작하는 작업이다",
    "디버깅은 결함의 원인 위치를 찾아 수정하는 작업이다",
    "디버깅으로 수정한 뒤에는 다시 테스트할 필요가 없다"
   ],
   "answer": 2,
   "explanation": "테스트는 결함이 있음을 발견하는 작업이고, 디버깅은 그 원인을 찾아 고치는 작업이다. 보통 테스트에서 실패가 나온 뒤 디버깅을 하며, 수정한 뒤에는 결함이 없어졌는지와 다른 기능에 영향이 없는지 다시 테스트한다.",
   "difficulty": 1
  },
  {
   "id": "nw1-u03-c02-q2",
   "conceptId": "nw1-u03-c02",
   "type": "short",
   "stem": "두 수의 평균을 구하려고 다음처럼 작성했더니 컴파일도 되고 끝까지 실행되었지만 4와 6의 평균이 7로 나왔다. 이 오류의 종류를 쓰시오. (구문, 실행 시간, 논리 중에서)",
   "code": "avg = a + b / 2;",
   "answers": [
    [
     "논리 오류",
     "논리",
     "논리적 오류",
     "logic error",
     "logical error",
     "logic"
    ]
   ],
   "explanation": "곱셈·나눗셈이 덧셈보다 먼저 계산되므로 4 + 6 / 2 = 4 + 3 = 7이 된다. 문법에 어긋나지 않고 실행도 끝나지만 결과가 틀리므로 논리 오류다. (a + b) / 2로 고쳐야 한다.",
   "difficulty": 1
  },
  {
   "id": "nw1-u03-c02-q3",
   "conceptId": "nw1-u03-c02",
   "type": "mc",
   "stem": "디버거로 다음 코드의 2행에서 멈춰 있다. calc 함수는 이미 검증되어 내부를 볼 필요가 없다. calc 안으로 들어가지 않고 2행을 실행한 뒤 3행에서 멈추게 하는 기능은?",
   "code": "1  n = 10\n2  r = calc(n)\n3  print(r)",
   "choices": [
    "Step Over",
    "Step Into",
    "Step Out",
    "Watch"
   ],
   "answer": 0,
   "explanation": "Step Over는 현재 줄을 실행하되 호출하는 함수 안으로 들어가지 않고 다음 줄에서 멈춘다. Step Into는 calc 함수 안으로 들어간다. Step Out은 현재 함수의 나머지를 실행하고 호출한 곳으로 돌아간다. Watch는 변수나 식의 값을 지켜보는 기능이다.",
   "difficulty": 2
  },
  {
   "id": "nw1-u03-c02-q4",
   "conceptId": "nw1-u03-c02",
   "type": "mc",
   "stem": "오류가 겉으로 나타난 지점에서 출발해 실행 경로를 거꾸로 따라가며 원인을 찾는 디버깅 기법은?",
   "choices": [
    "맹목적 강요(Brute Force)",
    "원인 제거(Cause Elimination)",
    "회귀 테스트(Regression Test)",
    "역추적(Backtracking)"
   ],
   "answer": 3,
   "explanation": "역추적은 오류가 나타난 곳에서 실행 경로를 거슬러 올라가는 기법으로, 경로가 적은 작은 프로그램에 알맞다. 맹목적 강요는 덤프나 출력문을 모두 뒤지는 방법이고, 원인 제거는 가설을 세워 후보를 지워 나가는 방법이다. 회귀 테스트는 수정이 다른 기능에 영향을 주지 않았는지 확인하는 테스트다.",
   "difficulty": 2
  },
  {
   "id": "nw1-u03-c02-q5",
   "conceptId": "nw1-u03-c02",
   "type": "mc",
   "stem": "다음 Python 코드의 3행에 중단점을 걸고 디버거로 실행했다. 세 번째로 중단점에서 멈췄을 때 i와 total의 값은?",
   "code": "1  total = 0\n2  for i in range(1, 5):\n3      total = total + i\n4  print(total)",
   "choices": [
    "i = 3, total = 6",
    "i = 3, total = 3",
    "i = 2, total = 3",
    "i = 4, total = 6"
   ],
   "answer": 1,
   "explanation": "중단점에서 멈춘 줄은 아직 실행되지 않은 상태다. 세 번째로 멈췄을 때 i는 3이지만 total에는 앞의 두 번에서 더한 1 + 2 = 3만 들어 있다. total이 6이 되는 것은 이 줄을 실행한 뒤다.",
   "difficulty": 3
  },
  {
   "id": "nw1-u03-c10-q1",
   "conceptId": "nw1-u03-c10",
   "type": "mc",
   "stem": "다음 UI 평가 기법 중 실제 사용자를 모집하지 않고 전문가가 미리 정한 사용성 원칙에 비추어 문제를 찾는 것은?",
   "choices": [
    "사용성 테스트",
    "포커스 그룹",
    "카드 소팅",
    "휴리스틱 평가"
   ],
   "answer": 3,
   "explanation": "휴리스틱 평가는 여러 명의 전문가가 사용성 원칙을 기준으로 화면을 점검하는 전문가 평가다. 사용성 테스트는 사용자에게 과업을 주고 관찰하며, 포커스 그룹은 사용자들의 토론을, 카드 소팅은 사용자의 분류 결과를 이용한다.",
   "difficulty": 1
  },
  {
   "id": "nw1-u03-c10-q2",
   "conceptId": "nw1-u03-c10",
   "type": "mc",
   "stem": "사용자가 메일을 잘못 삭제했을 때 바로 되돌릴 수 있는 \"실행 취소\" 버튼을 제공했다. 닐슨의 10가지 사용성 원칙 중 이와 가장 관계 깊은 것은?",
   "choices": [
    "시스템 상태의 가시성",
    "사용자 제어와 자유",
    "시스템과 현실 세계의 일치",
    "심미적이고 간결한 디자인"
   ],
   "answer": 1,
   "explanation": "실수한 사용자가 원하지 않는 상태에서 쉽게 빠져나오게 하는 것은 사용자 제어와 자유 원칙이며, 실행 취소와 취소 버튼이 대표적인 예다. 시스템 상태의 가시성은 진행률처럼 현재 상태를 알리는 것, 현실 세계와의 일치는 익숙한 말을 쓰는 것이다.",
   "difficulty": 2
  },
  {
   "id": "nw1-u03-c10-q3",
   "conceptId": "nw1-u03-c10",
   "type": "mc",
   "stem": "쇼핑몰의 상품 메뉴를 새로 짜려고 한다. 상품 이름이 적힌 카드를 사용자에게 주고 비슷하다고 생각하는 것끼리 묶고 묶음의 이름을 붙이게 했다. 이 기법은?",
   "choices": [
    "카드 소팅",
    "A/B 테스트",
    "선호도 평가",
    "휴리스틱 평가"
   ],
   "answer": 0,
   "explanation": "사용자가 항목 카드를 직접 묶게 해 메뉴와 정보의 구조를 정하는 기법은 카드 소팅이다. A/B 테스트는 두 가지 안을 지표로 비교하고, 선호도 평가는 선호에 영향을 주는 속성을 파악하며, 휴리스틱 평가는 전문가가 원칙으로 점검한다.",
   "difficulty": 1
  },
  {
   "id": "nw1-u03-c10-q4",
   "conceptId": "nw1-u03-c10",
   "type": "mc",
   "stem": "A/B 테스트에 대한 설명으로 옳은 것은?",
   "choices": [
    "전문가 여러 명이 사용성 원칙 목록으로 화면을 점검한다",
    "진행자가 여러 사람을 한자리에 모아 자유롭게 토론하게 한다",
    "두 가지 안을 사용자 집단에 나누어 보여 주고 전환율 같은 지표로 비교한다",
    "종이에 그린 화면을 넘겨 가며 전체 흐름을 확인한다"
   ],
   "answer": 2,
   "explanation": "A/B 테스트는 두 가지 안을 서로 다른 사용자 집단에 보여 주고 클릭률이나 전환율 같은 지표로 나은 안을 고르는 기법이다. 전문가가 사용성 원칙으로 점검하는 것은 휴리스틱 평가, 여러 사람을 모아 토론하게 하는 것은 포커스 그룹, 종이에 그린 화면을 쓰는 것은 페이퍼 프로토타입 평가다.",
   "difficulty": 2
  },
  {
   "id": "nw1-u03-c10-q5",
   "conceptId": "nw1-u03-c10",
   "type": "mc",
   "stem": "사용성 테스트에서 얻은 자료 중 정량 자료에 해당하는 것은?",
   "choices": [
    "참가자가 결제 화면에서 망설인 이유를 말한 내용",
    "포커스 그룹 토론에서 나온 불만 사항",
    "참가자별 회원가입 과업의 수행 시간",
    "관찰자가 적은 참가자의 표정과 행동"
   ],
   "answer": 2,
   "explanation": "정량 자료는 수행 시간, 성공률, 오류 횟수처럼 숫자로 측정한 것이다. 망설인 이유, 토론에서 나온 의견, 행동을 적은 관찰 기록은 정성 자료로, 문제의 원인을 이해하는 데 쓴다.",
   "difficulty": 2
  },
  {
   "id": "nw1-u03-c10-q6",
   "conceptId": "nw1-u03-c10",
   "type": "short",
   "stem": "다음 설명에 해당하는 UI 평가 기법의 이름을 쓰시오.",
   "code": "- 화면을 종이에 그려 사용자에게 보여 주고 흐름을 시험한다.\n- 실제로 동작하는 화면을 만들기 전에 빠르고 싸게 고칠 수 있다.\n- 설계 초기 단계에 알맞다.",
   "answers": [
    [
     "페이퍼 프로토타입",
     "페이퍼 프로토타입 평가",
     "페이퍼 프로토타이핑",
     "종이 프로토타입",
     "종이 프로토타입 평가",
     "종이 프로토타이핑",
     "페이퍼 프로토타입 테스트",
     "paper prototype",
     "paper prototyping",
     "페이퍼 프로토타입(paper prototype)"
    ]
   ],
   "explanation": "종이에 그린 화면으로 시험하는 기법은 페이퍼 프로토타입이다. 만드는 비용이 적고 바로 고칠 수 있어 설계 초기에 알맞다.",
   "difficulty": 2
  },
  {
   "id": "nw1-u03-c13-q1",
   "conceptId": "nw1-u03-c13",
   "type": "mc",
   "stem": "애플리케이션의 빌드와 배포 절차를 순서대로 나열한 것은?",
   "choices": [
    "컴파일 → 소스 체크아웃 → 패키징 → 테스트 → 배포",
    "소스 체크아웃 → 패키징 → 컴파일 → 배포 → 테스트",
    "소스 체크아웃 → 컴파일 → 테스트 → 패키징 → 배포",
    "테스트 → 소스 체크아웃 → 컴파일 → 배포 → 패키징"
   ],
   "answer": 2,
   "explanation": "저장소에서 소스를 가져와(체크아웃) 컴파일하고, 테스트를 통과하면 실행에 필요한 파일을 묶어(패키징) 대상 환경에 배포한다. 소스가 있어야 컴파일할 수 있고, 컴파일된 결과가 있어야 묶을 수 있다.",
   "difficulty": 1
  },
  {
   "id": "nw1-u03-c13-q2",
   "conceptId": "nw1-u03-c13",
   "type": "mc",
   "stem": "다음 설명에 해당하는 배포 방식은?",
   "code": "- 같은 구성의 운영 환경을 두 벌 준비한다.\n- 쉬고 있는 쪽에 새 버전을 올려 시험한다.\n- 이상이 없으면 트래픽을 새 버전 쪽으로 한 번에 전환한다.",
   "choices": [
    "블루-그린 배포",
    "카나리 배포",
    "롤링 배포",
    "지속적 제공"
   ],
   "answer": 0,
   "explanation": "같은 환경을 두 벌 두고 트래픽을 한 번에 전환하는 방식은 블루-그린 배포다. 이전 환경이 그대로 남아 있어 되돌리기가 빠르지만 자원이 많이 든다. 카나리는 일부 사용자부터 비율을 늘리고, 롤링은 서버를 차례로 바꾼다.",
   "difficulty": 2
  },
  {
   "id": "nw1-u03-c13-q3",
   "conceptId": "nw1-u03-c13",
   "type": "mc",
   "stem": "새 버전을 전체 사용자의 5%에게만 먼저 제공하고, 오류율에 이상이 없으면 20%, 50%, 100%로 늘려 가는 배포 방식은?",
   "choices": [
    "롤백",
    "블루-그린 배포",
    "지속적 통합",
    "카나리 배포"
   ],
   "answer": 3,
   "explanation": "일부 사용자에게 먼저 적용해 위험을 줄이고 비율을 점차 늘리는 방식은 카나리 배포다. 블루-그린은 두 환경 사이에서 트래픽을 한 번에 전환한다. 롤백은 이전 버전으로 되돌리는 것이고, 지속적 통합은 변경을 자주 합쳐 자동으로 빌드·테스트하는 것이다.",
   "difficulty": 1
  },
  {
   "id": "nw1-u03-c13-q4",
   "conceptId": "nw1-u03-c13",
   "type": "mc",
   "stem": "롤링 배포에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "여러 서버를 몇 대씩 차례로 새 버전으로 바꾼다",
    "운영 환경과 똑같은 환경을 한 벌 더 갖추어야만 할 수 있다",
    "배포하는 동안 구버전과 신버전이 함께 서비스될 수 있다",
    "서비스를 멈추지 않고 새 버전으로 바꿀 수 있다"
   ],
   "answer": 1,
   "explanation": "운영 환경을 두 벌 갖추어야 하는 것은 블루-그린 배포다. 롤링 배포는 기존 서버를 몇 대씩 차례로 바꾸므로 자원이 적게 들고 서비스를 멈추지 않지만, 배포 중에는 두 버전이 함께 서비스된다.",
   "difficulty": 2
  },
  {
   "id": "nw1-u03-c13-q5",
   "conceptId": "nw1-u03-c13",
   "type": "short",
   "stem": "새 버전을 배포한 뒤 심각한 오류가 발견되어 직전의 정상 버전으로 되돌렸다. 이처럼 이전 버전으로 되돌리는 작업을 무엇이라고 하는지 쓰시오.",
   "answers": [
    [
     "롤백",
     "rollback",
     "roll back",
     "롤백(rollback)"
    ]
   ],
   "explanation": "배포한 버전에 문제가 있을 때 이전의 정상 버전으로 되돌리는 것을 롤백이라고 한다. 이를 위해 이전 빌드 결과물과 배포 이력을 보관한다.",
   "difficulty": 1
  },
  {
   "id": "nw2-u01-c10-q1",
   "conceptId": "nw2-u01-c10",
   "type": "mc",
   "stem": "이미 내용이 있는 log.txt의 내용을 그대로 두고 파일 끝에 새 기록을 덧붙이려고 한다. C 언어의 fopen에 사용할 모드는?",
   "choices": [
    "\"r\"",
    "\"w\"",
    "\"w+\"",
    "\"a\""
   ],
   "answer": 3,
   "explanation": "a(append)는 기존 내용을 유지하고 파일 끝에 덧붙인다. w와 w+는 파일을 여는 순간 기존 내용을 지운다. r은 읽기 전용이라 쓸 수 없다.",
   "difficulty": 1
  },
  {
   "id": "nw2-u01-c10-q2",
   "conceptId": "nw2-u01-c10",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과는? (파일은 모두 정상적으로 열린다고 가정한다)",
   "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *fp;\n    char buf[20];\n    int n = 0;\n    fp = fopen(\"a.txt\", \"w\");\n    fputs(\"one\\ntwo\\n\", fp);\n    fclose(fp);\n    fp = fopen(\"a.txt\", \"a\");\n    fputs(\"three\\n\", fp);\n    fclose(fp);\n    fp = fopen(\"a.txt\", \"r\");\n    while (fgets(buf, sizeof(buf), fp) != NULL)\n        n++;\n    fclose(fp);\n    printf(\"%d\", n);\n    return 0;\n}",
   "choices": [
    "1",
    "2",
    "3",
    "4"
   ],
   "answer": 2,
   "explanation": "w 모드로 one과 two 두 줄을 쓴 뒤 a 모드로 three를 덧붙였으므로 파일은 세 줄이다. fgets는 한 줄씩 읽고 더 읽을 것이 없으면 NULL을 돌려주므로 n은 3이 된다. 두 번째 fopen이 \"w\"였다면 앞의 두 줄이 지워져 1이 된다.",
   "difficulty": 2
  },
  {
   "id": "nw2-u01-c10-q3",
   "conceptId": "nw2-u01-c10",
   "type": "mc",
   "stem": "C 언어에서 fopen(\"data.txt\", \"r\")를 실행했는데 data.txt가 존재하지 않는다. 결과로 옳은 것은?",
   "choices": [
    "NULL을 돌려준다",
    "빈 파일을 새로 만들고 그 포인터를 돌려준다",
    "EOF를 돌려준다",
    "컴파일 오류가 발생한다"
   ],
   "answer": 0,
   "explanation": "r 모드는 파일이 이미 있어야 하며, 열지 못하면 fopen은 NULL을 돌려준다. 그래서 연 직후에 NULL인지 검사한다. 파일이 없을 때 새로 만드는 것은 w와 a 모드다. EOF는 fgetc 등이 파일 끝에서 돌려주는 값이다.",
   "difficulty": 1
  },
  {
   "id": "nw2-u01-c10-q4",
   "conceptId": "nw2-u01-c10",
   "type": "mc",
   "stem": "in.txt에는 A와 B가 한 줄에 하나씩, 두 줄이 저장되어 있다. 다음 Java 프로그램의 출력 결과는?",
   "code": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        try (BufferedReader br = new BufferedReader(new FileReader(\"in.txt\"))) {\n            String line;\n            while ((line = br.readLine()) != null) {\n                System.out.print(line + \"-\");\n            }\n        }\n    }\n}",
   "choices": [
    "A-B-null-",
    "A-B-",
    "A-B",
    "AB-"
   ],
   "answer": 1,
   "explanation": "readLine()은 줄바꿈 문자를 뺀 한 줄을 돌려주므로 A와 B 뒤에 각각 -가 붙어 A-B-가 출력된다. 파일 끝에서는 null을 돌려주는데, 그때 반복 조건이 거짓이 되어 null은 출력되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "nw2-u01-c10-q5",
   "conceptId": "nw2-u01-c10",
   "type": "short",
   "stem": "다음 Python 프로그램의 출력 결과를 쓰시오.",
   "code": "with open(\"n.txt\", \"w\") as f:\n    f.write(\"10\\n20\\n30\\n\")\n\nwith open(\"n.txt\") as f:\n    f.readline()\n    total = sum(int(x) for x in f.readlines())\n\nprint(total)",
   "answers": [
    [
     "50"
    ]
   ],
   "explanation": "첫 줄 \"10\"은 readline()이 이미 읽었으므로 readlines()는 둘째 줄부터 남은 줄만 돌려준다. 따라서 20 + 30 = 50이다. int()는 문자열 끝의 줄바꿈을 무시하고 정수로 바꾼다.",
   "difficulty": 2
  },
  {
   "id": "nw2-u02-c05-q1",
   "conceptId": "nw2-u02-c05",
   "type": "mc",
   "stem": "프레임워크와 라이브러리의 차이에 대한 설명으로 옳은 것은?",
   "choices": [
    "라이브러리는 프로그램의 전체 구조를 정해 주고, 프레임워크는 함수만 모아 둔 것이다",
    "프레임워크는 전체 흐름을 쥐고 개발자의 코드를 호출하고, 라이브러리는 개발자의 코드가 호출한다",
    "프레임워크는 서버에서만, 라이브러리는 브라우저에서만 쓸 수 있다",
    "라이브러리를 쓰면 제어의 역전이 일어나고, 프레임워크를 쓰면 일어나지 않는다"
   ],
   "answer": 1,
   "explanation": "프레임워크는 뼈대와 흐름을 정해 두고 그 안에서 개발자의 코드를 호출한다. 이를 제어의 역전이라고 한다. 라이브러리는 개발자가 필요할 때 불러 쓰는 코드 묶음이다. 실행 위치가 서버인지 브라우저인지는 둘을 나누는 기준이 아니다.",
   "difficulty": 2
  },
  {
   "id": "nw2-u02-c05-q2",
   "conceptId": "nw2-u02-c05",
   "type": "mc",
   "stem": "다음 설명에 해당하는 것은?",
   "code": "- Facebook(현 Meta)이 만든 UI 라이브러리다.\n- 화면을 컴포넌트 단위로 나누고 JSX 문법을 쓴다.\n- 가상 DOM을 비교해 달라진 부분만 실제 화면에 반영한다.",
   "choices": [
    "Bootstrap",
    "jQuery",
    "React",
    "Apache Tomcat"
   ],
   "answer": 2,
   "explanation": "JSX와 가상 DOM을 쓰고 컴포넌트로 화면을 구성하는 라이브러리는 React다. Bootstrap은 그리드와 부품을 제공하는 CSS 중심의 프레임워크, jQuery는 DOM을 직접 조작하는 코드를 줄여 주는 라이브러리다. Apache Tomcat은 UI 도구가 아니라 웹 애플리케이션 서버다.",
   "difficulty": 1
  },
  {
   "id": "nw2-u02-c05-q3",
   "conceptId": "nw2-u02-c05",
   "type": "mc",
   "stem": "SPA(Single Page Application)에 대한 설명으로 가장 적절한 것은?",
   "choices": [
    "처음에 문서 하나를 받은 뒤, 필요한 데이터만 받아 화면 내용을 바꾼다",
    "메뉴를 누를 때마다 서버에서 새 HTML 문서 전체를 받는다",
    "JavaScript를 쓰지 않고 HTML과 CSS로만 화면을 전환한다",
    "화면이 한 개뿐이어서 다른 화면으로 이동할 수 없는 웹사이트다"
   ],
   "answer": 0,
   "explanation": "SPA는 문서를 하나만 불러온 뒤 JavaScript로 데이터를 받아 본문 내용을 바꾼다. 화면마다 새 문서를 받는 것은 전통적인 다중 페이지 방식(MPA)이다. SPA도 내용을 바꾸어 여러 화면을 보여 줄 수 있다.",
   "difficulty": 2
  },
  {
   "id": "nw2-u02-c05-q4",
   "conceptId": "nw2-u02-c05",
   "type": "short",
   "stem": "화면 너비가 768px 이하일 때만 메뉴를 숨기려고 한다. 빈칸에 들어갈 CSS 규칙 이름을 쓰시오.",
   "code": "@(        ) (max-width: 768px) {\n  .menu { display: none; }\n}",
   "answers": [
    [
     "media",
     "@media"
    ]
   ],
   "explanation": "화면 너비 같은 조건에 따라 CSS를 다르게 적용하는 규칙은 @media(미디어 쿼리)다. max-width: 768px은 너비가 768px 이하일 때 적용된다는 뜻이다.",
   "difficulty": 2
  },
  {
   "id": "nw2-u02-c06-q1",
   "conceptId": "nw2-u02-c06",
   "type": "mc",
   "stem": "다음 HTML 요소 중 기본 상태에서 새 줄을 만들지 않고 내용만큼만 너비를 차지하는 인라인 요소는?",
   "choices": [
    "div",
    "p",
    "h1",
    "span"
   ],
   "answer": 3,
   "explanation": "span은 인라인 요소로 줄을 바꾸지 않고 내용만큼만 차지한다. div, p, h1은 블록 요소로 새 줄에서 시작하고 가로 전체를 차지한다.",
   "difficulty": 1
  },
  {
   "id": "nw2-u02-c06-q2",
   "conceptId": "nw2-u02-c06",
   "type": "mc",
   "stem": "HTML form의 GET과 POST 방식에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "GET은 입력값을 URL 뒤에 붙여 보낸다",
    "POST는 입력값을 요청 본문에 담아 보낸다",
    "method 속성을 생략하면 POST로 보낸다",
    "비밀번호를 보낼 때 GET은 알맞지 않다"
   ],
   "answer": 2,
   "explanation": "method 속성을 생략하면 GET으로 보낸다. GET은 URL에 이름=값 형태로 붙어 주소창에 드러나므로 비밀번호처럼 민감한 값에는 알맞지 않다. POST는 요청 본문에 담는다.",
   "difficulty": 2
  },
  {
   "id": "nw2-u02-c06-q3",
   "conceptId": "nw2-u02-c06",
   "type": "mc",
   "stem": "다음 폼에서 아이디에 kim, 별명에 star를 입력하고 고급을 선택해 전송했다. 이때 URL 뒤에 붙는 데이터는?",
   "code": "<form action=\"/join\" method=\"get\">\n  아이디 <input type=\"text\" name=\"uid\">\n  별명   <input type=\"text\" id=\"nick\">\n  <input type=\"radio\" name=\"lv\" value=\"1\"> 초급\n  <input type=\"radio\" name=\"lv\" value=\"2\"> 고급\n  <button type=\"submit\">전송</button>\n</form>",
   "choices": [
    "?uid=kim&lv=2",
    "?uid=kim&nick=star&lv=2",
    "?uid=kim&lv=1&lv=2",
    "?text=kim&text=star&radio=2"
   ],
   "answer": 0,
   "explanation": "폼 데이터는 name 속성의 이름으로 전송된다. 별명 입력란에는 id만 있고 name이 없어 전송되지 않는다. 라디오 버튼은 name이 lv로 같아 하나만 선택되며, 고른 항목의 value인 2가 전송된다.",
   "difficulty": 3
  },
  {
   "id": "nw2-u02-c06-q4",
   "conceptId": "nw2-u02-c06",
   "type": "mc",
   "stem": "웹 페이지에서 사이트의 주요 이동 메뉴를 감싸는 데 가장 알맞은 시맨틱 태그는?",
   "choices": [
    "<article>",
    "<nav>",
    "<footer>",
    "<span>"
   ],
   "answer": 1,
   "explanation": "nav는 주요 이동 메뉴(내비게이션)를 나타내는 시맨틱 태그다. article은 따로 떼어도 완결되는 내용, footer는 꼬리말을 나타낸다. span은 의미 없이 글자를 묶는 인라인 태그다.",
   "difficulty": 1
  },
  {
   "id": "nw2-u02-c06-q5",
   "conceptId": "nw2-u02-c06",
   "type": "short",
   "stem": "이미지를 볼 수 없는 사용자를 위해 대체 텍스트를 넣으려고 한다. 빈칸에 들어갈 속성 이름을 쓰시오.",
   "code": "<img src=\"logo.png\" (      )=\"회사 로고\">",
   "answers": [
    [
     "alt"
    ]
   ],
   "explanation": "alt 속성의 글은 이미지를 불러오지 못했을 때 대신 표시되고, 화면 낭독기가 읽어 준다. src는 이미지 파일의 경로를 적는 속성이다.",
   "difficulty": 1
  },
  {
   "id": "nw2-u02-c07-q1",
   "conceptId": "nw2-u02-c07",
   "type": "mc",
   "stem": "다음 HTML과 CSS가 적용되었을 때 글자의 색은?",
   "code": "<style>\n  p  { color: green; }\n  .c { color: red !important; }\n  #t { color: blue; }\n</style>\n<p id=\"t\" class=\"c\" style=\"color: black\">안내</p>",
   "choices": [
    "초록색",
    "빨간색",
    "파란색",
    "검은색"
   ],
   "answer": 1,
   "explanation": "!important가 붙은 선언은 인라인 스타일과 id 선택자보다 먼저 적용되므로 빨간색이다. !important가 없었다면 인라인 스타일의 검은색이 적용되고, 인라인 스타일도 없었다면 id 선택자의 파란색이 적용된다.",
   "difficulty": 2
  },
  {
   "id": "nw2-u02-c07-q2",
   "conceptId": "nw2-u02-c07",
   "type": "mc",
   "stem": "box-sizing이 기본값일 때, 다음 스타일이 적용된 요소의 왼쪽 테두리 바깥 끝에서 오른쪽 테두리 바깥 끝까지의 너비는?",
   "code": ".box {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid black;\n  margin: 10px;\n}",
   "choices": [
    "250px",
    "225px",
    "200px",
    "270px"
   ],
   "answer": 0,
   "explanation": "기본값에서 width는 내용의 너비만 뜻한다. 좌우 padding 20×2 = 40과 좌우 border 5×2 = 10을 더해 200 + 40 + 10 = 250px이다. 270px은 바깥 여백인 margin까지 더한 값이고, 225px은 한쪽만 더한 값이다.",
   "difficulty": 2
  },
  {
   "id": "nw2-u02-c07-q3",
   "conceptId": "nw2-u02-c07",
   "type": "mc",
   "stem": "다음 중 div > p 선택자로 선택되는 글자를 모두 고른 것은?",
   "code": "<div>\n  <p>A</p>\n  <section>\n    <p>B</p>\n  </section>\n  <p>C</p>\n</div>",
   "choices": [
    "A, B, C",
    "B",
    "A, C",
    "A"
   ],
   "answer": 2,
   "explanation": "div > p는 div의 바로 아래 자식인 p만 고른다. A와 C는 div의 자식이지만 B는 section의 자식이므로 빠진다. 깊이에 상관없이 세 개를 모두 고르려면 자손 선택자 div p를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "nw2-u02-c07-q4",
   "conceptId": "nw2-u02-c07",
   "type": "mc",
   "stem": "스크롤을 내려도 화면 오른쪽 아래의 같은 자리에 계속 보이는 \"맨 위로\" 버튼을 만들려고 한다. 버튼의 position 값으로 알맞은 것은?",
   "choices": [
    "static",
    "relative",
    "absolute",
    "fixed"
   ],
   "answer": 3,
   "explanation": "fixed는 브라우저 화면(뷰포트)을 기준으로 고정하므로 스크롤해도 같은 자리에 보인다. absolute는 static이 아닌 가장 가까운 조상을 기준으로 하며 문서와 함께 움직인다. relative는 자기 원래 자리를 기준으로 옮기고, static은 문서 흐름대로 놓인다.",
   "difficulty": 1
  },
  {
   "id": "nw2-u02-c07-q5",
   "conceptId": "nw2-u02-c07",
   "type": "short",
   "stem": "루트 요소(html)의 글꼴 크기를 기준으로 하는 CSS 상대 단위를 쓰시오. (예: html의 글꼴 크기가 16px이면 이 단위로 2는 32px이다)",
   "answers": [
    [
     "rem"
    ]
   ],
   "explanation": "rem은 root em의 줄임말로 html 요소의 글꼴 크기를 기준으로 한다. 글꼴 크기에 쓴 em은 부모 요소의 글꼴 크기를 기준으로 하므로 중첩되면 값이 달라질 수 있다.",
   "difficulty": 2
  },
  {
   "id": "nw2-u02-c08-q1",
   "conceptId": "nw2-u02-c08",
   "type": "mc",
   "stem": "다음 JavaScript 코드의 출력 결과는?",
   "code": "console.log(1 == \"1\", 1 === \"1\");",
   "choices": [
    "true true",
    "false true",
    "false false",
    "true false"
   ],
   "answer": 3,
   "explanation": "==는 자료형이 다르면 변환한 뒤 비교하므로 숫자 1과 문자열 \"1\"이 같다고 보아 true다. ===는 자료형까지 비교하므로 number와 string은 달라 false다.",
   "difficulty": 1
  },
  {
   "id": "nw2-u02-c08-q2",
   "conceptId": "nw2-u02-c08",
   "type": "mc",
   "stem": "다음 JavaScript 코드의 출력 결과는?",
   "code": "const x = \"5\";\nconsole.log(x + 3, x - 3);",
   "choices": [
    "8 2",
    "53 2",
    "53 NaN",
    "8 NaN"
   ],
   "answer": 1,
   "explanation": "+는 한쪽이 문자열이면 문자열을 연결하므로 \"5\" + 3은 53이 된다. -는 문자열을 숫자로 바꾸어 계산하므로 \"5\" - 3은 2다. 숫자로 바꿀 수 없는 문자열이었다면 NaN이 나왔을 것이다.",
   "difficulty": 2
  },
  {
   "id": "nw2-u02-c08-q3",
   "conceptId": "nw2-u02-c08",
   "type": "mc",
   "stem": "다음 JavaScript 코드의 출력 결과는?",
   "code": "const a = [1, 2, 3];\na.push(4);\na.pop();\na.push(5, 6);\nconsole.log(a.length, a[3]);",
   "choices": [
    "const로 선언했으므로 push에서 오류가 발생한다",
    "6 4",
    "5 5",
    "5 6"
   ],
   "answer": 2,
   "explanation": "push(4) 뒤에 pop()으로 4를 꺼내 [1, 2, 3]이 되고, push(5, 6)으로 [1, 2, 3, 5, 6]이 된다. 길이는 5이고 인덱스 3의 값은 네 번째 값인 5다. const는 변수에 다시 대입하는 것을 막을 뿐 배열의 내용을 바꾸는 것은 막지 않는다.",
   "difficulty": 2
  },
  {
   "id": "nw2-u02-c08-q4",
   "conceptId": "nw2-u02-c08",
   "type": "mc",
   "stem": "다음 HTML 문서를 브라우저에서 열었을 때 h1 요소에 표시되는 내용은?",
   "code": "<h1 id=\"msg\">Hello</h1>\n<ul id=\"list\"><li>A</li><li>B</li></ul>\n<script>\n  const el = document.getElementById(\"msg\");\n  el.innerHTML = el.innerHTML + \"!\";\n  const items = document.querySelectorAll(\"#list li\");\n  el.innerHTML = el.innerHTML + items.length;\n</script>",
   "choices": [
    "Hello!2",
    "Hello!",
    "Hello2",
    "!2"
   ],
   "answer": 0,
   "explanation": "getElementById로 h1 요소를 찾아 기존 내용 Hello 뒤에 !를 붙인다. querySelectorAll은 선택자에 맞는 li를 모두 찾으므로 length는 2이고, 이를 뒤에 이어 붙여 Hello!2가 된다. innerHTML의 값은 문자열이므로 +는 연결로 동작한다.",
   "difficulty": 3
  },
  {
   "id": "nw2-u02-c08-q5",
   "conceptId": "nw2-u02-c08",
   "type": "short",
   "stem": "다음 JavaScript 코드의 출력 결과를 쓰시오.",
   "code": "console.log(typeof null);",
   "answers": [
    [
     "object",
     "\"object\"",
     "'object'"
    ]
   ],
   "explanation": "typeof null의 결과는 \"object\"다. null은 객체가 아니지만 언어 초기의 동작이 그대로 이어진 예외다. 값을 대입하지 않은 변수의 typeof 결과는 \"undefined\"다.",
   "difficulty": 2
  },
  {
   "id": "nw3-u01-c01-q1",
   "conceptId": "nw3-u01-c01",
   "type": "mc",
   "stem": "데이터베이스의 정의 중 \"조직의 고유한 업무를 수행하는 데 꼭 필요한 데이터\"를 뜻하는 것은?",
   "choices": [
    "통합된 데이터",
    "운영 데이터",
    "저장된 데이터",
    "공용 데이터"
   ],
   "answer": 1,
   "explanation": "조직이 업무를 수행하는 데 꼭 필요한 데이터는 운영 데이터(Operational Data)다. 통합된 데이터는 중복을 최소화한 것, 저장된 데이터는 컴퓨터가 접근할 수 있는 매체에 저장한 것, 공용 데이터는 여러 사용자가 함께 쓰는 것을 뜻한다.",
   "difficulty": 1
  },
  {
   "id": "nw3-u01-c01-q2",
   "conceptId": "nw3-u01-c01",
   "type": "mc",
   "stem": "데이터베이스에서 \"학과가 전자공학인 학생\"처럼 데이터가 저장된 주소가 아니라 값으로 원하는 데이터를 찾는 특징은?",
   "choices": [
    "동시 공용",
    "계속적인 변화",
    "실시간 접근성",
    "내용에 의한 참조"
   ],
   "answer": 3,
   "explanation": "저장 위치나 주소가 아니라 데이터의 내용, 곧 값으로 찾는 특징은 내용에 의한 참조다. 동시 공용은 여러 사용자가 같은 데이터를 함께 쓰는 것, 계속적인 변화는 최신 상태를 유지하는 것, 실시간 접근성은 질의에 바로 응답하는 것이다.",
   "difficulty": 1
  },
  {
   "id": "nw3-u01-c01-q3",
   "conceptId": "nw3-u01-c01",
   "type": "mc",
   "stem": "DBMS의 필수 기능 중 제어 기능에 해당하는 것은?",
   "choices": [
    "테이블의 구조와 자료형을 정한다",
    "조건에 맞는 행을 검색한다",
    "여러 사용자의 동시 접근에서 데이터의 정확성을 유지하고 권한을 검사한다",
    "새로운 행을 삽입하고 기존 행을 삭제한다"
   ],
   "answer": 2,
   "explanation": "무결성 유지, 보안과 권한 검사, 병행 제어는 제어 기능이다. 테이블의 구조를 정하는 것은 정의 기능이고, 검색·삽입·삭제는 조작 기능이다.",
   "difficulty": 2
  },
  {
   "id": "nw3-u01-c01-q4",
   "conceptId": "nw3-u01-c01",
   "type": "mc",
   "stem": "네트워크형(망형) 데이터베이스에 대한 설명으로 옳은 것은?",
   "choices": [
    "한 레코드가 여러 부모 레코드를 가질 수 있는 그래프 구조다",
    "자식 레코드는 부모 레코드를 하나만 가지는 트리 구조다",
    "모든 데이터를 행과 열로 된 표로 나타내고 키로 연결한다",
    "데이터를 객체로 저장하고 상속과 캡슐화를 지원한다"
   ],
   "answer": 0,
   "explanation": "네트워크형은 그래프 구조로, 한 레코드가 여러 부모(오너)를 가질 수 있다. 부모를 하나만 가지는 트리 구조는 계층형, 표로 나타내는 것은 관계형, 객체로 저장하는 것은 객체지향형이다.",
   "difficulty": 2
  },
  {
   "id": "nw3-u01-c01-q5",
   "conceptId": "nw3-u01-c01",
   "type": "mc",
   "stem": "NoSQL 데이터베이스의 유형과 대표 제품을 짝지은 것으로 옳지 않은 것은?",
   "choices": [
    "키-값 – Redis",
    "문서 – Neo4j",
    "칼럼 – Cassandra",
    "키-값 – DynamoDB"
   ],
   "answer": 1,
   "explanation": "Neo4j는 노드와 간선으로 관계를 저장하는 그래프 데이터베이스다. 문서형의 대표 제품은 MongoDB와 Couchbase다. Redis와 DynamoDB는 키-값, Cassandra는 칼럼 유형이다.",
   "difficulty": 2
  },
  {
   "id": "nw3-u01-c01-q6",
   "conceptId": "nw3-u01-c01",
   "type": "short",
   "stem": "다음 설명의 빈칸에 들어갈 말을 쓰시오.",
   "code": "성능을 높이려고 데이터 파일을 더 빠른 디스크로 옮겼지만\n테이블 구조와 응용 프로그램은 고치지 않아도 되었다.\n이는 (        ) 데이터 독립성이 보장되기 때문이다.",
   "answers": [
    [
     "물리적",
     "물리적 독립성",
     "물리적 데이터 독립성",
     "물리",
     "physical",
     "물리적 데이터"
    ]
   ],
   "explanation": "디스크, 파일, 인덱스처럼 저장 구조가 바뀌어도 논리적 구조와 응용 프로그램이 영향을 받지 않는 성질은 물리적 독립성이다. 테이블에 칼럼을 추가하는 등 논리적 구조가 바뀌어도 프로그램이 영향을 받지 않는 것은 논리적 독립성이다.",
   "difficulty": 2
  }
 ]
}
);
