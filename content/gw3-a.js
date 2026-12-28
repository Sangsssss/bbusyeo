window.BB_CONTENT.push(
{
 "file": "gw3-a",
 "concepts": [
  {
   "id": "gw3-u01-c01",
   "summary": "개발환경은 하드웨어(클라이언트·서버)와 소프트웨어(시스템 소프트웨어·개발 소프트웨어)로 나뉜다. 웹 서버와 WAS의 구분, 언어별 서버 개발 프레임워크, 프레임워크의 특성이 자주 출제된다.",
   "body": "## 개발환경 구축\n개발환경 구축은 응용 소프트웨어를 개발하는 데 필요한 하드웨어와 소프트웨어를 고르고 설치·설정하는 작업이다. 실제 서비스가 돌아갈 운영 환경을 고려해 장비와 소프트웨어를 정한다.\n\n## 하드웨어 환경\n| 구분 | 역할 | 예 |\n|---|---|---|\n| 클라이언트(Client) | 사용자가 서비스를 요청하고 결과를 보는 장치 | PC, 스마트폰 |\n| 웹 서버(Web Server) | HTTP 요청을 받아 HTML·CSS·이미지 같은 정적 콘텐츠를 제공 | Apache HTTP Server, Nginx, IIS |\n| 웹 애플리케이션 서버(WAS) | 프로그램을 실행해 요청마다 다른 결과(동적 콘텐츠)를 만듦 | Tomcat, JEUS, WebLogic, WebSphere |\n| 데이터베이스 서버 | DBMS를 설치해 데이터를 저장·관리 | Oracle, MySQL, MS-SQL |\n| 파일 서버 | 파일을 저장하고 공유 | 사용자가 올린 파일 보관 |\n\n## 소프트웨어 환경\n- 시스템 소프트웨어: 운영체제(Windows, Linux, UNIX), JVM(자바 가상 머신), 웹 서버·WAS 소프트웨어, DBMS\n- 개발 소프트웨어: 아래 6종류로 나눈다.\n\n| 종류 | 하는 일 | 예 |\n|---|---|---|\n| 요구사항 관리 도구 | 요구사항 수집·분석·추적 | - |\n| 설계·모델링 도구 | UML 다이어그램 등 설계 작성 | - |\n| 구현 도구(IDE) | 코드 작성·디버깅 | Eclipse, IntelliJ IDEA, Visual Studio |\n| 테스트 도구 | 모듈·기능 테스트 | JUnit |\n| 형상관리 도구 | 소스 코드 변경 이력 관리 | Git, SVN, CVS |\n| 빌드 도구 | 컴파일·패키징 자동화 | Ant, Maven, Gradle |\n\n## 웹 서버와 WAS 구분\n- 웹 서버는 미리 만들어진 정적 파일을 그대로 보내 준다.\n- WAS는 웹 서버 뒤에서 프로그램(서블릿, JSP 등)을 실행하고 데이터베이스와 연동해 동적 결과를 만든다. 웹 서버와 DB 서버 사이에서 동작하는 미들웨어로 본다.\n> 정적은 웹 서버, 동적은 WAS. Tomcat·JEUS·WebLogic·WebSphere는 WAS로 분류한다.\n\n## 서버 개발 프레임워크\n프레임워크(Framework)는 소프트웨어 개발에 공통으로 필요한 구조와 기능을 미리 만들어 둔 반제품 형태의 뼈대이다. 개발자는 정해진 구조 안에 업무 로직만 채운다. 대부분 MVC(Model-View-Controller) 패턴을 따르며 특정 언어에 종속된다.\n\n| 프레임워크 | 언어 |\n|---|---|\n| Spring | Java |\n| 전자정부 표준프레임워크 | Java (스프링 기반) |\n| Django | Python |\n| Ruby on Rails | Ruby |\n| CodeIgniter | PHP |\n| Node.js | JavaScript (서버에서 자바스크립트를 실행하는 런타임 환경) |\n\n- 스프링(Spring): 자바 기반 오픈 소스 프레임워크이다. 핵심은 IoC(제어의 역전) 컨테이너로, 개발자가 객체를 직접 만들지 않고 컨테이너가 객체(빈, Bean)를 생성하고 필요한 객체를 연결해 준다(DI, 의존성 주입).\n- 전자정부 표준프레임워크(eGovFrame): 공공 정보시스템이 특정 업체나 기술에 종속되지 않게 하고 재사용성·상호운용성을 높이기 위해 정부(행정안전부, 한국지능정보사회진흥원)가 2009년에 공개한 자바 기반 개발 표준 환경이다. 스프링 등 검증된 오픈 소스를 기반으로 하며 실행·개발·운영·관리 환경과 공통 컴포넌트로 구성된다. Apache 2.0 라이선스의 오픈 소스로 무상 제공된다.\n\n## 프레임워크의 특성\n| 특성 | 설명 |\n|---|---|\n| 모듈화(Modularity) | 캡슐화로 모듈화를 강화해 설계·구현 변경의 영향을 줄인다 |\n| 재사용성(Reusability) | 재사용 가능한 모듈을 제공해 개발 생산성을 높인다 |\n| 확장성(Extensibility) | 다형성을 이용한 인터페이스 확장으로 기능을 넓힐 수 있다 |\n| 제어의 역흐름(Inversion of Control) | 객체의 생성과 실행 흐름을 개발자 코드가 아니라 프레임워크가 관리한다 |\n\n> 라이브러리는 개발자 코드가 필요할 때 호출하고, 프레임워크는 프레임워크가 개발자 코드를 호출한다. 이것이 제어의 역흐름이다.",
   "keyPoints": [
    "웹 서버는 정적 콘텐츠(HTML·이미지)를, WAS는 동적 콘텐츠를 처리한다.",
    "WAS의 예: Tomcat, JEUS, WebLogic, WebSphere / 웹 서버의 예: Apache HTTP Server, Nginx, IIS",
    "개발 소프트웨어: 요구사항 관리, 설계·모델링, 구현(IDE), 테스트, 형상관리, 빌드 도구",
    "언어별 프레임워크: Spring(Java), Django(Python), Ruby on Rails(Ruby), CodeIgniter(PHP)",
    "전자정부 표준프레임워크는 스프링 등 오픈 소스 기반의 공공 정보시스템용 자바 개발 표준 환경이다.",
    "프레임워크 특성: 모듈화, 재사용성, 확장성, 제어의 역흐름(IoC)"
   ],
   "sources": [
    {
     "title": "IT위키 - WAS (웹 서버와의 차이, 대표 제품)",
     "url": "https://itwiki.kr/w/WAS"
    },
    {
     "title": "행정안전부 - 전자정부 표준프레임워크",
     "url": "https://mois.go.kr/frt/sub/a06/b04/egovInfra/screen.do"
    },
    {
     "title": "Spring Framework Reference - Introduction to the Spring IoC Container and Beans",
     "url": "https://docs.spring.io/spring-framework/reference/core/beans/introduction.html"
    }
   ]
  },
  {
   "id": "gw3-u01-c02",
   "summary": "서버 프로그램을 구현할 때는 공격에 악용될 수 있는 보안 약점이 남지 않도록 7가지 유형으로 점검하고, 운영체제·라이브러리·서비스의 기능은 API를 통해 호출한다. 보안 약점 유형 구분과 API·Open API의 정의가 출제된다.",
   "body": "## 서버 프로그램 구현\n서버 프로그램은 클라이언트의 요청을 받아 업무 규칙(비즈니스 로직)을 처리하고 데이터베이스와 데이터를 주고받는 프로그램이다. 보통 역할별 객체로 나누어 구현한다.\n\n| 구성 요소 | 역할 |\n|---|---|\n| DTO/VO | 데이터를 담아 계층 사이에 전달하는 객체 |\n| DAO(Data Access Object) | 데이터베이스에 접근해 조회·저장하는 기능을 전담하는 객체 |\n| Service | 업무 규칙(비즈니스 로직)을 처리 |\n| Controller | 사용자 요청을 받아 알맞은 Service를 호출하고 결과를 화면(View)에 넘김 |\n\n로그인 확인, 날짜 변환처럼 여러 프로그램이 함께 쓰는 기능은 공통 모듈로 만들어 재사용한다. 공통 모듈이나 라이브러리를 다른 프로그램이 호출할 수 있도록 함수 이름·매개변수·반환값 같은 사용 방법을 정해 공개한 것이 API이다.\n\n## 보안 취약성 식별\n서버 프로그램을 구현할 때는 공격자가 악용할 수 있는 약점(보안 약점)이 코드에 남지 않았는지 점검한다. 행정안전부·한국인터넷진흥원(KISA)의 소프트웨어 개발보안 가이드(2021)는 구현 단계 보안 약점을 7가지 유형으로 나눈다.\n\n| 유형 | 내용 | 대표 보안 약점 |\n|---|---|---|\n| 입력데이터 검증 및 표현 | 외부 입력값을 검증하지 않아 생기는 약점 | SQL 삽입, 크로스사이트 스크립트(XSS), 경로 조작, 운영체제 명령어 삽입, 메모리 버퍼 오버플로 |\n| 보안기능 | 인증·접근제어·암호화·권한 관리를 잘못 구현 | 적절한 인증 없는 중요 기능 허용, 취약한 암호화 알고리즘 사용, 하드코드된 중요정보 |\n| 시간 및 상태 | 여러 프로세스·스레드가 동시에 동작하거나 실행 순서가 꼬여 생기는 약점 | 경쟁 조건(TOCTOU), 종료되지 않는 반복문 또는 재귀 함수 |\n| 에러처리 | 오류를 처리하지 않거나 오류 메시지로 정보가 새는 약점 | 오류 메시지 정보 노출, 오류 상황 대응 부재, 부적절한 예외 처리 |\n| 코드오류 | 개발자의 코딩 실수로 생기는 약점 | 널 포인터 역참조, 부적절한 자원 해제, 초기화되지 않은 변수 사용 |\n| 캡슐화 | 중요한 데이터·기능을 충분히 감추지 못한 약점 | 제거되지 않고 남은 디버그 코드, private 배열을 public 메서드로 반환 |\n| API 오용 | API를 잘못 쓰거나 취약한 API를 사용 | DNS lookup에 의존한 보안 결정, 취약한 API 사용 |\n\n- TOCTOU(Time Of Check to Time Of Use): 자원을 검사한 시점과 사용하는 시점 사이에 자원 상태가 바뀌어 생기는 문제이다.\n- 설계 단계 보안 항목은 입력데이터 검증 및 표현, 보안기능, 에러처리, 세션통제의 4가지로 분류한다. 세션통제는 세션의 생성·유지·종료를 안전하게 관리하는지 점검한다.\n- 각 약점의 원리와 대응책은 정보시스템 구축관리 과목의 소프트웨어 개발 보안 구축에서 자세히 다룬다.\n> 암기: 입력데이터 검증 및 표현, 보안기능, 시간 및 상태, 에러처리, 코드오류, 캡슐화, API 오용 (구현 단계 7유형)\n\n## API(Application Programming Interface)\nAPI는 응용 프로그램이 운영체제, 프로그래밍 언어, 라이브러리, 다른 서비스가 제공하는 기능을 사용할 수 있도록 호출 방법을 정해 둔 인터페이스이다.\n\n| 종류 | 예 |\n|---|---|\n| 운영체제 API | Windows API, POSIX(유닉스 계열 운영체제의 공통 API 규격) |\n| 언어·라이브러리 API | Java API |\n| 웹 API | HTTP 요청·응답으로 기능을 제공하며 데이터는 주로 JSON·XML 형식 |\n\n## Open API(공개 API)\n- 누구나 사용할 수 있도록 공개된 API이다. 지도 서비스 API, 공공데이터포털의 공공데이터 조회 서비스가 대표적이다. 반대는 내부에서만 쓰는 비공개(Private) API이다.\n- 무료인 경우가 많지만, 데이터 남용을 막기 위해 회원 가입 후 발급받은 인증 키(API 키)로 호출하게 하거나 사용량에 따라 요금을 받기도 한다.\n- Open API는 기능을 호출하는 방법을 공개하는 것이며, 소스 코드를 공개하는 오픈 소스와는 다른 개념이다.",
   "keyPoints": [
    "DAO는 데이터베이스 접근을 전담하는 객체, DTO는 계층 간 데이터 전달 객체이다.",
    "구현 단계 보안 약점 7유형: 입력데이터 검증 및 표현, 보안기능, 시간 및 상태, 에러처리, 코드오류, 캡슐화, API 오용",
    "경쟁 조건(TOCTOU)과 종료되지 않는 반복문·재귀 함수는 '시간 및 상태' 유형이다.",
    "API는 운영체제·언어·라이브러리·서비스의 기능을 호출할 수 있도록 정한 인터페이스이다.",
    "Open API는 누구나 사용할 수 있게 공개된 API로, 인증 키를 발급받아 쓰는 경우가 많다."
   ],
   "sources": [
    {
     "title": "IT위키 - 시큐어 코딩 (소프트웨어 개발보안 가이드 2021 보안약점 유형)",
     "url": "https://itwiki.kr/w/시큐어_코딩"
    },
    {
     "title": "위키백과 - API",
     "url": "https://ko.wikipedia.org/wiki/API"
    },
    {
     "title": "위키백과 - 오픈 API",
     "url": "https://ko.wikipedia.org/wiki/오픈_API"
    }
   ]
  },
  {
   "id": "gw3-u01-c03",
   "summary": "배치 프로그램은 사용자 개입 없이 작업을 정해진 순서대로 일괄 처리하는 프로그램이다. 필수 요소 5가지, 정기·이벤트성·On-Demand 유형, 배치 스케줄러(스프링 배치, Quartz, cron)의 특징이 출제된다.",
   "body": "## 배치 프로그램(Batch Program)\n배치 프로그램은 사용자와의 상호작용 없이 여러 작업을 미리 정한 순서에 따라 일괄 처리하는 프로그램이다. 대량의 데이터를 모아 한 번에 처리하므로 주로 사용자가 적은 야간·새벽에 실행한다. 월말 급여 계산, 하루 매출 집계, 오래된 로그 정리가 예이다.\n\n| 구분 | 배치 처리 | 온라인(실시간) 처리 |\n|---|---|---|\n| 처리 시점 | 모아 두었다가 정해진 때 한꺼번에 | 요청 즉시 |\n| 사용자 개입 | 없음 | 요청하고 응답을 받음 |\n| 예 | 월말 정산 | 계좌 이체, 검색 |\n\n## 배치 프로그램의 필수 요소\n| 요소 | 설명 |\n|---|---|\n| 대용량 데이터 | 대량의 데이터를 가져오고, 전달하고, 계산하는 등의 처리를 할 수 있어야 한다 |\n| 자동화 | 심각한 오류 상황 외에는 사용자의 개입 없이 동작해야 한다 |\n| 견고성 | 잘못된 데이터나 데이터 중복 같은 비정상 상황에서도 비정상적으로 중단되지 않아야 한다 |\n| 안정성·신뢰성 | 오류가 발생하면 언제, 어디서 발생했는지 추적할 수 있어야 한다 |\n| 성능 | 다른 응용 프로그램의 수행을 방해하지 않고, 정해진 시간 안에 처리를 끝내야 한다 |\n\n> 암기: 대·자·견·안·성 (대용량 데이터, 자동화, 견고성, 안정성, 성능)\n\n## 배치 프로그램의 유형\n| 유형 | 실행 시점 | 예 |\n|---|---|---|\n| 정기 배치 | 일·주·월처럼 정해진 시점에 주기적으로 실행 | 매일 새벽 매출 집계 |\n| 이벤트성 배치 | 미리 정한 조건을 만족하면 실행 | 재고가 기준 미만이 되면 발주 데이터 생성 |\n| On-Demand 배치 | 사용자가 명시적으로 요청할 때 실행 | 담당자가 요청한 시점에 보고서 생성 |\n\n## 배치 스케줄러\n배치 스케줄러(Batch Scheduler)는 일괄 처리 작업이 정해진 주기나 시점에 자동으로 실행되도록 지원하는 도구로, 잡 스케줄러(Job Scheduler)라고도 한다. 교재에서는 스프링 배치, Quartz, cron을 대표로 든다.\n\n### 스프링 배치(Spring Batch)\n- 스프링 프레임워크 기반의 배치 처리 프레임워크이다. 로깅, 트랜잭션 관리, 작업 재시작, 건너뛰기(skip) 등 대용량 처리에 필요한 기능을 제공한다.\n- 구성: Job(배치 작업 전체), Step(Job을 이루는 단계), JobLauncher(Job 실행), JobRepository(실행 정보 저장), ItemReader·ItemProcessor·ItemWriter(데이터 읽기·가공·쓰기)\n- 공식 문서는 스프링 배치 자체는 스케줄링 프레임워크가 아니며 Quartz 같은 스케줄러와 함께 쓰도록 만들어졌다고 설명한다.\n\n### Quartz\n- 자바로 작성된 오픈 소스 작업 스케줄링 라이브러리로, 스프링과 연동해 쓸 수 있다.\n- 수행할 작업(Job)과 실행 일정(Trigger)을 분리해 유연성을 높였다. 한 작업에 여러 트리거를 붙이거나, 작업을 다시 정의하지 않고 일정만 바꿀 수 있다.\n- 구성: Scheduler, Job, JobDetail, Trigger\n\n### cron\n- UNIX·Linux의 기본 스케줄러이다. `crontab -e`로 작업 목록을 편집하고 `crontab -l`로 확인한다.\n- 한 줄 형식은 `분 시 일 월 요일 명령`이다.\n\n| 필드 | 분 | 시 | 일 | 월 | 요일 |\n|---|---|---|---|---|---|\n| 범위 | 0~59 | 0~23 | 1~31 | 1~12 | 0~7 (0과 7은 일요일) |\n\n- `*`는 모든 값, `-`는 범위, `,`는 목록, `/n`은 n 간격을 뜻한다.\n\n| 설정 | 의미 |\n|---|---|\n| `0 2 * * * /batch/sales.sh` | 매일 2시 0분 |\n| `*/10 * * * * /batch/check.sh` | 10분마다 |\n| `0 9 * * 1-5 /batch/report.sh` | 월~금요일 9시 0분 |\n\n- Quartz의 크론 표현식은 맨 앞에 초가 붙어 `초 분 시 일 월 요일 [연도]`의 6~7개 필드를 쓴다.",
   "keyPoints": [
    "배치 프로그램은 사용자 상호작용 없이 작업을 정해진 순서대로 일괄 처리한다.",
    "필수 요소: 대용량 데이터, 자동화, 견고성, 안정성·신뢰성, 성능",
    "유형: 정기 배치(정해진 주기), 이벤트성 배치(조건 충족), On-Demand 배치(사용자 요청)",
    "Quartz는 작업(Job)과 실행 일정(Trigger)을 분리한 자바 오픈 소스 스케줄러이다.",
    "cron 형식은 '분 시 일 월 요일 명령' 순서이며 요일의 0과 7은 일요일이다."
   ],
   "sources": [
    {
     "title": "Spring Batch Reference - Spring Batch Introduction",
     "url": "https://docs.spring.io/spring-batch/reference/spring-batch-intro.html"
    },
    {
     "title": "Quartz Scheduler Tutorial Lesson 2 - The Quartz API, Jobs And Triggers",
     "url": "https://www.quartz-scheduler.org/documentation/quartz-2.3.0/tutorials/tutorial-lesson-02.html"
    },
    {
     "title": "crontab(5) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man5/crontab.5.html"
    }
   ]
  },
  {
   "id": "gw3-u02-c01",
   "summary": "데이터 타입은 저장할 값의 종류와 기억 공간의 크기를 정한다. C·Java·Python의 기본 자료형과 크기, 변수명 규칙, 상수, C의 기억 클래스(auto·register·static·extern)와 변수의 유효 범위가 출제된다.",
   "body": "## 데이터 타입(자료형)\n데이터 타입은 변수에 저장할 값의 종류(정수, 실수, 문자 등)와 그 값을 담을 기억 공간의 크기를 정한다.\n\n### C 언어 기본 자료형\n| 구분 | 자료형 | 크기(일반적인 환경) |\n|---|---|---|\n| 문자 | char | 1바이트 |\n| 정수 | short | 2바이트 |\n| 정수 | int | 4바이트 |\n| 정수 | long | 4바이트 또는 8바이트 |\n| 정수 | long long | 8바이트 |\n| 실수 | float | 4바이트 |\n| 실수 | double | 8바이트 |\n\n- C 표준은 최소 크기와 크기 순서(char ≤ short ≤ int ≤ long ≤ long long)만 정하고, 정확한 크기는 컴파일러와 운영체제가 정한다. 시험 문제는 보통 int 4바이트, double 8바이트를 전제로 한다. long은 Windows에서 4바이트, 64비트 Linux에서 8바이트이다.\n- `unsigned`를 붙이면 음수 없이 0 이상의 값만 저장한다.\n- 크기는 `sizeof` 연산자로 확인한다. `sizeof(char)`는 항상 1이다.\n- C에는 문자열 자료형이 따로 없고 char 배열로 문자열을 다룬다.\n\n### Java 기본형(primitive type) 8가지\n| 자료형 | 크기 | 비고 |\n|---|---|---|\n| byte | 1바이트 | -128~127 |\n| short | 2바이트 | |\n| int | 4바이트 | 정수 리터럴의 기본형 |\n| long | 8바이트 | 리터럴 뒤에 L |\n| float | 4바이트 | 리터럴 뒤에 f |\n| double | 8바이트 | 실수 리터럴의 기본형 |\n| char | 2바이트 | 16비트 유니코드 문자 |\n| boolean | - | true·false만 저장 (크기는 명세에 정해져 있지 않음) |\n\n- Java 기본형의 크기는 실행 환경과 관계없이 언어 명세로 고정되어 있다.\n- `float f = 3.14;`는 컴파일 오류이다. 3.14는 double 리터럴이므로 `3.14f`로 써야 한다.\n- boolean은 C처럼 0이나 1 같은 정수로 대신 쓸 수 없다.\n- String, 배열, 클래스는 기본형이 아닌 참조형(reference type)이다.\n\n### Python 자료형\n- 변수에 자료형을 선언하지 않는다. 대입된 값에 따라 자료형이 정해지는 동적 타이핑이며, `type()` 함수로 확인한다.\n- int(크기 제한 없음), float, complex(`3+4j`), bool(True·False, 계산할 때 1·0처럼 쓰여 `True + True`는 2), str, None\n\n## 변수명(식별자) 작성 규칙\n- 영문자, 숫자, 밑줄(_)만 쓴다. Java는 $도 쓸 수 있다.\n- 첫 글자로 숫자를 쓸 수 없다.\n- 공백과 -, @, # 같은 특수문자는 쓸 수 없다.\n- 대소문자를 구분한다(sum과 Sum은 다른 변수).\n- 예약어(int, for, while, return, class 등)는 쓸 수 없다.\n- 예: `_total`, `score2`, `maxValue`는 가능하고 `2score`(숫자로 시작), `max-value`(하이픈), `my name`(공백), `int`(예약어)는 불가능하다.\n\n| 표기법 | 규칙 | 예 |\n|---|---|---|\n| 카멜 표기법 | 첫 단어는 소문자, 이후 단어의 첫 글자는 대문자 | userName |\n| 파스칼 표기법 | 모든 단어의 첫 글자를 대문자 | UserName |\n| 스네이크 표기법 | 단어 사이를 밑줄로 연결 | user_name |\n| 헝가리안 표기법 | 이름 앞에 자료형을 뜻하는 접두어 | nCount, strName |\n\n## 상수(Constant)\n- 실행 중 값을 바꿀 수 없는 이름 붙은 값이다. C는 `const int MAX = 10;` 또는 `#define MAX 10`(전처리기 매크로, 끝에 세미콜론 없음), Java는 `final int MAX = 10;`으로 만든다. Python에는 문법상 상수가 없고 대문자 이름으로 상수임을 표시하는 관례만 있다.\n- 리터럴(literal)은 10, 3.14, 'A', \"abc\"처럼 코드에 직접 쓴 값이다.\n\n## 기억 클래스(Storage Class, C 언어)\n| 기억 클래스 | 수명 | 특징 |\n|---|---|---|\n| auto(자동 변수) | 블록에 들어갈 때 생성, 블록을 벗어나면 소멸 | 지역 변수의 기본값. 초기화하지 않으면 값이 정해지지 않음(쓰레기값) |\n| register(레지스터 변수) | auto와 같음 | CPU 레지스터에 두도록 요청(컴파일러가 따르지 않을 수 있음). 주소 연산자 &를 쓸 수 없음 |\n| static(정적 변수) | 프로그램 시작부터 끝까지 | 초기화는 한 번만, 초기값이 없으면 0. 함수가 끝나도 값이 유지됨 |\n| extern(외부 변수) | 프로그램 시작부터 끝까지 | 다른 파일 등 외부에 정의된 전역 변수를 참조하겠다는 선언 |\n\n- 전역 변수는 함수 밖에서 선언하며 프로그램 전체에서 쓸 수 있고, 초기값이 없으면 0이다. 전역 변수에 static을 붙이면 그 파일 안에서만 쓸 수 있다.\n- 지역 변수와 전역 변수의 이름이 같으면 그 블록 안에서는 지역 변수가 우선한다.\n\n```c\n#include <stdio.h>\nvoid count(void) {\n    int a = 0;          /* auto: 호출될 때마다 0으로 새로 만들어짐 */\n    static int s = 0;   /* static: 처음 한 번만 0으로 초기화 */\n    a++;\n    s++;\n    printf(\"%d %d\\n\", a, s);\n}\nint main(void) {\n    count();   /* 1 1 */\n    count();   /* 1 2 */\n    count();   /* 1 3 */\n    return 0;\n}\n```",
   "keyPoints": [
    "C 일반 환경: char 1, short 2, int 4, float 4, double 8바이트 (C 표준은 최소 크기만 정함)",
    "Java 기본형: byte 1, short 2, int 4, long 8, float 4, double 8, char 2바이트, boolean",
    "Java 정수 리터럴은 int, 실수 리터럴은 double이 기본이다 (long은 L, float는 f 접미사).",
    "변수명: 영문·숫자·밑줄 사용, 숫자로 시작 불가, 공백·특수문자·예약어 불가, 대소문자 구분",
    "static 변수는 한 번만 초기화되고 함수가 끝나도 값이 유지되며, 초기값이 없으면 0이다.",
    "register 변수에는 주소 연산자(&)를 쓸 수 없고, extern은 외부에 정의된 전역 변수를 참조한다."
   ],
   "sources": [
    {
     "title": "cppreference - Storage-class specifiers (C)",
     "url": "https://en.cppreference.com/w/c/language/storage_class_specifiers"
    },
    {
     "title": "cppreference - Arithmetic types (C), data models",
     "url": "https://en.cppreference.com/w/c/language/arithmetic_types"
    },
    {
     "title": "The Java Tutorials - Primitive Data Types",
     "url": "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html"
    }
   ]
  },
  {
   "id": "gw3-u02-c02",
   "summary": "연산자는 우선순위와 결합 방향에 따라 계산 순서가 정해진다. 증감 연산자의 전위·후위 차이, 단락 평가, 정수 나눗셈과 나머지의 언어별 차이, 형 변환을 이용한 출력값 문제가 자주 나온다.",
   "body": "## 연산자 종류\n- 산술 연산자: `+ - * / %` — 정수끼리의 `/`는 몫만 남기고 소수점 이하를 버린다. `%`는 나머지이다.\n- 증감 연산자: `++ --` — 1 증가·감소 (C, Java)\n- 관계 연산자: `== != > >= < <=` — 결과는 참(C는 1, Java는 true) 또는 거짓(0, false)\n- 논리 연산자: `!`(NOT), `&&`(AND), `||`(OR)\n- 비트 연산자: `&`(AND), `|`(OR), `^`(XOR), `~`(NOT)\n- 시프트 연산자: `<<`, `>>` — Java에는 부호와 관계없이 빈자리를 0으로 채우는 `>>>`가 더 있다.\n- 조건(삼항) 연산자: `조건 ? 값1 : 값2` — 조건이 참이면 값1, 거짓이면 값2\n- 대입 연산자: `= += -= *= /= %= <<= >>= &= |= ^=` — `a += 3`은 `a = a + 3`\n\n## 우선순위와 결합 방향 (C 기준, 높은 것부터)\n1. 괄호 `()`, 배열 `[]`, 구조체 멤버 `.` `->`, 후위 `++ --`\n2. 단항: `! ~`, 전위 `++ --`, 부호 `+ -`, 형 변환 `(자료형)`, 간접 참조 `*`, 주소 `&`, `sizeof` (오른쪽에서 왼쪽으로 결합)\n3. 산술: `* / %` 다음 `+ -`\n4. 시프트: `<< >>`\n5. 관계: `< <= > >=` 다음 `== !=`\n6. 비트: `&` 다음 `^` 다음 `|`\n7. 논리: `&&` 다음 `||`\n8. 조건: `? :` (오른쪽에서 왼쪽으로 결합)\n9. 대입: `= += -=` 등 (오른쪽에서 왼쪽으로 결합)\n10. 콤마: `,`\n\n> 암기: 단항 → 산술 → 시프트 → 관계 → 비트 → 논리 → 조건 → 대입 → 콤마. 단항·조건·대입만 오른쪽에서 왼쪽으로 결합한다.\n\n- `==`가 `&`보다 먼저 계산된다. `a & b == c`는 `a & (b == c)`이다.\n- `a = b = 5;`는 대입이 오른쪽부터 결합하므로 b에 5를 넣은 뒤 a에 5를 넣는다.\n\n## 증감 연산자: 전위와 후위\n- `++a`(전위): 먼저 1 증가시킨 뒤 그 값을 사용한다.\n- `a++`(후위): 현재 값을 먼저 사용한 뒤 1 증가시킨다.\n\n```c\nint a = 5, b, c;\nb = a++ * 2;   /* b = 10, 그 뒤 a = 6 */\nc = ++a * 2;   /* a = 7, c = 14 */\n```\nC에서 한 식 안에서 같은 변수를 두 번 이상 바꾸는 식(예: `i = i++ + ++i`)은 결과가 정의되지 않는다.\n\n## 나눗셈과 나머지의 언어별 차이\n| 식 | C·Java | Python |\n|---|---|---|\n| 7 / 2 | 3 | 3.5 (항상 실수) |\n| -7 / 2 | -3 (0 쪽으로 버림) | -3.5 |\n| -7 // 2 | (연산자 없음) | -4 (작은 쪽으로 내림) |\n| -7 % 3 | -1 (왼쪽 피연산자의 부호) | 2 (오른쪽 피연산자의 부호) |\n\n## 비트·시프트 연산 (5 = 0101, 3 = 0011)\n- `5 & 3` = 1(0001), `5 | 3` = 7(0111), `5 ^ 3` = 6(0110)\n- `~5` = -6 (2의 보수 표현을 쓰는 Java·Python 기준으로 `~x`는 `-(x+1)`)\n- 넘침이 없을 때 `x << n`은 x × 2ⁿ, 양수 `x >> n`은 x ÷ 2ⁿ의 몫이다: `3 << 2` = 12, `20 >> 2` = 5\n\n## 단락 평가(Short-circuit Evaluation)\n- `A && B`는 A가 거짓이면 B를 계산하지 않는다. `A || B`는 A가 참이면 B를 계산하지 않는다.\n- 그래서 B에 있는 `++`나 함수 호출이 실행되지 않을 수 있다.\n\n```c\nint a = 0, b = 0;\nif (a > 0 && ++b > 0) a = 100;\nprintf(\"%d %d\", a, b);   /* 0 0 : ++b는 실행되지 않음 */\n```\n\n## 형 변환(Type Conversion)\n- 묵시적(자동) 형 변환: 자료형이 섞이면 표현 범위가 큰 쪽으로 바뀐다. `7 / 2.0`은 3.5, `'A' + 1`은 66(ASCII 기준, 결과는 int)이다.\n- 명시적 형 변환(캐스트): `(int)3.7`은 3(소수점 이하 버림), `(double)7 / 2`는 3.5이다. 캐스트는 단항 연산자라 `/`보다 먼저 적용된다.\n- Java는 큰 자료형 값을 작은 자료형 변수에 넣을 때 캐스트가 필요하다. `int i = 3.5;`는 컴파일 오류, `int i = (int)3.5;`는 3이다.\n- Java의 문자열 연결은 왼쪽부터 계산한다: `\"1\" + 2 + 3`은 \"123\", `1 + 2 + \"3\"`은 \"33\"이다.\n\n## Python 연산자의 특징\n- `**`는 거듭제곱이다. 오른쪽부터 결합하고 왼쪽의 단항 마이너스보다 먼저 계산한다: `2 ** 3 ** 2`는 512, `-2 ** 2`는 -4이다.\n- 증감 연산자(`++ --`)가 없어 `a += 1`로 쓴다. 논리 연산은 `and`, `or`, `not`으로 쓴다.\n- 비교를 이어 쓸 수 있다: `1 < x < 5`는 `1 < x and x < 5`와 같다.\n- 조건 표현식은 `값1 if 조건 else 값2`이다.",
   "keyPoints": [
    "우선순위: 단항 > 산술(* / % > + -) > 시프트 > 관계 > 비트(& > ^ > |) > 논리(&& > ||) > 조건 > 대입 > 콤마",
    "단항·조건·대입 연산자는 오른쪽에서 왼쪽으로 결합한다.",
    "a++는 값을 사용한 뒤 증가, ++a는 증가한 뒤 사용한다.",
    "&&는 왼쪽이 거짓이면, ||는 왼쪽이 참이면 오른쪽을 계산하지 않는다(단락 평가).",
    "C·Java 정수 나눗셈은 0 쪽으로 버리고, Python의 //는 작은 쪽으로 내린다(-7 // 2 = -4).",
    "(double)7 / 2 = 3.5처럼 캐스트는 산술 연산보다 먼저 적용된다."
   ],
   "sources": [
    {
     "title": "cppreference - C Operator Precedence",
     "url": "https://en.cppreference.com/w/c/language/operator_precedence"
    },
    {
     "title": "Python 3 Language Reference - Expressions",
     "url": "https://docs.python.org/3/reference/expressions.html"
    },
    {
     "title": "The Java Tutorials - Bitwise and Bit Shift Operators",
     "url": "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op3.html"
    }
   ]
  },
  {
   "id": "gw3-u02-c03",
   "summary": "제어문은 실행 흐름을 바꾸는 문장으로 if·switch 선택문, for·while·do-while 반복문, break·continue가 있다. switch의 fall-through, do-while의 최소 1회 실행, break·continue를 포함한 반복문의 출력값 추적이 자주 출제된다.",
   "body": "## 제어문\n프로그램은 기본적으로 위에서 아래로 차례대로 실행된다(순차 구조). 제어문은 이 흐름을 바꾸는 문장으로, 조건에 따라 실행할 문장을 고르는 선택문(if, switch), 같은 문장을 되풀이하는 반복문(for, while, do-while), 흐름을 옮기는 break, continue, return이 있다.\n\n## if 문\n```c\nif (score >= 90) grade = 'A';\nelse if (score >= 80) grade = 'B';\nelse grade = 'C';\n```\n- 위에서부터 조건을 검사해 처음으로 참인 블록 하나만 실행한다.\n- C는 0이 아닌 값을 참으로 본다. Java의 조건식은 반드시 boolean이어야 한다.\n- Python은 `else if` 대신 `elif`를 쓰고 중괄호 대신 들여쓰기로 블록을 구분한다.\n\n## switch 문 (C, Java)\n- 식의 값과 일치하는 case로 이동해 그 아래 문장들을 실행하고, break를 만나면 switch를 빠져나간다.\n- break가 없으면 아래 case의 문장까지 이어서 실행한다(fall-through).\n- 일치하는 case가 없으면 default를 실행한다. default가 없으면 아무것도 실행하지 않는다.\n\n```c\nint n = 2, s = 0;\nswitch (n) {\n    case 1: s += 1;\n    case 2: s += 2;\n    case 3: s += 3; break;\n    default: s += 100;\n}\n/* case 2부터 시작해 break까지 실행: s = 2 + 3 = 5 */\n```\n- Python에는 switch 문이 없다(3.10부터 비슷한 역할의 match 문이 있다).\n\n## 반복문\n| 반복문 | 형식 | 특징 |\n|---|---|---|\n| for | `for (초기식; 조건식; 증감식)` | 초기식 1회 → 조건 검사 → 본문 → 증감식 → 조건 검사 순으로 반복 |\n| while | `while (조건식) { … }` | 조건을 먼저 검사하므로 한 번도 실행되지 않을 수 있다 |\n| do-while | `do { … } while (조건식);` | 본문을 먼저 실행하고 조건을 검사하므로 최소 1회 실행된다 |\n\n- Python은 `for 변수 in range(시작, 끝, 증가값)` 형식을 쓰며 끝 값은 포함하지 않는다. `range(5)`는 0~4, `range(1, 10, 3)`은 1, 4, 7, `range(10, 0, -3)`은 10, 7, 4, 1이다. Python에는 do-while이 없다.\n\n## break와 continue\n- break: 자신을 감싼 가장 안쪽 반복문(또는 switch)을 즉시 빠져나간다. 바깥 반복문은 계속된다.\n- continue: 이번 반복의 남은 문장을 건너뛰고 다음 반복으로 넘어간다. for 문은 증감식으로, while 문은 조건식으로 이동한다.\n\n```c\nint sum = 0;\nfor (int i = 1; i <= 10; i++) {\n    if (i % 2 == 0) continue;   /* 짝수는 건너뜀 */\n    if (i > 7) break;           /* 7보다 크면 반복 종료 */\n    sum += i;\n}\n/* 1, 3, 5, 7이 더해져 sum = 16 */\n```\n\n## 실행 흐름 추적 요령\n- 변수마다 열을 만들고 반복할 때마다 값의 변화를 표로 적는다.\n- 중첩 반복문은 바깥 반복 1회마다 안쪽 반복이 처음부터 끝까지 수행된다. 바깥 3회, 안쪽 4회이면 본문은 12회 실행된다.\n- 반복이 끝난 뒤의 반복 변수 값에 주의한다. `for (i = 0; i < 5; i++) { … }`가 끝나면 i는 5이다.\n\n> 암기: while은 '검사 후 실행', do-while은 '실행 후 검사'. switch는 break를 만날 때까지 아래로 흘러간다.",
   "keyPoints": [
    "switch 문에서 break가 없으면 아래 case의 문장까지 이어서 실행된다(fall-through).",
    "do-while은 본문을 먼저 실행하므로 조건이 처음부터 거짓이어도 1회 실행된다.",
    "break는 가장 안쪽 반복문을 빠져나가고, continue는 남은 문장을 건너뛰고 다음 반복으로 간다.",
    "for 문에서 continue를 만나면 증감식으로 이동한다.",
    "Python range(시작, 끝, 증가값)는 끝 값을 포함하지 않는다."
   ],
   "sources": [
    {
     "title": "cppreference - switch statement (C)",
     "url": "https://en.cppreference.com/w/c/language/switch"
    },
    {
     "title": "The Java Tutorials - The while and do-while Statements",
     "url": "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/while.html"
    },
    {
     "title": "Python Tutorial - More Control Flow Tools",
     "url": "https://docs.python.org/3/tutorial/controlflow.html"
    }
   ]
  },
  {
   "id": "gw3-u02-c04",
   "summary": "C 언어의 배열은 같은 자료형을 연속된 공간에 저장하고, 포인터는 주소를 저장한다. a[i]와 *(a + i)의 관계, 포인터 연산, 2차원 배열, 널 문자로 끝나는 문자열을 이용한 출력값 문제가 자주 나온다.",
   "body": "## 배열(Array)\n배열은 같은 자료형의 값 여러 개를 연속된 기억 공간에 저장하고 번호(인덱스)로 구분한다. 인덱스는 0부터 시작한다.\n\n```c\nint a[5] = {10, 20, 30};   /* a[0]=10, a[1]=20, a[2]=30, a[3]=0, a[4]=0 */\nint b[] = {1, 2, 3};       /* 원소 수가 3으로 자동 결정 */\n```\n- 초기값이 원소 수보다 적으면 나머지 원소는 0으로 채워진다.\n- 원소 수는 `sizeof(a) / sizeof(a[0])`로 구한다.\n- C는 인덱스 범위를 검사하지 않는다. a[5]처럼 범위를 벗어난 접근은 결과가 정의되지 않으므로 하면 안 된다.\n- 배열끼리는 `=`로 통째로 대입할 수 없다.\n\n## 2차원 배열\n```c\nint m[2][3] = {{1, 2, 3}, {4, 5, 6}};   /* m[행][열] */\n```\n- 메모리에는 행 우선(row-major)으로 1, 2, 3, 4, 5, 6 순서로 저장된다.\n- 선언할 때 행 수는 생략할 수 있지만 열 수는 생략할 수 없다: `int m[][3] = {{1, 2, 3}, {4, 5, 6}};`\n\n## 포인터(Pointer)\n포인터는 메모리 주소를 저장하는 변수이다. `int *p;`는 int형 변수의 주소를 저장하는 포인터 p를 선언한다.\n\n| 연산자 | 의미 | 예 |\n|---|---|---|\n| & (주소 연산자) | 변수의 주소를 구한다 | `p = &x;` |\n| * (간접 참조 연산자) | 포인터가 가리키는 곳의 값을 읽거나 바꾼다 | `*p = 20;` 이면 x가 20 |\n\n- 포인터 연산: `p + 1`은 주소를 1바이트가 아니라 가리키는 자료형의 크기만큼(int면 보통 4바이트) 증가시킨다.\n- 아무것도 가리키지 않는 포인터에는 NULL을 넣는다.\n\n## 배열과 포인터의 관계\n- 배열 이름은 식에서 첫 원소의 주소로 쓰인다: `a`는 `&a[0]`과 같다.\n- `a[i]`는 `*(a + i)`와 같고, `&a[i]`는 `a + i`와 같다.\n- `int *p = a;`이면 `p[i]`도 `a[i]`와 같다.\n- 포인터 변수는 `p++`처럼 다른 주소로 바꿀 수 있지만 배열 이름은 바꿀 수 없다(`a++` 불가).\n- `*p++`는 `*(p++)`로 해석되어, 현재 가리키는 값을 사용한 뒤 포인터를 다음 원소로 옮긴다. `(*p)++`는 가리키는 값을 1 증가시킨다.\n- 2차원 배열에서 `m[i]`는 i행의 시작 주소이고, `m[i][j]`는 `*(m[i] + j)`, `*(*(m + i) + j)`와 같다.\n\n```c\nint a[] = {10, 20, 30, 40, 50};\nint *p = a + 1;                            /* p는 a[1]을 가리킴 */\nprintf(\"%d %d %d\", *p, *(p + 2), p[1]);    /* 20 40 30 */\n```\n\n```fig 본문 예에서 p = a + 1 은 a[1]의 주소를 담으므로 *p, p[1], *(p+2)는 a[1], a[2], a[3]의 값이다\n<svg viewBox=\"0 0 400 240\">\n  <text class=\"t-sm t-pencil\" x=\"72\" y=\"11\">포인터 변수</text>\n  <text class=\"t-mono t-b t-r\" x=\"32\" y=\"36\">p</text>\n  <rect class=\"f-blue\" x=\"40\" y=\"22\" width=\"64\" height=\"28\"/><text class=\"t-mono\" x=\"72\" y=\"36\">a+1</text>\n  <polyline class=\"s-blue\" points=\"104,36 136,36 136,80\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect x=\"40\" y=\"80\" width=\"64\" height=\"36\"/><text x=\"72\" y=\"98\">10</text>\n  <rect class=\"f-blue\" x=\"104\" y=\"80\" width=\"64\" height=\"36\"/><text x=\"136\" y=\"98\">20</text>\n  <rect x=\"168\" y=\"80\" width=\"64\" height=\"36\"/><text x=\"200\" y=\"98\">30</text>\n  <rect x=\"232\" y=\"80\" width=\"64\" height=\"36\"/><text x=\"264\" y=\"98\">40</text>\n  <rect x=\"296\" y=\"80\" width=\"64\" height=\"36\"/><text x=\"328\" y=\"98\">50</text>\n  <text class=\"t-sm t-pencil t-r\" x=\"32\" y=\"131\">원소</text>\n  <text class=\"t-sm t-mono\" x=\"72\" y=\"131\">a[0]</text>\n  <text class=\"t-sm t-mono\" x=\"136\" y=\"131\">a[1]</text>\n  <text class=\"t-sm t-mono\" x=\"200\" y=\"131\">a[2]</text>\n  <text class=\"t-sm t-mono\" x=\"264\" y=\"131\">a[3]</text>\n  <text class=\"t-sm t-mono\" x=\"328\" y=\"131\">a[4]</text>\n  <text class=\"t-sm t-pencil t-r\" x=\"32\" y=\"150\">주소</text>\n  <text class=\"t-sm t-mono t-pencil\" x=\"72\" y=\"150\">a</text>\n  <text class=\"t-sm t-mono t-pencil\" x=\"136\" y=\"150\">a+1</text>\n  <text class=\"t-sm t-mono t-pencil\" x=\"200\" y=\"150\">a+2</text>\n  <text class=\"t-sm t-mono t-pencil\" x=\"264\" y=\"150\">a+3</text>\n  <text class=\"t-sm t-mono t-pencil\" x=\"328\" y=\"150\">a+4</text>\n  <line class=\"s-rule w1\" x1=\"40\" y1=\"166\" x2=\"360\" y2=\"166\"/>\n  <text class=\"t-mono t-blue\" x=\"136\" y=\"184\">*p</text>\n  <text class=\"t-mono t-blue\" x=\"200\" y=\"184\">p[1]</text>\n  <text class=\"t-mono t-blue\" x=\"264\" y=\"184\">*(p+2)</text>\n  <text x=\"136\" y=\"204\">20</text>\n  <text x=\"200\" y=\"204\">30</text>\n  <text x=\"264\" y=\"204\">40</text>\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"228\">printf 출력 순서: *p, *(p + 2), p[1] → 20 40 30</text>\n</svg>\n```\n\n## 문자열\n- C에는 문자열 자료형이 없고, 문자 배열 끝에 널 문자 '\\0'(값 0)을 붙여 문자열을 표현한다.\n\n```c\nchar s[] = \"KOREA\";   /* 'K','O','R','E','A','\\0' 로 6바이트 */\n```\n- `sizeof(s)`는 '\\0'을 포함한 6, `strlen(s)`(string.h)는 '\\0' 앞까지 센 5이다.\n- `printf(\"%s\", s)`는 '\\0'을 만날 때까지 출력한다.\n- 'A'는 문자 하나(char)이고, \"A\"는 'A'와 '\\0'으로 된 2바이트 문자열이다.\n- `char *p = \"KOREA\";`처럼 포인터로 문자열 상수를 가리킬 수 있지만, 문자열 상수의 내용을 바꾸면 안 된다.\n\n> 문자 배열의 크기를 정할 때는 널 문자 자리 1칸을 더해야 한다.",
   "keyPoints": [
    "a[i]는 *(a + i)와 같고, 배열 이름 a는 &a[0]과 같다.",
    "&는 변수의 주소를 구하고, *는 포인터가 가리키는 값을 읽거나 바꾼다.",
    "포인터에 1을 더하면 가리키는 자료형의 크기만큼 주소가 증가한다.",
    "2차원 배열은 행 우선으로 저장되고, 선언할 때 열 크기는 생략할 수 없다.",
    "문자열은 널 문자 '\\0'으로 끝나며, sizeof는 '\\0'을 포함하고 strlen은 포함하지 않는다."
   ],
   "sources": [
    {
     "title": "cppreference - Array declaration (C)",
     "url": "https://en.cppreference.com/w/c/language/array"
    },
    {
     "title": "cppreference - Member access operators (subscript, address-of, dereference)",
     "url": "https://en.cppreference.com/w/c/language/operator_member_access"
    },
    {
     "title": "cppreference - strlen",
     "url": "https://en.cppreference.com/w/c/string/byte/strlen"
    }
   ]
  },
  {
   "id": "gw3-u02-c05",
   "summary": "C 함수는 인수를 값으로 복사해 받으며, 주소(포인터)를 넘기면 호출한 쪽의 변수를 바꿀 수 있다. 값·주소 전달의 차이, 재귀 함수의 실행 순서, 구조체와 구조체 포인터(. 과 ->)를 이용한 출력값 문제가 출제된다.",
   "body": "## 함수(Function)\n함수는 특정 작업을 수행하는 코드 묶음으로, 이름으로 호출해 재사용한다.\n\n```c\nint add(int x, int y) {   /* 반환형 함수명(매개변수) */\n    return x + y;\n}\n/* int r = add(3, 4);  →  3, 4는 인수, r = 7 */\n```\n- 호출할 때 넘기는 값을 인수(실인수, argument), 이를 받는 변수를 매개변수(형식 매개변수, parameter)라 한다.\n- 반환값이 없으면 반환형을 void로 쓴다. return을 만나면 함수는 즉시 끝난다.\n- 함수를 main보다 뒤에 정의할 때는 main 앞에 함수 원형(prototype)을 선언한다.\n\n## 값에 의한 전달과 주소에 의한 전달\n| 구분 | 값에 의한 호출(Call by Value) | 주소에 의한 호출(Call by Reference) |\n|---|---|---|\n| 넘기는 것 | 변수의 값을 복사 | 변수의 주소 |\n| 함수 안에서 바꾸면 | 복사본만 바뀌고 원래 변수는 그대로 | `*포인터`로 원래 변수를 바꿀 수 있음 |\n| 호출 예 | `swap(a, b)` | `swap(&a, &b)` |\n\n```c\nvoid swap(int *x, int *y) {\n    int t = *x;\n    *x = *y;\n    *y = t;\n}\n/* main에서 swap(&a, &b); 를 호출하면 a와 b의 값이 실제로 바뀐다 */\n```\n\n```fig 값에 의한 호출은 복사본만 바꾸고, 주소에 의한 호출은 주소를 따라가 원래 변수를 바꾼다\n<svg viewBox=\"0 0 400 356\">\n  <text class=\"t-l t-b\" x=\"8\" y=\"14\">값에 의한 호출: swap(a, b)</text>\n  <rect x=\"8\" y=\"28\" width=\"150\" height=\"112\"/>\n  <text class=\"t-sm t-pencil\" x=\"83\" y=\"42\">main의 변수</text>\n  <text class=\"t-mono t-r\" x=\"54\" y=\"71\">a</text>\n  <rect x=\"62\" y=\"56\" width=\"74\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"99\" y=\"71\">3</text>\n  <text class=\"t-mono t-r\" x=\"54\" y=\"113\">b</text>\n  <rect x=\"62\" y=\"98\" width=\"74\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"99\" y=\"113\">5</text>\n  <rect x=\"242\" y=\"28\" width=\"150\" height=\"112\"/>\n  <text class=\"t-sm t-pencil\" x=\"317\" y=\"42\">swap의 매개변수</text>\n  <text class=\"t-mono t-r\" x=\"282\" y=\"71\">x</text>\n  <rect class=\"f-mark\" x=\"290\" y=\"56\" width=\"74\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"327\" y=\"71\">3 → 5</text>\n  <text class=\"t-mono t-r\" x=\"282\" y=\"113\">y</text>\n  <rect class=\"f-mark\" x=\"290\" y=\"98\" width=\"74\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"327\" y=\"113\">5 → 3</text>\n  <line class=\"dash\" x1=\"136\" y1=\"71\" x2=\"264\" y2=\"71\" marker-end=\"url(#bb-ar)\"/>\n  <line class=\"dash\" x1=\"136\" y1=\"113\" x2=\"264\" y2=\"113\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"59\">값 복사</text>\n  <text class=\"t-sm\" x=\"200\" y=\"101\">값 복사</text>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"156\">복사본 x, y만 바뀌고 a, b는 3, 5 그대로</text>\n  <text class=\"t-l t-b\" x=\"8\" y=\"184\">주소에 의한 호출: swap(&amp;a, &amp;b)</text>\n  <rect x=\"8\" y=\"198\" width=\"150\" height=\"112\"/>\n  <text class=\"t-sm t-pencil\" x=\"83\" y=\"212\">main의 변수</text>\n  <text class=\"t-mono t-r\" x=\"54\" y=\"241\">a</text>\n  <rect class=\"f-mark\" x=\"62\" y=\"226\" width=\"74\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"99\" y=\"241\">3 → 5</text>\n  <text class=\"t-mono t-r\" x=\"54\" y=\"283\">b</text>\n  <rect class=\"f-mark\" x=\"62\" y=\"268\" width=\"74\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"99\" y=\"283\">5 → 3</text>\n  <rect x=\"242\" y=\"198\" width=\"150\" height=\"112\"/>\n  <text class=\"t-sm t-pencil\" x=\"317\" y=\"212\">swap의 매개변수</text>\n  <text class=\"t-mono t-r\" x=\"282\" y=\"241\">x</text>\n  <rect x=\"290\" y=\"226\" width=\"74\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"327\" y=\"241\">&amp;a</text>\n  <text class=\"t-mono t-r\" x=\"282\" y=\"283\">y</text>\n  <rect x=\"290\" y=\"268\" width=\"74\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"327\" y=\"283\">&amp;b</text>\n  <line class=\"s-blue\" x1=\"264\" y1=\"241\" x2=\"138\" y2=\"241\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue\" x1=\"264\" y1=\"283\" x2=\"138\" y2=\"283\" marker-end=\"url(#bb-ar-b)\"/>\n  <text class=\"t-sm t-blue\" x=\"200\" y=\"229\">*x는 a</text>\n  <text class=\"t-sm t-blue\" x=\"200\" y=\"271\">*y는 b</text>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"326\">x, y에 든 주소로 찾아가 a, b를 직접 바꾼다</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"344\">(a = 3, b = 5는 예시 값)</text>\n</svg>\n```\n\n- C는 엄밀히 모든 인수를 값으로 복사해 넘긴다. 주소에 의한 호출은 '주소 값'을 복사해 넘긴 뒤 그 주소로 원래 변수에 접근하는 방식이다.\n- 배열을 인수로 넘기면 배열 전체가 복사되지 않고 첫 원소의 주소가 전달된다. 그래서 함수 안에서 원소를 바꾸면 원래 배열이 바뀐다.\n\n## 재귀 호출(Recursion)\n- 함수가 자기 자신을 다시 호출하는 것이다. 호출을 멈추는 종료 조건(기저 조건)이 반드시 있어야 한다. 없으면 호출이 끝없이 쌓여 스택 오버플로가 발생한다.\n- 호출될 때마다 매개변수와 지역 변수가 스택에 새로 쌓이고, 나중에 호출된 것부터 거꾸로 돌아온다.\n\n```c\nint fact(int n) {\n    if (n <= 1) return 1;       /* 종료 조건 */\n    return n * fact(n - 1);\n}\n/* fact(4) = 4 * fact(3) = 4 * 3 * fact(2) = 4 * 3 * 2 * fact(1) = 24 */\n```\n- 출력문의 위치에 따라 순서가 달라진다. 재귀 호출보다 앞에서 출력하면 3 2 1, 뒤에서 출력하면 1 2 3 순서가 된다.\n\n```c\nvoid f(int n) {\n    if (n == 0) return;\n    f(n - 1);\n    printf(\"%d \", n);   /* f(3)의 출력: 1 2 3 */\n}\n```\n\n## 구조체(struct)\n구조체는 서로 다른 자료형의 변수를 하나로 묶은 사용자 정의 자료형이다.\n\n```c\nstruct Student {\n    char name[20];\n    int score;\n};\nstruct Student s = {\"Kim\", 90};\nstruct Student *p = &s;\ns.score = 95;          /* 구조체 변수는 . 으로 접근 */\np->score = 100;        /* 구조체 포인터는 -> 로 접근 */\n(*p).score = 100;      /* p->score와 같은 의미 */\n```\n- `p->score`는 `(*p).score`와 같다. `*p.score`는 `.`이 `*`보다 우선순위가 높아 `*(p.score)`로 해석되므로 잘못된 표현이다.\n- 구조체 배열 `struct Student cls[3];`의 원소는 `cls[1].score` 또는 `(cls + 1)->score`로 접근한다.\n- 같은 구조체 형식의 변수끼리는 `=`로 대입할 수 있다(멤버가 모두 복사된다).\n- `typedef struct { ... } Student;`처럼 별칭을 만들면 `Student s;`로 선언할 수 있다.",
   "keyPoints": [
    "값에 의한 호출은 복사본을 넘기므로 함수 안에서 바꿔도 원래 변수는 바뀌지 않는다.",
    "주소(포인터)를 넘기면 함수 안에서 *p로 원래 변수를 바꿀 수 있다.",
    "배열을 인수로 넘기면 첫 원소의 주소가 전달된다.",
    "재귀 함수에는 반드시 종료 조건이 있어야 한다.",
    "구조체 변수는 .으로, 구조체 포인터는 ->로 멤버에 접근하며 p->m은 (*p).m과 같다."
   ],
   "sources": [
    {
     "title": "cppreference - Other operators: function call (C, call-by-value)",
     "url": "https://en.cppreference.com/w/c/language/operator_other"
    },
    {
     "title": "cppreference - Struct declaration (C)",
     "url": "https://en.cppreference.com/w/c/language/struct"
    },
    {
     "title": "cppreference - Member access operators (C)",
     "url": "https://en.cppreference.com/w/c/language/operator_member_access"
    }
   ]
  },
  {
   "id": "gw3-u02-c06",
   "summary": "선형 구조는 데이터가 한 줄로 이어진 자료구조로 배열, 연결 리스트, 스택, 큐, 데크가 있다. 선형·비선형 분류, 스택(LIFO)과 큐(FIFO)의 응용 분야, Push·Pop 결과와 가능한 출력 순서 판별이 자주 출제된다.",
   "body": "## 자료구조의 분류\n자료구조(Data Structure)는 데이터를 효율적으로 저장하고 처리하기 위해 정한 구조이다.\n\n| 구분 | 특징 | 종류 |\n|---|---|---|\n| 선형 구조 | 데이터가 한 줄로 이어져 앞뒤가 1:1 관계 | 배열, 선형 리스트(연속 리스트·연결 리스트), 스택, 큐, 데크 |\n| 비선형 구조 | 한 데이터 뒤에 여러 데이터가 올 수 있는 계층·망 관계 | 트리, 그래프 |\n\n## 배열과 연결 리스트\n| 구분 | 배열(연속 리스트) | 연결 리스트(Linked List) |\n|---|---|---|\n| 저장 방식 | 연속된 기억 공간에 차례로 저장 | 각 노드가 데이터와 다음 노드의 주소(포인터)를 갖고 흩어져 저장 |\n| 원소 접근 | 인덱스로 바로 접근해 빠름 | 첫 노드부터 차례로 따라가야 해 느림 |\n| 삽입·삭제 | 뒤의 원소들을 밀거나 당겨야 해 느림 | 포인터만 바꾸면 되어 쉬움 |\n| 기억 공간 | 포인터가 필요 없음 | 포인터를 저장할 공간이 추가로 필요 |\n\n- 연결 리스트에는 단순 연결 리스트, 이중 연결 리스트(앞·뒤 노드를 모두 가리킴), 원형 연결 리스트(마지막 노드가 첫 노드를 가리킴)가 있다.\n- 연결 리스트는 중간 연결이 끊어지면 그 뒤의 노드를 찾을 수 없다.\n\n## 스택(Stack)\n- 한쪽 끝(Top)에서만 삽입(Push)과 삭제(Pop)가 일어나는 구조이다. 나중에 들어간 것이 먼저 나오므로 후입선출(LIFO, Last In First Out)이라 한다.\n- 가득 찬 스택에 Push하면 오버플로(Overflow), 빈 스택에서 Pop하면 언더플로(Underflow)가 발생한다.\n- 응용 분야: 서브루틴(함수) 호출 시 복귀 주소 저장, 인터럽트 발생 시 복귀 주소 저장, 재귀 호출, 후위 표기식 계산, 깊이 우선 탐색(DFS), 실행 취소(Undo)\n\n```\nPush(x): Top이 n이면 Overflow, 아니면 Top = Top + 1, S[Top] = x\nPop():   Top이 0이면 Underflow, 아니면 x = S[Top], Top = Top - 1\n(크기 n인 스택 S, Top = 0은 빈 스택)\n```\n\n## 스택 출력 순서 판별\n넣는 순서가 정해져 있어도 Push와 Pop을 섞으면 꺼내는 순서가 여러 가지가 된다. A, B, C 순서로 넣을 때 가능한 출력은 ABC, ACB, BAC, BCA, CBA이고 CAB는 불가능하다. C를 가장 먼저 꺼냈다면 스택에는 A 위에 B가 남아 있으므로 B가 A보다 먼저 나와야 하기 때문이다.\n\n> 판별 요령: 어떤 원소를 꺼낸 순간 스택에 남아 있는 원소들은 반드시 넣은 순서의 역순으로 나온다.\n\n## 큐(Queue)\n- 한쪽 끝(Rear)에서 삽입하고 반대쪽 끝(Front)에서 삭제하는 구조이다. 먼저 들어간 것이 먼저 나오므로 선입선출(FIFO, First In First Out)이라 한다.\n- 응용 분야: 운영체제의 작업 스케줄링, 프린터 스풀, 입출력 버퍼, 너비 우선 탐색(BFS)\n- 원형 큐: 배열로 만든 큐에서 삭제로 앞쪽에 생긴 빈 공간을 다시 쓸 수 있도록 처음과 끝을 이어 붙인 큐이다.\n\n## 데크(Deque, Double-Ended Queue)\n- 양쪽 끝 모두에서 삽입과 삭제가 가능한 구조로, 스택과 큐의 성질을 함께 가진다.\n- 입력 제한 데크는 스크롤(Scroll)이라 하며, 삽입은 한쪽에서만 하고 삭제는 양쪽에서 한다.\n- 출력 제한 데크는 셸프(Shelf)라 하며, 삽입은 양쪽에서 하고 삭제는 한쪽에서만 한다.\n\n```fig 스택은 Top 한쪽에서만, 큐는 Rear에서 삽입하고 Front에서 삭제, 데크는 양쪽 끝 모두에서 삽입·삭제한다 (스택·큐는 A, B, C 순서로 넣은 상태)\n<svg viewBox=\"0 0 400 244\">\n  <text class=\"t-b\" x=\"72\" y=\"14\">스택 (LIFO)</text>\n  <text class=\"t-sm t-blue\" x=\"52\" y=\"40\">Push</text>\n  <text class=\"t-sm t-ok\" x=\"94\" y=\"40\">Pop</text>\n  <line class=\"s-blue\" x1=\"52\" y1=\"52\" x2=\"52\" y2=\"106\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-ok\" x1=\"94\" y1=\"106\" x2=\"94\" y2=\"52\" marker-end=\"url(#bb-ar-g)\"/>\n  <polyline points=\"26,80 26,214 120,214 120,80\"/>\n  <rect class=\"f-soft\" x=\"32\" y=\"110\" width=\"82\" height=\"30\"/><text x=\"73\" y=\"125\">C</text>\n  <rect class=\"f-soft\" x=\"32\" y=\"144\" width=\"82\" height=\"30\"/><text x=\"73\" y=\"159\">B</text>\n  <rect class=\"f-soft\" x=\"32\" y=\"178\" width=\"82\" height=\"30\"/><text x=\"73\" y=\"193\">A</text>\n  <text class=\"t-sm t-l\" x=\"124\" y=\"125\">← Top</text>\n  <text class=\"t-sm t-pencil\" x=\"73\" y=\"232\">Top 한쪽에서만</text>\n  <text class=\"t-b\" x=\"290\" y=\"14\">큐 (FIFO)</text>\n  <text class=\"t-sm t-ok\" x=\"206\" y=\"40\">삭제</text>\n  <text class=\"t-sm t-blue\" x=\"374\" y=\"40\">삽입</text>\n  <line class=\"s-ok\" x1=\"230\" y1=\"60\" x2=\"188\" y2=\"60\" marker-end=\"url(#bb-ar-g)\"/>\n  <line class=\"s-blue\" x1=\"394\" y1=\"60\" x2=\"352\" y2=\"60\" marker-end=\"url(#bb-ar-b)\"/>\n  <line x1=\"236\" y1=\"42\" x2=\"346\" y2=\"42\"/>\n  <line x1=\"236\" y1=\"78\" x2=\"346\" y2=\"78\"/>\n  <rect class=\"f-soft\" x=\"240\" y=\"45\" width=\"32\" height=\"30\"/><text x=\"256\" y=\"60\">A</text>\n  <rect class=\"f-soft\" x=\"275\" y=\"45\" width=\"32\" height=\"30\"/><text x=\"291\" y=\"60\">B</text>\n  <rect class=\"f-soft\" x=\"310\" y=\"45\" width=\"32\" height=\"30\"/><text x=\"326\" y=\"60\">C</text>\n  <text class=\"t-sm\" x=\"256\" y=\"92\">Front</text>\n  <text class=\"t-sm\" x=\"326\" y=\"92\">Rear</text>\n  <text class=\"t-b\" x=\"290\" y=\"136\">데크 (Deque)</text>\n  <line class=\"s-blue\" x1=\"188\" y1=\"174\" x2=\"230\" y2=\"174\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-ok\" x1=\"230\" y1=\"190\" x2=\"188\" y2=\"190\" marker-end=\"url(#bb-ar-g)\"/>\n  <line class=\"s-blue\" x1=\"394\" y1=\"174\" x2=\"352\" y2=\"174\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-ok\" x1=\"352\" y1=\"190\" x2=\"394\" y2=\"190\" marker-end=\"url(#bb-ar-g)\"/>\n  <line x1=\"236\" y1=\"164\" x2=\"346\" y2=\"164\"/>\n  <line x1=\"236\" y1=\"200\" x2=\"346\" y2=\"200\"/>\n  <rect class=\"f-soft\" x=\"240\" y=\"167\" width=\"32\" height=\"30\"/><text x=\"256\" y=\"182\">A</text>\n  <rect class=\"f-soft\" x=\"275\" y=\"167\" width=\"32\" height=\"30\"/><text x=\"291\" y=\"182\">B</text>\n  <rect class=\"f-soft\" x=\"310\" y=\"167\" width=\"32\" height=\"30\"/><text x=\"326\" y=\"182\">C</text>\n  <text class=\"t-sm\" x=\"212\" y=\"214\">삽입·삭제</text>\n  <text class=\"t-sm\" x=\"366\" y=\"214\">삽입·삭제</text>\n</svg>\n```\n\n```sim stack\n{}\n```\n\n> 스택은 Top 하나(LIFO), 큐는 Front와 Rear 두 개(FIFO), 데크는 양쪽 끝 모두에서 입출력한다.",
   "keyPoints": [
    "선형 구조: 배열, 선형 리스트, 스택, 큐, 데크 / 비선형 구조: 트리, 그래프",
    "연결 리스트는 삽입·삭제가 쉽지만 포인터 공간이 더 필요하고 원소 접근이 느리다.",
    "스택은 후입선출(LIFO), 큐는 선입선출(FIFO) 구조이다.",
    "스택 응용: 서브루틴 복귀 주소 저장, 인터럽트 처리, 재귀 호출, 후위 표기식 계산, DFS",
    "큐 응용: 운영체제 작업 스케줄링, 프린터 스풀, 버퍼, BFS",
    "입력 제한 데크는 스크롤(Scroll), 출력 제한 데크는 셸프(Shelf)이다."
   ],
   "sources": [
    {
     "title": "위키백과 - 스택",
     "url": "https://ko.wikipedia.org/wiki/스택"
    },
    {
     "title": "위키백과 - 큐 (자료 구조)",
     "url": "https://ko.wikipedia.org/wiki/큐_(자료_구조)"
    },
    {
     "title": "Wikipedia - Double-ended queue",
     "url": "https://en.wikipedia.org/wiki/Double-ended_queue"
    }
   ]
  },
  {
   "id": "gw3-u02-c07",
   "summary": "트리는 사이클이 없는 계층 구조의 비선형 자료구조이다. 차수·단말 노드 같은 용어, 이진 트리의 성질, 전위·중위·후위 순회 결과, 중위·전위·후위 수식 표기법 변환이 자주 출제된다.",
   "body": "## 트리(Tree)\n트리는 노드(Node)와 노드를 잇는 가지(Branch)로 이루어지며, 사이클(cycle)이 없는 계층 구조의 비선형 자료구조이다. 조직도나 폴더 구조처럼 위에서 아래로 갈라지는 관계를 나타낸다.\n\n```\n          A\n        / | \\\n       B  C  D\n      / \\     \\\n     E   F     G\n              / \\\n             H   I\n```\n\n| 용어 | 뜻 | 위 트리에서 |\n|---|---|---|\n| 근 노드(Root) | 가장 위에 있는 노드 | A |\n| 차수(Degree) | 한 노드가 가진 자식(서브트리)의 수 | A는 3, B는 2, D는 1 |\n| 트리의 차수 | 노드들의 차수 중 가장 큰 값 | 3 |\n| 단말 노드(Terminal, Leaf) | 자식이 없는(차수 0) 노드 | C, E, F, H, I (5개) |\n| 비단말 노드 | 자식이 있는 노드 | A, B, D, G |\n| 형제 노드(Sibling) | 같은 부모를 가진 노드 | B, C, D |\n| 레벨(Level) | 근 노드를 1로 하고 아래로 갈수록 1씩 증가 | H, I는 레벨 4 |\n| 깊이(Depth) | 트리에서 가장 큰 레벨 | 4 |\n\n```fig 본문의 트리: 레벨은 근 노드를 1로 세고, 칠한 노드가 자식이 없는 단말 노드다\n<svg viewBox=\"0 0 400 258\">\n  <text class=\"t-sm t-pencil t-l\" x=\"8\" y=\"26\">레벨 1</text>\n  <text class=\"t-sm t-pencil t-l\" x=\"8\" y=\"86\">레벨 2</text>\n  <text class=\"t-sm t-pencil t-l\" x=\"8\" y=\"146\">레벨 3</text>\n  <text class=\"t-sm t-pencil t-l\" x=\"8\" y=\"206\">레벨 4</text>\n  <rect class=\"s-pencil w1 dash\" x=\"128\" y=\"66\" width=\"208\" height=\"40\" rx=\"8\"/>\n  <text class=\"t-sm t-pencil\" x=\"232\" y=\"118\">형제 노드</text>\n  <line x1=\"218.1\" y1=\"35.1\" x2=\"163.9\" y2=\"76.9\"/>\n  <line x1=\"230.0\" y1=\"41.0\" x2=\"230.0\" y2=\"71.0\"/>\n  <line x1=\"242.0\" y1=\"35.0\" x2=\"298.0\" y2=\"77.0\"/>\n  <line x1=\"143.7\" y1=\"98.5\" x2=\"120.3\" y2=\"133.5\"/>\n  <line x1=\"160.3\" y1=\"98.5\" x2=\"183.7\" y2=\"133.5\"/>\n  <line x1=\"310.0\" y1=\"101.0\" x2=\"310.0\" y2=\"131.0\"/>\n  <line x1=\"303.3\" y1=\"159.4\" x2=\"286.7\" y2=\"192.6\"/>\n  <line x1=\"316.7\" y1=\"159.4\" x2=\"333.3\" y2=\"192.6\"/>\n  <circle class=\"f-paper\" cx=\"230\" cy=\"26\" r=\"15\"/><text x=\"230\" y=\"26\">A</text>\n  <circle class=\"f-paper\" cx=\"152\" cy=\"86\" r=\"15\"/><text x=\"152\" y=\"86\">B</text>\n  <circle class=\"f-mark\" cx=\"230\" cy=\"86\" r=\"15\"/><text x=\"230\" y=\"86\">C</text>\n  <circle class=\"f-paper\" cx=\"310\" cy=\"86\" r=\"15\"/><text x=\"310\" y=\"86\">D</text>\n  <circle class=\"f-mark\" cx=\"112\" cy=\"146\" r=\"15\"/><text x=\"112\" y=\"146\">E</text>\n  <circle class=\"f-mark\" cx=\"192\" cy=\"146\" r=\"15\"/><text x=\"192\" y=\"146\">F</text>\n  <circle class=\"f-paper\" cx=\"310\" cy=\"146\" r=\"15\"/><text x=\"310\" y=\"146\">G</text>\n  <circle class=\"f-mark\" cx=\"280\" cy=\"206\" r=\"15\"/><text x=\"280\" y=\"206\">H</text>\n  <circle class=\"f-mark\" cx=\"340\" cy=\"206\" r=\"15\"/><text x=\"340\" y=\"206\">I</text>\n  <text class=\"t-sm t-l\" x=\"252\" y=\"26\">근 노드 · 차수 3</text>\n  <text class=\"t-sm t-r\" x=\"124\" y=\"86\">차수 2</text>\n  <text class=\"t-sm t-l\" x=\"342\" y=\"86\">차수 1</text>\n  <circle class=\"f-mark\" cx=\"24\" cy=\"244\" r=\"8\"/><text class=\"t-sm t-l\" x=\"38\" y=\"244\">단말 노드: C, E, F, H, I (5개)</text>\n  <text class=\"t-sm t-l\" x=\"250\" y=\"244\">트리의 차수 3 · 깊이 4</text>\n</svg>\n```\n\n- 레벨과 깊이를 0부터 세는 자료도 있다. 문제에 기준이 주어지면 그 기준을 따른다.\n\n## 이진 트리(Binary Tree)\n- 모든 노드의 차수가 2 이하이고, 자식을 왼쪽과 오른쪽으로 구분하는 트리이다.\n- 근 노드의 레벨을 1로 할 때, 레벨 i에 있을 수 있는 노드는 최대 2^(i-1)개이고, 깊이가 k인 이진 트리의 노드는 최대 2^k - 1개이다.\n- 단말 노드 수는 차수가 2인 노드 수보다 1 많다(n0 = n2 + 1).\n\n| 종류 | 특징 |\n|---|---|\n| 포화 이진 트리 | 모든 레벨이 노드로 꽉 찬 이진 트리 |\n| 완전 이진 트리 | 마지막 레벨을 제외하면 꽉 차 있고, 마지막 레벨은 왼쪽부터 차례로 채운 이진 트리 |\n| 사향 이진 트리 | 모든 노드가 한쪽 방향의 자식만 가진 이진 트리 |\n\n## 트리 순회(Traversal)\n이진 트리의 모든 노드를 한 번씩 방문하는 방법이다. 근(Root)을 언제 방문하느냐에 따라 이름이 붙고, 왼쪽 서브트리는 항상 오른쪽보다 먼저 순회한다.\n\n| 순회 | 방문 순서 |\n|---|---|\n| 전위 순회(Preorder) | Root → Left → Right |\n| 중위 순회(Inorder) | Left → Root → Right |\n| 후위 순회(Postorder) | Left → Right → Root |\n\n```\n        A\n       / \\\n      B   C\n     / \\   \\\n    D   E   F\n       /\n      G\n```\n- 전위: A B D E G C F\n- 중위: D B G E A C F\n- 후위: D G E B F C A\n\n```fig 본문의 이진 트리와 순회 결과: C의 자식 F는 오른쪽, E의 자식 G는 왼쪽 자식이다\n<svg viewBox=\"0 0 400 216\">\n  <line x1=\"100.2\" y1=\"35.4\" x2=\"69.8\" y2=\"70.6\"/>\n  <line x1=\"119.8\" y1=\"35.4\" x2=\"150.2\" y2=\"70.6\"/>\n  <line x1=\"53.1\" y1=\"95.3\" x2=\"36.9\" y2=\"126.7\"/>\n  <line x1=\"66.9\" y1=\"95.3\" x2=\"83.1\" y2=\"126.7\"/>\n  <line x1=\"166.9\" y1=\"95.3\" x2=\"183.1\" y2=\"126.7\"/>\n  <line x1=\"84.3\" y1=\"153.9\" x2=\"71.7\" y2=\"184.1\"/>\n  <circle class=\"f-paper\" cx=\"110\" cy=\"24\" r=\"15\"/><text x=\"110\" y=\"24\">A</text>\n  <circle class=\"f-paper\" cx=\"60\" cy=\"82\" r=\"15\"/><text x=\"60\" y=\"82\">B</text>\n  <circle class=\"f-paper\" cx=\"160\" cy=\"82\" r=\"15\"/><text x=\"160\" y=\"82\">C</text>\n  <circle class=\"f-paper\" cx=\"30\" cy=\"140\" r=\"15\"/><text x=\"30\" y=\"140\">D</text>\n  <circle class=\"f-paper\" cx=\"90\" cy=\"140\" r=\"15\"/><text x=\"90\" y=\"140\">E</text>\n  <circle class=\"f-paper\" cx=\"190\" cy=\"140\" r=\"15\"/><text x=\"190\" y=\"140\">F</text>\n  <circle class=\"f-paper\" cx=\"66\" cy=\"198\" r=\"15\"/><text x=\"66\" y=\"198\">G</text>\n  <text class=\"t-b t-l\" x=\"234\" y=\"40\">전위</text><text class=\"t-sm t-pencil t-l\" x=\"272\" y=\"40\">Root → Left → Right</text>\n  <text class=\"t-mono t-l\" x=\"234\" y=\"62\">A B D E G C F</text>\n  <text class=\"t-b t-l\" x=\"234\" y=\"104\">중위</text><text class=\"t-sm t-pencil t-l\" x=\"272\" y=\"104\">Left → Root → Right</text>\n  <text class=\"t-mono t-l\" x=\"234\" y=\"126\">D B G E A C F</text>\n  <text class=\"t-b t-l\" x=\"234\" y=\"168\">후위</text><text class=\"t-sm t-pencil t-l\" x=\"272\" y=\"168\">Left → Right → Root</text>\n  <text class=\"t-mono t-l\" x=\"234\" y=\"190\">D G E B F C A</text>\n</svg>\n```\n\n```sim tree\n{}\n```\n\n> 서브트리를 만나면 그 서브트리 안에서 같은 규칙을 다시 적용한다.\n\n## 수식 표기법\n| 표기법 | 형식 | 예 |\n|---|---|---|\n| 전위 표기(Prefix) | 연산자 → 피연산자 → 피연산자 | + A B |\n| 중위 표기(Infix) | 피연산자 → 연산자 → 피연산자 | A + B |\n| 후위 표기(Postfix) | 피연산자 → 피연산자 → 연산자 | A B + |\n\n### 중위 표기를 후위·전위로 바꾸기\n1. 연산 우선순위에 따라 연산 하나하나를 괄호로 묶는다.\n2. 후위는 각 연산자를 자기 괄호의 닫는 괄호 자리로, 전위는 여는 괄호 자리로 옮긴다.\n3. 괄호를 모두 지운다.\n\n예: `A + B * C - D` → `((A + (B * C)) - D)` → 후위 `A B C * + D -`, 전위 `- + A * B C D`\n\n### 후위 표기를 중위로 바꾸기\n왼쪽부터 읽다가 연산자를 만나면 바로 앞의 피연산자 두 개를 그 연산자로 묶는다. `A B C * + D -`는 `B * C`를 먼저 묶고, `A + (B * C)`를 묶은 뒤, `(A + (B * C)) - D`가 된다.\n\n### 후위 표기식 계산 (스택 이용)\n피연산자는 스택에 넣고, 연산자를 만나면 두 개를 꺼내 계산한 결과를 다시 넣는다. 먼저 꺼낸 값이 오른쪽 피연산자이다. 예: `3 4 + 2 *`는 3, 4를 넣고 +에서 7, 2를 넣고 *에서 14가 된다.\n\n- 수식을 트리로 나타내면(수식 트리) 전위 순회 결과가 전위 표기, 중위 순회 결과가 중위 표기, 후위 순회 결과가 후위 표기가 된다.",
   "keyPoints": [
    "차수는 노드의 자식 수, 트리의 차수는 그중 최댓값, 단말 노드는 차수가 0인 노드이다.",
    "이진 트리(근 노드 레벨 1 기준): 레벨 i의 최대 노드 수 2^(i-1), 깊이 k의 최대 노드 수 2^k - 1, 단말 노드 수 = 차수 2인 노드 수 + 1",
    "전위는 Root-Left-Right, 중위는 Left-Root-Right, 후위는 Left-Right-Root 순서로 방문한다.",
    "중위식을 연산마다 괄호로 묶고 연산자를 닫는 괄호로 옮기면 후위, 여는 괄호로 옮기면 전위가 된다.",
    "후위 표기식은 스택으로 계산하며, 연산자를 만나면 두 값을 꺼내 계산한다."
   ],
   "sources": [
    {
     "title": "위키백과 - 이진 트리",
     "url": "https://ko.wikipedia.org/wiki/이진_트리"
    },
    {
     "title": "위키백과 - 트리 순회",
     "url": "https://ko.wikipedia.org/wiki/트리_순회"
    },
    {
     "title": "위키백과 - 역폴란드 표기법",
     "url": "https://ko.wikipedia.org/wiki/역폴란드_표기법"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "gw3-u01-c01-q1",
   "conceptId": "gw3-u01-c01",
   "type": "mc",
   "stem": "다음 중 웹 애플리케이션 서버(WAS)에 해당하지 않는 것은?",
   "choices": [
    "Apache Tomcat",
    "JEUS",
    "Nginx",
    "IBM WebSphere"
   ],
   "answer": 2,
   "explanation": "Nginx는 정적 콘텐츠 제공과 요청 전달을 주로 맡는 웹 서버이다. Tomcat, JEUS, WebSphere는 프로그램을 실행해 동적 콘텐츠를 만드는 WAS로 분류한다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u01-c01-q2",
   "conceptId": "gw3-u01-c01",
   "type": "mc",
   "stem": "프레임워크의 특성 중, 객체의 생성과 실행 흐름에 대한 제어권을 개발자 코드가 아니라 프레임워크가 갖는 특성은?",
   "choices": [
    "제어의 역흐름",
    "모듈화",
    "재사용성",
    "확장성"
   ],
   "answer": 0,
   "explanation": "프레임워크가 객체의 생성·생명주기와 실행 흐름을 관리하고 개발자 코드를 호출하는 것을 제어의 역흐름(IoC)이라 한다. 모듈화는 캡슐화로 변경 영향을 줄이는 것, 재사용성은 모듈 재사용, 확장성은 다형성을 이용한 인터페이스 확장이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u01-c01-q3",
   "conceptId": "gw3-u01-c01",
   "type": "mc",
   "stem": "서버 개발 프레임워크와 주로 사용하는 프로그래밍 언어의 연결이 옳지 않은 것은?",
   "choices": [
    "Spring - Java",
    "CodeIgniter - JavaScript",
    "Django - Python",
    "Ruby on Rails - Ruby"
   ],
   "answer": 1,
   "explanation": "CodeIgniter는 PHP 기반 프레임워크이다. Spring은 Java, Django는 Python, Ruby on Rails는 Ruby 기반이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u01-c01-q4",
   "conceptId": "gw3-u01-c01",
   "type": "mc",
   "stem": "전자정부 표준프레임워크에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "스프링 프레임워크 등 검증된 오픈 소스를 기반으로 한다.",
    "공공 정보시스템이 특정 업체나 기술에 종속되는 것을 막고 재사용성을 높이기 위해 보급되었다.",
    "실행환경, 개발환경, 운영환경, 관리환경과 공통 컴포넌트로 구성된다.",
    "공공기관만 구매할 수 있는 유료 상용 제품으로, 소스 코드가 공개되지 않는다."
   ],
   "answer": 3,
   "explanation": "전자정부 표준프레임워크는 Apache 2.0 라이선스의 오픈 소스로 무상 제공된다. 스프링 기반이라는 점, 업체 종속 해소와 재사용성 향상이 목적이라는 점, 4대 환경과 공통 컴포넌트로 구성된다는 점은 맞는 설명이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u01-c02-q1",
   "conceptId": "gw3-u01-c02",
   "type": "mc",
   "stem": "소프트웨어 구현 단계 보안 약점 유형 중 '시간 및 상태'에 해당하는 것은?",
   "choices": [
    "SQL 삽입",
    "경쟁 조건(TOCTOU)",
    "널 포인터 역참조",
    "제거되지 않은 디버그 코드"
   ],
   "answer": 1,
   "explanation": "검사 시점과 사용 시점 사이에 자원 상태가 바뀌는 경쟁 조건(TOCTOU)은 시간 및 상태 유형이다. SQL 삽입은 입력데이터 검증 및 표현, 널 포인터 역참조는 코드오류, 남은 디버그 코드는 캡슐화 유형이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u01-c02-q2",
   "conceptId": "gw3-u01-c02",
   "type": "mc",
   "stem": "구현 단계 보안 약점 유형과 대표 보안 약점의 연결이 옳지 않은 것은?",
   "choices": [
    "입력데이터 검증 및 표현 - 크로스사이트 스크립트(XSS)",
    "보안기능 - 하드코드된 중요정보",
    "코드오류 - 초기화되지 않은 변수 사용",
    "API 오용 - 오류 메시지를 통한 정보 노출"
   ],
   "answer": 3,
   "explanation": "오류 메시지를 통한 정보 노출은 에러처리 유형이다. API 오용의 대표 약점은 DNS lookup에 의존한 보안 결정, 취약한 API 사용이다. 나머지 연결은 옳다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u01-c02-q3",
   "conceptId": "gw3-u01-c02",
   "type": "mc",
   "stem": "API(Application Programming Interface)에 대한 설명으로 옳은 것은?",
   "choices": [
    "응용 프로그램이 운영체제나 라이브러리, 다른 서비스의 기능을 사용할 수 있도록 호출 방법을 정해 둔 인터페이스",
    "작성한 소스 코드를 기계어로 번역해 실행 파일을 만드는 프로그램",
    "소스 코드의 변경 이력을 저장하고 관리하는 도구",
    "사용자 개입 없이 대량의 데이터를 일괄 처리하는 프로그램"
   ],
   "answer": 0,
   "explanation": "API는 다른 소프트웨어의 기능을 호출하는 방법을 정한 인터페이스이다. 기계어 번역은 컴파일러, 변경 이력 관리는 형상관리 도구, 일괄 처리는 배치 프로그램에 대한 설명이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u01-c02-q4",
   "conceptId": "gw3-u01-c02",
   "type": "mc",
   "stem": "Open API에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "누구나 사용할 수 있도록 공개된 API이다.",
    "회원 가입 후 발급받은 인증 키를 이용해 호출하게 하는 경우가 많다.",
    "Open API를 제공하려면 서비스의 전체 소스 코드를 함께 공개해야 한다.",
    "공공데이터포털의 공공데이터 조회 서비스가 대표적인 예이다."
   ],
   "answer": 2,
   "explanation": "Open API는 기능을 호출하는 방법(인터페이스)을 공개하는 것이지 서비스의 소스 코드를 공개하는 것이 아니다. 누구나 사용 가능, 인증 키 발급 방식, 공공데이터포털 예시는 맞는 설명이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u01-c02-q5",
   "conceptId": "gw3-u01-c02",
   "type": "mc",
   "stem": "서버 프로그램의 구성 요소 중, 데이터베이스에 접근해 데이터를 조회·저장하는 기능을 전담하는 객체는?",
   "choices": [
    "DTO",
    "DAO",
    "Controller",
    "View"
   ],
   "answer": 1,
   "explanation": "DAO(Data Access Object)는 데이터베이스 접근을 전담한다. DTO는 계층 사이에 데이터를 담아 전달하는 객체, Controller는 요청을 받아 Service를 호출하는 객체, View는 결과를 보여 주는 화면이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u01-c03-q1",
   "conceptId": "gw3-u01-c03",
   "type": "mc",
   "stem": "배치 프로그램의 필수 요소에 해당하지 않는 것은?",
   "choices": [
    "대용량 데이터",
    "자동화",
    "사용자와의 실시간 상호작용",
    "견고성"
   ],
   "answer": 2,
   "explanation": "배치 프로그램은 사용자와의 상호작용 없이 일괄 처리하는 프로그램이므로 실시간 상호작용은 필수 요소가 아니다. 필수 요소는 대용량 데이터, 자동화, 견고성, 안정성·신뢰성, 성능이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u01-c03-q2",
   "conceptId": "gw3-u01-c03",
   "type": "mc",
   "stem": "배치 프로그램의 필수 요소 중, 잘못된 데이터나 중복 데이터가 들어와도 비정상적으로 중단되지 않고 처리를 계속해야 한다는 요소는?",
   "choices": [
    "견고성",
    "안정성",
    "자동화",
    "성능"
   ],
   "answer": 0,
   "explanation": "비정상 데이터에도 중단 없이 동작해야 한다는 것은 견고성이다. 안정성(신뢰성)은 오류의 발생 시점·위치를 추적할 수 있어야 한다는 것, 자동화는 사용자 개입 없이 동작하는 것, 성능은 정해진 시간 안에 다른 프로그램을 방해하지 않고 끝내는 것이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u01-c03-q3",
   "conceptId": "gw3-u01-c03",
   "type": "mc",
   "stem": "배치 프로그램의 유형 중, 사용자가 명시적으로 요청할 때마다 실행되는 것은?",
   "choices": [
    "정기 배치",
    "이벤트성 배치",
    "온라인 트랜잭션 처리(OLTP)",
    "On-Demand 배치"
   ],
   "answer": 3,
   "explanation": "사용자의 요청이 있을 때 실행하는 배치는 On-Demand 배치이다. 정기 배치는 정해진 주기에, 이벤트성 배치는 미리 정한 조건을 만족할 때 실행된다. OLTP는 요청을 즉시 처리하는 온라인 처리 방식으로 배치 유형이 아니다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u01-c03-q4",
   "conceptId": "gw3-u01-c03",
   "type": "mc",
   "stem": "수행할 작업과 실행 일정을 정의하는 트리거를 분리하여 유연성을 높인, 자바로 작성된 오픈 소스 작업 스케줄러는?",
   "choices": [
    "Spring Batch",
    "cron",
    "Quartz",
    "Jenkins"
   ],
   "answer": 2,
   "explanation": "Quartz는 Job과 Trigger를 분리해 한 작업에 여러 일정을 붙이거나 일정만 바꿀 수 있게 한 자바 스케줄러이다. cron은 UNIX·Linux 기본 스케줄러이고, Spring Batch는 배치 처리 프레임워크, Jenkins는 빌드 자동화 도구이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u01-c03-q5",
   "conceptId": "gw3-u01-c03",
   "type": "mc",
   "stem": "Linux의 crontab에 다음과 같이 등록했을 때 작업이 실행되는 시점은?",
   "code": "30 1 * * 0 /home/batch/weekly.sh",
   "choices": [
    "매일 1시 30분",
    "매주 일요일 1시 30분",
    "매월 1일 0시 30분",
    "매주 일요일 30분마다"
   ],
   "answer": 1,
   "explanation": "cron 필드는 '분 시 일 월 요일' 순서이므로 분=30, 시=1, 일·월=모든 값, 요일=0(일요일)이다. 따라서 매주 일요일 1시 30분에 실행된다. 요일 필드가 *였다면 매일 1시 30분이 된다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c01-q1",
   "conceptId": "gw3-u02-c01",
   "type": "mc",
   "stem": "Java의 기본 자료형과 크기의 연결이 옳은 것은?",
   "choices": [
    "byte - 2바이트",
    "long - 4바이트",
    "char - 2바이트",
    "float - 8바이트"
   ],
   "answer": 2,
   "explanation": "Java의 char는 16비트 유니코드 문자를 저장하므로 2바이트이다. byte는 1바이트, long은 8바이트, float는 4바이트이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c01-q2",
   "conceptId": "gw3-u02-c01",
   "type": "mc",
   "stem": "C 언어에서 변수명으로 사용할 수 없는 것은?",
   "choices": [
    "total_sum",
    "3rd_value",
    "_count",
    "value3"
   ],
   "answer": 1,
   "explanation": "변수명은 숫자로 시작할 수 없으므로 3rd_value는 사용할 수 없다. 밑줄로 시작하는 _count, 중간·끝에 숫자나 밑줄이 있는 total_sum, value3은 사용할 수 있다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c01-q3",
   "conceptId": "gw3-u02-c01",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과는?",
   "code": "#include <stdio.h>\nint f(void) {\n    static int s = 10;\n    int a = 10;\n    s += 5;\n    a += 5;\n    return s + a;\n}\nint main(void) {\n    int r = 0;\n    r += f();\n    r += f();\n    printf(\"%d\\n\", r);\n    return 0;\n}",
   "choices": [
    "55",
    "60",
    "65",
    "70"
   ],
   "answer": 2,
   "explanation": "static 변수 s는 처음 한 번만 10으로 초기화되고 값이 유지되며, 지역 변수 a는 호출마다 10으로 새로 만들어진다. 첫 호출은 s=15, a=15로 30, 두 번째 호출은 s=20, a=15로 35를 반환해 r=65이다. s가 매번 다시 초기화된다고 보면 60이 된다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c01-q4",
   "conceptId": "gw3-u02-c01",
   "type": "mc",
   "stem": "C 언어의 기억 클래스에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "auto 변수는 선언된 블록을 벗어나면 소멸한다.",
    "static 지역 변수는 함수 호출이 끝나도 값이 유지된다.",
    "extern은 다른 파일 등 외부에 정의된 전역 변수를 참조할 때 쓴다.",
    "register 변수는 주소 연산자(&)로 주소를 구해 포인터에 저장할 수 있다."
   ],
   "answer": 3,
   "explanation": "register로 선언한 변수에는 주소 연산자 &를 쓸 수 없다. auto는 블록을 벗어나면 소멸하고, static 지역 변수는 값이 유지되며, extern은 외부에 정의된 전역 변수를 참조한다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c01-q5",
   "conceptId": "gw3-u02-c01",
   "type": "mc",
   "stem": "다음 Java 문장 중 컴파일 오류가 발생하는 것은?",
   "choices": [
    "float f = 3.14;",
    "double d = 3.14;",
    "long n = 100L;",
    "char c = 'A';"
   ],
   "answer": 0,
   "explanation": "Java에서 소수점이 있는 리터럴은 기본적으로 double이므로 float 변수에 넣으려면 3.14f처럼 f를 붙여야 한다. double에 3.14, long에 100L, char에 'A'를 넣는 것은 올바르다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c01-q6",
   "conceptId": "gw3-u02-c01",
   "type": "mc",
   "stem": "Python의 변수와 자료형에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "변수의 자료형은 대입된 값에 따라 정해지며 type() 함수로 확인할 수 있다.",
    "int 자료형은 표현할 수 있는 크기에 고정된 제한이 없다.",
    "bool 값 True는 산술 연산에서 1처럼 계산된다.",
    "변수를 만들 때 int, float 같은 자료형을 반드시 먼저 선언해야 한다."
   ],
   "answer": 3,
   "explanation": "Python은 동적 타이핑 언어라서 자료형을 선언하지 않고 값을 대입하면 그 값에 따라 자료형이 정해진다. int는 크기 제한이 없고, True + True는 2가 된다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c02-q1",
   "conceptId": "gw3-u02-c02",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과는?",
   "code": "#include <stdio.h>\nint main(void) {\n    int a = 5, b = 3;\n    int r = a << 1 | b & 2;\n    printf(\"%d\\n\", r);\n    return 0;\n}",
   "choices": [
    "2",
    "10",
    "11",
    "14"
   ],
   "answer": 1,
   "explanation": "우선순위는 시프트 > 비트 AND > 비트 OR이다. a << 1은 10(1010), b & 2는 3 & 2 = 2(0010)이고, 10 | 2 = 1010 | 0010 = 1010이므로 10이다. 왼쪽부터 (10 | 3) & 2로 계산하면 2가 나오는데, 이는 우선순위를 무시한 결과이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c02-q2",
   "conceptId": "gw3-u02-c02",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과는?",
   "code": "#include <stdio.h>\nint main(void) {\n    int a = 5, b, c;\n    b = a++ + 3;\n    c = --a * 2;\n    printf(\"%d %d %d\\n\", a, b, c);\n    return 0;\n}",
   "choices": [
    "5 8 10",
    "6 8 12",
    "5 9 10",
    "6 9 12"
   ],
   "answer": 0,
   "explanation": "b = a++ + 3에서는 a의 현재 값 5를 써서 b = 8이 되고 그 뒤 a는 6이 된다. c = --a * 2에서는 a를 먼저 5로 줄인 뒤 곱하므로 c = 10이다. 따라서 a=5, b=8, c=10이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c02-q3",
   "conceptId": "gw3-u02-c02",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과는?",
   "code": "#include <stdio.h>\nint main(void) {\n    int x = 0, y = 5, z = 0;\n    if (x++ > 0 && y-- > 0) z = 1;\n    if (x > 0 || y++ > 0) z += 10;\n    printf(\"%d %d %d\\n\", x, y, z);\n    return 0;\n}",
   "choices": [
    "1 4 10",
    "0 5 10",
    "1 5 10",
    "1 6 11"
   ],
   "answer": 2,
   "explanation": "첫 if에서 x++ > 0은 0 > 0으로 거짓이고 x는 1이 된다. &&의 왼쪽이 거짓이므로 y--는 실행되지 않는다. 둘째 if에서 x > 0이 참이므로 ||의 오른쪽 y++는 실행되지 않고 z는 10이 된다. 따라서 x=1, y=5, z=10이다.",
   "difficulty": 3
  },
  {
   "id": "gw3-u02-c02-q4",
   "conceptId": "gw3-u02-c02",
   "type": "mc",
   "stem": "다음 Python 코드의 출력 결과는?",
   "code": "print(-7 // 2, -7 % 2)",
   "choices": [
    "-3 -1",
    "-3 1",
    "-4 -1",
    "-4 1"
   ],
   "answer": 3,
   "explanation": "Python의 //는 결과를 작은 쪽으로 내리므로 -7 // 2는 -3.5를 내린 -4이다. %의 결과는 오른쪽 피연산자(2)의 부호를 따르며 -7 = (-4) × 2 + 1이므로 1이다. C·Java라면 -3과 -1이 된다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c02-q5",
   "conceptId": "gw3-u02-c02",
   "type": "mc",
   "stem": "다음 Java 프로그램의 출력 결과는?",
   "code": "public class Main {\n    public static void main(String[] args) {\n        int a = 7, b = 2;\n        double d1 = a / b;\n        double d2 = (double) a / b;\n        System.out.println(d1 + \" \" + d2);\n    }\n}",
   "choices": [
    "3.0 3.5",
    "3.5 3.5",
    "3 3.5",
    "3.0 3.0"
   ],
   "answer": 0,
   "explanation": "a / b는 정수끼리의 나눗셈이라 3이 되고, double 변수에 대입되며 3.0이 된다. (double) a / b는 캐스트가 먼저 적용되어 7.0 / 2 = 3.5이다. double 값은 3.0처럼 소수점과 함께 출력된다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c02-q6",
   "conceptId": "gw3-u02-c02",
   "type": "mc",
   "stem": "C 언어 연산자를 우선순위가 높은 것부터 낮은 것 순서로 바르게 나열한 것은?",
   "choices": [
    "산술 → 관계 → 시프트 → 논리 → 대입",
    "시프트 → 산술 → 관계 → 대입 → 논리",
    "산술 → 시프트 → 관계 → 논리 → 대입",
    "관계 → 산술 → 논리 → 시프트 → 대입"
   ],
   "answer": 2,
   "explanation": "C의 우선순위는 단항 > 산술 > 시프트 > 관계 > 비트 > 논리 > 조건 > 대입 > 콤마 순이다. 시프트는 산술보다 낮고 관계보다 높으며, 대입은 논리보다 낮다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c03-q1",
   "conceptId": "gw3-u02-c03",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과는?",
   "code": "#include <stdio.h>\nint main(void) {\n    int i, s = 0;\n    for (i = 1; i <= 4; i++) {\n        switch (i % 3) {\n            case 0: s += 1;\n            case 1: s += 10; break;\n            default: s += 100;\n        }\n    }\n    printf(\"%d\\n\", s);\n    return 0;\n}",
   "choices": [
    "121",
    "131",
    "111",
    "221"
   ],
   "answer": 1,
   "explanation": "i=1이면 1 % 3 = 1이라 case 1에서 10을 더하고 break, i=2이면 default로 100, i=3이면 case 0에서 1을 더한 뒤 break가 없어 case 1의 10까지 더하고, i=4이면 case 1에서 10을 더한다. 10 + 100 + 11 + 10 = 131이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c03-q2",
   "conceptId": "gw3-u02-c03",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과는?",
   "code": "#include <stdio.h>\nint main(void) {\n    int a = 10, cnt1 = 0, cnt2 = 0;\n    while (a < 10) {\n        cnt1++;\n        a++;\n    }\n    a = 10;\n    do {\n        cnt2++;\n        a++;\n    } while (a < 10);\n    printf(\"%d %d\\n\", cnt1, cnt2);\n    return 0;\n}",
   "choices": [
    "1 1",
    "0 0",
    "1 0",
    "0 1"
   ],
   "answer": 3,
   "explanation": "while은 조건 a < 10을 먼저 검사하는데 처음부터 거짓이므로 본문이 한 번도 실행되지 않아 cnt1은 0이다. do-while은 본문을 먼저 실행한 뒤 조건을 검사하므로 1회 실행되어 cnt2는 1이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c03-q3",
   "conceptId": "gw3-u02-c03",
   "type": "mc",
   "stem": "다음 Java 프로그램의 출력 결과는?",
   "code": "public class Main {\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int i = 1; i <= 10; i++) {\n            if (i % 3 == 0) continue;\n            if (sum > 10) break;\n            sum += i;\n        }\n        System.out.println(sum);\n    }\n}",
   "choices": [
    "7",
    "19",
    "12",
    "22"
   ],
   "answer": 2,
   "explanation": "i=1, 2에서 sum은 1, 3이 되고 i=3은 continue로 건너뛴다. i=4에서 7, i=5에서 12가 되고 i=6은 건너뛴다. i=7에서 sum > 10이 참이므로 break로 반복을 끝내 12가 출력된다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c03-q4",
   "conceptId": "gw3-u02-c03",
   "type": "mc",
   "stem": "다음 Python 코드의 출력 결과는?",
   "code": "total = 0\nfor i in range(10, 0, -3):\n    total += i\nprint(total)",
   "choices": [
    "22",
    "21",
    "18",
    "12"
   ],
   "answer": 0,
   "explanation": "range(10, 0, -3)은 10부터 3씩 줄이며 0은 포함하지 않으므로 10, 7, 4, 1을 만든다. 합은 10 + 7 + 4 + 1 = 22이다. 1을 빠뜨리면 21이 된다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c03-q5",
   "conceptId": "gw3-u02-c03",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    int i, j, cnt = 0;\n    for (i = 0; i < 4; i++)\n        for (j = i; j < 4; j++)\n            cnt++;\n    printf(\"%d\\n\", cnt);\n    return 0;\n}",
   "answers": [
    [
     "10"
    ]
   ],
   "explanation": "안쪽 반복은 j가 i부터 3까지 돈다. i=0일 때 4회, i=1일 때 3회, i=2일 때 2회, i=3일 때 1회이므로 cnt = 4 + 3 + 2 + 1 = 10이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c03-q6",
   "conceptId": "gw3-u02-c03",
   "type": "mc",
   "stem": "반복문 안에서 continue 문을 만났을 때의 동작으로 옳은 것은?",
   "choices": [
    "가장 가까운 반복문을 즉시 빠져나간다.",
    "이번 반복의 남은 문장을 건너뛰고 다음 반복으로 넘어간다.",
    "프로그램 전체를 종료한다.",
    "중첩된 바깥쪽 반복문까지 모두 빠져나간다."
   ],
   "answer": 1,
   "explanation": "continue는 반복문을 끝내지 않고 이번 반복의 나머지만 건너뛴다. for 문이면 증감식, while 문이면 조건식으로 이동한다. 반복문을 빠져나가는 것은 break이며, break도 가장 안쪽 반복문 하나만 빠져나간다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c04-q1",
   "conceptId": "gw3-u02-c04",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과는?",
   "code": "#include <stdio.h>\nint main(void) {\n    int a[5] = {3, 6, 9, 12, 15};\n    int *p = a;\n    int s = 0;\n    s += *(p + 3);\n    s += p[1];\n    p += 2;\n    s += *p;\n    printf(\"%d\\n\", s);\n    return 0;\n}",
   "choices": [
    "24",
    "30",
    "33",
    "27"
   ],
   "answer": 3,
   "explanation": "*(p + 3)은 a[3] = 12, p[1]은 a[1] = 6이다. p += 2로 p가 a[2]를 가리키므로 *p는 9이다. 12 + 6 + 9 = 27이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c04-q2",
   "conceptId": "gw3-u02-c04",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과는?",
   "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[] = \"SPRING\";\n    printf(\"%d %d\\n\", (int)sizeof(s), (int)strlen(s));\n    return 0;\n}",
   "choices": [
    "6 6",
    "7 6",
    "6 7",
    "7 7"
   ],
   "answer": 1,
   "explanation": "\"SPRING\"은 6글자이고 끝에 널 문자 '\\0'이 붙어 배열 s의 크기는 7바이트이다. strlen은 널 문자 앞까지만 세므로 6이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c04-q3",
   "conceptId": "gw3-u02-c04",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과는?",
   "code": "#include <stdio.h>\nint main(void) {\n    int m[3][4] = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}};\n    printf(\"%d %d\\n\", m[1][2], *(*(m + 2) + 1));\n    return 0;\n}",
   "choices": [
    "7 10",
    "6 10",
    "7 9",
    "6 9"
   ],
   "answer": 0,
   "explanation": "인덱스는 0부터 시작하므로 m[1][2]는 둘째 행의 셋째 값인 7이다. *(*(m + 2) + 1)은 m[2][1]과 같으므로 셋째 행의 둘째 값인 10이다.",
   "difficulty": 3
  },
  {
   "id": "gw3-u02-c04-q4",
   "conceptId": "gw3-u02-c04",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과는?",
   "code": "#include <stdio.h>\nint main(void) {\n    int x = 10, y = 20;\n    int *p = &x;\n    *p += 5;\n    p = &y;\n    *p = *p * 2;\n    printf(\"%d %d\\n\", x, y);\n    return 0;\n}",
   "choices": [
    "10 40",
    "15 20",
    "15 40",
    "30 40"
   ],
   "answer": 2,
   "explanation": "p가 x를 가리킬 때 *p += 5로 x는 15가 된다. 이후 p가 y를 가리키도록 바뀌고 *p = *p * 2로 y는 40이 된다. 포인터를 통해 바꾼 값은 원래 변수에 그대로 반영된다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c04-q5",
   "conceptId": "gw3-u02-c04",
   "type": "mc",
   "stem": "C 언어의 배열과 포인터에 대한 설명으로 옳지 않은 것은? (int는 4바이트로 가정한다)",
   "choices": [
    "배열 a에서 a[i]와 *(a + i)는 같은 원소를 나타낸다.",
    "int형 포인터 p에 1을 더하면 p에 저장된 주소가 1바이트 증가한다.",
    "배열 이름 a는 첫 원소의 주소인 &a[0]과 같은 값으로 쓰인다.",
    "C의 문자열은 끝에 널 문자 '\\0'이 붙는다."
   ],
   "answer": 1,
   "explanation": "포인터에 1을 더하면 가리키는 자료형의 크기만큼 주소가 증가하므로 int형 포인터는 4바이트 증가한다. a[i]와 *(a + i)가 같다는 것, 배열 이름이 첫 원소의 주소라는 것, 문자열 끝의 널 문자는 맞는 설명이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c04-q6",
   "conceptId": "gw3-u02-c04",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    char s[] = \"ALGORITHM\";\n    int i;\n    for (i = 0; s[i] != '\\0'; i++) {\n        if (i % 3 == 0)\n            printf(\"%c\", s[i]);\n    }\n    return 0;\n}",
   "answers": [
    [
     "AOT"
    ]
   ],
   "explanation": "반복은 s[i]가 널 문자가 될 때까지 돌고, 인덱스가 3의 배수(0, 3, 6)일 때만 출력한다. \"ALGORITHM\"에서 s[0]='A', s[3]='O', s[6]='T'이므로 AOT가 출력된다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c05-q1",
   "conceptId": "gw3-u02-c05",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과는?",
   "code": "#include <stdio.h>\nvoid f(int a, int *b) {\n    a = a + 10;\n    *b = *b + 10;\n}\nint main(void) {\n    int x = 1, y = 2;\n    f(x, &y);\n    printf(\"%d %d\\n\", x, y);\n    return 0;\n}",
   "choices": [
    "1 12",
    "11 12",
    "1 2",
    "11 2"
   ],
   "answer": 0,
   "explanation": "x는 값으로 전달되어 함수 안의 a만 11이 되고 main의 x는 1 그대로이다. y는 주소로 전달되어 *b = *b + 10이 main의 y를 12로 바꾼다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c05-q2",
   "conceptId": "gw3-u02-c05",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과는?",
   "code": "#include <stdio.h>\nint r(int n) {\n    if (n <= 1) return 1;\n    return n + r(n - 2);\n}\nint main(void) {\n    printf(\"%d\\n\", r(7));\n    return 0;\n}",
   "choices": [
    "13",
    "15",
    "16",
    "28"
   ],
   "answer": 2,
   "explanation": "r(7) = 7 + r(5) = 7 + 5 + r(3) = 7 + 5 + 3 + r(1)이고 r(1)은 종료 조건에 따라 1을 반환한다. 따라서 7 + 5 + 3 + 1 = 16이다. r(1)을 0으로 착각하면 15, 1부터 7까지 모두 더하면 28이 된다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c05-q3",
   "conceptId": "gw3-u02-c05",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과는?",
   "code": "#include <stdio.h>\nstruct Item {\n    char name[10];\n    int price;\n    int qty;\n};\nint main(void) {\n    struct Item list[3] = {{\"pen\", 500, 4}, {\"note\", 1200, 2}, {\"bag\", 9000, 1}};\n    struct Item *p = list;\n    int total = 0;\n    int i;\n    for (i = 0; i < 3; i++) {\n        total += (p + i)->price * p[i].qty;\n    }\n    printf(\"%d\\n\", total);\n    return 0;\n}",
   "choices": [
    "10700",
    "11400",
    "12400",
    "13400"
   ],
   "answer": 3,
   "explanation": "(p + i)->price와 p[i].qty는 각각 list[i].price, list[i].qty와 같다. 500 × 4 + 1200 × 2 + 9000 × 1 = 2000 + 2400 + 9000 = 13400이다. 수량을 곱하지 않으면 10700이 된다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c05-q4",
   "conceptId": "gw3-u02-c05",
   "type": "mc",
   "stem": "구조체 변수 s를 가리키는 구조체 포인터 p가 있을 때, 멤버 score에 접근하는 표현으로 옳지 않은 것은?",
   "choices": [
    "p->score",
    "*p.score",
    "(*p).score",
    "p[0].score"
   ],
   "answer": 1,
   "explanation": "*p.score는 .이 *보다 우선순위가 높아 *(p.score)로 해석되는데, p는 구조체가 아니라 포인터이므로 잘못된 표현이다. p->score와 (*p).score는 같은 뜻이고, p[0]은 *(p + 0)과 같으므로 p[0].score도 s.score와 같다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c05-q5",
   "conceptId": "gw3-u02-c05",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nvoid p(int n) {\n    if (n > 0) {\n        printf(\"%d\", n);\n        p(n - 1);\n        printf(\"%d\", n);\n    }\n}\nint main(void) {\n    p(3);\n    return 0;\n}",
   "answers": [
    [
     "321123"
    ]
   ],
   "explanation": "p(3)은 3을 출력하고 p(2)를 호출하며, 같은 방식으로 2, 1이 출력된다. p(0)에서 호출이 멈추면 p(1), p(2), p(3)이 차례로 돌아오며 재귀 호출 뒤의 printf로 1, 2, 3을 출력한다. 따라서 321123이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c06-q1",
   "conceptId": "gw3-u02-c06",
   "type": "mc",
   "stem": "다음 중 선형 구조에 해당하지 않는 자료구조는?",
   "choices": [
    "데크",
    "연결 리스트",
    "그래프",
    "큐"
   ],
   "answer": 2,
   "explanation": "그래프는 트리와 함께 비선형 구조이다. 데크, 연결 리스트, 큐는 데이터가 한 줄로 이어진 선형 구조이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c06-q2",
   "conceptId": "gw3-u02-c06",
   "type": "mc",
   "stem": "스택(Stack)을 응용한 분야로 거리가 먼 것은?",
   "choices": [
    "서브루틴 호출 시 복귀 주소 저장",
    "후위 표기식의 계산",
    "깊이 우선 탐색(DFS)",
    "도착한 순서대로 인쇄하는 프린터 스풀"
   ],
   "answer": 3,
   "explanation": "도착한 순서대로 처리하는 프린터 스풀은 선입선출(FIFO) 구조인 큐의 응용이다. 복귀 주소 저장, 후위 표기식 계산, 깊이 우선 탐색은 나중에 넣은 것을 먼저 꺼내는 스택의 응용이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c06-q3",
   "conceptId": "gw3-u02-c06",
   "type": "mc",
   "stem": "빈 스택에 다음 연산을 차례로 수행했을 때, POP으로 꺼낸 값을 나온 순서대로 나열한 것은?",
   "code": "PUSH 1, PUSH 2, PUSH 3, POP, PUSH 4, POP, POP, PUSH 5, POP",
   "choices": [
    "3 4 2 5",
    "3 4 5 2",
    "3 2 4 5",
    "3 4 2 1"
   ],
   "answer": 0,
   "explanation": "1, 2, 3을 넣은 뒤 POP하면 3이 나온다. 4를 넣고 POP하면 4, 다시 POP하면 그 아래의 2가 나온다. 5를 넣고 POP하면 5가 나오며 스택에는 1만 남는다. 따라서 3 4 2 5이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c06-q4",
   "conceptId": "gw3-u02-c06",
   "type": "mc",
   "stem": "A, B, C, D를 이 순서대로 스택에 넣는다(넣는 중간에 언제든 꺼낼 수 있다). 출력 순서로 불가능한 것은?",
   "choices": [
    "B A D C",
    "A D B C",
    "C D B A",
    "D C B A"
   ],
   "answer": 1,
   "explanation": "A를 넣고 바로 꺼낸 뒤 D를 꺼내려면 B, C, D를 모두 넣어야 하므로 D를 꺼낸 순간 스택에는 B 위에 C가 남는다. 따라서 B보다 C가 먼저 나와야 해 A D B C는 불가능하다. 나머지는 Push와 Pop을 적절히 섞어 만들 수 있다.",
   "difficulty": 3
  },
  {
   "id": "gw3-u02-c06-q5",
   "conceptId": "gw3-u02-c06",
   "type": "mc",
   "stem": "큐와 데크에 대한 설명으로 옳은 것은?",
   "choices": [
    "데크는 양쪽 끝에서 삽입과 삭제가 모두 가능하다.",
    "큐는 Front에서 삽입하고 Rear에서 삭제하는 후입선출(LIFO) 구조이다.",
    "스크롤(Scroll)은 출력이 한쪽 끝으로 제한된 데크이다.",
    "셸프(Shelf)는 입력이 한쪽 끝으로 제한된 데크이다."
   ],
   "answer": 0,
   "explanation": "데크(Deque)는 양쪽 끝에서 삽입·삭제가 모두 가능하다. 큐는 Rear에서 삽입하고 Front에서 삭제하는 선입선출(FIFO) 구조이다. 스크롤은 입력 제한 데크, 셸프는 출력 제한 데크이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c06-q6",
   "conceptId": "gw3-u02-c06",
   "type": "mc",
   "stem": "연결 리스트(Linked List)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "노드의 삽입과 삭제가 포인터 변경만으로 이루어져 쉽다.",
    "다음 노드를 가리키는 포인터를 저장할 공간이 추가로 필요하다.",
    "인덱스로 원하는 원소에 바로 접근할 수 있어 배열보다 탐색이 빠르다.",
    "노드들이 연속된 기억 공간에 저장되지 않아도 된다."
   ],
   "answer": 2,
   "explanation": "연결 리스트는 원하는 원소를 찾으려면 첫 노드부터 포인터를 따라가야 하므로 인덱스로 바로 접근하는 배열보다 접근이 느리다. 삽입·삭제가 쉽다는 것, 포인터 공간이 더 필요하다는 것, 연속 공간이 필요 없다는 것은 맞는 설명이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c07-q1",
   "conceptId": "gw3-u02-c07",
   "type": "mc",
   "stem": "다음과 같이 구성된 트리의 차수(degree)와 단말 노드 수를 바르게 짝지은 것은?",
   "code": "A의 자식: B, C\nB의 자식: D, E, F\nC의 자식: G\nF의 자식: H\nD, E, G, H는 자식이 없다.",
   "choices": [
    "차수 2, 단말 노드 4개",
    "차수 3, 단말 노드 4개",
    "차수 3, 단말 노드 5개",
    "차수 4, 단말 노드 3개"
   ],
   "answer": 1,
   "explanation": "B가 자식 3개(D, E, F)를 가져 노드 차수 중 최댓값이 3이므로 트리의 차수는 3이다. 자식이 없는 단말 노드는 D, E, G, H로 4개이다. F는 자식 H를 가지므로 단말 노드가 아니다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c07-q2",
   "conceptId": "gw3-u02-c07",
   "type": "mc",
   "stem": "다음 이진 트리를 후위 순회(Postorder)한 결과는? (7은 4의 오른쪽 자식이다)",
   "code": "        1\n       / \\\n      2   3\n     /   / \\\n    4   5   6\n     \\\n      7",
   "choices": [
    "4 7 2 1 5 3 6",
    "1 2 4 7 3 5 6",
    "4 7 2 5 6 3 1",
    "7 4 2 5 6 3 1"
   ],
   "answer": 3,
   "explanation": "후위 순회는 Left → Right → Root 순서이다. 왼쪽 서브트리(2)에서 4의 오른쪽 자식 7을 먼저 방문하고 4, 2를 방문한다. 오른쪽 서브트리에서 5, 6, 3을 방문한 뒤 마지막에 근 노드 1을 방문해 7 4 2 5 6 3 1이 된다. 4 7 2 1 5 3 6은 중위, 1 2 4 7 3 5 6은 전위 순회 결과이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c07-q3",
   "conceptId": "gw3-u02-c07",
   "type": "mc",
   "stem": "중위 표기식 A * (B + C) - D / E 를 후위 표기식으로 바르게 바꾼 것은?",
   "choices": [
    "A B C + D E / * -",
    "A B + C * D E / -",
    "A B C + * D E / -",
    "- * A + B C / D E"
   ],
   "answer": 2,
   "explanation": "괄호로 묶으면 ((A * (B + C)) - (D / E))이다. 연산자를 닫는 괄호 자리로 옮기면 A B C + * D E / -가 된다. - * A + B C / D E는 같은 식의 전위 표기이고, A B + C * D E / -는 (A + B) * C - D / E의 후위 표기이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c07-q4",
   "conceptId": "gw3-u02-c07",
   "type": "mc",
   "stem": "후위 표기식 A B C - D * + 를 중위 표기식으로 바르게 나타낸 것은?",
   "choices": [
    "(A + B - C) * D",
    "A + (B - C) * D",
    "A + B - C * D",
    "(A + B) - (C * D)"
   ],
   "answer": 1,
   "explanation": "왼쪽부터 읽으며 연산자를 만나면 앞의 피연산자 두 개와 묶는다. B C -는 (B - C), 여기에 D *를 적용하면 (B - C) * D, 마지막으로 A와 +로 묶어 A + (B - C) * D가 된다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c07-q5",
   "conceptId": "gw3-u02-c07",
   "type": "short",
   "stem": "후위 표기식 5 3 2 * + 4 - 를 계산한 결과를 쓰시오.",
   "answers": [
    [
     "7"
    ]
   ],
   "explanation": "스택에 5, 3, 2를 넣고 *를 만나면 3 * 2 = 6을 넣는다. +에서 5 + 6 = 11, 4를 넣고 -에서 11 - 4 = 7이 된다. 중위식으로는 5 + 3 * 2 - 4이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c07-q6",
   "conceptId": "gw3-u02-c07",
   "type": "mc",
   "stem": "이진 트리에 대한 설명으로 옳지 않은 것은? (근 노드의 레벨은 1로 한다)",
   "choices": [
    "완전 이진 트리는 모든 단말 노드가 반드시 같은 레벨에 있어야 한다.",
    "레벨 3에 있을 수 있는 노드는 최대 4개이다.",
    "깊이가 4인 이진 트리의 노드는 최대 15개이다.",
    "차수가 2인 노드가 6개이면 단말 노드는 7개이다."
   ],
   "answer": 0,
   "explanation": "모든 레벨이 꽉 차 단말 노드가 같은 레벨에 모이는 것은 포화 이진 트리이다. 완전 이진 트리는 마지막 레벨이 왼쪽부터 일부만 채워질 수 있어 단말 노드가 두 레벨에 걸칠 수 있다. 레벨 3의 최대 노드 수는 2^2 = 4, 깊이 4의 최대 노드 수는 2^4 - 1 = 15, 단말 노드 수는 6 + 1 = 7로 맞는 설명이다.",
   "difficulty": 2
  }
 ]
}
);
