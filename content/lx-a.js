window.BB_CONTENT.push(
{
 "file": "lx-a",
 "concepts": [
  {
   "id": "lb1-u01-c01",
   "summary": "리눅스는 유닉스 계열의 오픈 소스 운영체제이며, 좁게는 커널만을 가리킨다. 다중 사용자·다중 작업·이식성 같은 특징과 커널·셸·응용 프로그램의 역할, 단일형 커널과 마이크로커널의 차이를 묻는다.",
   "body": "## 리눅스란\n리눅스(Linux)는 리누스 토르발스가 1991년에 공개한 유닉스 계열(Unix-like) 운영체제다. 좁은 뜻으로는 **커널(kernel)** 만을 가리키고, 넓은 뜻으로는 커널에 셸, GNU 도구, 라이브러리, 응용 프로그램을 더한 운영체제 전체를 가리킨다.\n\n## 주요 특징\n| 특징 | 뜻 |\n|---|---|\n| 다중 사용자(multi-user) | 여러 사용자가 동시에 접속해 쓴다 |\n| 다중 작업(multitasking) | 여러 프로세스를 동시에 실행한다 |\n| 이식성(portability) | 대부분 C 언어로 작성되어 다른 하드웨어로 옮기기 쉽다 |\n| 계층적 파일 시스템 | 최상위 `/` 아래로 디렉터리가 나무 모양으로 뻗는다 |\n| 장치의 파일화 | 디스크, 키보드 같은 장치도 `/dev` 아래의 파일로 다룬다 |\n| 가상 콘솔(virtual console) | 모니터 하나에서 여러 개의 로그인 화면을 바꿔 가며 쓴다 |\n| 가상 메모리와 스왑(swap) | 디스크 일부를 메모리처럼 써서 실제 RAM보다 큰 공간을 쓴다 |\n| 동적 라이브러리 | 여러 프로그램이 공유 라이브러리를 함께 써서 메모리와 디스크를 아낀다 |\n| 파이프(pipe) | 한 명령의 출력을 다음 명령의 입력으로 잇는다 (`ls | wc -l`) |\n| 리다이렉션(redirection) | 입출력의 방향을 화면·키보드 대신 파일로 바꾼다 (`ls > list.txt`) |\n| 오픈 소스 | 커널 소스가 GPLv2로 공개되어 있어 고치고 다시 배포할 수 있다 |\n\n## 장점과 단점\n- 장점: 비용 부담이 적고, 소스를 볼 수 있으며, 서버부터 임베디드 기기까지 폭넓게 쓰인다.\n- 단점: 일부 하드웨어 드라이버나 상용 프로그램이 리눅스를 지원하지 않기도 한다. 배포판마다 명령과 설정 위치가 달라 익숙해지는 데 시간이 든다.\n\n## 구조: 커널, 셸, 응용 프로그램\n안쪽부터 하드웨어 → 커널 → 셸 → 응용 프로그램의 층으로 설명한다.\n\n| 층 | 역할 |\n|---|---|\n| 커널(kernel) | 프로세스, 메모리, 파일 시스템, 장치, 네트워크를 관리하는 핵심. 메모리에 상주한다 |\n| 셸(shell) | 사용자가 입력한 명령을 해석해 실행을 요청하는 명령어 해석기 |\n| 응용 프로그램 | 편집기, 웹 서버처럼 사용자의 일을 처리하는 프로그램 |\n\n프로그램은 **시스템 호출(system call)** 로 커널의 기능을 요청한다.\n\n## 단일형 커널과 마이크로커널\n| 구분 | 단일형 커널(monolithic) | 마이크로커널(microkernel) |\n|---|---|---|\n| 구조 | 파일 시스템, 드라이버 등 주요 기능이 모두 커널 공간에서 돈다 | 최소 기능만 커널에 두고 나머지는 사용자 공간의 서버로 분리한다 |\n| 장점 | 기능 사이 호출이 빨라 성능이 좋다 | 한 기능의 고장이 전체로 번지기 어렵고 확장이 쉽다 |\n| 단점 | 한 부분의 오류가 전체에 영향을 줄 수 있다 | 메시지 교환에 따른 부담이 있다 |\n| 예 | 리눅스, 전통적 유닉스 | 미닉스, QNX, GNU 허드의 바탕인 Mach |\n\n리눅스는 단일형 커널이지만 **모듈(module)** 방식을 써서, 실행 중에 드라이버 같은 기능을 커널에 넣고 뺄 수 있다.\n\n## POSIX\nPOSIX는 운영체제 사이의 호환성을 위해 IEEE가 정한 표준(IEEE 1003)이다. 시스템 호출 API, 셸, 기본 명령의 규격을 정한다. 리눅스는 POSIX를 대부분 따르므로 다른 유닉스 계열의 프로그램을 옮기기 쉽다.\n\n> 파이프는 '명령과 명령', 리다이렉션은 '명령과 파일'을 잇는다.",
   "keyPoints": [
    "리눅스는 좁게는 커널, 넓게는 커널과 셸·도구·응용 프로그램을 합친 운영체제를 뜻한다.",
    "커널은 프로세스·메모리·파일 시스템·장치를 관리하고, 셸은 명령을 해석해 커널에 전달하는 명령어 해석기다.",
    "리눅스는 단일형(monolithic) 커널이지만 모듈을 실행 중에 넣고 뺄 수 있다.",
    "이식성은 대부분 C 언어로 작성되어 다른 하드웨어로 옮기기 쉽다는 뜻이다.",
    "파이프는 명령의 출력을 다음 명령의 입력으로, 리다이렉션은 입출력을 파일로 연결한다.",
    "POSIX는 운영체제 사이의 호환성을 위한 IEEE 표준(IEEE 1003)이다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Monolithic kernel",
     "url": "https://en.wikipedia.org/wiki/Monolithic_kernel"
    },
    {
     "title": "Wikipedia - POSIX",
     "url": "https://en.wikipedia.org/wiki/POSIX"
    },
    {
     "title": "The Linux Kernel documentation - License rules",
     "url": "https://docs.kernel.org/process/license-rules.html"
    }
   ]
  },
  {
   "id": "lb1-u01-c02",
   "summary": "유닉스(1969년, 벨 연구소)에서 GNU(1983년)와 미닉스(1987년)를 거쳐 리눅스(1991년)로 이어지는 흐름이다. 인물과 한 일의 짝, 사건의 순서, 커널 버전 읽기가 주로 나온다.",
   "body": "## 유닉스의 탄생\n1960년대 중반 MIT, 벨 연구소, GE는 **멀틱스(Multics)** 라는 시분할 운영체제를 함께 개발했다. 벨 연구소가 1969년에 빠진 뒤 **켄 톰프슨(Ken Thompson)** 이 PDP-7 컴퓨터에서 작은 운영체제를 만들었고, 여기에서 유닉스(Unix)가 시작되었다. **데니스 리치(Dennis Ritchie)** 는 C 언어를 만들었고, 1973년에 유닉스가 C로 다시 작성되면서 이식성이 크게 높아졌다.\n\n유닉스는 이후 두 계열로 나뉘었다.\n\n| 계열 | 만든 곳 | 이어진 운영체제 |\n|---|---|---|\n| System V | AT&T (1983년) | 솔라리스(SVR4), HP-UX, AIX |\n| BSD | 캘리포니아 대학교 버클리 (1978년 첫 배포) | FreeBSD, NetBSD, OpenBSD |\n\n## 리눅스까지의 흐름\n| 연도 | 사건 |\n|---|---|\n| 1969 | 켄 톰프슨이 유닉스 개발 시작 |\n| 1973 | 유닉스를 C 언어로 재작성 |\n| 1983 | 리처드 스톨만이 GNU 프로젝트 발표 (실제 작업은 1984년부터) |\n| 1985 | 자유 소프트웨어 재단(FSF) 설립 |\n| 1987 | 앤드루 타넨바움이 교육용 운영체제 미닉스(MINIX) 공개 |\n| 1991 | 8월 리누스 토르발스가 뉴스그룹에 개발 소식을 알리고, 9월 0.01판 공개 |\n| 1992 | 리눅스 커널의 라이선스를 GPL로 변경 |\n| 1994 | 커널 1.0 발표 |\n\nGNU는 'GNU's Not Unix'의 약자다. 유닉스와 호환되는 자유 운영체제를 목표로 GCC, Emacs, 셸 같은 도구를 만들었지만 자체 커널인 허드(Hurd)의 완성이 늦어졌다. 그 빈자리를 리눅스 커널이 채웠다.\n\n## 인물과 한 일\n| 인물 | 한 일 |\n|---|---|\n| 켄 톰프슨 | 유닉스 개발 |\n| 데니스 리치 | 유닉스 공동 개발, C 언어 개발 |\n| 앤드루 타넨바움 | 미닉스 개발 |\n| 리처드 스톨만 | GNU 프로젝트와 FSF 시작, GPL 작성 |\n| 리누스 토르발스 | 리눅스 커널 개발 |\n| 빌 조이 | 초기 BSD 개발, vi 편집기와 C 셸 |\n\n리눅스의 마스코트는 펭귄 **턱스(Tux)** 다.\n\n## 커널 버전 읽기\n`uname -r` 은 실행 중인 커널의 버전을 보여 준다.\n\n```\n$ uname -r\n5.14.0-427.13.1.el9_4.x86_64\n```\n\n5는 주(major) 버전, 14는 부(minor) 버전, 0은 패치(patch) 번호다. 뒤의 `427.13.1` 은 배포판이 붙인 빌드 번호, `el9_4` 는 RHEL 9.4 계열, `x86_64` 는 아키텍처를 뜻한다.\n\n- 옛 방식(2.6 이전): 부 버전이 **짝수면 안정판, 홀수면 개발판**이다. 2.4는 안정판, 2.5는 개발판이다.\n- 지금: 홀짝 구별이 없다. 새 기능이 들어가는 메인라인(mainline)이 9~10주마다 나오고, 이것이 안정판(stable)이 된다. 일부는 오래 고쳐 주는 **장기 지원판(longterm, LTS)** 으로 정한다.\n- 주 버전이 오르는 것은 숫자가 커져서일 뿐, 큰 구조 변화를 뜻하지 않는다.\n\n> 순서 암기: 유닉스(69) → GNU(83) → FSF(85) → 미닉스(87) → 리눅스(91).",
   "keyPoints": [
    "유닉스는 1969년 벨 연구소에서 켄 톰프슨이 시작했고, 데니스 리치가 만든 C 언어로 1973년에 다시 작성되었다.",
    "GNU 프로젝트(1983년)와 FSF(1985년)는 리처드 스톨만이, 미닉스(1987년)는 앤드루 타넨바움이 시작했다.",
    "리누스 토르발스는 1991년에 리눅스 커널을 공개했고, 1992년에 라이선스를 GPL로 바꾸었다.",
    "유닉스는 AT&T의 System V 계열과 버클리의 BSD 계열로 나뉜다.",
    "옛 커널 버전(2.6 이전)은 부 버전이 짝수면 안정판, 홀수면 개발판이었으나 지금은 이 규칙을 쓰지 않는다.",
    "실행 중인 커널 버전은 uname -r 로 확인한다."
   ],
   "sources": [
    {
     "title": "Wikipedia - History of Linux",
     "url": "https://en.wikipedia.org/wiki/History_of_Linux"
    },
    {
     "title": "Wikipedia - History of Unix",
     "url": "https://en.wikipedia.org/wiki/History_of_Unix"
    },
    {
     "title": "The Linux Kernel Archives - Releases",
     "url": "https://www.kernel.org/category/releases.html"
    }
   ]
  },
  {
   "id": "lb1-u01-c03",
   "summary": "자유 소프트웨어의 네 가지 자유와 오픈 소스 정의, 그리고 GPL·LGPL·AGPL·BSD·MIT·Apache·MPL의 조건을 비교한다. 소스 공개 의무가 어디까지 미치는지로 구별하는 문제가 많다.",
   "body": "## 자유 소프트웨어의 네 가지 자유\nFSF가 정의한 자유 소프트웨어(free software)는 다음 자유를 보장한다. free는 '무료'가 아니라 **자유**를 뜻하므로 돈을 받고 팔 수도 있다.\n\n| 번호 | 자유 |\n|---|---|\n| 자유 0 | 어떤 목적으로든 프로그램을 실행할 자유 |\n| 자유 1 | 프로그램을 연구하고 원하는 대로 고칠 자유 |\n| 자유 2 | 복제본을 재배포할 자유 |\n| 자유 3 | 고친 버전을 배포할 자유 |\n\n자유 1과 3을 누리려면 소스 코드를 볼 수 있어야 한다.\n\n## 오픈 소스 정의와 카피레프트\n**OSI(Open Source Initiative)** 는 오픈 소스의 기준 10가지를 정하고 라이선스를 심사한다. 자유로운 재배포, 소스 코드 제공, 2차 저작물 허용, 개인·단체 차별 금지, 사용 분야 차별 금지 등이 들어 있다. 상업적 사용을 막는 라이선스는 오픈 소스가 아니다.\n\n**카피레프트(copyleft)** 는 2차 저작물을 배포할 때도 같은 자유를 주도록 요구하는 방식이다. 저작권을 버리는 것이 아니라 저작권을 이용해 자유를 지킨다.\n\n## 라이선스 비교\n| 라이선스 | 배포할 때 소스 공개 의무 | 명시적 특허 사용 허가 | 독점 소프트웨어와 결합 |\n|---|---|---|---|\n| GPL v2 | 결합한 프로그램 전체 (같은 GPL 적용) | 없음 | 불가 |\n| GPL v3 | 결합한 프로그램 전체 (같은 GPL 적용) | 있음 | 불가 |\n| AGPL v3 | GPL v3와 같고, 고친 버전을 **네트워크로 서비스**해도 공개 | 있음 | 불가 |\n| LGPL | 라이브러리 자체와 그 수정분 | v3에 있음 | 링크해서 쓰면 가능 |\n| MPL 2.0 | MPL 코드가 든 **파일 단위** | 있음 | 가능 |\n| Apache 2.0 | 없음 | 있음 | 가능 |\n| BSD, MIT | 없음 | 없음 | 가능 |\n\n- 소스 공개 의무는 **배포할 때** 생긴다. GPL 프로그램을 고쳐 내부에서만 쓰면 공개하지 않아도 된다.\n- BSD, MIT, Apache 2.0은 **허용적(permissive) 라이선스**다. 저작권 표시와 라이선스 문구를 유지하면 소스를 공개하지 않는 제품에도 쓸 수 있다.\n- Apache 2.0은 고친 파일에 변경 사실을 표시하고, NOTICE 파일이 있으면 그 내용을 함께 전하도록 한다. 특허 소송을 걸면 받은 특허 사용권이 끝난다.\n- GPL v3(2007년)는 기기에서 수정본 실행을 막는 행위(티보이제이션)를 제한하고 특허 조항을 더했다. Apache 2.0 코드는 GPL v3와 결합할 수 있지만 GPL v2만 적용된 코드와는 결합할 수 없다.\n\n## 소프트웨어와 라이선스\n| 소프트웨어 | 라이선스 |\n|---|---|\n| 리눅스 커널 | GPL v2 (v2만) |\n| Bash, GCC, Samba | GPL v3 |\n| glibc(GNU C 라이브러리) | LGPL |\n| 아파치 웹 서버, 쿠버네티스 | Apache 2.0 |\n| 파이어폭스 | MPL 2.0 |\n| FreeBSD, Nginx, OpenSSH | BSD 계열 |\n| X.Org 서버 | MIT |\n\n> 의무가 강한 순서: AGPL > GPL > LGPL·MPL > Apache·BSD·MIT. 네트워크 서비스가 나오면 AGPL, 라이브러리 링크가 나오면 LGPL, 파일 단위가 나오면 MPL이다.",
   "keyPoints": [
    "자유 소프트웨어의 free는 무료가 아니라 자유를 뜻하며, 실행·연구와 수정·재배포·수정본 배포의 네 가지 자유가 있다.",
    "GPL은 2차 저작물을 배포할 때 프로그램 전체를 같은 GPL로 공개하도록 요구한다.",
    "LGPL은 라이브러리를 링크해 쓰는 독점 프로그램의 소스 공개를 요구하지 않는다.",
    "AGPL은 고친 프로그램을 네트워크로 서비스하기만 해도 이용자에게 소스를 제공하도록 한다.",
    "BSD·MIT·Apache 2.0은 소스 공개 의무가 없는 허용적 라이선스이며, Apache 2.0에는 특허 조항이 있다.",
    "MPL은 파일 단위로 공개 의무를 지우고, 리눅스 커널은 GPL v2만 적용한다."
   ],
   "sources": [
    {
     "title": "Wikipedia - The Free Software Definition",
     "url": "https://en.wikipedia.org/wiki/The_Free_Software_Definition"
    },
    {
     "title": "Open Source Initiative - The Open Source Definition",
     "url": "https://opensource.org/osd"
    },
    {
     "title": "Wikipedia - Comparison of free and open-source software licenses",
     "url": "https://en.wikipedia.org/wiki/Comparison_of_free_and_open-source_software_licenses"
    }
   ]
  },
  {
   "id": "lb1-u01-c04",
   "summary": "배포판은 리눅스 커널에 도구·라이브러리·패키지 관리자·설치 프로그램을 묶은 것이다. 슬랙웨어·데비안·레드햇 계열의 구분, 패키지 형식과 관리 도구, 만든 사람과 용도의 짝을 묻는다.",
   "body": "## 배포판이란\n배포판(distribution)은 리눅스 커널에 GNU 도구, 라이브러리, 셸, 데스크톱 환경, **패키지 관리 도구**, 설치 프로그램을 묶어 바로 쓸 수 있게 만든 것이다. 커널은 공통이지만 패키지 형식, 설정 파일 위치, 지원 기간이 배포판마다 다르다.\n\n## 세 계열과 파생 배포판\n| 계열 | 시작 | 파생 배포판 |\n|---|---|---|\n| 슬랙웨어(Slackware) | 1993년 패트릭 볼커딩 | 수세 리눅스(초기에 슬랙웨어 바탕) → SLES, openSUSE |\n| 데비안(Debian) | 1993년 이안 머독 | 우분투, 리눅스 민트, 칼리 |\n| 레드햇(Red Hat) | 레드햇 사 | RHEL, 페도라, CentOS, Rocky Linux, AlmaLinux, 오라클 리눅스 |\n\n아치(Arch)와 젠투(Gentoo)는 어느 계열에도 속하지 않는 독립 배포판이다.\n\n## 패키지 형식과 관리 도구\n| 배포판 | 패키지 형식 | 관리 도구 |\n|---|---|---|\n| 데비안, 우분투, 민트, 칼리 | `.deb` | dpkg, apt |\n| RHEL, 페도라, Rocky, AlmaLinux | `.rpm` | rpm, dnf(옛 yum) |\n| openSUSE, SLES | `.rpm` | rpm, zypper (옛 버전은 YaST도) |\n| 슬랙웨어 | `.tgz`, `.txz` | pkgtool |\n| 아치 | `.pkg.tar.zst` | pacman |\n| 젠투 | 소스를 받아 컴파일 | 포티지(Portage)의 emerge |\n\n> 수세 계열은 뿌리가 슬랙웨어지만 패키지는 rpm을 쓴다.\n\nYaST는 수세 계열의 대표적인 통합 설정 도구로 시험에도 나온다. 다만 openSUSE Leap 16.0에서는 YaST가 빠지고 Cockpit으로 바뀌었다.\n\n## 배포판별 특징\n| 배포판 | 특징 |\n|---|---|\n| 슬랙웨어 | 지금까지 유지되는 가장 오래된 배포판. 단순함을 중시한다 |\n| 데비안 | 자원봉사자 공동체가 만든다. 안정성을 중시한다 |\n| 우분투 | 캐노니컬(Canonical)이 후원한다. 2004년 시작. 2년마다 장기 지원판(LTS)을 낸다 |\n| 리눅스 민트 | 우분투 기반. 시나몬(Cinnamon) 데스크톱으로 알려져 있다 |\n| 칼리(Kali) | 데비안 기반. 모의 해킹과 보안 점검용 도구를 모았다 |\n| RHEL | 레드햇의 기업용 유료 구독 배포판 |\n| 페도라(Fedora) | 레드햇이 후원하는 공동체 배포판. 새 기술을 먼저 담는다 |\n| 아치 | 가볍고 단순하며 계속 최신으로 갱신하는 롤링 릴리스 방식 |\n| 젠투 | 대니얼 로빈스가 시작. 소스를 사용자 환경에 맞게 컴파일한다 |\n\n## RHEL과 CentOS, Rocky Linux\n- **CentOS Linux**: RHEL 소스를 다시 빌드한 무료 배포판이었다. 7 버전이 2024년 6월 30일에 지원이 끝나 지금은 중단되었다.\n- **CentOS Stream**: RHEL의 **다음 부 버전에 들어갈 내용을 미리 담는** 배포판이다. 흐름은 페도라 → CentOS Stream → RHEL이다.\n- **Rocky Linux, AlmaLinux**: CentOS Linux를 대신하려고 2021년에 나온 RHEL 호환 배포판이다. Rocky Linux는 CentOS 공동 설립자 그레고리 커처가 시작했고, AlmaLinux는 AlmaLinux OS 재단이 관리한다.\n\n## 국내 배포판\n| 배포판 | 설명 |\n|---|---|\n| 하모니카(HamoniKR) | 2014년 정부 지원 사업으로 시작. 초기에는 리눅스 민트, 이후 우분투 계열을 바탕으로 한다 |\n| 구름 OS(Gooroom) | 국가보안기술연구소가 주도해 만든 데비안 기반 개방형 운영체제. 한글과컴퓨터의 한컴구름이 이를 토대로 한다 |",
   "keyPoints": [
    "데비안 계열은 deb 형식과 dpkg·apt를, 레드햇 계열은 rpm 형식과 rpm·dnf(yum)를 쓴다.",
    "슬랙웨어는 패트릭 볼커딩, 데비안은 이안 머독, 젠투는 대니얼 로빈스가 시작했다.",
    "openSUSE와 SLES는 rpm 형식을 쓰고 zypper로 관리한다. YaST도 수세 계열의 도구지만 openSUSE Leap 16.0에서 빠졌다.",
    "우분투·리눅스 민트·칼리는 데비안 계열이며, 칼리는 모의 해킹과 보안 점검용이다.",
    "CentOS Stream은 페도라와 RHEL 사이에 놓여 RHEL에 들어갈 내용을 미리 담는다.",
    "Rocky Linux와 AlmaLinux는 중단된 CentOS Linux를 대신하는 RHEL 호환 배포판이다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Comparison of Linux distributions",
     "url": "https://en.wikipedia.org/wiki/Comparison_of_Linux_distributions"
    },
    {
     "title": "Wikipedia - Red Hat Enterprise Linux derivatives",
     "url": "https://en.wikipedia.org/wiki/Red_Hat_Enterprise_Linux_derivatives"
    },
    {
     "title": "하모니카 문서",
     "url": "https://docs.hamonikr.org/hamonikr-7.0/ubuntu-hamonikr"
    }
   ]
  },
  {
   "id": "lb1-u01-c05",
   "summary": "FHS는 리눅스 디렉터리의 이름과 용도를 정한 표준이다. 각 디렉터리에 무엇이 들어가는지, 특히 /etc·/var·/proc·/boot와 /proc 아래 주요 파일의 내용을 묻는다.",
   "body": "## FHS란\nFHS(Filesystem Hierarchy Standard)는 유닉스 계열 운영체제의 디렉터리 이름과 용도를 정한 표준이다. 배포판이 달라도 비슷한 위치에서 파일을 찾을 수 있게 한다. 모든 디렉터리는 최상위 디렉터리 `/`(root) 아래에 있다.\n\n## 주요 디렉터리\n| 디렉터리 | 용도 |\n|---|---|\n| `/bin` | 모든 사용자가 쓰는 기본 명령 (ls, cp 등) |\n| `/sbin` | 시스템 관리용 명령 (fdisk, mkfs 등) |\n| `/boot` | 부팅에 필요한 커널(vmlinuz), initramfs, GRUB 파일 |\n| `/dev` | 장치 파일 (sda, null, tty 등) |\n| `/etc` | 시스템 설정 파일 (passwd, fstab 등) |\n| `/home` | 일반 사용자의 홈 디렉터리 |\n| `/root` | 관리자 root의 홈 디렉터리 |\n| `/lib`, `/lib64` | 기본 명령에 필요한 공유 라이브러리와 커널 모듈 |\n| `/media` | USB, CD 같은 이동식 매체를 마운트하는 곳 |\n| `/mnt` | 관리자가 파일 시스템을 임시로 마운트하는 곳 |\n| `/opt` | 추가로 설치한 응용 프로그램 묶음 |\n| `/proc` | 프로세스와 커널 정보를 보여 주는 가상 파일 시스템 |\n| `/sys` | 장치와 드라이버 정보를 보여 주는 가상 파일 시스템 |\n| `/run` | 부팅 뒤 만들어지는 실행 정보 (PID 파일 등). 재부팅하면 사라진다 |\n| `/srv` | 웹, FTP처럼 시스템이 제공하는 서비스의 데이터 |\n| `/tmp` | 누구나 쓰는 임시 파일 |\n| `/usr` | 대부분의 프로그램, 라이브러리, 문서 (`/usr/bin`, `/usr/share` 등) |\n| `/var` | 내용이 계속 바뀌는 데이터 (로그, 메일, 인쇄 대기열 등) |\n\n- `/usr/local` 은 관리자가 직접 컴파일해 설치한 프로그램을 두는 곳이다.\n- `/var/log` 는 로그, `/var/spool` 은 처리를 기다리는 작업(메일, 인쇄, cron)을 둔다. `/var/tmp` 의 임시 파일은 재부팅해도 남도록 되어 있다.\n- `lost+found` 는 ext 계열 파일 시스템의 최상위에 만들어지며, `fsck` 가 복구한 주인 없는 파일 조각을 담는다.\n\n## /bin과 /usr/bin의 통합\nRocky Linux 9와 Ubuntu 22.04에서는 `/bin`, `/sbin`, `/lib` 이 각각 `/usr/bin`, `/usr/sbin`, `/usr/lib` 을 가리키는 심볼릭 링크다.\n\n```\n$ ls -ld /bin\nlrwxrwxrwx 1 root root 7 ... /bin -> usr/bin\n```\n\n## /proc의 주요 파일\n`/proc` 은 디스크에 저장된 것이 아니라 커널이 메모리에서 만들어 보여 주는 **가상 파일 시스템**이다. 파일 크기가 대부분 0으로 보인다. `/proc/숫자` 디렉터리는 그 번호의 프로세스(PID) 정보를 담는다.\n\n| 파일 | 내용 |\n|---|---|\n| `/proc/cpuinfo` | CPU 종류와 코어 정보 |\n| `/proc/meminfo` | 메모리와 스왑 사용량 |\n| `/proc/filesystems` | 커널이 현재 지원하는 파일 시스템 목록 |\n| `/proc/partitions` | 파티션 목록과 블록 수 |\n| `/proc/mdstat` | 소프트웨어 RAID의 상태 |\n| `/proc/swaps` | 사용 중인 스왑 영역 |\n| `/proc/version` | 커널 버전과 컴파일 정보 |\n| `/proc/cmdline` | 부팅할 때 커널에 전달한 인자 |\n| `/proc/mounts` | 현재 마운트된 파일 시스템 |\n\n> 설정은 /etc, 바뀌는 데이터는 /var, 장치는 /dev, 커널 정보는 /proc.",
   "keyPoints": [
    "/etc에는 시스템 설정 파일, /var에는 로그·메일·대기열처럼 계속 바뀌는 데이터가 들어 있다.",
    "/boot에는 커널 이미지와 initramfs, GRUB 파일이 있다.",
    "root의 홈 디렉터리는 /home/root가 아니라 /root이다.",
    "/proc과 /sys는 디스크가 아니라 커널이 메모리에서 만들어 보여 주는 가상 파일 시스템이다.",
    "Rocky Linux 9에서 /bin, /sbin, /lib은 /usr 아래 같은 이름의 디렉터리를 가리키는 심볼릭 링크다.",
    "/proc/mdstat은 소프트웨어 RAID 상태, /proc/filesystems는 커널이 지원하는 파일 시스템 목록이다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Filesystem Hierarchy Standard",
     "url": "https://en.wikipedia.org/wiki/Filesystem_Hierarchy_Standard"
    },
    {
     "title": "Linux man-pages - hier(7)",
     "url": "https://man7.org/linux/man-pages/man7/hier.7.html"
    },
    {
     "title": "Linux man-pages - proc(5)",
     "url": "https://man7.org/linux/man-pages/man5/proc.5.html"
    }
   ]
  },
  {
   "id": "lb1-u02-c01",
   "summary": "설치 전 확인 사항, 소프트웨어 선택, 디스크 장치 이름과 파티션 번호 규칙을 다룬다. /dev/sdb5 같은 이름을 읽는 문제와 MBR·GPT의 한계, swap·/boot·/boot/efi의 용도를 묻는다.",
   "body": "## 설치 전 확인과 설치 매체\n설치 전에 CPU 구조(x86_64, aarch64 등), 메모리와 디스크 용량, 부팅 방식(BIOS 또는 UEFI), 네트워크 정보를 확인한다. 설치 매체로는 ISO 파일을 기록한 USB나 DVD, 네트워크 설치를 쓴다.\n\nRocky Linux 9 설치 프로그램에서는 설치할 환경을 고른다.\n\n| 환경 | 내용 |\n|---|---|\n| Minimal Install | 기본 기능만 설치한다 |\n| Server | 그래픽 화면 없는 서버 |\n| Server with GUI | 그래픽 화면이 있는 서버 |\n| Workstation | 개인용 데스크톱 |\n\n파티션은 설치 프로그램에 맡기는 **자동 분할**과 직접 크기와 형식을 정하는 **수동 분할** 중에서 고른다.\n\n## 디스크 장치 이름\n| 이름 | 뜻 |\n|---|---|\n| `/dev/sda` | SCSI, SATA, USB 디스크의 첫 번째 |\n| `/dev/hda` | 옛 IDE 디스크의 첫 번째 |\n| `/dev/nvme0n1` | 첫 번째 NVMe 컨트롤러의 첫 번째 디스크(네임스페이스) |\n| `/dev/vda` | 가상 머신의 virtio 디스크 첫 번째 |\n\n디스크 순서는 a, b, c로, 파티션은 뒤에 붙는 숫자로 나타낸다. `/dev/sdb3` 은 **두 번째 디스크의 3번 파티션**이다. NVMe는 `p` 를 넣어 `/dev/nvme0n1p1` 처럼 쓴다.\n\n## MBR의 주·확장·논리 파티션\n- 주(primary) 파티션: 최대 4개.\n- 확장(extended) 파티션: 주 파티션 자리 하나를 써서 디스크에 1개만 만든다. 직접 데이터를 담지 않고 논리 파티션을 담는 그릇이다.\n- 논리(logical) 파티션: 확장 파티션 안에 만든다. 번호는 **항상 5번부터** 시작한다.\n\n예를 들어 주 파티션 2개와 확장 파티션 1개를 차례로 만들고 그 안에 논리 파티션 2개를 만들면 sda1, sda2, sda3(확장), sda5, sda6이 된다. 4번은 비어 있어도 논리 파티션은 5번부터다.\n\n## MBR과 GPT\n| 구분 | MBR | GPT |\n|---|---|---|\n| 최대 크기 | 2TiB (512바이트 섹터 기준) | 8ZiB (512바이트 섹터 기준) |\n| 파티션 수 | 주 파티션 4개 (확장 포함) | 보통 128개 |\n| 확장·논리 구분 | 있음 | 없음 |\n| 백업 | 없음 | 디스크 끝에 파티션 표 사본을 둔다 |\n| 짝이 되는 펌웨어 | BIOS | UEFI |\n\n## swap, /boot, /boot/efi\n| 영역 | 용도와 크기 |\n|---|---|\n| swap | RAM이 모자랄 때 쓰는 디스크 공간. 마운트 포인트가 없다 |\n| `/boot` | 커널과 initramfs, GRUB 파일. Rocky 9에서는 1GiB 이상을 권한다 |\n| `/boot/efi` | UEFI 부팅에 필요한 EFI 시스템 파티션. 200MiB 이상을 권하며 FAT 형식이다 |\n| `/` | 반드시 있어야 하는 최상위 파일 시스템 |\n\nswap 크기는 옛날에는 'RAM의 2배'를 흔히 말했다. 지금 레드햇 문서는 RAM이 2GB 이하면 2배, 2~8GB면 RAM과 같은 크기, 그보다 크면 4GB 이상을 권한다 (최대 절전을 쓰지 않을 때).\n\n## 파티션을 나누는 이유\n- `/var` 의 로그가 가득 차도 `/` 까지 꽉 차는 일을 막는다.\n- 한 파일 시스템이 손상되어도 다른 파티션은 지킬 수 있다.\n- `/home` 을 따로 두면 운영체제를 다시 설치해도 사용자 데이터를 남길 수 있다.\n- 파티션마다 다른 파일 시스템이나 마운트 옵션을 쓸 수 있다.",
   "keyPoints": [
    "/dev/sdb3은 두 번째 SCSI·SATA·USB 디스크의 3번 파티션이다.",
    "MBR에서 주 파티션은 확장 파티션을 포함해 최대 4개이고, 확장 파티션은 1개만 만든다.",
    "논리 파티션의 번호는 주 파티션 수와 상관없이 항상 5번부터 시작한다.",
    "MBR은 512바이트 섹터에서 2TiB까지만 다루므로 더 큰 디스크에는 GPT를 쓴다.",
    "swap은 RAM이 부족할 때 쓰는 디스크 공간이며 마운트 포인트가 없다.",
    "UEFI로 부팅하려면 EFI 시스템 파티션(/boot/efi)이 필요하다."
   ],
   "sources": [
    {
     "title": "The Linux Kernel documentation - Linux allocated devices",
     "url": "https://docs.kernel.org/admin-guide/devices.html"
    },
    {
     "title": "Wikipedia - GUID Partition Table",
     "url": "https://en.wikipedia.org/wiki/GUID_Partition_Table"
    },
    {
     "title": "Red Hat Enterprise Linux 10 - Getting started with swap",
     "url": "https://docs.redhat.com/es/documentation/red_hat_enterprise_linux/10/html/managing_storage_devices/getting-started-with-swap"
    }
   ]
  },
  {
   "id": "lb1-u02-c02",
   "summary": "LVM은 여러 디스크를 하나로 묶어 크기를 바꿀 수 있는 논리 볼륨을 만드는 기술이고, RAID는 여러 디스크로 속도나 안정성을 높이는 기술이다. LVM 용어와 순서, RAID 레벨별 용량 계산이 핵심이다.",
   "body": "## LVM 용어\nLVM(Logical Volume Manager)은 디스크와 파일 시스템 사이에 층을 하나 두어 저장 공간을 유연하게 쓰게 한다.\n\n| 용어 | 뜻 |\n|---|---|\n| PV(물리 볼륨) | LVM에 쓰도록 준비한 디스크나 파티션 |\n| PE(물리 확장) | PV를 나눈 일정한 크기의 조각. 기본 4MiB |\n| VG(볼륨 그룹) | 여러 PV를 묶은 저장 공간의 모음 |\n| LV(논리 볼륨) | VG에서 필요한 만큼 떼어 낸 공간. 파티션처럼 쓴다 |\n| LE(논리 확장) | LV를 이루는 조각. 같은 VG의 PE와 크기가 같다 |\n\n만드는 순서는 **PV → VG → LV → 파일 시스템 → 마운트** 다.\n\n```\npvcreate → vgcreate → lvcreate → mkfs → mount\n```\n\n계산 예: PE가 4MiB인 VG에서 10GiB짜리 LV를 만들면 10 × 1024 ÷ 4 = **2,560개**의 PE를 쓴다.\n\n장점은 여러 디스크를 하나처럼 묶고, 쓰는 중에도 볼륨을 늘리며, 스냅샷을 뜰 수 있다는 것이다. LVM의 기본(선형) 볼륨에는 데이터를 중복해 두는 기능이 없어 디스크 고장에는 RAID나 백업으로 대비한다.\n\n## RAID 레벨\nRAID는 여러 디스크를 묶어 성능이나 안정성을 높인다. 크기가 S인 디스크 N개를 쓸 때는 다음과 같다.\n\n| 레벨 | 방식 | 최소 디스크 | 쓸 수 있는 용량 | 견디는 고장 |\n|---|---|---|---|---|\n| Linear | 디스크를 차례로 이어 붙임 | 2 | N × S | 0개 |\n| RAID 0 | 스트라이핑(나누어 저장) | 2 | N × S | 0개 |\n| RAID 1 | 미러링(똑같이 저장) | 2 | S | N-1개 |\n| RAID 5 | 패리티를 분산 저장 | 3 | (N-1) × S | 1개 |\n| RAID 6 | 이중 패리티를 분산 저장 | 4 | (N-2) × S | 2개 |\n| RAID 10(1+0) | 미러링한 묶음을 스트라이핑 | 4 | N × S ÷ 2 | 1개는 보장 |\n| RAID 0+1 | 스트라이핑한 묶음을 미러링 | 4 | N × S ÷ 2 | 1개는 보장 |\n\n- RAID 0은 빠르지만 디스크 하나만 고장 나도 전체 데이터를 잃는다.\n- RAID 10과 0+1은 2벌 복제 기준이다. 4개 디스크의 RAID 10은 서로 **다른 미러 쌍**에서 하나씩 고장 나면 2개까지 견디지만, 같은 쌍의 2개가 고장 나면 데이터를 잃는다.\n- RAID 0+1은 디스크 하나가 고장 나면 그 스트라이프 묶음 전체를 못 쓰게 되어, 고장을 견디는 힘이 RAID 10보다 약하다.\n- RAID 4는 RAID 5와 비슷하지만 패리티를 디스크 하나에 몰아서 저장한다.\n\n## 용량 계산 예\n2TB 디스크 6개로 구성하면 다음과 같다.\n\n| 레벨 | 계산 | 용량 |\n|---|---|---|\n| RAID 0 | 6 × 2 | 12TB |\n| RAID 5 | (6-1) × 2 | 10TB |\n| RAID 6 | (6-2) × 2 | 8TB |\n| RAID 10 | 6 × 2 ÷ 2 | 6TB |\n\n디스크 크기가 서로 다르면 RAID 1·5·6은 **가장 작은 디스크**를 기준으로 계산한다.\n\n## 하드웨어 RAID와 소프트웨어 RAID\n| 구분 | 하드웨어 RAID | 소프트웨어 RAID |\n|---|---|---|\n| 처리 | 전용 컨트롤러가 담당 | 운영체제(CPU)가 담당 |\n| 비용 | 장비 비용이 든다 | 추가 장비가 필요 없다 |\n| 운영체제가 보는 모습 | 디스크 하나로 보인다 | `/dev/md0` 같은 장치로 보인다 |\n\n리눅스의 소프트웨어 RAID는 `mdadm` 명령으로 관리한다.\n\n> 패리티 디스크 수만큼 뺀다: RAID 5는 1개, RAID 6은 2개.",
   "keyPoints": [
    "LVM은 PV → VG → LV 순서로 만들고, LV에 파일 시스템을 만들어 마운트한다.",
    "PE는 PV를 나눈 일정한 크기의 조각(기본 4MiB)이고, 같은 VG에서 LE와 크기가 같다.",
    "RAID 0은 스트라이핑으로 빠르지만 디스크 하나만 고장 나도 데이터를 잃는다.",
    "RAID 5는 최소 3개, 용량 (N-1)×S, 1개 고장 허용이고 RAID 6은 최소 4개, 용량 (N-2)×S, 2개 고장 허용이다.",
    "RAID 10은 미러링한 묶음을 스트라이핑하고, RAID 0+1은 스트라이핑한 묶음을 미러링한다.",
    "RAID 1·5·6에서 디스크 크기가 다르면 가장 작은 디스크를 기준으로 용량을 계산한다."
   ],
   "sources": [
    {
     "title": "Linux man-pages - md(4)",
     "url": "https://man7.org/linux/man-pages/man4/md.4.html"
    },
    {
     "title": "Wikipedia - Standard RAID levels",
     "url": "https://en.wikipedia.org/wiki/Standard_RAID_levels"
    },
    {
     "title": "Wikipedia - Logical Volume Manager (Linux)",
     "url": "https://en.wikipedia.org/wiki/Logical_Volume_Manager_(Linux)"
    }
   ]
  },
  {
   "id": "lb1-u02-c03",
   "summary": "파일 시스템은 디스크에 파일을 저장하고 찾는 방식이다. ext2·ext3·ext4의 차이, 저널링의 뜻, XFS와 Btrfs의 특징, 슈퍼블록과 아이노드의 역할, 매체와 네트워크용 파일 시스템의 구별을 묻는다.",
   "body": "## 파일 시스템을 이루는 것\n| 요소 | 역할 |\n|---|---|\n| 블록(block) | 데이터를 저장하는 기본 단위. 보통 4KiB |\n| 슈퍼블록(superblock) | 파일 시스템 전체의 정보(크기, 블록 수, 아이노드 수, 상태 등)를 담는다. ext 계열은 사본을 여러 곳에 둔다 |\n| 아이노드(inode) | 파일 하나의 정보(권한, 소유자, 크기, 시각, 데이터 블록의 위치)를 담는다. **파일 이름은 들어 있지 않다** |\n\n파일 이름은 디렉터리가 아이노드 번호와 짝지어 가지고 있다.\n\n## 저널링(journaling)\n변경할 내용을 **저널(기록 영역)** 에 먼저 적고 실제 위치에 반영하는 방식이다. 갑자기 전원이 꺼져도 저널을 보고 빠르게 일관성을 되찾는다. 저널링이 없는 ext2는 비정상 종료 뒤 `fsck` 로 전체를 검사해야 해서 오래 걸린다.\n\n## ext 계열 비교 (4KiB 블록 기준)\n| 구분 | ext2 | ext3 | ext4 |\n|---|---|---|---|\n| 저널링 | 없음 | 있음 | 있음 |\n| 최대 파일 크기 | 2TiB | 2TiB | 16TiB |\n| 최대 파일 시스템 크기 | 16TiB | 16TiB | 1EiB |\n| 특징 | 단순함 | ext2에 저널을 더함 | 익스텐트(extent), 지연 할당, 하위 호환 |\n\n- **익스텐트**는 이어진 여러 블록을 한 덩어리로 기록하는 방식이다. 큰 파일을 다룰 때 효율이 좋고 단편화가 줄어든다.\n- ext4의 1EiB는 형식상 한계이며, RHEL 9은 50TiB까지 지원한다.\n- ext3와 ext4의 저널 방식에는 journal(데이터까지 모두 기록), ordered(기본값, 데이터를 먼저 쓴 뒤 메타데이터를 저널에 확정), writeback(순서를 보장하지 않음)이 있다.\n\n## 그 밖의 리눅스용 파일 시스템\n| 이름 | 특징 |\n|---|---|\n| XFS | SGI가 개발한 64비트 저널링 파일 시스템. 큰 파일과 대용량에 강하다. **RHEL·Rocky Linux 9의 기본값**. 늘릴 수는 있지만 줄이는 기능은 지원하지 않는다 |\n| Btrfs | 쓸 때 복사(Copy-on-Write) 방식. 스냅샷, 체크섬, 여러 디스크 묶기를 지원한다. RHEL은 8부터 뺐다 |\n| ReiserFS | 한스 라이저의 회사가 개발. 리눅스 커널에 처음 들어간 저널링 파일 시스템이며, 커널 6.13에서 제거되었다 |\n| JFS | IBM이 개발한 저널링 파일 시스템 |\n\n## 다른 운영체제와 매체용\n| 이름 | 쓰임 |\n|---|---|\n| FAT, VFAT | MS-DOS와 윈도. VFAT은 긴 파일 이름을 지원한다. FAT32는 파일 하나가 4GiB보다 작아야 한다 |\n| NTFS | 윈도 NT 계열의 기본 파일 시스템 |\n| exFAT | 플래시 메모리와 대용량 USB용. FAT32의 4GiB 한계를 넘는다 |\n| ISO 9660 | CD-ROM의 표준 |\n| UDF | DVD 같은 광 매체용 |\n\n## 네트워크용과 가상 파일 시스템\n| 이름 | 쓰임 |\n|---|---|\n| NFS | 주로 유닉스·리눅스끼리 디렉터리를 공유한다 |\n| CIFS/SMB | 윈도 공유에 쓰는 방식. 리눅스는 삼바(Samba)로 제공한다 |\n| tmpfs | 메모리(와 스왑)에 만든다. 재부팅하면 사라진다 |\n| proc | 커널과 프로세스 정보를 보여 주며 `/proc` 에 마운트된다 |\n| swap | 스왑 영역의 형식. 파일을 저장하지 않는다 |\n\n> ext2와 ext3의 가장 큰 차이는 저널링이다. CD는 ISO 9660, DVD는 UDF.",
   "keyPoints": [
    "ext3는 ext2에 저널링을 더한 것이고, ext4는 익스텐트와 지연 할당을 더해 더 큰 파일을 다룬다.",
    "저널링은 변경 내용을 먼저 기록해 두어 비정상 종료 뒤 빠르게 복구하는 기술이다.",
    "RHEL과 Rocky Linux 9의 기본 파일 시스템은 XFS이며, XFS는 크기를 줄이는 기능을 지원하지 않는다.",
    "슈퍼블록은 파일 시스템 전체 정보를, 아이노드는 파일 하나의 정보를 담는다. 파일 이름은 아이노드에 없다.",
    "ISO 9660은 CD-ROM, UDF는 DVD, VFAT은 윈도 계열에 쓰는 파일 시스템이다.",
    "tmpfs는 메모리에 만드는 파일 시스템이라 재부팅하면 내용이 사라진다."
   ],
   "sources": [
    {
     "title": "Linux man-pages - ext4(5)",
     "url": "https://man7.org/linux/man-pages/man5/ext4.5.html"
    },
    {
     "title": "Wikipedia - ext3",
     "url": "https://en.wikipedia.org/wiki/Ext3"
    },
    {
     "title": "Wikipedia - ext4",
     "url": "https://en.wikipedia.org/wiki/Ext4"
    }
   ]
  },
  {
   "id": "lb1-u02-c04",
   "summary": "부트 로더는 커널을 메모리에 올려 실행하는 프로그램이며, 지금 리눅스는 GRUB 2를 쓴다. GRUB Legacy와 GRUB 2의 파티션 번호 차이, 설정 파일의 역할, grub2-mkconfig, 부팅 메뉴의 키가 핵심이다.",
   "body": "## 부트 로더의 역할\n부트 로더(boot loader)는 BIOS나 UEFI가 실행하는 작은 프로그램이다. 디스크에서 커널과 initramfs를 찾아 메모리에 올리고 커널을 시작한다. 여러 운영체제나 커널 가운데 하나를 고르게 해 주므로 **부트 매니저**라고도 부른다.\n\n## LILO와 GRUB\n| 구분 | LILO | GRUB |\n|---|---|---|\n| 설정 파일 | `/etc/lilo.conf` | GRUB 2는 `grub.cfg` |\n| 설정을 바꾼 뒤 | `lilo` 명령을 다시 실행해야 반영된다 | 부팅할 때 설정 파일을 직접 읽는다 |\n| 부팅 화면 | 기능이 단순하다 | 메뉴 편집과 명령행을 쓸 수 있다 |\n| 현재 | 2015년에 개발이 끝났다 | 대부분의 배포판이 쓴다 |\n\n## GRUB Legacy와 GRUB 2\n| 구분 | GRUB Legacy | GRUB 2 |\n|---|---|---|\n| 설정 파일 | `menu.lst` 또는 `grub.conf` | `grub.cfg` |\n| 설정 방법 | 파일을 직접 고친다 | `/etc/default/grub` 등을 고치고 명령으로 `grub.cfg` 를 만든다 |\n| 디스크 번호 | 0부터 | 0부터 |\n| 파티션 번호 | **0부터** | **1부터** |\n| 첫 디스크의 첫 파티션 | `(hd0,0)` | `(hd0,1)` 또는 `(hd0,msdos1)`, `(hd0,gpt1)` |\n\nGRUB 2의 `(hd1,3)` 은 두 번째 디스크의 세 번째 파티션이고, GRUB Legacy의 `(hd1,3)` 은 두 번째 디스크의 네 번째 파티션이다.\n\n## GRUB 2의 설정 파일\n| 파일 | 역할 |\n|---|---|\n| `/boot/grub2/grub.cfg` | 부팅할 때 읽는 실제 설정. 자동으로 만들어지므로 직접 고치지 않는다 |\n| `/etc/default/grub` | 대기 시간, 기본 항목 같은 사용자 설정 |\n| `/etc/grub.d/` | `grub.cfg` 를 만드는 스크립트 모음. 직접 만든 메뉴는 `40_custom` 에 넣는다 |\n\n`/etc/default/grub` 의 주요 항목은 다음과 같다.\n\n| 항목 | 뜻 |\n|---|---|\n| `GRUB_TIMEOUT=5` | 메뉴를 5초 보여 준 뒤 기본 항목으로 부팅. 0이면 바로 부팅, -1이면 계속 기다린다 |\n| `GRUB_DEFAULT=0` | 기본 항목. 숫자는 **0부터** 세고, `saved` 는 저장해 둔 항목을 쓴다 |\n| `GRUB_CMDLINE_LINUX` | 커널에 전달할 인자 |\n\n고친 뒤에는 설정을 다시 만든다.\n\n```\n# RHEL, Rocky Linux 9\ngrub2-mkconfig -o /boot/grub2/grub.cfg\n\n# Ubuntu, Debian\nupdate-grub\n```\n\n- 우분투의 설정 파일은 `/boot/grub/grub.cfg` 이고, `update-grub` 은 `grub-mkconfig -o /boot/grub/grub.cfg` 를 실행하는 스크립트다.\n- `-o` 를 빼면 결과가 화면에만 출력된다.\n- Rocky Linux 9는 커널별 메뉴 항목을 `/boot/loader/entries` 에 따로 두며, 커널 인자는 `grubby` 명령으로 바꾼다.\n\n## 부팅 메뉴의 키\n| 키 | 동작 |\n|---|---|\n| 위·아래 방향키, Enter | 항목을 고르고 부팅한다 |\n| `e` | 고른 항목의 내용을 편집한다 |\n| `c` | GRUB 명령행으로 들어간다 |\n| `Ctrl+x` | 편집한 내용으로 부팅한다 |\n| `Esc` | 편집을 취소하고 메뉴로 돌아간다 |\n\n`e` 로 고친 내용은 그 부팅에만 적용되고 파일에는 저장되지 않는다.\n\n## 암호 설정\n메뉴 편집으로 관리자 권한을 얻는 일을 막으려면 암호를 건다. Rocky Linux 9에서는 `grub2-setpassword` 를 실행하며, 암호의 해시가 `/boot/grub2/user.cfg` 에 저장된다. 이 경우 메뉴를 편집할 때 사용자 이름은 root다.\n\n> 디스크는 언제나 0부터, 파티션은 Legacy가 0부터, GRUB 2가 1부터.",
   "keyPoints": [
    "GRUB 2에서 디스크 번호는 0부터, 파티션 번호는 1부터 센다. GRUB Legacy는 둘 다 0부터 센다.",
    "grub.cfg는 직접 고치지 않고 /etc/default/grub을 고친 뒤 grub2-mkconfig -o로 다시 만든다.",
    "Ubuntu·Debian에서는 update-grub으로 /boot/grub/grub.cfg를 다시 만든다.",
    "GRUB_TIMEOUT은 메뉴 대기 시간, GRUB_DEFAULT는 기본으로 부팅할 항목(0부터 셈)이다.",
    "부팅 메뉴에서 e는 편집, c는 명령행, Ctrl+x는 편집한 내용으로 부팅이다.",
    "LILO는 설정 파일을 고친 뒤 lilo 명령을 다시 실행해야 반영된다."
   ],
   "sources": [
    {
     "title": "GNU GRUB Manual",
     "url": "https://www.gnu.org/software/grub/manual/grub/grub.html"
    },
    {
     "title": "Oracle Linux 9 - About the GRUB 2 Bootloader",
     "url": "https://docs.oracle.com/en/operating-systems/oracle-linux/9/boot/boot-AbouttheGRUB2Bootloader.html"
    },
    {
     "title": "Wikipedia - LILO (bootloader)",
     "url": "https://en.wikipedia.org/wiki/LILO_(bootloader)"
    }
   ]
  },
  {
   "id": "lb1-u02-c05",
   "summary": "전원을 켠 뒤 로그인 화면이 나올 때까지의 순서, 런레벨 0~6과 systemd 타깃의 대응, 기본 타깃을 바꾸는 명령, shutdown의 옵션과 시간 지정을 다룬다.",
   "body": "## 부팅 순서\n| 순서 | 단계 | 하는 일 |\n|---|---|---|\n| 1 | BIOS/UEFI | 하드웨어를 점검(POST)하고 부팅 장치를 찾는다 |\n| 2 | 부트 로더(GRUB 2) | 커널과 initramfs를 메모리에 올린다 |\n| 3 | 커널 | 하드웨어를 초기화하고, initramfs의 드라이버로 루트 파일 시스템을 찾아 마운트한다 |\n| 4 | systemd(PID 1) | 첫 번째 프로세스로서 서비스를 시작한다. 옛 방식은 init이다 |\n| 5 | 기본 타깃 도달 | 정해진 타깃까지 필요한 서비스를 띄운다 |\n| 6 | 로그인 | 콘솔 또는 그래픽 로그인 화면이 나온다 |\n\n**initramfs** 는 루트 파일 시스템을 마운트하는 데 필요한 드라이버와 도구를 담은 임시 파일 시스템이다.\n\n## 런레벨과 systemd 타깃\n런레벨(runlevel)은 옛 SysV init에서 시스템의 동작 상태를 나타내던 번호다. systemd는 타깃(target)으로 대신한다.\n\n| 런레벨 | 뜻 (레드햇 계열) | systemd 타깃 |\n|---|---|---|\n| 0 | 종료 | poweroff.target |\n| 1 (s, S) | 단일 사용자 모드, 복구용 | rescue.target |\n| 2 | 네트워크 기능이 제한된 다중 사용자 모드 | multi-user.target |\n| 3 | 다중 사용자 모드 (텍스트 로그인) | multi-user.target |\n| 4 | 쓰지 않음 (사용자 정의) | multi-user.target |\n| 5 | 다중 사용자 모드 + 그래픽 로그인 | graphical.target |\n| 6 | 재부팅 | reboot.target |\n\n기본값을 0이나 6으로 두면 켜자마자 꺼지거나 재부팅을 되풀이하므로 쓰면 안 된다.\n\n## 상태를 보고 바꾸는 명령\n| 할 일 | systemd | 옛 방식 |\n|---|---|---|\n| 기본 상태 확인 | `systemctl get-default` | `/etc/inittab` 의 initdefault 줄 |\n| 기본 상태 변경 | `systemctl set-default multi-user.target` | `/etc/inittab` 수정 (`id:3:initdefault:`) |\n| 지금 바로 전환 | `systemctl isolate graphical.target` | `init 5`, `telinit 5` |\n| 이전과 현재 런레벨 | - | `runlevel` |\n\n- `set-default` 는 **다음 부팅부터**, `isolate` 는 **지금 바로** 적용된다.\n- `runlevel` 은 `N 5` 처럼 이전과 현재 값을 보여 준다. `N` 은 이전 런레벨이 없다는 뜻이다.\n- systemd를 쓰는 배포판에서는 `/etc/inittab` 을 고쳐도 효과가 없다.\n\n## 종료와 재부팅\n```\nshutdown -h now        지금 종료\nshutdown -r +10        10분 뒤 재부팅\nshutdown -h 23:30      23시 30분에 종료\nshutdown -c            예약 취소\nshutdown -k now \"점검\"  경고만 보내고 실제로 끄지 않음\n```\n\n| 명령 | 뜻 |\n|---|---|\n| `shutdown` | 옵션과 시간을 생략하면 1분 뒤 전원을 끈다 (systemd 기준) |\n| `poweroff`, `init 0` | 시스템을 종료하고 전원을 끈다 |\n| `halt` | 시스템을 멈춘다. systemd에서 전원까지 끄려면 `halt -p` 를 쓴다 |\n| `reboot`, `init 6` | 재부팅한다 |\n\n시간을 지정하면 종료 5분 전부터 일반 사용자의 새 로그인을 막는다.\n\n## 로그인 전후의 메시지와 가상 콘솔\n| 파일 | 보이는 때 |\n|---|---|\n| `/etc/issue` | 로컬 콘솔에서 **로그인 전** |\n| `/etc/issue.net` | 텔넷 같은 원격 접속에서 **로그인 전** |\n| `/etc/motd` | **로그인에 성공한 뒤** |\n\nSSH는 기본으로 로그인 전 메시지를 보여 주지 않으며, sshd 설정의 Banner로 파일을 지정해야 한다.\n\n가상 콘솔은 `Ctrl+Alt+F1` ~ `F6` 으로 바꾼다. 텍스트 콘솔끼리는 `Alt+F1` ~ `F6` 으로도 바꿀 수 있다.",
   "keyPoints": [
    "부팅 순서는 BIOS/UEFI → 부트 로더 → 커널·initramfs → systemd(PID 1) → 기본 타깃 → 로그인이다.",
    "런레벨 0은 poweroff, 1은 rescue, 2·3·4는 multi-user, 5는 graphical, 6은 reboot 타깃에 대응한다.",
    "systemctl get-default는 기본 타깃 확인, set-default는 다음 부팅부터 적용할 타깃 지정, isolate는 즉시 전환이다.",
    "shutdown -h는 종료, -r은 재부팅, -c는 예약 취소이며 +10은 10분 뒤, now는 지금을 뜻한다.",
    "/etc/issue는 로컬 로그인 전, /etc/issue.net은 원격 로그인 전, /etc/motd는 로그인 성공 뒤에 보인다.",
    "init 0은 종료, init 6은 재부팅이다."
   ],
   "sources": [
    {
     "title": "systemd - runlevel(8)",
     "url": "https://man7.org/linux/man-pages/man8/runlevel.8.html"
    },
    {
     "title": "systemd - shutdown(8)",
     "url": "https://man7.org/linux/man-pages/man8/shutdown.8.html"
    },
    {
     "title": "systemd - bootup(7)",
     "url": "https://man7.org/linux/man-pages/man7/bootup.7.html"
    }
   ]
  },
  {
   "id": "lb1-u03-c01",
   "summary": "셸에서 명령을 쓰는 형식과 man·whatis·which 같은 도움말 명령, date·uname·uptime 같은 시스템 정보 명령, write·wall·mesg를 다룬다. 옵션의 뜻과 출력의 짝을 묻는다.",
   "body": "## 프롬프트와 명령 형식\n프롬프트(prompt)는 셸이 명령을 기다린다는 표시다. bash에서 `#` 은 관리자 root, `$` 는 일반 사용자를 뜻한다.\n\n```\n명령 [옵션] [인자]\nls -l /etc\n```\n\n짧은 옵션은 `-`, 긴 옵션은 `--` 로 시작한다. `-a -l` 은 `-al` 처럼 묶어 쓸 수 있다.\n\n## 도움말\n| 명령 | 하는 일 |\n|---|---|\n| `man 명령` | 매뉴얼 페이지를 본다. `q` 로 나간다 |\n| `man 5 passwd` | 5번 절의 passwd 매뉴얼을 본다 |\n| `man -f 이름` = `whatis 이름` | 이름이 일치하는 매뉴얼의 한 줄 설명 |\n| `man -k 단어` = `apropos 단어` | 이름과 설명에 그 단어가 든 매뉴얼 검색 |\n| `info 명령` | GNU 프로그램의 자세한 설명서 |\n| `명령 --help` | 사용법과 옵션 요약 |\n| `which 명령` | PATH에서 찾은 실행 파일의 경로 |\n| `whereis 명령` | 실행 파일, 소스, 매뉴얼의 위치 |\n\n매뉴얼의 절(section) 번호는 다음과 같다.\n\n| 절 | 내용 | 절 | 내용 |\n|---|---|---|---|\n| 1 | 일반 명령 | 6 | 게임 |\n| 2 | 시스템 호출 | 7 | 기타 (규약 등) |\n| 3 | 라이브러리 함수 | 8 | 시스템 관리 명령 |\n| 4 | 장치 파일 | 9 | 커널 루틴 |\n| 5 | 설정 파일 형식 | | |\n\n`passwd` 명령은 1번 절, `/etc/passwd` 파일의 형식은 5번 절에 있다.\n\n## 날짜와 시각\n`date` 는 `+` 뒤의 형식에 맞춰 출력한다.\n\n| 기호 | 뜻 | 기호 | 뜻 |\n|---|---|---|---|\n| `%Y` | 네 자리 연도 | `%H` | 시 (00~23) |\n| `%y` | 두 자리 연도 | `%M` | **분** |\n| `%m` | **월** | `%S` | 초 |\n| `%d` | 일 | `%j` | 1년 중 며칠째 |\n\n```\n$ date '+%Y-%m-%d %H:%M'\n2027-03-01 14:05\n```\n\n관리자는 `date MMDDhhmm[[CC]YY][.ss]` 형식이나 `date -s \"문자열\"` 로 시각을 바꾼다. 예를 들어 `date 030114052027` 은 2027년 3월 1일 14시 5분이다.\n\n`cal` 은 달력을 보여 준다. `cal 3 2027` 은 2027년 3월, `cal 2027` 은 2027년 전체다. `-3` 은 앞뒤 달까지 세 달을 보여 준다.\n\n## 시스템 정보 명령\n| 명령 | 하는 일 |\n|---|---|\n| `uname -a` | 아래 정보를 모두 출력 |\n| `uname -s`, `-n`, `-r`, `-v`, `-m` | 커널 이름, 호스트 이름, 커널 릴리스, 커널 빌드 정보, 하드웨어 종류 |\n| `hostname` | 호스트 이름 |\n| `uptime` | 현재 시각, 켜진 시간, 접속자 수, 1·5·15분 평균 부하 |\n| `tty` | 지금 쓰는 터미널 장치 이름 |\n| `clear` | 화면 지우기 |\n| `time 명령` | 명령을 실행한 시간(real, user, sys) 측정 |\n| `sleep 10` | 10초 기다림. `m`, `h`, `d` 단위도 쓴다 |\n\n옵션 없는 `uname` 은 `-s` 와 같아 `Linux` 만 출력한다.\n\n## 사용자에게 알리기\n| 명령 | 하는 일 |\n|---|---|\n| `write 사용자 [터미널]` | 접속 중인 한 사용자에게 메시지를 보낸다 |\n| `wall 메시지` | 접속 중인 모든 사용자에게 보낸다 |\n| `mesg y`, `mesg n` | 내 터미널로 오는 메시지를 받거나 막는다 |\n\n> date에서 소문자 m은 월(month), 대문자 M은 분(Minute)이다.",
   "keyPoints": [
    "bash 프롬프트에서 #은 root, $는 일반 사용자를 뜻한다.",
    "man의 절 번호는 1 일반 명령, 2 시스템 호출, 3 라이브러리, 5 파일 형식, 8 관리 명령이다.",
    "man -f는 whatis, man -k는 apropos와 같다.",
    "which는 PATH에서 실행 파일을, whereis는 실행 파일·소스·매뉴얼의 위치를 찾는다.",
    "date 형식에서 %m은 월, %M은 분이다.",
    "write는 한 사용자에게, wall은 모든 접속자에게 메시지를 보내고, mesg는 수신 여부를 정한다."
   ],
   "sources": [
    {
     "title": "Linux man-pages - man(1)",
     "url": "https://man7.org/linux/man-pages/man1/man.1.html"
    },
    {
     "title": "Linux man-pages - date(1)",
     "url": "https://man7.org/linux/man-pages/man1/date.1.html"
    },
    {
     "title": "Linux man-pages - uname(1)",
     "url": "https://man7.org/linux/man-pages/man1/uname.1.html"
    }
   ]
  },
  {
   "id": "lb1-u03-c02",
   "summary": "useradd·usermod·userdel·passwd로 계정을 만들고 바꾸고 지우는 방법과 /etc/passwd, /etc/shadow의 필드를 다룬다. 옵션의 뜻, 필드의 순서, UID 범위를 묻는 문제가 많다.",
   "body": "## useradd\n`useradd [옵션] 사용자` 로 계정을 만든다.\n\n| 옵션 | 뜻 |\n|---|---|\n| `-u` | UID 지정 |\n| `-g` | **주 그룹** 지정 (이미 있는 그룹이어야 한다) |\n| `-G` | **보조 그룹** 지정. 여러 개는 쉼표로 잇는다 |\n| `-d` | 홈 디렉터리 경로 |\n| `-m` | 홈 디렉터리를 만든다 (`-M` 은 만들지 않는다) |\n| `-s` | 로그인 셸 |\n| `-c` | 설명(이름 등) |\n| `-e` | 계정 만료일 (YYYY-MM-DD) |\n| `-D` | 기본값을 보거나 바꾼다 |\n\n```\nuseradd -u 1500 -g dev -G web,db -s /bin/bash -c \"Lee\" lee\n```\n\n- Rocky Linux 9는 `/etc/login.defs` 의 `CREATE_HOME yes` 때문에 `-m` 이 없어도 홈 디렉터리를 만든다. Ubuntu의 `useradd` 는 `-m` 을 줘야 만든다.\n- Rocky Linux 9의 `adduser` 는 `useradd` 를 가리키는 링크다. Ubuntu의 `adduser` 는 암호와 이름을 물어보며 계정을 만드는 별도의 프로그램이다.\n- 만든 직후에는 암호가 잠겨 있으므로 `passwd 사용자` 로 암호를 정해야 암호로 로그인할 수 있다.\n\n## usermod와 userdel\n| 명령 | 뜻 |\n|---|---|\n| `usermod -aG web lee` | 기존 보조 그룹을 유지하며 web을 추가한다 |\n| `usermod -G web lee` | 보조 그룹을 web만 남긴다 (나머지에서 빠진다) |\n| `usermod -l 새이름 옛이름` | 로그인 이름을 바꾼다 |\n| `usermod -d 경로 -m lee` | 홈 디렉터리를 옮긴다 |\n| `usermod -L lee`, `-U lee` | 암호를 잠근다, 푼다 |\n| `userdel lee` | 계정만 지운다. 홈 디렉터리는 남는다 |\n| `userdel -r lee` | 홈 디렉터리와 메일함까지 지운다 |\n\n## passwd\n| 옵션 | 뜻 |\n|---|---|\n| `-l` | 암호 잠금(lock) |\n| `-u` | 잠금 해제(unlock) |\n| `-d` | 암호 삭제 (암호 없는 계정이 된다) |\n| `-S` | 암호 상태 출력 |\n| `-e` | 암호를 만료시켜 다음 로그인 때 바꾸게 한다 |\n\n`passwd -l` 과 `usermod -L` 은 `/etc/shadow` 의 암호 앞에 `!` 를 붙인다 (Rocky Linux 9의 `passwd -l` 은 `!!`). 암호만 막는 것이라 SSH 키 같은 다른 방법의 로그인은 막지 못한다.\n\n## /etc/passwd의 7개 필드\n```\nlee:x:1500:1001:Lee:/home/lee:/bin/bash\n```\n\n순서대로 **사용자 이름 : 암호 자리(x) : UID : GID : 설명 : 홈 디렉터리 : 로그인 셸** 이다. `x` 는 실제 암호가 `/etc/shadow` 에 있다는 뜻이다.\n\n## /etc/shadow의 9개 필드\n| 순서 | 내용 | 순서 | 내용 |\n|---|---|---|---|\n| 1 | 사용자 이름 | 6 | 만료 전 경고 일수 |\n| 2 | 암호화된 암호 | 7 | 만료 뒤 유예 일수 |\n| 3 | 마지막 암호 변경일 | 8 | 계정 만료일 |\n| 4 | 최소 사용 일수 | 9 | 예약 |\n| 5 | 최대 사용 일수 | | |\n\n날짜는 1970년 1월 1일부터 센 일수다. 이 파일은 일반 사용자가 읽을 수 없다.\n\n## 기본값 파일과 UID 범위\n| 파일 | 내용 |\n|---|---|\n| `/etc/default/useradd` | useradd의 기본 셸, 홈 위치, 만료 설정 |\n| `/etc/login.defs` | UID 범위, 암호 사용 기간, 홈 디렉터리 생성 여부 |\n| `/etc/skel` | 새 홈 디렉터리에 복사할 파일 (.bashrc 등) |\n\n- UID 0은 root, 1~999는 시스템 계정, **1000부터** 일반 사용자다.\n- 시스템 계정은 서비스를 실행하려고 만든 계정이다. 로그인할 필요가 없으면 셸을 `/sbin/nologin` 으로 둔다.\n\n> 소문자 -g는 주 그룹, 대문자 -G는 보조 그룹. 보조 그룹을 추가할 때는 -a를 빠뜨리지 않는다.",
   "keyPoints": [
    "/etc/passwd는 이름:암호 자리:UID:GID:설명:홈 디렉터리:로그인 셸의 7개 필드다.",
    "/etc/shadow는 9개 필드이며 3번째는 마지막 암호 변경일, 5번째는 최대 사용 일수, 8번째는 계정 만료일이다.",
    "useradd -g는 주 그룹, -G는 보조 그룹, -d는 홈 디렉터리, -s는 셸, -e는 계정 만료일이다.",
    "usermod -G만 쓰면 기존 보조 그룹에서 빠지므로 추가할 때는 -aG를 쓴다.",
    "userdel -r은 홈 디렉터리와 메일함까지 지운다.",
    "UID 0은 root, 1000부터 일반 사용자이며 로그인이 필요 없는 계정의 셸은 /sbin/nologin으로 둔다."
   ],
   "sources": [
    {
     "title": "Linux man-pages - useradd(8)",
     "url": "https://man7.org/linux/man-pages/man8/useradd.8.html"
    },
    {
     "title": "Linux man-pages - usermod(8)",
     "url": "https://man7.org/linux/man-pages/man8/usermod.8.html"
    },
    {
     "title": "Linux man-pages - shadow(5)",
     "url": "https://man7.org/linux/man-pages/man5/shadow.5.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "lb1-u01-c01-q1",
   "conceptId": "lb1-u01-c01",
   "type": "mc",
   "stem": "리눅스의 구조에서 커널(kernel)이 맡는 일로 가장 거리가 먼 것은?",
   "choices": [
    "프로세스에 CPU 시간을 나누어 준다",
    "사용자가 입력한 명령줄을 해석해 해당 프로그램의 실행을 요청한다",
    "메모리를 프로세스에 할당하고 회수한다",
    "장치 드라이버를 통해 하드웨어를 제어한다"
   ],
   "answer": 1,
   "explanation": "명령줄을 해석하는 일은 셸(shell)의 역할이다. 커널은 프로세스 스케줄링, 메모리 관리, 파일 시스템, 장치 제어처럼 하드웨어 자원을 관리하는 핵심 기능을 맡는다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u01-c01-q2",
   "conceptId": "lb1-u01-c01",
   "type": "mc",
   "stem": "다음 설명에 해당하는 리눅스의 특징은?",
   "code": "커널 대부분이 C 언어로 작성되어 있어\nx86, ARM, IBM Z 등 서로 다른 하드웨어로\n비교적 쉽게 옮겨 쓸 수 있다.",
   "choices": [
    "다중 사용자",
    "계층적 파일 시스템",
    "가상 콘솔",
    "이식성"
   ],
   "answer": 3,
   "explanation": "대부분의 코드가 C 언어로 작성되어 다른 하드웨어로 옮기기 쉬운 성질은 이식성(portability)이다. 가상 콘솔은 모니터 하나에서 여러 로그인 화면을 바꿔 쓰는 기능이고, 다중 사용자는 여러 사람이 동시에 접속해 쓰는 성질이다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u01-c01-q3",
   "conceptId": "lb1-u01-c01",
   "type": "mc",
   "stem": "리눅스 커널의 구조에 대한 설명으로 알맞은 것은?",
   "choices": [
    "단일형 커널이며, 모듈을 실행 중에 추가하거나 제거할 수 있다",
    "마이크로커널이며, 파일 시스템이 사용자 공간의 서버로 동작한다",
    "단일형 커널이며, 기능을 바꾸려면 항상 커널 전체를 다시 컴파일해야 한다",
    "마이크로커널이며, 장치 드라이버를 커널 공간에 둘 수 없다"
   ],
   "answer": 0,
   "explanation": "리눅스는 주요 기능이 커널 공간에서 함께 동작하는 단일형(monolithic) 커널이다. 그러면서도 적재 가능한 모듈을 지원하므로 드라이버 등을 쓸 때 전체를 매번 다시 컴파일할 필요가 없다. 파일 시스템이나 드라이버를 사용자 공간으로 분리하는 것은 마이크로커널의 특징이다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u01-c01-q4",
   "conceptId": "lb1-u01-c01",
   "type": "mc",
   "stem": "한 명령의 표준 출력을 다른 명령의 표준 입력으로 바로 연결하는 리눅스의 기능은?",
   "choices": [
    "리다이렉션(redirection)",
    "스와핑(swapping)",
    "파이프(pipe)",
    "시스템 호출(system call)"
   ],
   "answer": 2,
   "explanation": "명령과 명령을 잇는 것은 파이프이며 기호는 |이다. 리다이렉션은 입출력의 방향을 파일로 바꾸는 기능(>, <)이다. 스와핑은 메모리와 디스크의 스왑 영역 사이에서 데이터를 옮기는 일이고, 시스템 호출은 프로그램이 커널 기능을 요청하는 방법이다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u01-c01-q5",
   "conceptId": "lb1-u01-c01",
   "type": "mc",
   "stem": "마이크로커널과 비교한 단일형(monolithic) 커널의 특징으로 알맞은 것은?",
   "choices": [
    "최소 기능만 커널에 두고 나머지는 사용자 공간의 서버로 실행한다",
    "서비스끼리 메시지를 주고받는 부담이 커서 속도가 느린 편이다",
    "한 드라이버의 오류가 다른 부분으로 번지기 어렵다",
    "주요 서비스가 모두 커널 공간에서 동작해 기능 사이 호출이 빠르다"
   ],
   "answer": 3,
   "explanation": "단일형 커널은 파일 시스템, 드라이버 등 주요 서비스를 커널 공간에서 함께 실행하므로 기능 사이 호출이 빠르다. 대신 한 부분의 오류가 전체에 영향을 줄 수 있다. 최소 기능만 커널에 두는 구조, 메시지 교환의 부담, 오류 격리는 모두 마이크로커널의 특징이다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u01-c01-q6",
   "conceptId": "lb1-u01-c01",
   "type": "short",
   "stem": "운영체제 사이의 호환성을 높이기 위해 IEEE가 시스템 호출 API, 셸, 기본 명령의 규격을 정한 표준(IEEE 1003)의 이름을 영문 약어로 쓰시오.",
   "answers": [
    [
     "POSIX",
     "포직스",
     "파직스"
    ]
   ],
   "explanation": "POSIX는 IEEE 1003으로 정해진 운영체제 인터페이스 표준이다. 리눅스는 이 표준을 대부분 따르므로 다른 유닉스 계열 시스템과 프로그램을 옮겨 쓰기 쉽다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u01-c02-q1",
   "conceptId": "lb1-u01-c02",
   "type": "mc",
   "stem": "인물과 한 일의 연결로 옳지 않은 것은?",
   "choices": [
    "켄 톰프슨 - 유닉스 개발",
    "리처드 스톨만 - GNU 프로젝트 시작",
    "데니스 리치 - 미닉스 개발",
    "리누스 토르발스 - 리눅스 커널 개발"
   ],
   "answer": 2,
   "explanation": "교육용 운영체제 미닉스(MINIX)를 만든 사람은 앤드루 타넨바움이다. 데니스 리치는 C 언어를 만들고 켄 톰프슨과 함께 유닉스를 개발했다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u01-c02-q2",
   "conceptId": "lb1-u01-c02",
   "type": "mc",
   "stem": "다음 사건을 일어난 순서대로 바르게 늘어놓은 것은?",
   "code": "(가) 리처드 스톨만이 GNU 프로젝트를 발표했다.\n(나) 앤드루 타넨바움이 미닉스를 공개했다.\n(다) 유닉스가 C 언어로 다시 작성되었다.\n(라) 리누스 토르발스가 리눅스 0.01판을 공개했다.",
   "choices": [
    "(가) → (다) → (나) → (라)",
    "(다) → (가) → (나) → (라)",
    "(가) → (나) → (다) → (라)",
    "(다) → (나) → (가) → (라)"
   ],
   "answer": 1,
   "explanation": "유닉스의 C 재작성(1973) → GNU 프로젝트 발표(1983) → 미닉스 공개(1987) → 리눅스 0.01판 공개(1991) 순서다. GNU 프로젝트가 미닉스보다 먼저라는 점을 놓치기 쉽다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u01-c02-q3",
   "conceptId": "lb1-u01-c02",
   "type": "mc",
   "stem": "옛 리눅스 커널의 버전 규칙(2.6 이전)에 따를 때, 개발판에 해당하는 버전은?",
   "choices": [
    "2.5.10",
    "2.0.36",
    "2.2.14",
    "2.4.20"
   ],
   "answer": 0,
   "explanation": "옛 규칙에서는 가운데 숫자인 부(minor) 버전이 홀수면 개발판, 짝수면 안정판이다. 2.5.10은 부 버전이 5라서 개발판이다. 나머지는 부 버전이 0, 2, 4로 짝수라 안정판이다. 마지막 패치 번호의 홀짝은 상관없다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u01-c02-q4",
   "conceptId": "lb1-u01-c02",
   "type": "mc",
   "stem": "다음 uname -r 출력에 대한 설명으로 옳은 것은?",
   "code": "5.14.0-427.13.1.el9_4.x86_64",
   "choices": [
    "주 버전은 14이다",
    "부 버전이 짝수이므로 지금도 안정판이라는 뜻이다",
    "427.13.1은 리눅스 재단이 정한 장기 지원 번호다",
    "x86_64는 아키텍처를 나타낸다"
   ],
   "answer": 3,
   "explanation": "출력의 끝에 있는 x86_64는 64비트 x86 아키텍처를 뜻한다. 주 버전은 5, 부 버전은 14이다. 홀짝으로 안정판과 개발판을 가르는 규칙은 지금 쓰지 않으며, 427.13.1은 배포판(RHEL 계열)이 붙인 빌드 번호다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u01-c02-q5",
   "conceptId": "lb1-u01-c02",
   "type": "mc",
   "stem": "System V 계열이 아니라 BSD 계열에 속하는 운영체제는?",
   "choices": [
    "HP-UX",
    "FreeBSD",
    "AIX",
    "솔라리스(Solaris)"
   ],
   "answer": 1,
   "explanation": "FreeBSD는 버클리 대학교의 BSD에서 이어진 운영체제다. HP-UX, AIX, 솔라리스는 AT&T의 System V를 바탕으로 한 상용 유닉스다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u01-c02-q6",
   "conceptId": "lb1-u01-c02",
   "type": "short",
   "stem": "리처드 스톨만이 자유 소프트웨어 운동을 지원하려고 1985년에 세운 단체의 이름을 영문 약어로 쓰시오.",
   "answers": [
    [
     "FSF",
     "Free Software Foundation",
     "자유소프트웨어재단",
     "자유 소프트웨어 재단"
    ]
   ],
   "explanation": "자유 소프트웨어 재단(FSF, Free Software Foundation)이다. 스톨만은 1983년에 GNU 프로젝트를 발표하고, 1985년에 이를 지원할 FSF를 세웠다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u01-c03-q1",
   "conceptId": "lb1-u01-c03",
   "type": "mc",
   "stem": "FSF가 말하는 자유 소프트웨어의 네 가지 자유에 해당하지 않는 것은?",
   "choices": [
    "목적에 상관없이 프로그램을 실행할 자유",
    "프로그램을 연구하고 고칠 자유",
    "고친 버전을 배포할 자유",
    "제작자에게 무상 기술 지원을 받을 자유"
   ],
   "answer": 3,
   "explanation": "네 가지 자유는 실행, 연구와 수정, 재배포, 수정본 배포다. 기술 지원은 들어 있지 않다. free는 무료가 아니라 자유를 뜻하므로 돈을 받고 팔거나 유료로 지원하는 것도 가능하다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u01-c03-q2",
   "conceptId": "lb1-u01-c03",
   "type": "mc",
   "stem": "어떤 회사가 오픈 소스 웹 프로그램을 고쳐서, 프로그램 파일은 배포하지 않고 인터넷 서비스로만 제공한다. 이 경우에도 서비스 이용자에게 고친 소스를 제공하도록 요구하는 라이선스는?",
   "choices": [
    "AGPL v3",
    "GPL v2",
    "LGPL v2.1",
    "Apache 2.0"
   ],
   "answer": 0,
   "explanation": "AGPL은 고친 프로그램을 네트워크로 서비스하는 경우에도 이용자에게 소스를 제공하도록 한다. GPL과 LGPL의 공개 의무는 프로그램을 배포할 때 생기므로 서비스만 하면 해당하지 않는다. Apache 2.0에는 소스 공개 의무가 없다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u01-c03-q3",
   "conceptId": "lb1-u01-c03",
   "type": "mc",
   "stem": "소스 공개 의무 없이 독점 소프트웨어에 넣을 수 있으면서, 기여자의 특허 사용 허가를 명시한 라이선스는?",
   "choices": [
    "GPL v3",
    "MIT",
    "Apache 2.0",
    "BSD"
   ],
   "answer": 2,
   "explanation": "Apache 2.0은 허용적 라이선스이면서 특허 사용 허가와 그 종료 조건을 명시한다. MIT와 BSD도 허용적이지만 명시적인 특허 조항이 없다. GPL v3에는 특허 조항이 있으나 2차 저작물의 소스 공개를 요구한다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u01-c03-q4",
   "conceptId": "lb1-u01-c03",
   "type": "mc",
   "stem": "소프트웨어와 라이선스의 연결로 옳은 것은?",
   "choices": [
    "리눅스 커널 - BSD",
    "리눅스 커널 - GPL v2",
    "아파치 웹 서버 - GPL v3",
    "파이어폭스 - MIT"
   ],
   "answer": 1,
   "explanation": "리눅스 커널은 GPL v2만 적용한다. 아파치 웹 서버는 Apache 2.0, 파이어폭스는 MPL 2.0을 쓴다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u01-c03-q5",
   "conceptId": "lb1-u01-c03",
   "type": "mc",
   "stem": "GPL 라이선스에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "GPL 소프트웨어를 돈을 받고 팔 수 있다",
    "GPL 코드를 결합한 프로그램을 배포할 때는 전체를 GPL로 공개해야 한다",
    "GPL 코드를 고쳐 회사 안에서만 쓰더라도 소스를 일반에 공개해야 한다",
    "GPL v3에는 특허와 관련된 조항이 들어 있다"
   ],
   "answer": 2,
   "explanation": "GPL의 소스 공개 의무는 배포할 때 생긴다. 고친 프로그램을 내부에서만 쓰고 밖으로 배포하지 않으면 공개하지 않아도 된다. GPL은 판매를 금지하지 않으며, v3에서 특허 조항이 추가되었다.",
   "difficulty": 3
  },
  {
   "id": "lb1-u01-c03-q6",
   "conceptId": "lb1-u01-c03",
   "type": "short",
   "stem": "다음 설명에 해당하는 라이선스의 영문 약어를 쓰시오.",
   "code": "GNU가 만든 라이선스로, GPL보다 조건이 느슨하다.\n이 라이선스의 라이브러리를 링크해서 쓰는 프로그램은\n소스를 공개하지 않아도 된다. glibc에 적용되어 있다.",
   "answers": [
    [
     "LGPL",
     "Lesser GPL",
     "GNU LGPL"
    ]
   ],
   "explanation": "LGPL(Lesser General Public License)이다. 라이브러리 자체를 고치면 그 부분은 공개해야 하지만, 링크해서 쓰는 프로그램까지 공개할 필요는 없다. GNU C 라이브러리(glibc)가 대표적인 예다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u01-c04-q1",
   "conceptId": "lb1-u01-c04",
   "type": "mc",
   "stem": "데비안 계열에 속하지 않는 배포판은?",
   "choices": [
    "우분투(Ubuntu)",
    "칼리 리눅스(Kali Linux)",
    "AlmaLinux",
    "리눅스 민트(Linux Mint)"
   ],
   "answer": 2,
   "explanation": "AlmaLinux는 RHEL과 호환되는 레드햇 계열 배포판으로 rpm 패키지를 쓴다. 우분투와 칼리 리눅스는 데비안을 바탕으로 하고, 리눅스 민트는 우분투를 바탕으로 하므로 모두 데비안 계열이며 deb 패키지를 쓴다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u01-c04-q2",
   "conceptId": "lb1-u01-c04",
   "type": "mc",
   "stem": "배포판과 패키지 관리 도구의 연결로 옳은 것은?",
   "choices": [
    "Rocky Linux - dnf",
    "우분투 - zypper",
    "openSUSE - pacman",
    "아치 리눅스 - apt"
   ],
   "answer": 0,
   "explanation": "Rocky Linux는 레드햇 계열로 rpm과 dnf를 쓴다. zypper는 openSUSE와 SLES, pacman은 아치 리눅스, apt는 데비안과 우분투의 도구다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u01-c04-q3",
   "conceptId": "lb1-u01-c04",
   "type": "mc",
   "stem": "다음 설명에 해당하는 배포판은?",
   "code": "- 대니얼 로빈스가 시작했다.\n- 프로그램의 소스를 받아 사용자 환경에 맞게 컴파일한다.\n- 포티지(Portage)라는 패키지 관리 체계를 쓴다.",
   "choices": [
    "페도라",
    "칼리 리눅스",
    "슬랙웨어",
    "젠투 리눅스"
   ],
   "answer": 3,
   "explanation": "소스를 받아 사용자 환경에 맞게 컴파일하고 포티지(emerge)로 관리하는 배포판은 대니얼 로빈스가 시작한 젠투다. 슬랙웨어는 패트릭 볼커딩이 만든 오래된 배포판이고, 칼리는 데비안 기반의 보안 점검용 배포판이다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u01-c04-q4",
   "conceptId": "lb1-u01-c04",
   "type": "mc",
   "stem": "CentOS Stream에 대한 설명으로 가장 알맞은 것은?",
   "choices": [
    "RHEL이 나온 뒤 같은 소스를 다시 빌드한 배포판이다",
    "RHEL의 다음 부 버전에 들어갈 내용을 미리 담는 배포판이다",
    "데비안 안정판을 기업용으로 바꾼 배포판이다",
    "보안 점검용 도구를 모은 배포판이다"
   ],
   "answer": 1,
   "explanation": "CentOS Stream은 페도라와 RHEL 사이에 놓이며, RHEL의 다음 부 버전에 들어갈 내용을 먼저 담는다. RHEL 소스를 다시 빌드한 것은 중단된 옛 CentOS Linux다. 보안 점검용 도구를 모은 배포판은 칼리 리눅스다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u01-c04-q5",
   "conceptId": "lb1-u01-c04",
   "type": "mc",
   "stem": "openSUSE에 대한 설명으로 옳은 것은?",
   "choices": [
    "패키지 형식으로 deb를 쓴다",
    "캐노니컬이 후원한다",
    "rpm 형식을 쓰며 zypper로 패키지를 관리한다",
    "이안 머독이 시작한 공동체 배포판이다"
   ],
   "answer": 2,
   "explanation": "openSUSE는 초기 수세 리눅스가 슬랙웨어를 바탕으로 했지만 패키지는 rpm 형식을 쓰고, zypper로 관리한다. 캐노니컬이 후원하는 것은 우분투, 이안 머독이 시작한 것은 데비안이다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u01-c04-q6",
   "conceptId": "lb1-u01-c04",
   "type": "short",
   "stem": "CentOS 공동 설립자인 그레고리 커처가 CentOS Linux를 대신하려고 시작한 RHEL 호환 배포판의 이름을 쓰시오.",
   "answers": [
    [
     "Rocky Linux",
     "Rocky",
     "록키 리눅스",
     "로키 리눅스",
     "록키",
     "로키"
    ]
   ],
   "explanation": "Rocky Linux다. 같은 목적으로 나온 AlmaLinux와 함께 중단된 CentOS Linux를 대신하는 무료 RHEL 호환 배포판으로 쓰인다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u01-c05-q1",
   "conceptId": "lb1-u01-c05",
   "type": "mc",
   "stem": "시스템 로그나 메일, 인쇄 대기열처럼 운영 중에 내용이 계속 바뀌는 데이터를 두는 디렉터리는?",
   "choices": [
    "/etc",
    "/var",
    "/opt",
    "/usr"
   ],
   "answer": 1,
   "explanation": "/var는 variable에서 온 이름으로 로그(/var/log), 대기열(/var/spool)처럼 자주 바뀌는 데이터를 둔다. /etc는 설정 파일, /opt는 추가 응용 프로그램 묶음, /usr는 프로그램과 라이브러리, 문서를 둔다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u01-c05-q2",
   "conceptId": "lb1-u01-c05",
   "type": "mc",
   "stem": "디렉터리와 용도의 연결로 옳지 않은 것은?",
   "choices": [
    "/boot - 커널 이미지와 initramfs",
    "/dev - 장치 파일",
    "/srv - 시스템이 제공하는 서비스의 데이터",
    "/mnt - root 사용자의 홈 디렉터리"
   ],
   "answer": 3,
   "explanation": "/mnt는 파일 시스템을 임시로 마운트하는 곳이다. root 사용자의 홈 디렉터리는 /root이다. 나머지 연결은 모두 FHS의 설명과 맞다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u01-c05-q3",
   "conceptId": "lb1-u01-c05",
   "type": "mc",
   "stem": "현재 동작 중인 소프트웨어 RAID의 상태를 확인할 수 있는 파일은?",
   "choices": [
    "/proc/mdstat",
    "/proc/partitions",
    "/proc/swaps",
    "/proc/filesystems"
   ],
   "answer": 0,
   "explanation": "/proc/mdstat은 md 장치, 곧 소프트웨어 RAID의 구성과 동기화 상태를 보여 준다. /proc/partitions는 파티션 목록, /proc/swaps는 사용 중인 스왑 영역, /proc/filesystems는 커널이 지원하는 파일 시스템 목록이다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u01-c05-q4",
   "conceptId": "lb1-u01-c05",
   "type": "mc",
   "stem": "/proc 디렉터리에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "/proc/cpuinfo에서 CPU 정보를 볼 수 있다",
    "숫자로 된 디렉터리는 프로세스의 PID를 뜻한다",
    "재부팅해도 내용이 남도록 디스크에 저장된다",
    "커널이 만들어 보여 주는 가상 파일 시스템이다"
   ],
   "answer": 2,
   "explanation": "/proc은 디스크에 저장되지 않고 커널이 메모리에서 만들어 보여 주는 가상 파일 시스템이다. 그래서 시스템이 켜져 있는 동안의 현재 상태만 보여 준다. 숫자 이름의 디렉터리에는 그 PID를 가진 프로세스의 정보가 들어 있다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u01-c05-q5",
   "conceptId": "lb1-u01-c05",
   "type": "mc",
   "stem": "Rocky Linux 9에서 다음과 같은 결과가 나왔다. 이에 대한 설명으로 옳은 것은?",
   "code": "$ ls -ld /bin\nlrwxrwxrwx 1 root root 7 Nov  3  2024 /bin -> usr/bin",
   "choices": [
    "/bin은 /usr/bin의 하드 링크다",
    "/bin은 비어 있는 일반 디렉터리다",
    "/bin은 /usr/bin을 가리키는 심볼릭 링크다",
    "/bin은 마운트된 별도 파티션이다"
   ],
   "answer": 2,
   "explanation": "맨 앞 글자 l과 화살표(->)는 심볼릭 링크를 뜻한다. Rocky Linux 9와 Ubuntu 22.04는 /bin, /sbin, /lib을 /usr 아래로 통합하고 옛 경로는 링크로 남겨 두었다. 디렉터리라면 맨 앞 글자가 d로 표시된다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u01-c05-q6",
   "conceptId": "lb1-u01-c05",
   "type": "short",
   "stem": "ext4 파일 시스템의 최상위에 만들어지며, fsck가 복구한 주인 없는 파일 조각을 담는 디렉터리의 이름을 쓰시오.",
   "answers": [
    [
     "lost+found",
     "/lost+found"
    ]
   ],
   "explanation": "lost+found 디렉터리다. 시스템이 갑자기 꺼져 파일 시스템이 손상되었을 때 fsck가 찾아낸, 이름을 잃은 파일이 여기에 놓인다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c01-q1",
   "conceptId": "lb1-u02-c01",
   "type": "mc",
   "stem": "장치 이름 /dev/sdb5가 가리키는 것은? (MBR 디스크 기준)",
   "choices": [
    "두 번째 디스크의 첫 번째 논리 파티션",
    "다섯 번째 디스크의 두 번째 파티션",
    "두 번째 디스크의 다섯 번째 주 파티션",
    "두 번째 IDE 디스크의 확장 파티션"
   ],
   "answer": 0,
   "explanation": "sd는 SCSI·SATA·USB 디스크, b는 두 번째 디스크를 뜻한다. MBR에서 5번은 첫 번째 논리 파티션의 번호다. 주 파티션은 4개까지만 만들 수 있고, 옛 IDE 디스크는 hd로 시작한다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c01-q2",
   "conceptId": "lb1-u02-c01",
   "type": "mc",
   "stem": "MBR 디스크 /dev/sda에 주 파티션 1개를 만들고, 나머지를 확장 파티션 1개로 잡은 뒤 그 안에 논리 파티션 2개를 만들었다. 두 번째 논리 파티션의 이름은?",
   "choices": [
    "/dev/sda3",
    "/dev/sda4",
    "/dev/sda5",
    "/dev/sda6"
   ],
   "answer": 3,
   "explanation": "주 파티션은 sda1, 확장 파티션은 sda2가 된다. 논리 파티션은 앞 번호가 비어 있어도 항상 5번부터 시작하므로 첫 번째가 sda5, 두 번째가 sda6이다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c01-q3",
   "conceptId": "lb1-u02-c01",
   "type": "mc",
   "stem": "GPT 방식과 비교한 MBR 방식에 대한 설명으로 옳은 것은?",
   "choices": [
    "파티션 표의 사본을 디스크 끝에 저장한다",
    "주 파티션을 확장 파티션까지 합쳐 4개까지만 만들 수 있다",
    "512바이트 섹터에서 8ZiB까지 다룰 수 있다",
    "확장 파티션과 논리 파티션의 구분이 없다"
   ],
   "answer": 1,
   "explanation": "MBR은 주 파티션이 확장 파티션을 포함해 최대 4개이고, 512바이트 섹터 기준 2TiB까지만 다룬다. 파티션 표의 사본을 디스크 끝에 두고, 8ZiB까지 다루며, 확장·논리 구분이 없는 것은 모두 GPT의 특징이다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c01-q4",
   "conceptId": "lb1-u02-c01",
   "type": "mc",
   "stem": "리눅스 설치에서 swap 영역에 대한 설명으로 알맞은 것은?",
   "choices": [
    "커널 이미지와 initramfs를 저장한다",
    "UEFI 부팅에 필요한 FAT 형식의 파티션이다",
    "RAM이 부족할 때 쓰는 디스크 공간으로, 마운트 포인트가 없다",
    "사용자의 홈 디렉터리를 담으며 /home에 마운트한다"
   ],
   "answer": 2,
   "explanation": "swap은 RAM이 모자랄 때 메모리의 일부 내용을 옮겨 두는 디스크 공간이며 마운트 포인트를 정하지 않는다. 커널 이미지는 /boot, FAT 형식의 EFI 시스템 파티션은 /boot/efi에 해당한다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u02-c01-q5",
   "conceptId": "lb1-u02-c01",
   "type": "mc",
   "stem": "첫 번째 NVMe 디스크(/dev/nvme0n1)의 두 번째 파티션을 나타내는 장치 이름은?",
   "choices": [
    "/dev/nvme0n2",
    "/dev/nvme0n1p2",
    "/dev/nvme0n12",
    "/dev/nvme2n1"
   ],
   "answer": 1,
   "explanation": "NVMe 디스크는 이름이 숫자로 끝나므로 p를 넣고 파티션 번호를 붙인다. 그래서 두 번째 파티션은 /dev/nvme0n1p2다. /dev/nvme0n2는 같은 컨트롤러의 두 번째 네임스페이스, /dev/nvme2n1은 세 번째 컨트롤러의 디스크를 뜻한다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c01-q6",
   "conceptId": "lb1-u02-c01",
   "type": "short",
   "stem": "KVM 같은 가상 머신에서 virtio 방식으로 연결한 첫 번째 디스크의 장치 파일 경로를 쓰시오. (파티션 번호 없이, /dev/부터)",
   "answers": [
    [
     "/dev/vda"
    ]
   ],
   "explanation": "virtio 디스크는 vd로 시작하므로 첫 번째 디스크는 /dev/vda다. SCSI·SATA·USB 디스크의 첫 번째는 /dev/sda, 옛 IDE 디스크의 첫 번째는 /dev/hda다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c02-q1",
   "conceptId": "lb1-u02-c02",
   "type": "mc",
   "stem": "LVM을 구성하는 순서로 알맞은 것은?",
   "choices": [
    "볼륨 그룹 생성 → 물리 볼륨 생성 → 논리 볼륨 생성 → 파일 시스템 생성",
    "물리 볼륨 생성 → 논리 볼륨 생성 → 볼륨 그룹 생성 → 파일 시스템 생성",
    "물리 볼륨 생성 → 볼륨 그룹 생성 → 논리 볼륨 생성 → 파일 시스템 생성",
    "파일 시스템 생성 → 물리 볼륨 생성 → 볼륨 그룹 생성 → 논리 볼륨 생성"
   ],
   "answer": 2,
   "explanation": "디스크나 파티션을 물리 볼륨(PV)으로 만들고, 이를 볼륨 그룹(VG)으로 묶은 뒤, 필요한 만큼 논리 볼륨(LV)을 떼어 낸다. 파일 시스템은 완성된 논리 볼륨 위에 만든다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u02-c02-q2",
   "conceptId": "lb1-u02-c02",
   "type": "mc",
   "stem": "4TB 디스크 5개로 RAID 5를 구성했을 때 쓸 수 있는 용량과 견딜 수 있는 디스크 고장 수는?",
   "choices": [
    "16TB, 1개",
    "12TB, 2개",
    "20TB, 0개",
    "10TB, 1개"
   ],
   "answer": 0,
   "explanation": "RAID 5의 용량은 (N-1)×S이므로 (5-1)×4 = 16TB이고, 패리티가 한 벌이라 1개 고장까지 견딘다. 12TB와 2개는 RAID 6, 20TB와 0개는 RAID 0에 해당하는 값이다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c02-q3",
   "conceptId": "lb1-u02-c02",
   "type": "mc",
   "stem": "디스크 2개가 동시에 고장 나도 어느 디스크인지와 상관없이 데이터를 지킬 수 있는 구성은? (디스크 4개 사용)",
   "choices": [
    "RAID 0",
    "RAID 5",
    "RAID 10",
    "RAID 6"
   ],
   "answer": 3,
   "explanation": "RAID 6은 이중 패리티를 쓰므로 어느 2개가 고장 나도 데이터를 지킨다. 4개로 만든 RAID 10(2벌 복제)은 서로 다른 미러 쌍에서 하나씩 고장 날 때만 2개를 견딘다. RAID 5는 1개까지만 견디고 RAID 0은 하나도 견디지 못한다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c02-q4",
   "conceptId": "lb1-u02-c02",
   "type": "mc",
   "stem": "LVM에서 여러 물리 볼륨을 하나로 묶은 저장 공간의 모음을 가리키는 용어는?",
   "choices": [
    "PE",
    "VG",
    "LV",
    "LE"
   ],
   "answer": 1,
   "explanation": "여러 물리 볼륨(PV)을 묶은 것이 볼륨 그룹(VG)이다. 여기에서 떼어 내 파티션처럼 쓰는 공간이 논리 볼륨(LV)이고, PE와 LE는 각각 물리 볼륨과 논리 볼륨을 이루는 조각이다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u02-c02-q5",
   "conceptId": "lb1-u02-c02",
   "type": "mc",
   "stem": "RAID 레벨에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "RAID 0은 데이터를 나누어 저장하며 중복 데이터를 두지 않는다",
    "RAID 1은 같은 데이터를 여러 디스크에 똑같이 저장한다",
    "RAID 5는 패리티를 전용 디스크 한 개에만 저장한다",
    "RAID 0+1은 스트라이핑한 묶음을 다시 미러링한다"
   ],
   "answer": 2,
   "explanation": "RAID 5는 패리티를 모든 디스크에 나누어 저장한다. 패리티를 전용 디스크 한 개에 몰아서 저장하는 방식은 RAID 4다. 나머지는 각 레벨의 올바른 설명이다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c02-q6",
   "conceptId": "lb1-u02-c02",
   "type": "short",
   "stem": "PE 크기가 4MiB인 볼륨 그룹에서 2GiB 크기의 논리 볼륨을 만들 때 필요한 PE는 몇 개인지 숫자로 쓰시오. (중복 저장이 없는 기본 볼륨)",
   "answers": [
    [
     "512",
     "512개"
    ]
   ],
   "explanation": "2GiB는 2×1024 = 2048MiB이고, 2048÷4 = 512이므로 PE 512개가 필요하다. 같은 볼륨 그룹에서는 LE와 PE의 크기가 같으므로 LE의 수도 512개다.",
   "difficulty": 3
  },
  {
   "id": "lb1-u02-c03-q1",
   "conceptId": "lb1-u02-c03",
   "type": "mc",
   "stem": "ext2와 비교해 ext3에 새로 더해진 대표적인 기능은?",
   "choices": [
    "스냅샷",
    "저널링",
    "익스텐트",
    "Copy-on-Write"
   ],
   "answer": 1,
   "explanation": "ext3는 ext2에 저널링을 더한 파일 시스템이라 비정상 종료 뒤 빠르게 복구할 수 있다. 익스텐트는 ext4에서 들어왔고, 스냅샷과 Copy-on-Write는 Btrfs의 대표 기능이다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u02-c03-q2",
   "conceptId": "lb1-u02-c03",
   "type": "mc",
   "stem": "Rocky Linux 9를 설치할 때 기본으로 쓰이는 파일 시스템은?",
   "choices": [
    "ext3",
    "Btrfs",
    "JFS",
    "XFS"
   ],
   "answer": 3,
   "explanation": "RHEL 계열은 7 버전부터 XFS를 기본 파일 시스템으로 쓰며 Rocky Linux 9도 같다. Btrfs는 RHEL 8부터 빠졌고, JFS는 IBM이 개발한 파일 시스템이다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u02-c03-q3",
   "conceptId": "lb1-u02-c03",
   "type": "mc",
   "stem": "아이노드(inode)에 들어 있지 않은 정보는?",
   "choices": [
    "파일의 이름",
    "파일의 권한",
    "파일의 소유자",
    "데이터 블록의 위치"
   ],
   "answer": 0,
   "explanation": "파일 이름은 아이노드가 아니라 디렉터리가 아이노드 번호와 짝지어 가지고 있다. 아이노드에는 권한, 소유자, 크기, 시각, 데이터 블록의 위치 등이 들어 있다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c03-q4",
   "conceptId": "lb1-u02-c03",
   "type": "mc",
   "stem": "파일 시스템과 쓰임의 연결로 옳지 않은 것은?",
   "choices": [
    "ISO 9660 - CD-ROM",
    "NFS - 네트워크를 통한 디렉터리 공유",
    "UDF - 스왑 영역",
    "VFAT - 긴 파일 이름을 지원하는 윈도 계열 파일 시스템"
   ],
   "answer": 2,
   "explanation": "UDF는 DVD 같은 광 매체에 쓰는 파일 시스템이다. 스왑 영역은 swap 형식을 쓴다. 나머지는 모두 올바른 연결이다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u02-c03-q5",
   "conceptId": "lb1-u02-c03",
   "type": "mc",
   "stem": "다음 설명에 해당하는 파일 시스템은?",
   "code": "- ext2, ext3와 하위 호환된다.\n- 익스텐트(extent)와 지연 할당을 지원한다.\n- 4KiB 블록에서 파일 하나의 최대 크기가 16TiB이다.",
   "choices": [
    "ReiserFS",
    "ext4",
    "XFS",
    "ISO 9660"
   ],
   "answer": 1,
   "explanation": "ext2와 ext3를 이은 하위 호환 파일 시스템이며 익스텐트와 지연 할당을 지원하고, 4KiB 블록에서 파일 하나를 16TiB까지 만들 수 있는 것은 ext4다. XFS는 SGI가 개발했으며 ext 계열과 호환되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c03-q6",
   "conceptId": "lb1-u02-c03",
   "type": "short",
   "stem": "ext 계열 파일 시스템에서 전체 크기, 블록 수, 아이노드 수, 상태처럼 파일 시스템 전체의 정보를 담고 있으며, 손상에 대비해 여러 곳에 사본을 두는 것의 이름을 쓰시오.",
   "answers": [
    [
     "슈퍼블록",
     "수퍼블록", "슈퍼블럭", "수퍼블럭",
     "superblock",
     "super block"
    ]
   ],
   "explanation": "슈퍼블록(superblock)이다. 아이노드가 파일 하나의 정보를 담는 것과 달리 슈퍼블록은 파일 시스템 전체의 정보를 담는다. 원본이 손상되면 사본으로 복구할 수 있다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c04-q1",
   "conceptId": "lb1-u02-c04",
   "type": "mc",
   "stem": "GRUB 2에서 (hd0,2)가 가리키는 것은?",
   "choices": [
    "첫 번째 디스크의 세 번째 파티션",
    "두 번째 디스크의 두 번째 파티션",
    "첫 번째 디스크의 두 번째 파티션",
    "세 번째 디스크의 첫 번째 파티션"
   ],
   "answer": 2,
   "explanation": "GRUB 2는 디스크를 0부터, 파티션을 1부터 센다. 그래서 hd0은 첫 번째 디스크, 2는 두 번째 파티션이다. 파티션도 0부터 세는 GRUB Legacy라면 같은 표기가 세 번째 파티션을 뜻한다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c04-q2",
   "conceptId": "lb1-u02-c04",
   "type": "mc",
   "stem": "Rocky Linux 9에서 /etc/default/grub의 GRUB_TIMEOUT 값을 바꾼 뒤, 이를 grub.cfg에 반영하는 명령은?",
   "choices": [
    "grub2-mkconfig -o /boot/grub2/grub.cfg",
    "grub2-install /etc/default/grub",
    "systemctl restart grub2",
    "lilo -o /boot/grub2/grub.cfg"
   ],
   "answer": 0,
   "explanation": "grub2-mkconfig는 /etc/default/grub과 /etc/grub.d의 내용으로 설정을 만들고, -o로 저장할 파일을 정한다. grub2-install은 부트 로더 자체를 디스크에 설치하는 명령이다. GRUB은 서비스가 아니므로 systemctl로 다시 시작하지 않는다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u02-c04-q3",
   "conceptId": "lb1-u02-c04",
   "type": "mc",
   "stem": "GRUB 2 부팅 메뉴에서 고른 항목의 커널 인자를 고친 다음, 그 내용으로 바로 부팅할 때 누르는 키의 순서로 알맞은 것은?",
   "choices": [
    "c를 눌러 고친 뒤 Esc",
    "Tab을 눌러 고친 뒤 Ctrl+c",
    "Esc를 눌러 고친 뒤 Enter",
    "e를 눌러 고친 뒤 Ctrl+x"
   ],
   "answer": 3,
   "explanation": "e를 누르면 고른 항목을 편집할 수 있고, Ctrl+x를 누르면 편집한 내용으로 부팅한다. c는 GRUB 명령행으로 들어가는 키이고, Esc는 편집을 취소하고 메뉴로 돌아가는 키다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u02-c04-q4",
   "conceptId": "lb1-u02-c04",
   "type": "mc",
   "stem": "/etc/default/grub 파일의 내용이 다음과 같을 때 설명으로 옳은 것은?",
   "code": "GRUB_TIMEOUT=10\nGRUB_DEFAULT=1",
   "choices": [
    "메뉴에서 첫 번째 항목이 기본으로 부팅된다",
    "메뉴에서 두 번째 항목이 기본으로 부팅된다",
    "기본 항목 없이 사용자가 고를 때까지 기다린다",
    "10분 뒤에 기본 항목으로 부팅한다"
   ],
   "answer": 1,
   "explanation": "GRUB_DEFAULT의 숫자는 0부터 세므로 1은 두 번째 항목이다. GRUB_TIMEOUT의 단위는 초이므로 10초 뒤에 부팅한다. 고를 때까지 계속 기다리게 하려면 GRUB_TIMEOUT을 -1로 둔다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c04-q5",
   "conceptId": "lb1-u02-c04",
   "type": "mc",
   "stem": "GRUB 2에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "/etc/grub.d에는 grub.cfg를 만드는 스크립트가 있다",
    "Ubuntu에서는 update-grub으로 설정을 다시 만들 수 있다",
    "설정 파일의 이름은 menu.lst이며 직접 편집하는 것이 원칙이다",
    "부팅 메뉴에서 편집한 내용은 그 부팅에만 적용된다"
   ],
   "answer": 2,
   "explanation": "menu.lst는 GRUB Legacy의 설정 파일이다. GRUB 2는 grub.cfg를 쓰며, 이 파일은 자동으로 만들어지므로 직접 고치지 않고 /etc/default/grub이나 /etc/grub.d를 고친다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c04-q6",
   "conceptId": "lb1-u02-c04",
   "type": "short",
   "stem": "GRUB Legacy에서 첫 번째 디스크의 첫 번째 파티션을 나타내는 표기를 괄호를 포함해 쓰시오.",
   "answers": [
    [
     "(hd0,0)"
    ]
   ],
   "explanation": "GRUB Legacy는 디스크와 파티션을 모두 0부터 세므로 (hd0,0)이다. 같은 파티션을 GRUB 2에서는 (hd0,1) 또는 (hd0,msdos1)처럼 쓴다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c05-q1",
   "conceptId": "lb1-u02-c05",
   "type": "mc",
   "stem": "리눅스 시스템의 부팅 순서로 알맞은 것은?",
   "choices": [
    "부트 로더 → BIOS/UEFI → 커널 → systemd → 로그인",
    "BIOS/UEFI → 커널 → 부트 로더 → systemd → 로그인",
    "BIOS/UEFI → 부트 로더 → systemd → 커널 → 로그인",
    "BIOS/UEFI → 부트 로더 → 커널 → systemd → 로그인"
   ],
   "answer": 3,
   "explanation": "펌웨어(BIOS/UEFI)가 부트 로더를 실행하고, 부트 로더가 커널과 initramfs를 메모리에 올린다. 커널이 루트 파일 시스템을 마운트한 뒤 첫 프로세스인 systemd를 실행하고, 기본 타깃에 도달하면 로그인 화면이 나온다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u02-c05-q2",
   "conceptId": "lb1-u02-c05",
   "type": "mc",
   "stem": "런레벨과 systemd 타깃의 연결로 옳은 것은?",
   "choices": [
    "런레벨 1 - multi-user.target",
    "런레벨 5 - graphical.target",
    "런레벨 3 - rescue.target",
    "런레벨 6 - poweroff.target"
   ],
   "answer": 1,
   "explanation": "런레벨 5는 그래픽 로그인을 쓰는 graphical.target에 대응한다. 런레벨 1은 rescue.target, 3은 multi-user.target, 6은 reboot.target이다. poweroff.target은 런레벨 0에 해당한다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u02-c05-q3",
   "conceptId": "lb1-u02-c05",
   "type": "mc",
   "stem": "그래픽 화면으로 부팅하던 Rocky Linux 9 서버를 다음 부팅부터 텍스트 로그인 상태로 시작하게 하는 명령은?",
   "choices": [
    "systemctl set-default multi-user.target",
    "systemctl isolate multi-user.target",
    "systemctl get-default multi-user.target",
    "systemctl set-default rescue.target"
   ],
   "answer": 0,
   "explanation": "set-default는 부팅할 때 도달할 기본 타깃을 정하며, 텍스트 로그인의 다중 사용자 상태는 multi-user.target이다. isolate는 지금 바로 상태만 바꾸고 기본값은 그대로 둔다. rescue.target은 복구용 단일 사용자 상태다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u02-c05-q4",
   "conceptId": "lb1-u02-c05",
   "type": "mc",
   "stem": "지금부터 10분 뒤에 시스템을 재부팅하도록 예약하는 명령은?",
   "choices": [
    "shutdown -h +10",
    "shutdown -c 10",
    "shutdown -r +10",
    "shutdown -r 10:00"
   ],
   "answer": 2,
   "explanation": "-r은 재부팅, +10은 10분 뒤를 뜻한다. -h는 종료이고 -c는 예약 취소다. 10:00은 10분 뒤가 아니라 오전 10시라는 시각을 뜻한다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u02-c05-q5",
   "conceptId": "lb1-u02-c05",
   "type": "mc",
   "stem": "로그인에 성공한 사용자에게 공지 사항을 보여 주려고 할 때 내용을 적는 파일은?",
   "choices": [
    "/etc/issue",
    "/etc/issue.net",
    "/etc/inittab",
    "/etc/motd"
   ],
   "answer": 3,
   "explanation": "/etc/motd(message of the day)의 내용은 로그인에 성공한 뒤에 나온다. /etc/issue는 로컬 콘솔에서, /etc/issue.net은 텔넷 같은 원격 접속에서 로그인하기 전에 나오는 메시지다. /etc/inittab은 옛 init의 기본 런레벨 설정 파일이다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u02-c05-q6",
   "conceptId": "lb1-u02-c05",
   "type": "short",
   "stem": "예약해 둔 시스템 종료를 취소하는 명령을 옵션까지 쓰시오.",
   "answers": [
    [
     "shutdown -c",
     "/sbin/shutdown -c",
     "/usr/sbin/shutdown -c",
     "sudo shutdown -c"
    ]
   ],
   "explanation": "shutdown -c가 예약된 종료나 재부팅을 취소한다. c는 cancel로 기억하면 된다. -k는 실제로 끄지 않고 경고 메시지만 보내는 옵션이다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u03-c01-q1",
   "conceptId": "lb1-u03-c01",
   "type": "mc",
   "stem": "/etc/passwd 파일의 형식(각 필드의 뜻)을 설명한 매뉴얼 페이지를 보는 명령은?",
   "choices": [
    "man 1 passwd",
    "man -k passwd",
    "man 5 passwd",
    "whereis passwd"
   ],
   "answer": 2,
   "explanation": "매뉴얼의 5번 절은 설정 파일의 형식을 다룬다. 1번 절의 passwd는 암호를 바꾸는 명령의 설명이다. man -k는 단어가 든 매뉴얼을 찾는 검색이고, whereis는 파일의 위치만 보여 준다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u03-c01-q2",
   "conceptId": "lb1-u03-c01",
   "type": "mc",
   "stem": "2027년 3월 1일 14시 5분에 다음 명령을 실행했을 때의 출력은?",
   "code": "date +%Y%m%d",
   "choices": [
    "20270305",
    "20270301",
    "20271405",
    "20270501"
   ],
   "answer": 1,
   "explanation": "%Y는 네 자리 연도, %m은 월, %d는 일이므로 20270301이 나온다. 분을 나타내는 기호는 대문자 %M이라 05가 월 자리에 들어가지 않는다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c01-q3",
   "conceptId": "lb1-u03-c01",
   "type": "mc",
   "stem": "현재 접속해 있는 모든 사용자의 터미널에 메시지를 보내는 명령은?",
   "choices": [
    "wall",
    "write",
    "mesg",
    "tty"
   ],
   "answer": 0,
   "explanation": "wall은 접속 중인 모든 사용자에게 메시지를 보낸다. write는 지정한 한 사용자에게 보내고, mesg는 내 터미널로 오는 메시지를 받을지 정한다. tty는 지금 쓰는 터미널의 이름을 출력한다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u03-c01-q4",
   "conceptId": "lb1-u03-c01",
   "type": "mc",
   "stem": "명령과 하는 일의 연결로 옳지 않은 것은?",
   "choices": [
    "whatis - 매뉴얼의 한 줄 설명 출력",
    "uptime - 켜진 시간과 평균 부하 출력",
    "uname -r - 커널 릴리스 출력",
    "which - 실행 파일과 소스, 매뉴얼의 위치를 모두 출력"
   ],
   "answer": 3,
   "explanation": "실행 파일, 소스, 매뉴얼의 위치를 함께 찾는 명령은 whereis다. which는 PATH에 등록된 디렉터리에서 실행 파일의 경로만 찾는다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c01-q5",
   "conceptId": "lb1-u03-c01",
   "type": "short",
   "stem": "man -k와 같은 일을 하는 명령, 곧 매뉴얼의 이름과 설명에서 단어를 찾아 주는 명령의 이름을 쓰시오.",
   "answers": [
    [
     "apropos"
    ]
   ],
   "explanation": "apropos는 매뉴얼의 이름과 짧은 설명에서 단어를 찾는다. man -f와 같은 whatis는 이름이 일치하는 매뉴얼의 한 줄 설명만 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c02-q1",
   "conceptId": "lb1-u03-c02",
   "type": "mc",
   "stem": "다음 /etc/passwd 항목에 대한 설명으로 옳지 않은 것은?",
   "code": "lee:x:1500:1001:Lee:/home/lee:/bin/bash",
   "choices": [
    "UID는 1500이다",
    "주 그룹의 GID는 1001이다",
    "암호가 x라는 한 글자로 정해져 있다",
    "로그인 셸은 /bin/bash다"
   ],
   "answer": 2,
   "explanation": "두 번째 필드의 x는 암호 자체가 아니라, 암호화된 암호가 /etc/shadow에 있다는 표시다. 세 번째 필드 1500이 UID, 네 번째 필드 1001이 GID이고 마지막 필드가 로그인 셸이다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u03-c02-q2",
   "conceptId": "lb1-u03-c02",
   "type": "mc",
   "stem": "사용자 lee는 보조 그룹 db에 속해 있다. db에 그대로 속한 채 web 그룹에도 넣으려고 할 때 알맞은 명령은?",
   "choices": [
    "usermod -aG web lee",
    "usermod -G web lee",
    "usermod -g web lee",
    "useradd -G web lee"
   ],
   "answer": 0,
   "explanation": "-a를 -G와 함께 쓰면 기존 보조 그룹을 유지하면서 추가한다. -G만 쓰면 db에서 빠지고 web만 남는다. -g는 주 그룹을 바꾸는 옵션이고, useradd는 새 계정을 만드는 명령이라 이미 있는 사용자에게 쓸 수 없다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c02-q3",
   "conceptId": "lb1-u03-c02",
   "type": "mc",
   "stem": "사용자 kim의 계정을 지우면서 홈 디렉터리와 메일함도 함께 지우는 명령은?",
   "choices": [
    "userdel kim",
    "usermod -L kim",
    "passwd -d kim",
    "userdel -r kim"
   ],
   "answer": 3,
   "explanation": "userdel -r은 계정과 함께 홈 디렉터리와 메일함을 지운다. 옵션 없는 userdel은 홈 디렉터리를 남긴다. usermod -L은 암호 잠금, passwd -d는 암호 삭제이며 계정은 그대로 남는다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u03-c02-q4",
   "conceptId": "lb1-u03-c02",
   "type": "mc",
   "stem": "/etc/shadow 파일의 다섯 번째 필드가 나타내는 것은?",
   "choices": [
    "마지막으로 암호를 바꾼 날짜",
    "암호를 바꾸지 않고 쓸 수 있는 최대 일수",
    "암호가 만료되기 전에 경고하는 일수",
    "계정이 만료되는 날짜"
   ],
   "answer": 1,
   "explanation": "다섯 번째 필드는 암호의 최대 사용 일수이며 기본값은 99999다. 마지막 변경일은 세 번째, 만료 전 경고 일수는 여섯 번째, 계정 만료일은 여덟 번째 필드다.",
   "difficulty": 3
  },
  {
   "id": "lb1-u03-c02-q5",
   "conceptId": "lb1-u03-c02",
   "type": "mc",
   "stem": "새로 만드는 사용자의 홈 디렉터리에 안내 파일 notice.txt가 자동으로 들어가게 하려면 이 파일을 어디에 두어야 하는가?",
   "choices": [
    "/etc/default",
    "/home",
    "/etc/skel",
    "/etc/login.defs"
   ],
   "answer": 2,
   "explanation": "useradd는 홈 디렉터리를 만들 때 /etc/skel의 내용을 복사한다. /etc/default/useradd와 /etc/login.defs는 계정 생성의 기본값을 적는 설정 파일이라 복사되는 파일을 두는 곳이 아니다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u03-c02-q6",
   "conceptId": "lb1-u03-c02",
   "type": "short",
   "stem": "다음에 로그인할 때 사용자 kim이 암호를 반드시 바꾸도록 현재 암호를 만료시키려 한다. 빈칸에 들어갈 옵션을 쓰시오.",
   "code": "passwd (   ) kim",
   "answers": [
    [
     "-e",
     "--expire",
     "e"
    ]
   ],
   "explanation": "passwd -e(expire)는 암호를 곧바로 만료시켜 다음 로그인 때 새 암호를 정하게 한다. 실행하면 /etc/shadow의 세 번째 필드(마지막 암호 변경일)가 0이 된다. -l은 잠금, -d는 암호 삭제다.",
   "difficulty": 2
  }
 ]
}
);
