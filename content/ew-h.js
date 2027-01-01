window.BB_CONTENT.push(
{
 "file": "ew-h",
 "concepts": [
  {
   "id": "ep1-u01-c01",
   "summary": "Windows 계정 구조(SID·SAM·LSA)의 용어, 점검 명령과 결과 해석, 이벤트 ID와 로그온 유형을 답안지에 직접 쓰는 연습이다. 숫자와 철자가 그대로 답이 되므로 정확히 외워야 한다.",
   "body": "## 계정과 인증 용어\n| 용어 | 뜻 |\n|---|---|\n| SID(Security Identifier) | 사용자·그룹을 구분하는 고유 번호. 계정 이름을 바꿔도 SID는 그대로다 |\n| SAM(Security Accounts Manager) | 로컬 계정과 암호 해시를 저장한 데이터베이스. 파일 위치는 `%SystemRoot%\\System32\\config\\SAM` |\n| LSA(Local Security Authority) | 로그인을 검증하고 로컬 보안 정책을 관리하는 보호된 하위 시스템. 프로세스 이름은 `lsass.exe` |\n| SRM(Security Reference Monitor) | 커널에서 개체 접근 권한을 검사하고 감사 메시지를 만드는 구성요소 |\n\nSID의 맨 끝 번호를 RID라고 한다. `S-1-5-21-...-500` 은 Administrator, `-501` 은 Guest 이고, 새로 만든 일반 계정은 `1000` 이상이다. `S-1-5-18` 은 로컬 시스템(SYSTEM) 계정이다. 이름을 바꾼 관리자 계정도 RID 500 으로 찾아낼 수 있다.\n\n## 점검 명령\n| 명령 | 하는 일 |\n|---|---|\n| `net user` | 계정 목록. `net user guest /active:no` 는 Guest 비활성화 |\n| `net localgroup administrators` | 관리자 그룹의 구성원 |\n| `net share` | 공유 목록. `net share C$ /delete` 는 공유 제거 |\n| `netstat -ano` | 모든 연결과 대기 포트(-a)를 숫자(-n)와 PID(-o)로 표시 |\n| `tasklist /svc` | 프로세스마다 들어 있는 서비스 이름 |\n| `sc query`, `sc stop 서비스` | 서비스 상태 조회, 중지 |\n| `sc config 서비스 start= disabled` | 시작 유형을 '사용 안 함'으로. `start=` 뒤에 한 칸을 띄운다 |\n\n수상한 포트를 조사할 때는 `netstat -ano` 로 PID를 얻고, `tasklist` 로 그 PID의 프로세스를 찾는다.\n\n## 기본 공유 제거\n`C$`, `ADMIN$` 같은 관리 공유는 지워도 Server 서비스가 다시 시작되면 살아난다. 자동 생성을 막으려면 아래 레지스트리 값을 **REG_DWORD 0** 으로 둔다. `IPC$` 에는 적용되지 않는다.\n\n```\nHKLM\\SYSTEM\\CurrentControlSet\\Services\\LanmanServer\\Parameters\n  AutoShareServer = 0   (서버)\n  AutoShareWks    = 0   (워크스테이션)\n```\n\n## 이벤트 ID\n| ID | 뜻 | ID | 뜻 |\n|---|---|---|---|\n| 4624 | 로그온 성공 | 4720 | 계정 생성 |\n| 4625 | 로그온 실패 | 4726 | 계정 삭제 |\n| 4634 | 로그오프 | 4732 | 로컬 그룹에 구성원 추가 |\n| 4672 | 특수 권한 할당 | 4740 | 계정 잠김 |\n| 4688 | 새 프로세스 생성 | 1102 | 감사 로그 삭제 |\n| 4697 | 서비스 설치 | 4719 | 감사 정책 변경 |\n\n## 로그온 유형\n| 번호 | 이름 | 번호 | 이름 |\n|---|---|---|---|\n| 2 | 대화형(콘솔) | 7 | 잠금 해제 |\n| 3 | 네트워크(공유 폴더 등) | 8 | 네트워크 일반 텍스트 |\n| 4 | 일괄(배치) | 10 | 원격 대화형(원격 데스크톱) |\n| 5 | 서비스 | 11 | 캐시된 대화형 |\n\n## 정책 이름\n- 암호 정책: 암호는 복잡성을 만족해야 함, 최소 암호 길이, 최대·최소 암호 사용 기간, 최근 암호 기억, 해독 가능한 암호화를 사용하여 암호 저장(사용 안 함이 안전)\n- 계정 잠금 정책: **계정 잠금 임계값**(몇 번 틀리면 잠글지), 계정 잠금 기간, 다음 시간 후 계정 잠금 수를 원래대로 설정\n- 감사 정책: 로그온 이벤트, 계정 로그온 이벤트, 계정 관리, 개체 액세스, 정책 변경, 권한 사용, 프로세스 추적, 시스템 이벤트, 디렉터리 서비스 액세스\n\n> 4625가 짧은 시간에 쏟아지다가 같은 IP에서 4624가 나오면 비밀번호 대입이 성공했을 가능성을 먼저 의심한다.",
   "keyPoints": [
    "RID 500은 Administrator, 501은 Guest, 일반 사용자 계정은 1000 이상이다.",
    "로그온 성공은 4624, 실패는 4625, 계정 생성은 4720, 계정 잠김은 4740, 감사 로그 삭제는 1102이다.",
    "로그온 유형 2는 콘솔, 3은 네트워크, 5는 서비스, 7은 잠금 해제, 10은 원격 데스크톱이다.",
    "관리 공유의 자동 생성은 LanmanServer\\Parameters의 AutoShareServer(서버) 또는 AutoShareWks(워크스테이션)를 0으로 두어 막는다.",
    "netstat -ano로 얻은 PID를 tasklist 결과와 맞춰 포트를 연 프로세스를 찾는다.",
    "몇 번 틀리면 잠글지를 정하는 정책은 계정 잠금 임계값이다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn - 4624(S): An account was successfully logged on",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624"
    },
    {
     "title": "Microsoft Learn - Appendix L: Events to Monitor",
     "url": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor"
    },
    {
     "title": "Microsoft Learn - Remove administrative shares",
     "url": "https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/remove-administrative-shares"
    }
   ]
  },
  {
   "id": "ep1-u01-c02",
   "summary": "passwd·shadow의 필드를 읽고, chmod·chage·find 명령의 빈칸을 채우고, 로그 파일과 확인 명령을 짝짓는 Linux 실기 기본기다. 명령과 숫자를 직접 쓰는 문제로 나온다.",
   "body": "## shadow 한 줄 읽기\n```\nhong:$6$salt$hash:20819:7:90:7:30::\n```\n\n| 순서 | 값 | 뜻 |\n|---|---|---|\n| 1 | hong | 계정 이름 |\n| 2 | `$6$salt$hash` | 암호화된 비밀번호. `$6$` 은 SHA-512, `$5$` 는 SHA-256, `$1$` 은 MD5, 요즘 배포판의 `$y$` 는 yescrypt |\n| 3 | 20819 | 마지막으로 바꾼 날(1970-01-01부터 센 일수) |\n| 4 | 7 | 최소 사용 기간 |\n| 5 | 90 | 최대 사용 기간 |\n| 6 | 7 | 만료 며칠 전부터 경고할지 |\n| 7 | 30 | 만료된 뒤 로그인을 허용하는 유예 기간 |\n| 8 | (빈칸) | 계정 만료일 |\n| 9 | (빈칸) | 예약 |\n\n두 번째 필드가 `!` 로 시작하면 잠긴 비밀번호이고, 비어 있으면 비밀번호 없이 로그인할 수 있어 취약하다. passwd는 `이름:x:UID:GID:설명:홈:셸` 7개 필드이며, root가 아닌데 **UID가 0** 이면 관리자 권한을 가진 계정이므로 취약이다.\n\n## 명령 쓰기\n| 목적 | 명령 |\n|---|---|\n| 최대 사용 기간 90일 | `chage -M 90 hong` (최소 `-m`, 경고 `-W`, 조회 `-l`) |\n| 다음 로그인 때 변경 강제 | `chage -d 0 hong` |\n| 계정 잠금 / 해제 | `passwd -l hong` / `passwd -u hong` |\n| SetUID 파일 찾기 | `find / -type f -perm -4000` |\n| SetUID 또는 SetGID 찾기 | `find / -type f -perm /6000` |\n| 소유자 없는 파일 찾기 | `find / -nouser -o -nogroup` |\n| 최근 24시간 안에 내용이 바뀐 파일 | `find / -type f -mtime -1` |\n| SetUID 제거 | `chmod u-s 파일` |\n\n특수 권한 값은 SetUID 4000, SetGID 2000, Sticky bit 1000이다. `-perm -4000` 은 '해당 비트가 모두 켜진 것', `-perm /6000` 은 '하나라도 켜진 것'을 찾는다.\n\n## umask 계산\n파일은 666, 디렉터리는 777에서 umask에 있는 비트를 끈다. umask 027이면 파일 640, 디렉터리 750이다.\n\n## PAM 설정 줄\n```\nauth  required  pam_faillock.so preauth silent deny=5 unlock_time=900\n```\n앞에서부터 모듈 유형(auth·account·password·session), 제어 플래그, 모듈, 인자다. 위 줄은 5번 실패하면 900초 동안 잠근다는 뜻이다.\n\n| 제어 플래그 | 동작 |\n|---|---|\n| required | 실패해도 나머지를 끝까지 실행한 뒤 실패로 처리 |\n| requisite | 실패하면 즉시 실패로 끝냄 |\n| sufficient | 앞의 required가 실패하지 않았다면 성공 즉시 통과 |\n| optional | 다른 모듈이 없을 때만 결과가 의미를 가짐 |\n\n## 로그와 명령 짝짓기\n| 파일 | 내용 | 확인 명령 |\n|---|---|---|\n| utmp | 지금 로그인한 사용자 | `who`, `w` |\n| wtmp | 로그인·로그아웃, 재부팅 이력 | `last` |\n| btmp | 로그인 실패 | `lastb` |\n| lastlog | 계정별 마지막 로그인 | `lastlog` |\n| secure (Debian 계열은 auth.log) | 인증, su, sudo | 텍스트로 읽는다 |\n\n## syslog 설정 읽기\n형식은 `기능.수준  대상` 이다. 수준은 emerg > alert > crit > err > warning > notice > info > debug 순으로 심각하고, **적은 수준과 그보다 심각한 것**이 모두 기록된다. `none` 은 제외, `@서버` 는 UDP, `@@서버` 는 TCP 전송이다.\n\n```\n*.info;mail.none;authpriv.none   /var/log/messages\nauthpriv.*                       /var/log/secure\n```",
   "keyPoints": [
    "shadow의 3~6번째 필드는 마지막 변경일, 최소 사용 기간, 최대 사용 기간, 경고 일수이다.",
    "SetUID 파일은 find / -type f -perm -4000 으로 찾고, chmod u-s로 제거한다.",
    "chage -M은 최대, -m은 최소 사용 기간, -W는 경고 일수, -d 0은 다음 로그인 때 변경 강제이다.",
    "umask 027이면 새 파일은 640, 새 디렉터리는 750이다.",
    "wtmp는 last, btmp는 lastb, lastlog는 lastlog, utmp는 who·w로 본다.",
    "syslog 설정의 수준은 적은 수준 이상(더 심각한 것 포함)을 뜻하고 none은 제외한다."
   ],
   "sources": [
    {
     "title": "man7.org - shadow(5)",
     "url": "https://man7.org/linux/man-pages/man5/shadow.5.html"
    },
    {
     "title": "man7.org - find(1)",
     "url": "https://man7.org/linux/man-pages/man1/find.1.html"
    },
    {
     "title": "man7.org - pam.conf(5)",
     "url": "https://man7.org/linux/man-pages/man5/pam.conf.5.html"
    }
   ]
  },
  {
   "id": "ep1-u01-c03",
   "summary": "클라우드 네트워크(VPC·서브넷·게이트웨이)의 구성, 보안 그룹과 네트워크 ACL의 차이, IAM·메타데이터 보호, 가상머신과 컨테이너의 격리 차이를 다룬다. 2027년 실기 기준에 새로 들어온 범위다.",
   "body": "## VPC 구성요소\nVPC(Virtual Private Cloud)는 클라우드 안에 논리적으로 격리해 만든 나만의 가상 네트워크다. 아래는 AWS 용어를 기준으로 한다.\n\n| 요소 | 역할 |\n|---|---|\n| 서브넷(Subnet) | VPC의 주소 범위를 나눈 구역 |\n| 인터넷 게이트웨이(IGW) | VPC와 인터넷을 잇는 출입구. 안팎 양쪽에서 연결을 시작할 수 있다 |\n| NAT 게이트웨이 | 사설 서브넷의 서버가 밖으로 나가게만 한다. 밖에서 먼저 들어오는 연결은 시작할 수 없다 |\n| 라우팅 테이블 | 목적지별로 트래픽을 보낼 곳을 정한다 |\n\n라우팅 테이블에 IGW로 가는 경로(`0.0.0.0/0 → IGW`)가 있으면 **퍼블릭 서브넷**, 없으면 **프라이빗 서브넷**이다. 웹 서버는 퍼블릭, DB 서버는 프라이빗에 둔다.\n\n## 보안 그룹과 네트워크 ACL\n| 구분 | 보안 그룹(Security Group) | 네트워크 ACL |\n|---|---|---|\n| 적용 위치 | 인스턴스 | 서브넷 |\n| 규칙 | 허용만 가능 | 허용과 거부 모두 |\n| 상태 | 상태 저장(Stateful). 응답은 자동 허용 | 상태 비저장(Stateless). 응답도 규칙이 있어야 한다 |\n| 평가 | 모든 규칙을 본 뒤 결정 | 번호가 작은 규칙부터 보고 처음 일치한 것을 적용 |\n\n네트워크 ACL은 상태를 기억하지 않으므로 웹 응답이 나가려면 아웃바운드에 임시 포트(예: 1024~65535)를 허용해야 한다. 특정 IP를 명시적으로 막으려면 거부 규칙이 있는 네트워크 ACL을 쓴다.\n\n## 인바운드 규칙에서 문제 찾기\n| 프로토콜 | 포트 | 소스 | 판단 |\n|---|---|---|---|\n| TCP | 443 | 0.0.0.0/0 | 공개 웹 서비스라면 정상 |\n| TCP | 22 | 0.0.0.0/0 | 취약. SSH는 관리자 IP로 제한 |\n| TCP | 3306 | 0.0.0.0/0 | 취약. DB는 웹 서버의 보안 그룹만 허용 |\n\n## IAM과 메타데이터 보호\n- **최소 권한**(Least Privilege): 업무에 필요한 작업과 자원만 허용한다. `Action: \"*\"`, `Resource: \"*\"` 는 과도한 권한이다.\n- 루트 계정은 평소에 쓰지 않고 MFA를 건다. 서버에는 장기 액세스 키 대신 역할(Role)의 임시 자격 증명을 준다.\n- **인스턴스 메타데이터**는 인스턴스 안에서 `169.254.169.254` 로 조회하며 역할의 임시 자격 증명이 들어 있다. 웹 서버에 SSRF 취약점이 있으면 이 값이 새어 나갈 수 있다. 대응은 세션 토큰을 먼저 받아야 하는 **IMDSv2** 를 필수로 하고, 역할 권한을 줄이고, SSRF를 막는 것이다.\n\n## 가상머신과 컨테이너의 격리\n| 구분 | 가상머신 | 컨테이너 |\n|---|---|---|\n| 나누는 주체 | 하이퍼바이저 | 호스트 커널의 네임스페이스·cgroups |\n| 커널 | 게스트마다 따로 | 호스트 커널을 함께 쓴다 |\n| 위협 | 가상머신 탈출(VM Escape) | 커널 취약점·특권 컨테이너를 통한 컨테이너 탈출 |\n| 격리 강도 | 상대적으로 강함 | 상대적으로 약함 |\n\n## 책임 공유 서술의 핵심어\n제공자는 **클라우드 자체의 보안**(시설, 하드웨어, 가상화 계층)을, 고객은 **클라우드 안의 보안**(데이터, 계정·권한, 방화벽 설정, IaaS라면 게스트 운영체제 패치까지)을 책임진다. IaaS에서 SaaS로 갈수록 고객의 책임이 줄지만, 데이터와 계정 관리는 늘 고객의 몫이다.",
   "keyPoints": [
    "보안 그룹은 인스턴스 단위·상태 저장·허용 규칙만, 네트워크 ACL은 서브넷 단위·상태 비저장·허용과 거부 규칙이다.",
    "인터넷 게이트웨이로 가는 경로가 있으면 퍼블릭 서브넷, 없으면 프라이빗 서브넷이다.",
    "NAT 게이트웨이는 사설 서브넷에서 밖으로 나가는 연결만 허용한다.",
    "22·3389·3306 같은 관리·DB 포트를 0.0.0.0/0에 연 인바운드 규칙은 취약하다.",
    "메타데이터 주소는 169.254.169.254이고 세션 토큰을 요구하는 IMDSv2로 보호한다.",
    "컨테이너는 호스트 커널을 공유하므로 가상머신보다 격리가 약하다."
   ],
   "sources": [
    {
     "title": "AWS - Infrastructure security in Amazon VPC (보안 그룹과 네트워크 ACL 비교)",
     "url": "https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html"
    },
    {
     "title": "AWS - Use the Instance Metadata Service",
     "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html"
    },
    {
     "title": "AWS - Shared Responsibility Model",
     "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
    }
   ]
  },
  {
   "id": "ep1-u02-c01",
   "summary": "TCP·IP·ICMP 헤더의 핵심 필드와 숫자를 알고, tcpdump·Wireshark 캡처 몇 줄을 보고 공격 이름을 쓰는 문제에 대비한다. 스캔 유형별 응답과 ICMP 유형 번호도 단답으로 나온다.",
   "body": "## TCP 플래그와 tcpdump 표기\n| 플래그 | 값 | tcpdump | 뜻 |\n|---|---|---|---|\n| FIN | 1 | F | 연결 종료 |\n| SYN | 2 | S | 연결 요청 |\n| RST | 4 | R | 강제 종료 |\n| PSH | 8 | P | 바로 응용에 전달 |\n| ACK | 16 | . | 확인 응답 |\n| URG | 32 | U | 긴급 데이터 |\n\n`[S]` 는 SYN, `[S.]` 는 SYN+ACK(값 18), `[R.]` 는 RST+ACK, `[FPU]` 는 FIN+PSH+URG다. 3-way 핸드셰이크는 `[S]` → `[S.]` → `[.]` 순서이고, ACK 번호는 받은 순서번호에 1을 더한 값이다. 서버가 SYN+ACK를 보내고 기다리는 상태가 `SYN_RECV` 이다.\n\n## IP 단편화 필드\n| 필드 | 내용 |\n|---|---|\n| Identification | 같은 패킷에서 나뉜 조각은 번호가 같다 |\n| DF / MF | 단편화 금지 / 뒤에 조각이 더 있음. 마지막 조각은 MF=0 |\n| Fragment Offset | 원래 위치를 **8바이트 단위**로 적는다 |\n\n예: 오프셋 값이 185이면 185 × 8 = 1,480바이트 위치부터 시작하는 조각이다. Teardrop은 오프셋을 겹치거나 어긋나게 조작해 재조합 오류를 일으키고, Ping of Death는 재조합한 크기가 IP 최대 길이 65,535바이트를 넘게 만든다.\n\n## ICMP 유형 번호\n| Type | 이름 | 보안 관점 |\n|---|---|---|\n| 0 / 8 | Echo Reply / Echo Request | ping, Smurf |\n| 3 | Destination Unreachable | Code 3은 포트 도달 불가. 닫힌 UDP 포트의 응답 |\n| 5 | Redirect | 경로를 속이는 ICMP 리다이렉트 공격 |\n| 11 | Time Exceeded | TTL 만료. traceroute가 이용 |\n\n## 캡처를 보고 이름 쓰기\n| 캡처의 특징 | 공격 |\n|---|---|\n| 여러 출발지에서 한 포트로 `[S]` 만 쏟아지고 마지막 ACK가 없다 | SYN Flooding |\n| 출발지와 목적지의 IP(와 포트)가 같다 | Land |\n| 출발지가 피해자 IP인 Echo Request가 브로드캐스트 주소로 간다 | Smurf |\n| 요청이 없는데 `is-at` 응답이 반복되고, 서로 다른 IP가 같은 MAC을 쓴다 | ARP 스푸핑 |\n| 한 출발지가 포트를 바꿔 가며 짧은 패킷을 보낸다 | 포트 스캔 |\n\n## 스캔 유형별 응답\n| 스캔 | 보내는 플래그 | 열린 포트 | 닫힌 포트 |\n|---|---|---|---|\n| TCP Connect | SYN 뒤 ACK까지 | SYN+ACK, 연결 완성 | RST+ACK |\n| SYN(Half-open) | SYN | SYN+ACK를 받고 RST로 끊음 | RST+ACK |\n| FIN / NULL / XMAS | FIN / 없음 / FIN+PSH+URG | **응답 없음** | RST+ACK |\n| UDP | UDP | 응답 없음 또는 UDP 응답 | ICMP Type 3 Code 3 |\n| ACK | ACK | RST | RST |\n\nACK 스캔은 포트가 열렸는지가 아니라 **방화벽이 거르는지**를 알아보는 스캔이다. FIN·NULL·XMAS 결과는 리눅스·유닉스 계열 기준이며, Windows는 포트 상태와 관계없이 RST를 보내는 경우가 많다.\n\n## 라우팅 프로토콜의 취약점\n| 프로토콜 | 취약점 | 대응 |\n|---|---|---|\n| RIP | 버전 1은 인증이 없어 거짓 경로를 넣을 수 있다 | 버전 2의 인증 사용, 불필요한 인터페이스 차단 |\n| OSPF | 위장한 이웃이 거짓 링크 상태를 퍼뜨린다 | 이웃 인증 |\n| BGP | 남의 IP 대역을 자기 것으로 알리는 BGP 하이재킹 | 경로 필터링, RPKI로 출처 검증 |",
   "keyPoints": [
    "tcpdump에서 [S]는 SYN, [S.]는 SYN+ACK, [.]는 ACK, [R.]는 RST+ACK, [FPU]는 XMAS 스캔의 플래그다.",
    "Fragment Offset은 8바이트 단위이므로 실제 위치는 값에 8을 곱한다.",
    "ICMP Type 8은 Echo Request, 0은 Echo Reply, 3은 도달 불가, 5는 Redirect, 11은 시간 초과다.",
    "Land는 출발지와 목적지 주소가 같고, Smurf는 출발지가 피해자이며 목적지가 브로드캐스트 주소다.",
    "FIN·NULL·XMAS 스캔은 열린 포트가 응답하지 않고 닫힌 포트가 RST를 보낸다.",
    "UDP 스캔에서 닫힌 포트는 ICMP Type 3 Code 3(포트 도달 불가)으로 응답한다."
   ],
   "sources": [
    {
     "title": "tcpdump.org - tcpdump(1) 매뉴얼",
     "url": "https://www.tcpdump.org/manpages/tcpdump.1.html"
    },
    {
     "title": "IANA - ICMP Parameters",
     "url": "https://www.iana.org/assignments/icmp-parameters/icmp-parameters.xhtml"
    },
    {
     "title": "Nmap Reference Guide - Port Scanning Techniques",
     "url": "https://nmap.org/book/man-port-scanning-techniques.html"
    }
   ]
  },
  {
   "id": "ep1-u02-c02",
   "summary": "로그·패킷·netstat 결과를 보고 DoS·DDoS의 유형을 판별하고, 커널 매개변수와 웹 서버 설정으로 대응하는 방법을 쓰는 개념이다. 서술형에서는 원리와 대응 세 가지를 나누어 적는 연습이 필요하다.",
   "body": "## 증거로 유형 판별하기\n| 보이는 것 | 유형 |\n|---|---|\n| `netstat` 에 SYN_RECV 가 수천 개 | SYN Flooding |\n| 웹 서버에 ESTABLISHED 가 가득한데 access_log는 조용하다. 요청 헤더가 끝나지 않는다 | Slowloris(Slow HTTP Header) |\n| `Content-Length` 는 큰데 본문이 아주 조금씩 온다 | Slow HTTP POST(RUDY) |\n| 요청은 정상인데 클라이언트의 TCP 윈도 크기가 0에 가깝다 | Slow HTTP Read |\n| 같은 URL을 많은 IP가 짧은 간격으로 정상 요청 | HTTP GET Flooding |\n| 위 요청에 `Cache-Control: no-cache` 가 붙어 캐시를 지나친다 | CC(Cache Control) 공격 |\n| 묻지도 않은 UDP 응답이 53·123·11211 같은 출발지 포트에서 쏟아진다 | DRDoS(분산 반사 서비스 거부) |\n\nHTTP 헤더는 **빈 줄(CR LF CR LF)** 로 끝난다. Slowloris는 이 빈 줄을 보내지 않고 헤더를 조금씩 덧붙여 연결을 붙잡는다. 느린 공격들은 트래픽이 적어 대역폭 그래프로는 잘 드러나지 않는다.\n\n## 증폭·반사 공격의 원리\n1. 공격자가 출발지 IP를 **피해자 주소로 위조**한다.\n2. 인터넷에 열린 서버(반사체)에 작은 UDP 요청을 보낸다.\n3. 반사체가 훨씬 큰 응답을 피해자에게 보낸다.\n\n| 프로토콜 | UDP 포트 | 악용되는 기능 |\n|---|---|---|\n| DNS | 53 | ANY 등 응답이 큰 질의 |\n| NTP | 123 | monlist |\n| CLDAP | 389 | 디렉터리 조회 |\n| SSDP | 1900 | UPnP 장치 검색 |\n| Memcached | 11211 | 저장해 둔 큰 값 조회 |\n\n증폭률은 **응답 크기 ÷ 요청 크기**다. 60바이트 요청에 3,000바이트가 돌아오면 50배다.\n\n## 커널 매개변수\n| 매개변수 | 권장 | 효과 |\n|---|---|---|\n| `net.ipv4.tcp_syncookies` | 1 | 백로그가 넘치면 SYN 쿠키를 보낸다 |\n| `net.ipv4.tcp_max_syn_backlog` | 늘림 | SYN_RECV 상태를 더 많이 담는다 |\n| `net.ipv4.tcp_synack_retries` | 줄임 | SYN+ACK 재전송 횟수를 줄인다 |\n| `net.ipv4.icmp_echo_ignore_broadcasts` | 1 | 브로드캐스트 ping을 무시해 Smurf에 쓰이지 않는다 |\n| `net.ipv4.conf.all.rp_filter` | 1 | 역경로를 검사해 위조 출발지를 버린다 |\n\n`sysctl -w 이름=값` 은 바로 적용되지만 재부팅하면 사라진다. `/etc/sysctl.conf` 에 적고 `sysctl -p` 로 읽으면 유지된다.\n\n## 웹 서버 시간 제한(Apache)\n```\nTimeout 60\nKeepAliveTimeout 5\nRequestReadTimeout header=20-40,MinRate=500 body=20,MinRate=500\n```\n`RequestReadTimeout`(mod_reqtimeout)은 헤더와 본문을 받는 시간을 제한한다. 위 설정은 헤더를 20초 안에 받되 500바이트가 올 때마다 1초씩, 최대 40초까지 늘려 준다. 시간을 넘기면 **408 Request Timeout** 으로 끊는다.\n\n## 대응 세 가지 쓰기(모범 답안 핵심어)\n- SYN Flooding: SYN 쿠키 사용 / 백로그 확대와 재전송 횟수 축소 / 방화벽·Anti-DDoS의 IP별 SYN 임계치 제한\n- 느린 HTTP 공격: 헤더·본문 수신 시간 제한 / IP별 동시 연결 수 제한 / 웹 방화벽·리버스 프록시 배치\n- DRDoS: 통신사에서 위조 출발지 차단(Ingress 필터링) / 반사체가 되지 않게 불필요한 UDP 서비스 중지·접근 제한, monlist 비활성화 / 피해자 쪽은 사이버대피소·CDN 우회와 해당 출발지 포트 차단",
   "keyPoints": [
    "Slowloris는 헤더의 끝(빈 줄)을 보내지 않고, Slow POST(RUDY)는 큰 Content-Length를 알린 뒤 본문을 조금씩 보낸다.",
    "DRDoS는 출발지 IP를 피해자로 위조해 공개 서버의 응답을 피해자에게 몰아준다.",
    "증폭에 쓰이는 포트: DNS 53, NTP 123, CLDAP 389, SSDP 1900, Memcached 11211(모두 UDP).",
    "SYN 쿠키는 net.ipv4.tcp_syncookies=1, 브로드캐스트 ping 무시는 net.ipv4.icmp_echo_ignore_broadcasts=1로 켠다.",
    "Apache의 RequestReadTimeout은 헤더·본문 수신 시간을 제한하며 넘으면 408로 응답한다.",
    "느린 HTTP 공격은 트래픽이 적어 연결 수와 연결 지속 시간으로 탐지한다."
   ],
   "sources": [
    {
     "title": "Linux Kernel Documentation - IP Sysctl",
     "url": "https://docs.kernel.org/networking/ip-sysctl.html"
    },
    {
     "title": "Apache HTTP Server - mod_reqtimeout",
     "url": "https://httpd.apache.org/docs/2.4/mod/mod_reqtimeout.html"
    },
    {
     "title": "CISA - UDP-Based Amplification Attacks",
     "url": "https://www.cisa.gov/news-events/alerts/2014/01/17/udp-based-amplification-attacks"
    }
   ]
  },
  {
   "id": "ep1-u02-c03",
   "summary": "TLS 핸드셰이크의 메시지 순서와 이름 있는 취약점, IPSec의 AH·ESP·IKE와 모드별 보호 범위, 무선랜 보안 규격과 802.1X 구성요소를 단답으로 쓰는 개념이다.",
   "body": "## TLS 1.2 핸드셰이크 순서\n| 순서 | 보내는 쪽 | 메시지 |\n|---|---|---|\n| 1 | 클라이언트 | ClientHello (지원 버전, 암호 스위트, 난수) |\n| 2 | 서버 | ServerHello → Certificate → ServerKeyExchange(필요할 때) → ServerHelloDone |\n| 3 | 클라이언트 | ClientKeyExchange → ChangeCipherSpec → Finished |\n| 4 | 서버 | ChangeCipherSpec → Finished |\n\nChangeCipherSpec은 '이제부터 합의한 키로 암호화한다'는 신호이고, Finished는 처음으로 암호화되어 가는 검증 메시지다. TLS 1.3은 키 합의를 Hello 메시지의 `key_share` 로 끝내 왕복이 한 번(1-RTT)으로 줄었고, 정적 RSA 키 교환을 없앴다.\n\n## 취약점 이름\n| 이름 | 원인 |\n|---|---|\n| Heartbleed | OpenSSL의 하트비트 확장 구현 오류로 서버 메모리가 새어 나감(CVE-2014-0160) |\n| POODLE | SSL 3.0으로 낮춘 뒤 CBC 패딩의 약점을 이용 |\n| DROWN | 같은 키를 쓰는 서버가 SSLv2를 지원하는 점을 이용 |\n| FREAK | 수출용 약한 RSA 키로 낮추게 함 |\n| Logjam | 수출용 약한 디피-헬만(512비트)으로 낮추게 함 |\n\n공통 대응은 SSLv2·SSLv3·TLS 1.0·1.1을 끄고, 약한 암호 스위트를 빼고, 라이브러리를 최신으로 올리는 것이다. Heartbleed는 패치한 뒤 인증서와 키도 새로 발급한다.\n\n## IPSec\n| 프로토콜 | IP 프로토콜 번호 | 제공하는 것 |\n|---|---|---|\n| AH(Authentication Header) | 51 | 무결성, 출처 인증, 재전송 방지. **기밀성 없음** |\n| ESP(Encapsulating Security Payload) | 50 | 기밀성에 더해 무결성, 출처 인증, 재전송 방지 |\n| IKE(Internet Key Exchange) | UDP 500 (NAT 환경은 4500) | 키 교환과 보안 연관(SA) 협상 |\n\n| 모드 | 보호 범위 | 쓰임 |\n|---|---|---|\n| 전송(Transport) | IP 페이로드(상위 계층). 원래 IP 헤더는 그대로 | 호스트와 호스트 |\n| 터널(Tunnel) | 원래 IP 패킷 전체. 앞에 **새 IP 헤더**를 붙임 | 게이트웨이와 게이트웨이(VPN) |\n\nESP 터널 모드에서는 원래 IP 헤더까지 암호화되어 실제 송수신자가 숨는다. SA는 SPI, 목적지 IP, 보안 프로토콜로 구별한다.\n\n## 무선랜 보안\n| 규격 | 암호화 | 개인용 인증 |\n|---|---|---|\n| WEP | RC4, 24비트 IV | 공유키 |\n| WPA | TKIP(RC4) | PSK |\n| WPA2 | CCMP(AES) | PSK |\n| WPA3 | CCMP(AES), 기업용 192비트 모드는 GCMP-256 | **SAE** |\n\nWPA3의 SAE는 잡아 둔 핸드셰이크로 비밀번호를 대입해 보는 오프라인 사전 공격을 막고, 관리 프레임 보호(PMF)를 의무화한다. WPA2의 4방향 핸드셰이크에서 키를 다시 설치하게 만드는 공격이 KRACK이다.\n\n## 802.1X와 EAP 구성요소\n| 구성요소 | 실제 장비 |\n|---|---|\n| 요청자(Supplicant) | 접속하려는 단말 |\n| 인증자(Authenticator) | 무선 AP, 스위치 |\n| 인증 서버(Authentication Server) | RADIUS 서버 |\n\n단말과 AP 사이는 **EAPOL**, AP와 인증 서버 사이는 **RADIUS** 로 EAP 메시지를 나른다. EAP-TLS는 서버와 단말이 모두 인증서를 쓰고, PEAP와 EAP-TTLS는 서버 인증서로 TLS 터널을 만든 뒤 그 안에서 사용자를 인증한다.\n\n> 암기: AH는 51이고 암호화가 없다. ESP는 50이고 암호화가 있다.",
   "keyPoints": [
    "TLS 1.2는 ClientHello → ServerHello·Certificate·ServerHelloDone → ClientKeyExchange·ChangeCipherSpec·Finished → 서버의 ChangeCipherSpec·Finished 순이다.",
    "Heartbleed는 OpenSSL 하트비트 확장의 메모리 노출, POODLE은 SSL 3.0의 CBC 패딩 약점이다.",
    "AH는 프로토콜 51번으로 기밀성을 제공하지 않고, ESP는 50번으로 기밀성까지 제공한다.",
    "터널 모드는 원래 IP 패킷 전체를 보호하고 새 IP 헤더를 붙이며, 전송 모드는 IP 페이로드만 보호한다.",
    "WEP는 RC4, WPA는 TKIP, WPA2는 CCMP(AES), WPA3 개인용 인증은 SAE를 쓴다.",
    "802.1X의 세 요소는 요청자(단말), 인증자(AP·스위치), 인증 서버(RADIUS)이다."
   ],
   "sources": [
    {
     "title": "RFC 5246 - TLS 1.2",
     "url": "https://www.rfc-editor.org/rfc/rfc5246.txt"
    },
    {
     "title": "RFC 4303 - IP Encapsulating Security Payload",
     "url": "https://www.rfc-editor.org/rfc/rfc4303.txt"
    },
    {
     "title": "Wikipedia - Wi-Fi Protected Access",
     "url": "https://en.wikipedia.org/wiki/Wi-Fi_Protected_Access"
    }
   ]
  },
  {
   "id": "ep1-u03-c01",
   "summary": "FTP의 능동·수동 모드 포트, vsftpd.conf 항목, xferlog 해석과 메일 서버의 릴레이 통제(access), SPF·DKIM·DMARC 레코드, PGP·S/MIME을 다룬다. 설정 항목의 철자와 값을 직접 쓰는 문제가 많다.",
   "body": "## 능동 모드와 수동 모드\n제어 연결은 두 모드 모두 클라이언트가 서버의 **21번**으로 맺는다. 다른 것은 데이터 연결이다.\n\n| 모드 | 데이터 연결을 시작하는 쪽 | 서버 포트 | 명령 |\n|---|---|---|---|\n| 능동(Active) | 서버 → 클라이언트 | 20번 | PORT |\n| 수동(Passive) | 클라이언트 → 서버 | 1024번 이상의 임의 포트 | PASV |\n\n능동 모드는 서버가 클라이언트로 들어오는 연결이라 클라이언트 쪽 방화벽에 막히기 쉽다. 수동 모드의 응답 `227 Entering Passive Mode (192,0,2,10,195,80)` 에서 마지막 두 수로 포트를 구한다. **195 × 256 + 80 = 50,000번**이다.\n\n## vsftpd.conf 주요 항목\n| 항목 | 안전한 값 | 뜻 |\n|---|---|---|\n| `anonymous_enable` | NO | 익명 로그인 |\n| `local_enable` | 필요할 때만 YES | 로컬 계정 로그인 |\n| `write_enable` | 필요할 때만 YES | 쓰기 명령 허용 |\n| `chroot_local_user` | YES | 로컬 사용자를 홈 디렉터리 안에 가둔다 |\n| `xferlog_enable` | YES | 올리기·내려받기 기록 |\n| `ssl_enable` | YES | TLS 사용(FTPS) |\n| `pasv_min_port`, `pasv_max_port` | 범위 지정 | 수동 모드 포트를 좁혀 방화벽에 연다 |\n\n`chroot_list_enable=YES` 일 때 목록 파일의 뜻은 `chroot_local_user` 에 따라 반대가 된다. YES면 **가두지 않을** 사용자, NO면 **가둘** 사용자 목록이다.\n\n## xferlog 읽기\n```\nFri Jan  1 11:06:43 2027 1 192.0.2.7 5120 /r.txt b _ o r hong ftp 0 * c\n```\n날짜 다음부터 전송 시간(1초), 원격 호스트, 크기(바이트), 파일 이름, 전송 형식(a=ASCII, b=이진), 특수 처리(_=없음), **방향(o=내려받기, i=올리기, d=삭제)**, **접근 방식(a=익명, r=로컬 사용자)**, 사용자, 서비스, 인증 방법, 인증 사용자 ID, 완료 상태(c=완료, i=미완료) 순서다.\n\n## Sendmail의 access\n| 값 | 동작 |\n|---|---|\n| RELAY | 그 도메인·IP의 메일을 중계 허용 |\n| REJECT | 거부하고 오류 메시지를 돌려준다 |\n| DISCARD | 메시지를 버리고 **보낸 쪽에 알리지 않는다** |\n| OK | 다른 규칙이 거부해도 받는다(중계까지 허용하는 것은 아니다) |\n\n텍스트 파일을 고친 뒤 DB로 바꿔야 적용된다.\n\n```\nmakemap hash /etc/mail/access < /etc/mail/access\n```\n\n## 발신자 인증 세 가지\n| 기술 | 확인하는 것 | DNS TXT 레코드 |\n|---|---|---|\n| SPF | 보낸 서버의 IP가 허용된 것인지 | `v=spf1 ip4:203.0.113.0/24 -all` |\n| DKIM | 전자서명이 맞는지(위·변조) | `선택자._domainkey.도메인` 에 공개키 |\n| DMARC | SPF·DKIM 결과와 From 도메인이 맞는지, 실패하면 어떻게 할지 | `_dmarc.도메인` 에 정책 |\n\n- SPF 끝의 기호: `-all` 은 실패(Fail), `~all` 은 소프트 실패(SoftFail), `?all` 은 중립, `+all` 은 모두 통과(쓰면 안 된다)\n- DMARC 정책 `p=`: `none` 은 조치 없이 관찰, `quarantine` 은 격리(스팸함), `reject` 는 거부. `rua=` 는 집계 보고서를 받을 주소\n\nDMARC의 현행 표준은 RFC 9989로, 예전 RFC 7489를 대체했다.\n\n## PGP와 S/MIME\n| 구분 | PGP | S/MIME |\n|---|---|---|\n| 공개키 신뢰 | 사용자끼리 서로 보증(신뢰의 망, Web of Trust) | 인증기관(CA)의 X.509 인증서 |\n| 공통 | 본문은 대칭키로 암호화하고 그 키를 수신자의 공개키로 암호화하며, 송신자의 개인키로 서명한다 | 왼쪽과 같다 |",
   "keyPoints": [
    "능동 모드는 서버의 20번 포트가 클라이언트로 연결하고, 수동 모드는 클라이언트가 서버의 임의 포트로 연결한다.",
    "PASV 응답의 마지막 두 수 p1, p2로 데이터 포트 p1×256+p2를 구한다.",
    "vsftpd에서 익명 로그인 차단은 anonymous_enable=NO, 홈 디렉터리 제한은 chroot_local_user=YES이다.",
    "xferlog의 방향은 o가 내려받기, i가 올리기이고, 접근 방식은 a가 익명, r이 로컬 사용자다.",
    "access의 REJECT는 거부 메시지를 돌려주고 DISCARD는 알리지 않고 버리며, 수정 후 makemap으로 DB를 만든다.",
    "SPF의 -all은 실패, ~all은 소프트 실패이고, DMARC 정책은 none·quarantine·reject이다."
   ],
   "sources": [
    {
     "title": "vsftpd.conf 매뉴얼",
     "url": "https://security.appspot.com/vsftpd/vsftpd_conf.html"
    },
    {
     "title": "Sendmail - Anti-Spam Configuration Control (access)",
     "url": "https://www.sendmail.org/~ca/email/doc8.12/cf/m4/anti_spam.html"
    },
    {
     "title": "RFC 9989 - DMARC",
     "url": "https://www.rfc-editor.org/rfc/rfc9989.txt"
    }
   ]
  },
  {
   "id": "ep1-u03-c02",
   "summary": "Apache와 PHP의 보안 설정을 직접 쓰고, access_log 한 줄에서 공격 종류와 성공 여부를 읽어 내는 개념이다. 지시자 철자와 상태 코드가 그대로 답이 된다.",
   "body": "## httpd.conf 보안 지시자\n| 지시자 | 효과 |\n|---|---|\n| `Options -Indexes` | 첫 화면 파일이 없을 때 파일 목록이 보이는 디렉터리 리스팅을 막는다 |\n| `Options -FollowSymLinks` | 심볼릭 링크를 따라가지 않는다 |\n| `ServerTokens Prod` | 응답 헤더를 `Server: Apache` 로만 표시한다 |\n| `ServerSignature Off` | 오류 화면 아래의 서버 정보를 없앤다 |\n| `TraceEnable Off` | TRACE 메서드를 끈다(405로 응답) |\n| `LimitRequestBody 5242880` | 요청 본문을 5MB로 제한한다(바이트 단위). 넘으면 413 |\n| `Timeout`, `KeepAliveTimeout` | 연결을 오래 붙잡지 못하게 한다 |\n\n허용할 메서드만 남길 때는 `LimitExcept` 를 쓴다. 적은 메서드를 **뺀 나머지**에 안쪽 규칙이 적용된다. GET을 적으면 HEAD도 포함된다.\n\n```\n<Directory \"/var/www/html\">\n    Options -Indexes -FollowSymLinks\n    <LimitExcept GET POST>\n        Require all denied\n    </LimitExcept>\n</Directory>\n```\n\n`Options` 에서 `-` 가 붙은 것과 붙지 않은 것을 섞어 쓰면 문법 오류다. 2.2 버전에서는 `Require all denied` 대신 `Order deny,allow` 와 `Deny from all` 을 썼다.\n\n## php.ini 보안 항목\n| 항목 | 안전한 값 | 이유 |\n|---|---|---|\n| `allow_url_include` | Off | 외부 파일을 포함시키는 RFI 차단 |\n| `allow_url_fopen` | Off(쓰지 않을 때) | 외부 URL 열기 차단 |\n| `display_errors` | Off | 오류 메시지로 경로·쿼리가 노출되는 것을 막음 |\n| `expose_php` | Off | 헤더의 PHP 버전 표시 제거 |\n| `disable_functions` | system, exec 등 | 명령 실행 함수 차단(웹셸 피해 축소) |\n| `open_basedir` | 웹 폴더 | 접근할 수 있는 디렉터리 제한 |\n\n## access_log 읽기\n```\n203.0.113.9 - - [01/Jan/2027:11:04:02 +0900] \"GET /up/ HTTP/1.1\" 403 344\n```\n순서는 클라이언트 IP, 식별자, 인증 사용자, 시각, 요청 줄, **상태 코드**, 응답 크기다.\n\n| 흔적 | 공격 |\n|---|---|\n| `%27`(작은따옴표), `union`, `select`, `or 1=1`, `--` | SQL 삽입 |\n| `%3Cscript%3E`, `onerror=`, `javascript:` | XSS |\n| `../`, `..%2f`, `/etc/passwd` | 경로 조작(디렉터리 트래버설) |\n| 업로드·이미지 폴더의 `.php`·`.jsp` 에 POST가 반복, `cmd=` 같은 매개변수 | 웹셸 접근 |\n| 짧은 시간에 없는 주소를 계속 요청해 404가 쏟아짐 | 스캐너로 취약점 탐색 |\n\nURL 인코딩은 `%27` 은 `'`, `%20` 은 공백, `%3C` 는 `<`, `%3E` 는 `>`, `%2F` 는 `/` 다.\n\n## 상태 코드로 성공 여부 추정\n| 코드 | 뜻 | 해석 |\n|---|---|---|\n| 200 | 정상 처리 | 성공했을 수 있다. 응답 크기가 평소보다 큰지 본다 |\n| 302 | 이동 | 로그인 성공 뒤 이동했는지 본다 |\n| 401 / 403 | 인증 필요 / 금지 | 막혔을 가능성이 크다 |\n| 404 | 없음 | 대상이 없다 |\n| 500 | 서버 오류 | 입력이 오류를 일으켰다. 취약점이 있다는 신호일 수 있다 |\n\n200이라고 반드시 성공한 것은 아니다. 기본 access_log에는 **POST 본문이 남지 않으므로** 웹 방화벽·애플리케이션 로그와 함께 본다.\n\n## 쿠키 속성\n| 속성 | 효과 |\n|---|---|\n| `Secure` | HTTPS에서만 전송(도청 방지) |\n| `HttpOnly` | 자바스크립트로 읽지 못함(XSS로 세션 탈취 완화) |\n| `SameSite=Strict` 또는 `Lax` | 다른 사이트에서 시작된 요청에 쿠키를 붙이지 않거나 제한(CSRF 완화) |",
   "keyPoints": [
    "디렉터리 리스팅은 Options -Indexes, 심볼릭 링크는 Options -FollowSymLinks로 막는다.",
    "ServerTokens Prod는 응답 헤더를 Server: Apache로 줄이고, TraceEnable Off는 TRACE 메서드를 끈다.",
    "LimitExcept는 적은 메서드를 제외한 나머지에 규칙을 적용한다.",
    "LimitRequestBody는 바이트 단위이며 넘으면 413으로 응답한다.",
    "로그에서 %27·union은 SQL 삽입, %3Cscript%3E는 XSS, ../는 경로 조작의 흔적이다.",
    "HttpOnly는 스크립트의 쿠키 접근, Secure는 평문 전송, SameSite는 사이트 간 요청을 막는다."
   ],
   "sources": [
    {
     "title": "Apache HTTP Server 2.4 - core",
     "url": "https://httpd.apache.org/docs/2.4/mod/core.html"
    },
    {
     "title": "PHP Manual - Description of core php.ini directives",
     "url": "https://www.php.net/manual/en/ini.core.php"
    },
    {
     "title": "MDN - Set-Cookie",
     "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie"
    }
   ]
  },
  {
   "id": "ep1-u03-c03",
   "summary": "REST API의 요청 구조와 인증 방식(API 키·OAuth 2.0·JWT), OWASP API Security Top 10(2023)의 항목과 사례, 대응책을 다룬다. 2027년 실기 기준에 새로 들어온 범위라 이름과 사례를 연결하는 연습이 중요하다.",
   "body": "## REST 요청의 구조\nREST는 자원을 URI로 나타내고 HTTP 메서드로 동작을 표현한다.\n\n```\nGET /api/v1/orders/1024 HTTP/1.1\nHost: api.example.com\nAuthorization: Bearer eyJhbGciOi...\n```\n\n| 메서드 | 동작 | 상태 코드 | 뜻 |\n|---|---|---|---|\n| GET | 조회 | 401 | 인증되지 않음(누구인지 모름) |\n| POST | 생성 | 403 | 인증은 됐지만 권한 없음 |\n| PUT / PATCH | 전체 / 일부 수정 | 429 | 요청이 너무 많음(속도 제한) |\n| DELETE | 삭제 | 405 | 허용하지 않는 메서드 |\n\n## 인증 방식\n| 방식 | 특징 | 주의점 |\n|---|---|---|\n| API 키 | 호출한 **프로그램**을 구별하는 문자열 | 사용자 인증이 아니다. URL에 넣지 않고 주기적으로 바꾼다 |\n| OAuth 2.0 | 비밀번호를 넘기지 않고 권한을 **위임**하는 인가 체계. 액세스 토큰을 발급한다 | 리다이렉트 주소를 정확히 검증하고 권한 범위(scope)를 줄인다 |\n| JWT | 서명된 토큰 | 아래의 검증 항목을 지킨다 |\n\n## JWT의 구성과 검증\nJWT는 `헤더.페이로드.서명` 세 부분을 점(.)으로 잇는다. 헤더와 페이로드는 **Base64url 인코딩**일 뿐 암호화가 아니므로 누구나 읽을 수 있다. 비밀번호나 주민등록번호를 넣으면 안 된다.\n\n| 주장(클레임) | 뜻 |\n|---|---|\n| `iss` / `sub` / `aud` | 발급자 / 주체 / 대상 |\n| `exp` / `nbf` / `iat` | 만료 시각 / 유효 시작 시각 / 발급 시각 |\n\n검증할 때 지킬 것:\n- 서버가 허용한 알고리즘만 받는다. 헤더의 `alg` 를 그대로 믿으면 `none` 으로 바꿔 서명 검사를 건너뛰는 공격에 당한다.\n- 서명을 반드시 확인하고 `exp`, `iss`, `aud` 를 검사한다.\n- HMAC 키는 길고 무작위여야 한다. 유효 기간은 짧게 잡는다.\n\n## OWASP API Security Top 10 (2023)\n| 번호 | 항목 | 사례 |\n|---|---|---|\n| API1 | 객체 수준 권한 취약(BOLA) | `/orders/1024` 를 1025로 바꾸니 남의 주문이 보인다 |\n| API2 | 인증 취약(Broken Authentication) | 로그인 시도 횟수 제한이 없다 |\n| API3 | 객체 속성 수준 권한 취약(BOPLA) | 응답에 불필요한 속성이 들어 있거나, 요청에 `\"role\":\"admin\"` 을 넣으면 반영된다 |\n| API4 | 자원 소비 제한 없음 | `limit=1000000` 으로 서버가 멈춘다. 문자 발송 비용이 치솟는다 |\n| API5 | 기능 수준 권한 취약(BFLA) | 일반 사용자가 `/admin/users` 기능을 호출한다 |\n| API6 | 민감한 업무 흐름에 대한 무제한 접근 | 매크로로 표를 모두 사들인다 |\n| API7 | 서버 측 요청 위조(SSRF) | 받은 URL로 서버가 내부망에 요청한다 |\n| API8 | 보안 설정 오류 | 상세 오류 노출, 과도한 CORS |\n| API9 | 부적절한 인벤토리 관리 | 폐기했어야 할 `/v1` 이 그대로 열려 있다 |\n| API10 | 외부 API의 안전하지 않은 사용 | 제휴사 API의 응답을 검증 없이 쓴다 |\n\nAPI3은 2019년판의 '과도한 데이터 노출'과 '대량 할당(Mass Assignment)'을 합친 것이다.\n\n> 구분: **객체**(남의 데이터)면 BOLA, **속성**(데이터 안의 칸)이면 BOPLA, **기능**(관리자 기능)이면 BFLA다.\n\n## 대응책\n- 권한: 요청마다 서버에서 그 객체의 소유자와 역할을 확인한다. 추측하기 어려운 ID는 보조 수단일 뿐이다.\n- 속도 제한(Rate Limiting): 사용자·IP별 호출 수, 페이지 크기, 본문 크기를 제한한다.\n- 스키마 검증: 허용한 필드·형식만 받고, 응답도 필요한 필드만 내보낸다.\n- API 게이트웨이: 인증, 속도 제한, 로그를 한곳에서 처리한다.\n- 인벤토리 관리: API 목록·버전을 문서로 관리하고 옛 버전과 시험용 주소를 없앤다.",
   "keyPoints": [
    "BOLA는 남의 객체 접근, BOPLA는 객체 속성의 과다 노출·변조, BFLA는 권한 밖 기능 호출이다.",
    "JWT는 헤더·페이로드·서명 세 부분이며 앞의 두 부분은 Base64url 인코딩일 뿐 암호화가 아니다.",
    "JWT 검증에서는 허용 알고리즘을 서버가 고정해 alg=none을 막고 서명·exp·iss·aud를 확인한다.",
    "OAuth 2.0은 비밀번호를 넘기지 않고 권한을 위임하는 인가 체계로 액세스 토큰을 발급한다.",
    "401은 인증 안 됨, 403은 권한 없음, 429는 요청 과다이다.",
    "자원 소비 제한 없음은 속도 제한으로, 옛 버전 방치는 인벤토리 관리로 대응한다."
   ],
   "sources": [
    {
     "title": "OWASP API Security Top 10 2023",
     "url": "https://owasp.org/API-Security/editions/2023/en/0x11-t10/"
    },
    {
     "title": "RFC 7519 - JSON Web Token",
     "url": "https://www.rfc-editor.org/rfc/rfc7519.txt"
    },
    {
     "title": "RFC 8725 - JWT Best Current Practices",
     "url": "https://www.rfc-editor.org/rfc/rfc8725.txt"
    }
   ]
  },
  {
   "id": "ep1-u03-c04",
   "summary": "DNS 서버(BIND)의 named.conf 보안 설정과 존 전송 점검, DNSSEC 레코드, DB의 계정·권한 관리와 암호화 방식, 집성·추론 용어를 다룬다. 설정 항목 이름을 직접 쓰는 문제가 중심이다.",
   "body": "## named.conf 보안 설정\n```\noptions {\n    version \"unknown\";\n    recursion no;\n    allow-query { any; };\n    allow-transfer { 192.0.2.53; };\n    rate-limit { responses-per-second 10; };\n};\n```\n\n| 항목 | 역할 |\n|---|---|\n| `allow-transfer` | 존 전송(Zone Transfer)을 받아 갈 수 있는 서버. 보조(Secondary) 서버만 적는다 |\n| `allow-query` | 질의를 보낼 수 있는 대상 |\n| `recursion` | 재귀 질의 처리 여부. 외부에 공개한 권한 DNS 서버는 `no` |\n| `allow-recursion` | 재귀 질의를 허용할 대상(내부망). 캐시 DNS 서버에서 쓴다 |\n| `version` | 버전 질의에 돌려줄 문자열. 실제 버전을 숨긴다 |\n| `rate-limit` | 같은 응답을 반복해 보내는 횟수를 제한해 증폭 공격에 덜 쓰이게 한다 |\n\n값의 끝과 중괄호의 끝에 모두 세미콜론(;)을 붙인다. `named-checkconf` 로 설정 파일, `named-checkzone` 으로 존 파일의 문법을 검사한다.\n\n## 존 전송 점검\n존 전송은 주 서버의 존 정보를 보조 서버로 복사하는 기능으로 **TCP 53번**을 쓴다(일반 질의는 주로 UDP 53번). 아무에게나 허용하면 내부 서버 이름과 IP가 통째로 새어 나간다. 자기 서버의 설정은 다음과 같이 점검한다.\n\n```\ndig @192.0.2.53 example.com axfr\n```\n\n| 결과 | 판정 |\n|---|---|\n| 레코드 목록이 SOA로 시작해 SOA로 끝난다 | 취약. 허용되지 않은 곳에도 존 전송을 한다 |\n| `; Transfer failed.` | 양호. 막혀 있다 |\n\n## DNSSEC\n응답에 전자서명을 붙여 **위조되지 않았음(무결성·출처 인증)** 을 확인한다. DNS 캐시 포이즈닝을 막지만 질의 내용을 암호화하지는 않는다.\n\n| 레코드 | 내용 |\n|---|---|\n| DNSKEY | 서명을 검증할 공개키 |\n| RRSIG | 레코드 집합의 전자서명 |\n| DS | 자식 존 키의 해시. 부모 존에 두어 신뢰를 잇는다 |\n| NSEC / NSEC3 | 그 이름이 없다는 사실을 증명 |\n\n## DB 계정과 권한\n- 기본 관리자 계정(MySQL `root`, MSSQL `sa`, Oracle `SYS`·`SYSTEM`)의 초기 비밀번호를 바꾸고, 쓰지 않는 계정·익명 계정·시험용 DB를 지운다.\n- 관리자 계정의 원격 접속을 막고, 응용 프로그램용 계정에는 필요한 권한만 준다.\n\n```\nGRANT SELECT, INSERT ON shop.* TO 'app'@'10.0.0.5';\nREVOKE INSERT ON shop.* FROM 'app'@'10.0.0.5';\n```\n주는 명령은 `GRANT ... TO`, 거두는 명령은 `REVOKE ... FROM` 이다. `WITH GRANT OPTION` 은 받은 권한을 남에게 다시 줄 수 있게 하므로 함부로 쓰지 않는다.\n\n## DB 암호화 방식\n| 방식 | 암호화하는 곳 | 특징 |\n|---|---|---|\n| API 방식 | 응용 프로그램 | DB 부하가 적지만 프로그램을 고쳐야 한다 |\n| 플러그인(Plug-in) 방식 | DB 서버에 설치한 모듈 | 프로그램 수정이 적지만 DB 서버에 부하가 걸린다 |\n| TDE | DBMS 커널 | 데이터 파일을 통째로 암호화. **프로그램을 고치지 않는다** |\n\nTDE는 저장된 파일을 보호할 뿐, 권한 있는 계정으로 조회하면 평문이 보이고 통신 구간도 보호하지 않는다.\n\n## 집성과 추론\n| 용어 | 뜻 | 대응 |\n|---|---|---|\n| 집성(Aggregation) | 낮은 등급의 정보 조각을 **모아서** 높은 등급의 정보를 알아낸다 | 접근 범위·조회량 통제 |\n| 추론(Inference) | 접근이 허용된 일반 데이터에서 비밀 정보를 **미루어** 알아낸다 | 다중 인스턴스화, 통계 질의 제한 |",
   "keyPoints": [
    "allow-transfer에는 보조 DNS 서버만 적어 존 전송을 제한한다.",
    "존 전송 점검은 dig @서버 도메인 axfr이고, 막혀 있으면 Transfer failed가 나온다. 존 전송은 TCP 53번을 쓴다.",
    "외부 공개용 권한 DNS 서버는 recursion no로 두어 증폭 공격에 악용되지 않게 한다.",
    "DNSSEC은 RRSIG(서명)·DNSKEY(공개키)·DS(부모 존의 해시)로 위조를 막지만 암호화는 하지 않는다.",
    "권한 회수는 REVOKE 권한 ON 대상 FROM 사용자이다.",
    "집성은 조각을 모아서, 추론은 일반 데이터에서 미루어 비밀 정보를 알아내는 것이다."
   ],
   "sources": [
    {
     "title": "BIND 9 Administrator Reference Manual",
     "url": "https://bind9.readthedocs.io/en/stable/reference.html"
    },
    {
     "title": "RFC 4034 - DNSSEC Resource Records",
     "url": "https://www.rfc-editor.org/rfc/rfc4034.txt"
    },
    {
     "title": "Microsoft Learn - Transparent Data Encryption (TDE)",
     "url": "https://learn.microsoft.com/en-us/sql/relational-databases/security/encryption/transparent-data-encryption"
    }
   ]
  },
  {
   "id": "ep1-u03-c05",
   "summary": "암호 알고리즘 분류표, 운영 모드, 전자서명과 전자봉투에 쓰는 키, 디피-헬만·RSA 계산, PKI·커버로스·접근통제 용어를 단답으로 쓰는 개념이다.",
   "body": "## 블록 암호 표\n| 이름 | 블록(비트) | 키(비트) | 라운드 |\n|---|---|---|---|\n| DES | 64 | 56 | 16 |\n| AES | 128 | 128 / 192 / 256 | 10 / 12 / 14 |\n| SEED | 128 | 128 | 16 |\n| ARIA | 128 | 128 / 192 / 256 | 12 / 14 / 16 |\n| HIGHT | 64 | 128 | 32 |\n| LEA | 128 | 128 / 192 / 256 | 24 / 28 / 32 |\n\nSEED, ARIA, HIGHT, LEA는 국내에서 만든 알고리즘이다. HIGHT와 LEA는 가벼운 환경을 겨냥했다.\n\n## 공개키 암호와 해시\n| 기반 문제 | 알고리즘 |\n|---|---|\n| 소인수분해 | RSA, Rabin |\n| 이산대수 | 디피-헬만, ElGamal, DSA, KCDSA |\n| 타원곡선 이산대수 | ECC, ECDSA, EC-KCDSA |\n\n해시값 길이는 MD5 128비트, SHA-1과 HAS-160은 160비트, SHA-256은 256비트다. MD5와 SHA-1은 충돌이 발견되어 새로 쓰지 않는다.\n\n## 운영 모드\n| 모드 | 특징 |\n|---|---|\n| ECB | 블록을 따로 암호화. 같은 평문 블록은 같은 암호문이 되어 안전하지 않다 |\n| CBC | 앞 암호문 블록과 XOR한 뒤 암호화. 첫 블록에는 IV |\n| CFB / OFB | 블록 암호를 스트림처럼 쓴다. CFB는 암호문을, OFB는 암호기의 출력을 되먹인다 |\n| CTR | 카운터를 암호화해 평문과 XOR. 병렬 처리 가능 |\n| GCM | CTR에 인증을 더해 기밀성과 무결성을 함께 제공 |\n\n## 어느 키를 쓰는가\n| 목적 | 만들 때 | 풀거나 검증할 때 |\n|---|---|---|\n| 기밀성(암호화) | **수신자의 공개키** | 수신자의 개인키 |\n| 전자서명(부인방지) | **송신자의 개인키** | 송신자의 공개키 |\n\n## 전자봉투 절차\n1. 원문의 해시값을 송신자의 개인키로 서명한다.\n2. 원문, 서명, 송신자 인증서를 임의로 만든 **대칭키(비밀키)** 로 암호화한다.\n3. 그 대칭키를 **수신자의 공개키**로 암호화한다. 이것이 전자봉투다.\n4. 수신자는 자기 개인키로 대칭키를 꺼내 내용을 풀고, 송신자의 공개키로 서명을 검증한다.\n\n## 간단 계산\n- 디피-헬만: p=23, g=5, A의 비밀값 6, B의 비밀값 15이면 공개값은 5^6 mod 23 = 8, 5^15 mod 23 = 19다. 공유키는 19^6 mod 23 = 8^15 mod 23 = **2**다. 상대를 인증하지 않아 중간자 공격에 약하다.\n- RSA: p=3, q=11이면 n=33, φ(n)=2×10=20이다. e=7이면 7d mod 20 = 1인 d는 **3**이다(7×3=21). 평문 4의 암호문은 4^7 mod 33 = 16, 복호화는 16^3 mod 33 = 4다.\n\n## PKI와 커버로스\n| 용어 | 뜻 |\n|---|---|\n| CA(인증기관) | 인증서를 발급하고 폐지한다 |\n| RA(등록기관) | 신청자의 신원을 확인해 CA에 넘긴다 |\n| CRL | 폐지된 인증서의 일련번호 목록. 주기적으로 발표한다 |\n| OCSP | 인증서 상태(good·revoked·unknown)를 온라인으로 바로 묻는 프로토콜 |\n\n커버로스는 대칭키로 티켓을 주고받는 인증 방식이다. 인증 서버(**AS**)가 **TGT**(티켓 승인 티켓)를 주고, 티켓 발급 서버(**TGS**)가 TGT를 확인한 뒤 서비스 티켓을 준다. 둘을 합쳐 KDC라 한다. 재전송을 막으려고 타임스탬프를 쓰므로 시각 동기화가 필요하다.\n\n## 접근통제 모델\n| 이름 | 핵심 |\n|---|---|\n| DAC(임의적) | 소유자가 권한을 정한다 |\n| MAC(강제적) | 주체와 객체의 보안 등급을 비교한다 |\n| RBAC(역할 기반) | 역할에 권한을 주고 사용자에게 역할을 준다 |\n| 벨-라파둘라(BLP) | 기밀성. 위로 읽기 금지, 아래로 쓰기 금지 |\n| 비바(Biba) | 무결성. 아래로 읽기 금지, 위로 쓰기 금지 |",
   "keyPoints": [
    "기밀성은 수신자의 공개키로 암호화하고, 전자서명은 송신자의 개인키로 만든다.",
    "전자봉투는 원문을 암호화한 대칭키를 수신자의 공개키로 암호화한 것이다.",
    "ECB는 같은 평문 블록이 같은 암호문이 되고, GCM은 기밀성과 무결성을 함께 제공한다.",
    "RSA의 개인키 d는 e×d mod φ(n) = 1을 만족하며 φ(n)=(p-1)(q-1)이다.",
    "CRL은 폐지된 인증서 목록, OCSP는 인증서 상태를 온라인으로 확인하는 프로토콜이다.",
    "커버로스에서 AS는 TGT를, TGS는 서비스 티켓을 발급한다."
   ],
   "sources": [
    {
     "title": "KISA 암호이용활성화 - 국산 암호 알고리즘(ARIA)",
     "url": "https://seed.kisa.or.kr/kisa/algorithm/EgovAriaInfo.do"
    },
    {
     "title": "RFC 6960 - OCSP",
     "url": "https://www.rfc-editor.org/rfc/rfc6960.txt"
    },
    {
     "title": "RFC 4120 - Kerberos V5",
     "url": "https://www.rfc-editor.org/rfc/rfc4120.txt"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "ep1-u01-c01-q1",
   "conceptId": "ep1-u01-c01",
   "type": "short",
   "stem": "다음은 Windows 보안 로그의 일부를 요약한 것이다. ①, ②에 들어갈 이벤트 ID를 쓰시오.",
   "code": "09:12:01  ID ( ① )  로그온 실패  계정 admin  원본 203.0.113.7\n09:12:02  ID ( ① )  로그온 실패  계정 admin  원본 203.0.113.7\n ... 같은 기록 240건 ...\n09:16:40  ID ( ② )  로그온 성공  계정 admin  원본 203.0.113.7",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "4625"
    ],
    [
     "4624"
    ]
   ],
   "explanation": "로그온 실패는 4625, 로그온 성공은 4624로 기록된다. 실패가 몇 초 간격으로 이어진 뒤 같은 출발지에서 성공이 나왔으므로 비밀번호 대입 공격이 성공했을 가능성을 의심한다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u01-c01-q2",
   "conceptId": "ep1-u01-c01",
   "type": "short",
   "stem": "로그온 성공 이벤트의 '로그온 유형' 값이 원격 데스크톱(RDP)으로 접속했음을 나타낸다. 이 로그온 유형의 번호를 쓰시오.",
   "answers": [
    [
     "10",
     "유형10",
     "10번"
    ]
   ],
   "explanation": "로그온 유형 10은 원격 대화형(RemoteInteractive)으로, 원격 데스크톱이나 터미널 서비스로 들어온 로그온이다. 공유 폴더 접근 같은 네트워크 로그온은 3, 콘솔에서 직접 로그온한 것은 2이다.",
   "difficulty": 1
  },
  {
   "id": "ep1-u01-c01-q3",
   "conceptId": "ep1-u01-c01",
   "type": "short",
   "stem": "Windows 서버에서 C$, ADMIN$ 같은 관리 공유가 자동으로 만들어지지 않게 하려고 한다. 빈칸에 들어갈 ① 값 이름과 ② 데이터를 쓰시오.",
   "code": "HKLM\\SYSTEM\\CurrentControlSet\\Services\\LanmanServer\\Parameters\n  이름: ( ① )   종류: REG_DWORD   데이터: ( ② )",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "AutoShareServer"
    ],
    [
     "0",
     "0x0",
     "0x00000000"
    ]
   ],
   "explanation": "서버 운영체제에서는 AutoShareServer 를 REG_DWORD 0으로 둔다. 워크스테이션에서는 값 이름이 AutoShareWks 이다. 이 설정은 IPC$ 에는 적용되지 않는다.",
   "difficulty": 3
  },
  {
   "id": "ep1-u01-c01-q4",
   "conceptId": "ep1-u01-c01",
   "type": "mc",
   "stem": "점검 중 아래 결과를 얻었다. 해석으로 가장 알맞은 것은?",
   "code": "계정 이름 : helpdesk\nSID       : S-1-5-21-1004336348-1177238915-682003330-500",
   "choices": [
    "helpdesk 는 이름이 바뀐 기본 Administrator 계정이다",
    "helpdesk 는 기본 Guest 계정이다",
    "helpdesk 는 새로 만든 일반 사용자 계정이다",
    "helpdesk 는 로컬 시스템(SYSTEM) 계정이다"
   ],
   "answer": 0,
   "explanation": "SID의 마지막 번호(RID)가 500이면 기본 Administrator 계정이다. 이름을 바꿔도 SID는 바뀌지 않는다. Guest의 RID는 501, 새로 만든 계정은 1000 이상이며 SYSTEM의 SID는 S-1-5-18이다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u01-c01-q5",
   "conceptId": "ep1-u01-c01",
   "type": "short",
   "stem": "4444번 포트를 열고 있는 프로세스의 이름을 알아내려고 한다. ①에는 모든 연결을 숫자와 PID로 표시하는 `netstat` 의 옵션을 앞의 - 기호까지, ②에는 프로세스 목록을 보여 주는 명령의 이름을 쓰시오.",
   "code": "C:\\> netstat ( ① )\n  TCP   0.0.0.0:4444   0.0.0.0:0   LISTENING   3120\n\nC:\\> ( ② ) /fi \"PID eq 3120\"",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "-ano",
     "-aon",
     "-nao",
     "-noa",
     "-oan",
     "-ona",
     "-a -n -o",
     "/ano"
    ],
    [
     "tasklist",
     "tasklist.exe"
    ]
   ],
   "explanation": "`netstat -ano` 는 모든 연결과 대기 포트(-a)를 숫자(-n)로 표시하고 PID(-o)를 붙인다. 얻은 PID 3120을 `tasklist` 결과에서 찾으면 프로세스 이름을 알 수 있다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u01-c01-q6",
   "conceptId": "ep1-u01-c01",
   "type": "mc",
   "stem": "공격자가 계정을 만들어 관리자 그룹에 넣은 뒤 흔적을 지우려고 보안 로그를 비웠다. 이 순서대로 남는 이벤트 ID는?",
   "choices": [
    "4726 → 4740 → 4719",
    "4624 → 4634 → 4672",
    "4720 → 4732 → 1102",
    "4688 → 4697 → 4625"
   ],
   "answer": 2,
   "explanation": "계정 생성은 4720, 로컬 그룹에 구성원 추가는 4732, 감사 로그 삭제는 1102이다. 로그를 비워도 비웠다는 사실은 1102로 남는다. 4726은 계정 삭제, 4740은 계정 잠김, 4719는 감사 정책 변경이다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u01-c02-q1",
   "conceptId": "ep1-u01-c02",
   "type": "short",
   "stem": "/etc/shadow의 한 줄이 아래와 같다. 이 계정의 ① 비밀번호 최소 사용 기간과 ② 최대 사용 기간을 일 단위 숫자로 쓰시오.",
   "code": "hong:$6$salt$hash:20819:3:60:14:::",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "3",
     "3일"
    ],
    [
     "60",
     "60일"
    ]
   ],
   "explanation": "세 번째 필드는 마지막 변경일, 네 번째는 최소 사용 기간(3일), 다섯 번째는 최대 사용 기간(60일), 여섯 번째는 만료 전 경고 일수(14일)이다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u01-c02-q2",
   "conceptId": "ep1-u01-c02",
   "type": "short",
   "stem": "SetUID가 설정된 일반 파일을 모두 찾아 자세히 출력하려고 한다. 빈칸에 들어갈 ① 옵션과 ② 값을 앞의 - 기호까지 쓰시오.",
   "code": "find / -type f ( ① ) ( ② ) -exec ls -l {} \\;",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "-perm"
    ],
    [
     "-4000",
     "-04000",
     "-u=s",
     "-u+s",
     "/4000",
     "/u=s",
     "/u+s"
    ]
   ],
   "explanation": "`-perm -4000` 은 4000(SetUID) 비트가 켜진 파일을 다른 권한과 관계없이 모두 찾는다. 앞의 - 를 빼고 4000만 쓰면 권한이 정확히 4000인 파일만 찾으므로 점검에 쓸 수 없다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u01-c02-q3",
   "conceptId": "ep1-u01-c02",
   "type": "short",
   "stem": "임시 비밀번호를 발급한 hong 계정이 다음 로그인 때 비밀번호를 반드시 바꾸게 하려고, 마지막 변경일을 0으로 바꾸려고 한다. 빈칸에 들어갈 옵션을 앞의 - 기호까지 쓰시오.",
   "code": "chage ____ 0 hong",
   "answers": [
    [
     "-d",
     "--lastday"
    ]
   ],
   "explanation": "chage의 -d(--lastday)는 마지막 변경일을 정하며, 0이면 다음 로그인 때 비밀번호를 바꿔야 한다. 대문자 -M은 최대 사용 기간, 소문자 -m은 최소 사용 기간이므로 대소문자를 구별해야 한다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u01-c02-q4",
   "conceptId": "ep1-u01-c02",
   "type": "short",
   "stem": "umask가 027일 때 새로 만드는 ① 일반 파일과 ② 디렉터리의 권한을 세 자리 8진수로 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "640",
     "0640"
    ],
    [
     "750",
     "0750"
    ]
   ],
   "explanation": "파일은 666, 디렉터리는 777에서 umask에 켜진 비트를 끈다. 027은 그룹의 쓰기와 기타 사용자의 모든 권한을 끄므로 파일은 640, 디렉터리는 750이 된다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u01-c02-q5",
   "conceptId": "ep1-u01-c02",
   "type": "mc",
   "stem": "rsyslog 설정이 아래와 같을 때 옳은 설명은?",
   "code": "*.info;mail.none;authpriv.none    /var/log/messages\nauthpriv.*                        /var/log/secure",
   "choices": [
    "메일 관련 메시지는 info 이상이면 /var/log/messages에 기록된다",
    "인증 관련(authpriv) 메시지는 /var/log/secure에만 기록된다",
    "커널의 debug 메시지가 /var/log/messages에 기록된다",
    "cron의 err 메시지는 어느 파일에도 기록되지 않는다"
   ],
   "answer": 1,
   "explanation": "authpriv.none 때문에 인증 메시지는 messages에서 빠지고 secure에만 남는다. mail.none이 있어 메일 메시지도 messages에서 제외된다. debug는 info보다 낮은 수준이라 기록되지 않고, cron의 err는 info보다 심각하므로 messages에 기록된다.",
   "difficulty": 3
  },
  {
   "id": "ep1-u01-c02-q6",
   "conceptId": "ep1-u01-c02",
   "type": "short",
   "stem": "다음 로그 파일의 내용을 확인하는 명령을 각각 쓰시오.",
   "code": "/var/log/wtmp     → ( ① )\n/var/log/btmp     → ( ② )\n/var/log/lastlog  → ( ③ )",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "last",
     "last -f /var/log/wtmp"
    ],
    [
     "lastb",
     "last -f /var/log/btmp"
    ],
    [
     "lastlog"
    ]
   ],
   "explanation": "wtmp는 로그인·로그아웃 이력으로 last, btmp는 로그인 실패 기록으로 lastb, lastlog는 계정별 마지막 로그인 기록으로 lastlog 명령으로 본다. 세 파일은 이진 형식이라 텍스트 편집기로는 읽을 수 없다.",
   "difficulty": 1
  },
  {
   "id": "ep1-u01-c03-q1",
   "conceptId": "ep1-u01-c03",
   "type": "short",
   "stem": "보안 그룹과 네트워크 ACL을 비교한 표이다. ①~③에 들어갈 말을 쓰시오. (①, ②는 '저장' 또는 '비저장'으로 쓴다)",
   "code": "구분        보안 그룹        네트워크 ACL\n상태        상태 ( ① )       상태 ( ② )\n적용 단위   인스턴스         ( ③ )\n규칙        허용만           허용, 거부",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "저장",
     "상태저장",
     "stateful"
    ],
    [
     "비저장",
     "상태비저장",
     "stateless"
    ],
    [
     "서브넷",
     "subnet",
     "서브넷단위",
     "서브넷수준"
    ]
   ],
   "explanation": "보안 그룹은 연결 상태를 기억하는 상태 저장 방식이라 허용된 요청의 응답이 자동으로 통과한다. 네트워크 ACL은 서브넷 단위로 적용되는 상태 비저장 방식이라 응답 트래픽도 규칙으로 허용해야 한다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u01-c03-q2",
   "conceptId": "ep1-u01-c03",
   "type": "mc",
   "stem": "웹 서버에 적용된 인바운드 규칙이다. 가장 먼저 고쳐야 할 규칙은?",
   "code": "프로토콜  포트   소스\nTCP       443    0.0.0.0/0\nTCP       80     0.0.0.0/0\nTCP       22     0.0.0.0/0\nTCP       9100   10.0.0.0/16",
   "choices": [
    "HTTPS 443을 모든 곳에 연 규칙",
    "HTTP 80을 모든 곳에 연 규칙",
    "SSH 22를 모든 곳에 연 규칙",
    "모니터링 9100을 내부 대역에 연 규칙"
   ],
   "answer": 2,
   "explanation": "관리용 SSH 포트를 0.0.0.0/0에 열면 인터넷 전체에서 비밀번호 대입과 취약점 공격을 시도할 수 있다. 관리자 IP나 VPN·배스천 호스트로 소스를 좁혀야 한다. 공개 웹 서비스의 80·443은 열려 있는 것이 정상이고, 9100은 내부 대역으로 제한되어 있다.",
   "difficulty": 1
  },
  {
   "id": "ep1-u01-c03-q3",
   "conceptId": "ep1-u01-c03",
   "type": "short",
   "stem": "AWS에서 사설 IPv4 주소만 가진 프라이빗 서브넷의 서버가 보안 패치를 받으러 인터넷으로 나갈 수는 있지만, 인터넷에서 먼저 그 서버로 연결을 시작할 수는 없게 해 주는 VPC 구성요소를 쓰시오.",
   "answers": [
    [
     "NAT게이트웨이",
     "NATGateway",
     "NATGW",
     "NAT-GW",
     "나트게이트웨이",
     "네트워크주소변환게이트웨이"
    ]
   ],
   "explanation": "NAT 게이트웨이는 사설 주소를 변환해 밖으로 나가는 연결만 중계한다. 인터넷 게이트웨이는 공인 IP를 가진 자원과 인터넷 사이에서 양쪽 방향의 연결을 모두 허용한다는 점이 다르다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u01-c03-q4",
   "conceptId": "ep1-u01-c03",
   "type": "short",
   "stem": "AWS EC2에서 인스턴스 안에서만 조회할 수 있고 역할의 임시 자격 증명이 들어 있어 SSRF 공격의 표적이 되는 메타데이터 서비스의 ① IPv4 주소와, 세션 토큰을 먼저 발급받아야 조회할 수 있게 한 ② 서비스 버전의 이름을 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "169.254.169.254",
     "http://169.254.169.254"
    ],
    [
     "IMDSv2",
     "IMDS v2",
     "IMDS버전2",
     "IMDSversion2",
     "v2",
     "버전2",
     "InstanceMetadataServiceVersion2"
    ]
   ],
   "explanation": "인스턴스 메타데이터는 링크 로컬 주소 169.254.169.254에서 제공된다. IMDSv2는 PUT 요청으로 세션 토큰을 받은 뒤 그 토큰을 헤더에 넣어야 조회할 수 있어 단순한 SSRF로 자격 증명을 빼내기 어렵다.",
   "difficulty": 3
  },
  {
   "id": "ep1-u01-c03-q5",
   "conceptId": "ep1-u01-c03",
   "type": "mc",
   "stem": "가상머신과 컨테이너의 격리에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "컨테이너는 네임스페이스와 cgroups로 프로세스와 자원을 나눈다",
    "가상머신은 게스트마다 커널을 따로 가진다",
    "특권 모드로 실행한 컨테이너는 호스트까지 피해가 번질 위험이 크다",
    "컨테이너는 저마다 독립된 커널을 가지므로 가상머신보다 격리가 강하다"
   ],
   "answer": 3,
   "explanation": "컨테이너는 호스트의 커널을 함께 쓰므로 커널 취약점이 뚫리면 다른 컨테이너와 호스트까지 영향을 받을 수 있고, 일반적으로 가상머신보다 격리가 약하다. 커널을 따로 가지는 쪽은 가상머신이다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u02-c01-q1",
   "conceptId": "ep1-u02-c01",
   "type": "short",
   "stem": "웹 서버 앞에서 잡은 패킷이다. 이런 패킷이 초당 수만 개씩 이어지고 마지막 ACK는 오지 않는다. 공격의 이름을 쓰시오.",
   "code": "IP 203.0.113.11.40211 > 192.0.2.80.80: Flags [S], seq 1001, win 1024, length 0\nIP 203.0.113.97.51123 > 192.0.2.80.80: Flags [S], seq 7740, win 1024, length 0\nIP 198.51.100.4.33870 > 192.0.2.80.80: Flags [S], seq 5512, win 1024, length 0",
   "answers": [
    [
     "SYNFlooding",
     "SYN플러딩",
     "SYNFlood",
     "TCPSYNFlooding",
     "TCPSYNFlood",
     "SYNFlooding공격",
     "SYN플러딩공격",
     "SYN플러드",
     "TCPSYN플러딩",
     "신플러딩",
     "SYNFlood공격",
     "SYNFloodingAttack",
     "SYNFloodAttack"
    ]
   ],
   "explanation": "서로 다른 출발지에서 SYN만 계속 보내고 핸드셰이크를 끝내지 않아 서버의 연결 대기 큐(백로그)를 채우는 SYN Flooding이다. 서버에는 SYN_RECV 상태가 쌓인다. SYN 쿠키와 백로그 확대로 대응한다.",
   "difficulty": 1
  },
  {
   "id": "ep1-u02-c01-q2",
   "conceptId": "ep1-u02-c01",
   "type": "short",
   "stem": "다음 두 캡처가 나타내는 공격의 이름을 각각 쓰시오. (192.0.2.255는 그 네트워크의 브로드캐스트 주소이고, 198.51.100.9는 피해자의 주소이다)",
   "code": "( ① ) IP 192.0.2.80.139 > 192.0.2.80.139: Flags [S], seq 3868, length 0\n\n( ② ) IP 198.51.100.9 > 192.0.2.255: ICMP echo request, id 7, seq 1, length 64",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "Land",
     "Land공격",
     "LandAttack",
     "랜드",
     "랜드공격",
     "랜드어택"
    ],
    [
     "Smurf",
     "Smurf공격",
     "SmurfAttack",
     "스머프",
     "스머프공격",
     "스머프어택"
    ]
   ],
   "explanation": "①은 출발지와 목적지의 IP·포트가 같으므로 Land 공격이다. ②는 출발지를 피해자 주소로 위조해 브로드캐스트로 Echo Request를 보냈으므로, 네트워크의 호스트들이 피해자에게 한꺼번에 응답하는 Smurf 공격이다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u02-c01-q3",
   "conceptId": "ep1-u02-c01",
   "type": "short",
   "stem": "IP 헤더의 Fragment Offset 값이 185인 조각이 있다. 이 조각은 원래 데이터의 몇 바이트 위치에서 시작하는지 숫자로 쓰시오.",
   "answers": [
    [
     "1480",
     "1,480",
     "1480바이트",
     "1480byte",
     "1480bytes",
     "1,480바이트"
    ]
   ],
   "explanation": "Fragment Offset은 8바이트 단위로 적으므로 185 × 8 = 1,480바이트 위치다. MTU가 1,500인 이더넷에서 IP 헤더 20바이트를 뺀 1,480바이트씩 나눈 두 번째 조각에서 흔히 보는 값이다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u02-c01-q4",
   "conceptId": "ep1-u02-c01",
   "type": "short",
   "stem": "리눅스 서버를 대상으로 스캔했을 때 돌아오는 응답을 정리한 표이다. ①, ②에는 플래그 이름이나 '없음'을, ③에는 ICMP Type 번호를 쓰시오.",
   "code": "스캔        열린 포트      닫힌 포트\nSYN 스캔    ( ① )         RST+ACK\nFIN 스캔    ( ② )         RST+ACK\nUDP 스캔    없음/UDP 응답  ICMP Type ( ③ ), Code 3",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "SYN+ACK",
     "SYN/ACK",
     "SYN-ACK",
     "SYNACK",
     "SYN,ACK",
     "ACK+SYN",
     "ACK/SYN",
     "SYN&ACK",
     "[S.]"
    ],
    [
     "없음",
     "응답없음",
     "무응답",
     "none",
     "noresponse"
    ],
    [
     "3",
     "Type3",
     "3번"
    ]
   ],
   "explanation": "SYN 스캔에서 열린 포트는 SYN+ACK로 답한다. FIN 스캔에서 열린 포트는 아무 응답도 하지 않고 닫힌 포트만 RST를 보낸다. 닫힌 UDP 포트는 ICMP Type 3(Destination Unreachable) Code 3(Port Unreachable)으로 답한다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u02-c01-q5",
   "conceptId": "ep1-u02-c01",
   "type": "mc",
   "stem": "내부망의 한 PC에서 아래와 같은 패킷이 계속 잡힌다. 요청(Request)은 보이지 않는다. 가장 알맞은 판단은? (192.168.0.1은 게이트웨이이다)",
   "code": "ARP, Reply 192.168.0.1 is-at 00:0c:29:aa:bb:cc, length 46\nARP, Reply 192.168.0.23 is-at 00:0c:29:aa:bb:cc, length 46\nARP, Reply 192.168.0.1 is-at 00:0c:29:aa:bb:cc, length 46",
   "choices": [
    "게이트웨이가 정상적으로 주소를 알리고 있다",
    "ICMP 리다이렉트로 경로를 바꾸려는 공격이다",
    "DHCP 서버를 고갈시키려는 공격이다",
    "ARP 스푸핑으로 통신을 가로채려는 시도이다"
   ],
   "answer": 3,
   "explanation": "서로 다른 두 IP가 같은 MAC 주소를 쓴다고 요청 없이 반복해 알리고 있으므로, 게이트웨이와 PC 사이에 끼어들려는 ARP 스푸핑이다. arp -a로 같은 MAC이 겹치는지 확인하고, 정적 ARP 설정이나 스위치의 동적 ARP 검사(DAI)로 막는다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u02-c01-q6",
   "conceptId": "ep1-u02-c01",
   "type": "mc",
   "stem": "아래 캡처에 나타난 스캔의 종류와 21번 포트의 상태로 알맞은 것은? (대상은 리눅스 서버이고 중간에 패킷을 거르는 장비가 없다)",
   "code": "IP 192.0.2.5.41452 > 192.0.2.80.21: Flags [FPU], seq 2457, win 1024, urg 0, length 0\nIP 192.0.2.5.41452 > 192.0.2.80.81: Flags [FPU], seq 2457, win 1024, urg 0, length 0\nIP 192.0.2.80.81 > 192.0.2.5.41452: Flags [R.], seq 0, ack 2458, win 0, length 0",
   "choices": [
    "XMAS 스캔, 열려 있다",
    "XMAS 스캔, 닫혀 있다",
    "NULL 스캔, 열려 있다",
    "ACK 스캔, 닫혀 있다"
   ],
   "answer": 0,
   "explanation": "[FPU]는 FIN·PSH·URG를 함께 켠 XMAS 스캔이다. 81번은 RST+ACK를 보냈으므로 닫힌 포트이고, 21번은 응답이 없으므로 열린 포트로 본다. NULL 스캔은 플래그가 하나도 없어 [none]으로 표시된다.",
   "difficulty": 3
  },
  {
   "id": "ep1-u02-c02-q1",
   "conceptId": "ep1-u02-c02",
   "type": "short",
   "stem": "웹 서버가 응답하지 않는다. 트래픽은 평소 수준인데 ESTABLISHED 연결이 최대치까지 찼고, 한 연결의 패킷을 모아 보니 아래와 같이 헤더만 10초마다 한 줄씩 이어지고 빈 줄이 오지 않는다. 이 공격의 이름을 쓰시오.",
   "code": "GET / HTTP/1.1\nHost: www.example.com\nX-a: 1\n   (10초 뒤) X-a: 2\n   (10초 뒤) X-a: 3",
   "answers": [
    [
     "Slowloris",
     "슬로로리스",
     "SlowHTTPHeader",
     "SlowHTTPHeaderDoS",
     "SlowHeader",
     "슬로우로리스",
     "SlowHTTPHeader공격",
     "Slowloris공격",
     "SlowHTTPHeaderDoS공격",
     "슬로로리스공격",
     "SlowlorisAttack",
     "SlowHTTPHeaderAttack"
    ]
   ],
   "explanation": "HTTP 헤더는 빈 줄(CR LF CR LF)로 끝난다. 이를 보내지 않고 의미 없는 헤더를 조금씩 덧붙여 연결을 붙잡는 공격은 Slowloris(Slow HTTP Header DoS)다. 본문을 천천히 보내는 것은 Slow HTTP POST(RUDY)다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u02-c02-q2",
   "conceptId": "ep1-u02-c02",
   "type": "mc",
   "stem": "방화벽에 아래와 같은 UDP 패킷이 수많은 출발지에서 들어온다. 내부에서는 NTP 질의를 보낸 적이 없다. 공격 유형으로 알맞은 것은?",
   "code": "UDP 203.0.113.20:123  -> 192.0.2.80:80  len 468\nUDP 198.51.100.77:123 -> 192.0.2.80:80  len 468\nUDP 203.0.113.141:123 -> 192.0.2.80:80  len 468",
   "choices": [
    "NTP 서버를 겨냥한 SYN Flooding",
    "UDP 포트 스캔",
    "공개 NTP 서버를 반사체로 쓴 DRDoS",
    "DNS 캐시 포이즈닝"
   ],
   "answer": 2,
   "explanation": "요청하지 않은 응답이 출발지 포트 123에서 대량으로 들어오므로, 출발지를 피해자 주소로 위조해 공개 NTP 서버에 질의를 보낸 반사·증폭 공격이다. SYN Flooding은 TCP를 쓰고, 포트 스캔이라면 목적지 포트가 계속 바뀐다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u02-c02-q3",
   "conceptId": "ep1-u02-c02",
   "type": "short",
   "stem": "리눅스 서버에서 ① SYN 쿠키를 사용하고 ② 브로드캐스트로 온 ICMP Echo 요청을 무시하도록 설정한다. 빈칸에 들어갈 매개변수 이름(net.ipv4. 뒤의 부분)을 쓰시오.",
   "code": "sysctl -w net.ipv4.( ① )=1\nsysctl -w net.ipv4.( ② )=1",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "tcp_syncookies",
     "net.ipv4.tcp_syncookies"
    ],
    [
     "icmp_echo_ignore_broadcasts",
     "net.ipv4.icmp_echo_ignore_broadcasts"
    ]
   ],
   "explanation": "tcp_syncookies를 1로 두면 백로그가 넘칠 때 SYN 쿠키로 응답해 SYN Flooding을 견딘다. icmp_echo_ignore_broadcasts를 1로 두면 브로드캐스트 ping에 응답하지 않아 Smurf의 증폭에 쓰이지 않는다.",
   "difficulty": 3
  },
  {
   "id": "ep1-u02-c02-q4",
   "conceptId": "ep1-u02-c02",
   "type": "short",
   "stem": "Apache에서 요청 헤더와 본문을 받는 시간을 제한해 느린 HTTP 공격을 막으려고 한다. 빈칸에 들어갈 지시자를 쓰시오.",
   "code": "____ header=20-40,MinRate=500 body=20,MinRate=500",
   "answers": [
    [
     "RequestReadTimeout"
    ]
   ],
   "explanation": "mod_reqtimeout 모듈의 RequestReadTimeout은 헤더와 본문을 받는 시간을 제한하고, 넘으면 408로 응답한다. Timeout은 일반적인 입출력 대기 시간, KeepAliveTimeout은 한 연결에서 다음 요청을 기다리는 시간이다.",
   "difficulty": 3
  },
  {
   "id": "ep1-u02-c02-q5",
   "conceptId": "ep1-u02-c02",
   "type": "short",
   "stem": "DNS 증폭 공격에서 공격자가 60바이트의 질의를 보냈더니 반사체가 피해자에게 3,000바이트를 응답했다. 증폭률은 몇 배인지 숫자로 쓰시오.",
   "answers": [
    [
     "50",
     "50배",
     "50.0",
     "50x"
    ]
   ],
   "explanation": "증폭률은 응답 크기를 요청 크기로 나눈 값이므로 3,000 ÷ 60 = 50배다. 공격자는 적은 대역폭으로 피해자에게 50배의 트래픽을 보낼 수 있다.",
   "difficulty": 1
  },
  {
   "id": "ep1-u02-c02-q6",
   "conceptId": "ep1-u02-c02",
   "type": "mc",
   "stem": "DRDoS 피해를 줄이거나 반사체로 악용되지 않게 하는 대책으로 알맞지 않은 것은?",
   "choices": [
    "웹 서버의 KeepAliveTimeout 값을 크게 늘린다",
    "통신사 구간에서 출발지 IP가 위조된 패킷을 걸러 낸다",
    "NTP 서버의 monlist 기능을 끈다",
    "외부에 열 필요가 없는 Memcached의 UDP 포트를 막는다"
   ],
   "answer": 0,
   "explanation": "KeepAliveTimeout을 늘리면 유휴 연결을 더 오래 붙잡게 되어 오히려 연결 고갈에 약해지며, UDP 반사 공격과는 관계가 없다. 위조 출발지 차단(Ingress 필터링), monlist 비활성화, 불필요한 UDP 서비스 차단은 모두 DRDoS의 기본 대책이다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u02-c03-q1",
   "conceptId": "ep1-u02-c03",
   "type": "short",
   "stem": "TLS 1.2에서 RSA 키 교환으로 연결할 때의 메시지 순서이다. 빈칸에 들어갈 메시지 이름을 쓰시오.",
   "code": "C → S : ClientHello\nS → C : ( ① ), Certificate, ServerHelloDone\nC → S : ( ② ), ( ③ ), Finished\nS → C : ( ③ ), Finished",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "ServerHello",
     "서버헬로"
    ],
    [
     "ClientKeyExchange",
     "클라이언트키교환"
    ],
    [
     "ChangeCipherSpec",
     "CCS"
    ]
   ],
   "explanation": "서버는 ServerHello로 버전과 암호 스위트를 고른 뒤 인증서를 보낸다. 클라이언트는 ClientKeyExchange로 키 재료를 보내고, ChangeCipherSpec으로 암호화를 시작한다고 알린 다음 Finished를 보낸다.",
   "difficulty": 3
  },
  {
   "id": "ep1-u02-c03-q2",
   "conceptId": "ep1-u02-c03",
   "type": "short",
   "stem": "OpenSSL의 TLS 하트비트 확장에서 요청에 적힌 길이를 검사하지 않아, 서버 메모리의 개인키나 세션 정보가 새어 나갈 수 있던 취약점의 이름을 쓰시오.",
   "answers": [
    [
     "Heartbleed",
     "하트블리드",
     "HeartBleed취약점",
     "하트블리드취약점",
     "CVE-2014-0160"
    ]
   ],
   "explanation": "Heartbleed(CVE-2014-0160)는 하트비트 요청의 길이 값을 검증하지 않은 OpenSSL의 구현 오류다. 라이브러리를 패치한 뒤, 키가 이미 새어 나갔을 수 있으므로 인증서와 개인키도 다시 발급해야 한다.",
   "difficulty": 1
  },
  {
   "id": "ep1-u02-c03-q3",
   "conceptId": "ep1-u02-c03",
   "type": "short",
   "stem": "IPSec에 대한 설명이다. 빈칸에 들어갈 프로토콜의 약어를 쓰시오.",
   "code": "( ① ) : IP 프로토콜 51번. 무결성과 출처 인증을 제공하지만 암호화는 하지 않는다.\n( ② ) : IP 프로토콜 50번. 암호화로 기밀성까지 제공한다.\n( ③ ) : UDP 500번. 키 교환과 SA 협상을 맡는다.",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "AH",
     "AuthenticationHeader",
     "인증헤더"
    ],
    [
     "ESP",
     "EncapsulatingSecurityPayload",
     "캡슐화보안페이로드"
    ],
    [
     "IKE",
     "InternetKeyExchange",
     "IKEv2",
     "IKEv1",
     "인터넷키교환"
    ]
   ],
   "explanation": "AH는 무결성과 출처 인증만 제공하고 암호화는 하지 않는다. ESP는 암호화로 기밀성까지 제공한다. IKE는 UDP 500번으로 키 교환과 보안 연관(SA) 협상을 맡는다.",
   "difficulty": 1
  },
  {
   "id": "ep1-u02-c03-q4",
   "conceptId": "ep1-u02-c03",
   "type": "mc",
   "stem": "본사와 지사의 게이트웨이 사이에 VPN을 만들어, 통신하는 내부 호스트의 IP 주소까지 외부에서 볼 수 없게 하려고 한다. 알맞은 IPSec 구성은?",
   "choices": [
    "AH 전송 모드",
    "ESP 터널 모드",
    "AH 터널 모드",
    "ESP 전송 모드"
   ],
   "answer": 1,
   "explanation": "터널 모드는 원래 IP 패킷 전체를 감싸고 새 IP 헤더를 붙이며, ESP는 감싼 내용을 암호화하므로 내부 호스트의 주소가 숨는다. AH는 어느 모드든 암호화를 하지 않고, 전송 모드는 원래 IP 헤더를 그대로 드러낸다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u02-c03-q5",
   "conceptId": "ep1-u02-c03",
   "type": "short",
   "stem": "무선랜 보안 규격을 정리한 표이다. 빈칸에 들어갈 약어를 쓰시오.",
   "code": "규격    암호화 프로토콜    개인용 인증\nWPA     ( ① )             PSK\nWPA2    ( ② )             PSK\nWPA3    CCMP 등           ( ③ )",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "TKIP",
     "TemporalKeyIntegrityProtocol"
    ],
    [
     "CCMP",
     "AES-CCMP",
     "CCMP(AES)",
     "AES(CCMP)"
    ],
    [
     "SAE",
     "SimultaneousAuthenticationofEquals",
     "동등성동시인증",
     "WPA3-SAE"
    ]
   ],
   "explanation": "WPA는 RC4를 쓰면서 패킷마다 키를 바꾸는 TKIP, WPA2는 AES 기반의 CCMP를 쓴다. AES는 CCMP가 쓰는 암호 알고리즘의 이름이지 프로토콜 이름이 아니다. WPA3 개인용은 PSK 교환 대신 SAE로 인증해 오프라인 사전 공격을 막는다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u02-c03-q6",
   "conceptId": "ep1-u02-c03",
   "type": "mc",
   "stem": "회사 무선랜을 802.1X로 구성했다. 노트북, 무선 AP, RADIUS 서버의 역할을 차례대로 바르게 나타낸 것은?",
   "choices": [
    "인증자 → 요청자 → 인증 서버",
    "요청자 → 인증 서버 → 인증자",
    "요청자 → 인증자 → 인증 서버",
    "인증 서버 → 인증자 → 요청자"
   ],
   "answer": 2,
   "explanation": "접속하려는 단말이 요청자(Supplicant), 단말과 서버 사이에서 접속을 통제하는 AP가 인증자(Authenticator), 실제로 신원을 확인하는 RADIUS 서버가 인증 서버다. AP는 결과에 따라 포트를 열거나 막을 뿐 스스로 신원을 판단하지 않는다.",
   "difficulty": 1
  },
  {
   "id": "ep1-u03-c01-q1",
   "conceptId": "ep1-u03-c01",
   "type": "short",
   "stem": "FTP 서버가 수동 모드 요청에 아래와 같이 응답했다. 클라이언트가 데이터 연결을 맺을 서버의 포트 번호를 쓰시오.",
   "code": "227 Entering Passive Mode (192,0,2,10,200,13)",
   "answers": [
    [
     "51213",
     "51213번",
     "51,213",
     "TCP51213",
     "51213/tcp"
    ]
   ],
   "explanation": "마지막 두 수로 200 × 256 + 13 = 51,213번을 구한다. 앞의 네 수는 서버의 IP 주소 192.0.2.10이다. 수동 모드에서는 클라이언트가 이 포트로 먼저 연결한다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c01-q2",
   "conceptId": "ep1-u03-c01",
   "type": "short",
   "stem": "vsftpd에서 익명 로그인을 막고, 로컬 사용자가 자기 홈 디렉터리 위로 올라가지 못하게 가두려고 한다. 빈칸에 들어갈 항목 이름을 쓰시오.",
   "code": "# /etc/vsftpd.conf\n( ① )=NO\n( ② )=YES",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "anonymous_enable"
    ],
    [
     "chroot_local_user"
    ]
   ],
   "explanation": "anonymous_enable=NO는 익명 로그인을 막고, chroot_local_user=YES는 로컬 사용자를 로그인 뒤 홈 디렉터리에 가둔다. 예외 사용자는 chroot_list_enable과 목록 파일로 정한다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c01-q3",
   "conceptId": "ep1-u03-c01",
   "type": "mc",
   "stem": "xferlog의 한 줄이다. 옳은 해석은?",
   "code": "Fri Jan  1 11:20:10 2027 1 203.0.113.9 2048 /html/img/a.php b _ i r hong ftp 0 * c",
   "choices": [
    "익명 사용자가 파일을 내려받았다",
    "로컬 사용자 hong이 파일을 내려받았다",
    "로컬 사용자 hong이 파일을 올리다가 실패했다",
    "로컬 사용자 hong이 파일을 올렸고 전송이 끝났다"
   ],
   "answer": 3,
   "explanation": "방향 i는 서버로 들어온 것, 곧 올리기(업로드)이고, 접근 방식 r은 로컬 사용자, 맨 끝의 c는 전송 완료를 뜻한다. 웹 폴더에 php 파일이 올라왔으므로 웹셸인지 확인해야 한다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c01-q4",
   "conceptId": "ep1-u03-c01",
   "type": "short",
   "stem": "Sendmail의 /etc/mail/access에서 spam.example의 메일은 거부하면서 오류를 돌려주고, 사내 대역 192.168.10의 메일은 중계를 허용하려고 한다. ①, ②에 들어갈 값과, 텍스트 파일을 DB로 바꾸는 ③ 명령의 이름을 쓰시오.",
   "code": "spam.example     ( ① )\n192.168.10       ( ② )\n\n# ( ③ ) hash /etc/mail/access < /etc/mail/access",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "REJECT"
    ],
    [
     "RELAY"
    ],
    [
     "makemap"
    ]
   ],
   "explanation": "REJECT는 거부 메시지를 돌려주고, RELAY는 그 대역의 메일 중계를 허용한다. 알리지 않고 버리려면 DISCARD를 쓴다. 고친 뒤 makemap으로 access.db를 다시 만들어야 적용된다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c01-q5",
   "conceptId": "ep1-u03-c01",
   "type": "short",
   "stem": "다음 DNS 레코드에 대한 설명의 빈칸을 쓰시오. ①은 허용 목록에 없는 서버가 보낸 메일의 SPF 판정 결과(영문 또는 한글)이고, ②는 DMARC 검증에 실패한 메일을 받지 말고 거부하라고 요청할 때 p= 에 넣는 값이다.",
   "code": "example.com.         TXT  \"v=spf1 ip4:203.0.113.0/24 ~all\"     → ( ① )\n_dmarc.example.com.  TXT  \"v=DMARC1; p=( ② ); rua=mailto:dmarc@example.com\"",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "SoftFail",
     "소프트실패",
     "소프트페일",
     "약한실패",
     "소프트fail",
     "Soft-Fail"
    ],
    [
     "reject",
     "p=reject"
    ]
   ],
   "explanation": "~all은 허용 목록에 없는 서버를 소프트 실패로 판정하라는 뜻이고, 더 강한 -all은 실패다. DMARC의 정책값은 none(관찰), quarantine(격리), reject(거부) 세 가지다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c01-q6",
   "conceptId": "ep1-u03-c01",
   "type": "mc",
   "stem": "PGP와 S/MIME에 대한 설명으로 옳은 것은?",
   "choices": [
    "PGP는 인증기관이 발급한 X.509 인증서가 있어야만 쓸 수 있다",
    "S/MIME은 공개키의 신뢰를 인증기관의 X.509 인증서에 둔다",
    "두 방식 모두 본문 전체를 수신자의 공개키로 직접 암호화한다",
    "S/MIME은 서명을 수신자의 공개키로 만든다"
   ],
   "answer": 1,
   "explanation": "S/MIME은 CA가 발급한 X.509 인증서로, PGP는 사용자끼리 보증하는 신뢰의 망으로 공개키를 믿는다. 본문은 두 방식 모두 대칭키로 암호화하고 그 대칭키만 수신자의 공개키로 암호화한다. 서명은 송신자의 개인키로 만든다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c02-q1",
   "conceptId": "ep1-u03-c02",
   "type": "short",
   "stem": "①에는 파일 목록이 보이는 디렉터리 리스팅을 막는 옵션을, ②에는 심볼릭 링크를 따라가지 않게 하는 옵션을 쓰시오.",
   "code": "<Directory \"/var/www/html\">\n    Options -( ① ) -( ② )\n</Directory>",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "Indexes",
     "-Indexes"
    ],
    [
     "FollowSymLinks",
     "-FollowSymLinks"
    ]
   ],
   "explanation": "Options -Indexes는 첫 화면 파일이 없을 때 파일 목록이 보이는 것을 막고, -FollowSymLinks는 링크를 통해 웹 폴더 밖의 파일이 보이는 것을 막는다. 앞의 - 는 해당 기능을 뺀다는 뜻이다.",
   "difficulty": 1
  },
  {
   "id": "ep1-u03-c02-q2",
   "conceptId": "ep1-u03-c02",
   "type": "short",
   "stem": "Apache가 응답 헤더에 버전과 운영체제 정보를 내보내지 않고 `Server: Apache` 로만 표시하게 하려고 한다. 빈칸에 들어갈 지시자를 쓰시오.",
   "code": "____ Prod",
   "answers": [
    [
     "ServerTokens"
    ]
   ],
   "explanation": "ServerTokens는 Server 응답 헤더에 담을 정보의 양을 정하며, Prod(ProductOnly)가 가장 적다. 오류 화면 아래쪽의 서버 정보를 없애는 것은 ServerSignature Off이다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c02-q3",
   "conceptId": "ep1-u03-c02",
   "type": "short",
   "stem": "GET과 POST를 제외한 모든 메서드를 거부하려고 한다. 빈칸에 들어갈 지시자를 쓰시오. (Apache 2.4)",
   "code": "<____ GET POST>\n    Require all denied\n</____>",
   "answers": [
    [
     "LimitExcept",
     "<LimitExcept>",
     "<LimitExcept"
    ]
   ],
   "explanation": "LimitExcept는 적은 메서드를 제외한 나머지에 안쪽 규칙을 적용한다. 그래서 PUT, DELETE 등은 403으로 거부된다. Limit을 쓰면 반대로 적은 메서드에만 규칙이 적용된다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c02-q4",
   "conceptId": "ep1-u03-c02",
   "type": "mc",
   "stem": "access_log에서 찾은 기록이다. 공격 종류와 판단으로 가장 알맞은 것은? (평소 이 페이지의 응답 크기는 약 2,100바이트이다)",
   "code": "203.0.113.9 - - [01/Jan/2027:02:14:55 +0900]\n\"GET /view.php?id=7%27%20union%20select%20... HTTP/1.1\" 200 48211",
   "choices": [
    "SQL 삽입이며, 데이터가 새어 나갔을 수 있다",
    "XSS이며, 상태 코드로 보아 서버가 막았다",
    "경로 조작이며, 파일이 없어 실패했다",
    "웹셸 접근이며, 권한이 없어 실패했다"
   ],
   "answer": 0,
   "explanation": "%27은 작은따옴표이고 union select가 있으므로 SQL 삽입이다. 상태 코드 200에 응답 크기가 평소의 20배가 넘으므로 조회 결과가 함께 출력되었을 가능성을 조사해야 한다. 막혔다면 보통 403 같은 코드가 남는다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c02-q5",
   "conceptId": "ep1-u03-c02",
   "type": "short",
   "stem": "다음 로그에서 공격자가 시도한 공격의 이름을 쓰시오.",
   "code": "198.51.100.4 - - [01/Jan/2027:03:20:11 +0900]\n\"GET /download.php?file=..%2f..%2f..%2fetc%2fpasswd HTTP/1.1\" 200 1735",
   "answers": [
    [
     "경로조작",
     "디렉터리트래버설",
     "디렉토리트래버설",
     "디렉터리트래버셜",
     "디렉토리트래버셜",
     "디렉터리트레버설",
     "디렉토리트레버설",
     "디렉토리트레버셜",
     "디렉터리트레버셜",
     "경로순회",
     "경로탐색",
     "PathTraversal",
     "DirectoryTraversal",
     "경로조작공격",
     "파일경로조작",
     "디렉터리접근공격",
     "디렉토리접근공격",
     "경로조작및자원삽입",
     "파일다운로드",
     "디렉터리이동공격",
     "디렉토리이동공격",
     "파일다운로드취약점",
     "경로추적",
     "디렉터리순회",
     "디렉토리순회",
     "디렉터리탐색",
     "디렉토리탐색",
     "디렉터리접근",
     "디렉토리접근",
     "디렉터리트래버설공격",
     "디렉토리트래버설공격",
     "경로순회공격",
     "경로탐색공격",
     "DirectoryTraversalAttack",
     "PathTraversalAttack",
     "경로조작(PathTraversal)"
    ]
   ],
   "explanation": "`..%2f` 는 `../` 를 URL 인코딩한 것으로, 상위 디렉터리로 거슬러 올라가 웹 폴더 밖의 /etc/passwd를 읽으려는 경로 조작(디렉터리 트래버설)이다. 입력에서 경로 문자를 걸러 내고 허용된 파일 이름만 쓰게 해 막는다.",
   "difficulty": 1
  },
  {
   "id": "ep1-u03-c02-q6",
   "conceptId": "ep1-u03-c02",
   "type": "mc",
   "stem": "세션 쿠키에 `Set-Cookie: SID=ab12; Secure; HttpOnly; SameSite=Strict` 를 적용했다. 속성과 효과의 연결이 옳은 것은?",
   "choices": [
    "Secure - 자바스크립트로 쿠키를 읽지 못하게 한다",
    "HttpOnly - HTTPS 연결에서만 쿠키를 보낸다",
    "SameSite=Strict - 다른 사이트발 요청에 쿠키를 붙이지 않는다",
    "HttpOnly - 쿠키 값을 암호화해 저장한다"
   ],
   "answer": 2,
   "explanation": "SameSite=Strict는 다른 사이트에서 시작된 요청에 쿠키를 붙이지 않아 CSRF를 줄인다. HTTPS에서만 보내는 것은 Secure, 스크립트 접근을 막는 것은 HttpOnly다. 쿠키 값을 암호화하는 속성은 없다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c03-q1",
   "conceptId": "ep1-u03-c03",
   "type": "short",
   "stem": "로그인한 사용자가 `GET /api/orders/1024` 의 번호를 1025로 바꾸자 다른 사람의 주문 내역이 조회되었다. OWASP API Security Top 10(2023)에서 해당하는 항목의 약어 또는 이름을 쓰시오.",
   "answers": [
    [
     "BOLA",
     "BrokenObjectLevelAuthorization",
     "객체수준권한취약",
     "객체수준인가취약",
     "객체수준권한부여취약",
     "객체수준권한부여취약점",
     "객체수준인가취약점",
     "취약한객체수준권한",
     "취약한객체수준인가",
     "취약한객체수준권한부여",
     "손상된객체수준권한부여",
     "손상된객체수준인가",
     "객체수준권한취약점",
     "객체수준권한취약(BOLA)",
     "API1",
     "API1:2023",
     "취약한객체수준권한부여(BOLA)",
     "깨진객체수준권한부여",
     "깨진객체수준인가",
     "BrokenObjectLevelAuthorization(BOLA)",
     "BOLA(BrokenObjectLevelAuthorization)"
    ]
   ],
   "explanation": "요청한 객체가 그 사용자의 것인지 서버가 확인하지 않아 생기는 객체 수준 권한 취약(BOLA)이다. 요청마다 객체의 소유자를 확인해야 한다. 관리자 기능 자체를 호출한 경우라면 기능 수준 권한 취약(BFLA)이다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c03-q2",
   "conceptId": "ep1-u03-c03",
   "type": "short",
   "stem": "JWT는 세 부분을 점(.)으로 이어 만든다. 빈칸에 들어갈 두 부분의 이름을 쓰시오.",
   "code": "헤더(Header) . ( ① ) . ( ② )",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "페이로드",
     "payload",
     "내용",
     "본문",
     "클레임",
     "claims",
     "클레임셋"
    ],
    [
     "서명",
     "signature",
     "시그니처",
     "전자서명"
    ]
   ],
   "explanation": "JWT는 헤더, 페이로드, 서명 순서다. 헤더에는 서명 알고리즘, 페이로드에는 사용자와 만료 시각 같은 주장(클레임)이 들어간다. 서명은 앞의 두 부분이 바뀌지 않았음을 확인하는 데 쓴다.",
   "difficulty": 1
  },
  {
   "id": "ep1-u03-c03-q3",
   "conceptId": "ep1-u03-c03",
   "type": "mc",
   "stem": "서버가 JWT를 검증하는 코드를 점검했다. 가장 먼저 고쳐야 할 문제는?",
   "choices": [
    "exp 클레임이 지난 토큰을 거부한다",
    "서버가 받아들일 알고리즘을 RS256 하나로 고정했다",
    "aud 값이 자기 서비스인지 확인한다",
    "토큰 헤더의 alg 값을 그대로 따라 검증 방법을 고른다"
   ],
   "answer": 3,
   "explanation": "헤더는 공격자가 바꿀 수 있으므로 alg를 그대로 따르면 none으로 바꿔 서명 검증을 건너뛰거나 다른 알고리즘으로 속일 수 있다. 허용 알고리즘은 서버가 정해 두어야 한다. 만료, 대상 확인과 알고리즘 고정은 모두 올바른 검증이다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c03-q4",
   "conceptId": "ep1-u03-c03",
   "type": "short",
   "stem": "한 사용자가 짧은 시간에 API를 지나치게 많이 호출하면 서버가 거부하도록 했다. ① 이런 대책의 이름과 ② 이때 돌려주는 HTTP 상태 코드(Too Many Requests)를 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "속도제한",
     "RateLimiting",
     "RateLimit",
     "레이트리미팅",
     "레이트리밋",
     "요청속도제한",
     "호출속도제한",
     "호출량제한",
     "호출횟수제한",
     "요청횟수제한",
     "요청량제한",
     "Throttling",
     "스로틀링",
     "쓰로틀링",
     "처리율제한",
     "사용량제한",
     "API호출제한",
     "호출제한",
     "요청제한",
     "API속도제한"
    ],
    [
     "429"
    ]
   ],
   "explanation": "속도 제한(Rate Limiting)은 사용자나 IP마다 일정 시간 안의 호출 수를 제한해 '자원 소비 제한 없음'과 무차별 대입에 대응한다. 한도를 넘은 요청에는 429 Too Many Requests로 응답한다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c03-q5",
   "conceptId": "ep1-u03-c03",
   "type": "mc",
   "stem": "회원 정보 수정 API에 보낸 본문이다. 서버가 `role` 값까지 그대로 저장해 일반 회원이 관리자가 되었다. OWASP API Security Top 10(2023)의 어느 항목에 해당하는가?",
   "code": "PATCH /api/members/me\n{ \"nickname\": \"kim\", \"role\": \"admin\" }",
   "choices": [
    "객체 속성 수준 권한 취약(BOPLA)",
    "서버 측 요청 위조(SSRF)",
    "부적절한 인벤토리 관리",
    "외부 API의 안전하지 않은 사용"
   ],
   "answer": 0,
   "explanation": "자기 객체이지만 바꿔서는 안 될 속성(role)까지 바꿀 수 있었으므로 객체 속성 수준 권한 취약이다. 2019년판의 대량 할당(Mass Assignment)이 이 항목으로 합쳐졌다. 수정할 수 있는 필드만 허용 목록으로 받으면 막을 수 있다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c03-q6",
   "conceptId": "ep1-u03-c03",
   "type": "short",
   "stem": "사용자가 자기 비밀번호를 외부 앱에 알려 주지 않고도, 그 앱이 자신의 자원에 제한된 범위로 접근하도록 권한을 위임하는 표준 인가 프레임워크의 이름을 쓰시오.",
   "answers": [
    [
     "OAuth",
     "OAuth2.0",
     "OAuth2",
     "오어스",
     "오어스2.0",
     "오스",
     "OAuth2.1",
     "오스2.0"
    ]
   ],
   "explanation": "OAuth 2.0은 사용자의 동의를 받아 인가 서버가 액세스 토큰을 발급하고, 앱은 그 토큰으로 허용된 범위(scope)의 자원에만 접근한다. JWT는 토큰의 형식이고 API 키는 호출한 프로그램을 구별하는 문자열이라 위임 절차가 없다.",
   "difficulty": 1
  },
  {
   "id": "ep1-u03-c04-q1",
   "conceptId": "ep1-u03-c04",
   "type": "short",
   "stem": "BIND의 named.conf에서 보조 DNS 서버 192.0.2.53에게만 존 전송을 허용하려고 한다. 빈칸에 들어갈 항목을 쓰시오.",
   "code": "options {\n    ____ { 192.0.2.53; };\n};",
   "answers": [
    [
     "allow-transfer"
    ]
   ],
   "explanation": "allow-transfer는 존 전송을 받아 갈 수 있는 서버를 정한다. 아무에게나 허용하면 존에 등록된 내부 서버 이름과 IP 목록이 한꺼번에 노출된다. 질의 대상을 정하는 항목은 allow-query이다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c04-q2",
   "conceptId": "ep1-u03-c04",
   "type": "short",
   "stem": "외부 PC에서 자기 회사 DNS 서버 ns1.example.com이 존 전송을 막고 있는지 점검하려고 한다. 빈칸에 들어갈 질의 유형을 쓰시오.",
   "code": "dig @ns1.example.com example.com ____",
   "answers": [
    [
     "axfr"
    ]
   ],
   "explanation": "AXFR은 존 전체를 요청하는 질의 유형이다. 레코드 목록이 그대로 나오면 취약이고, Transfer failed가 나오면 차단된 것이다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c04-q3",
   "conceptId": "ep1-u03-c04",
   "type": "mc",
   "stem": "외부에 공개한 권한(Authoritative) DNS 서버가 아무에게나 재귀 질의를 처리해 주어 DNS 증폭 공격의 반사체로 악용되었다. 가장 직접적인 조치는?",
   "choices": [
    "version 항목에 가짜 문자열을 적는다",
    "allow-transfer에 any를 적는다",
    "recursion을 no로 바꾼다",
    "TCP 53번 포트를 방화벽에서 막는다"
   ],
   "answer": 2,
   "explanation": "권한 DNS 서버는 자기 존의 질의에만 답하면 되므로 recursion no로 재귀 질의를 끈다. 내부용 캐시 서버라면 allow-recursion으로 내부망만 허용한다. 버전 숨기기는 정보 노출 대책이고, 증폭 공격은 UDP를 쓰므로 TCP 차단으로는 막지 못한다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c04-q4",
   "conceptId": "ep1-u03-c04",
   "type": "short",
   "stem": "'app'@'10.0.0.5' 계정에 잘못 준 INSERT 권한을 거두려고 한다. 빈칸에 들어갈 SQL 예약어를 쓰시오.",
   "code": "( ① ) INSERT ON shop.* ( ② ) 'app'@'10.0.0.5';",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "REVOKE"
    ],
    [
     "FROM"
    ]
   ],
   "explanation": "권한을 거두는 명령은 REVOKE 권한 ON 대상 FROM 사용자이다. 권한을 줄 때는 GRANT 권한 ON 대상 TO 사용자로 쓴다.",
   "difficulty": 1
  },
  {
   "id": "ep1-u03-c04-q5",
   "conceptId": "ep1-u03-c04",
   "type": "short",
   "stem": "다음 설명에 해당하는 DB 보안 위협의 이름을 각각 쓰시오.",
   "code": "( ① ) 부서별로 흩어진 낮은 등급의 정보를 모아 회사 전체의 비밀 계획을 알아냈다.\n( ② ) 공개된 평균 급여 통계만 보고 특정 직원의 급여를 미루어 알아냈다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "집성",
     "집합성",
     "어그리게이션",
     "aggregation",
     "집합",
     "데이터집성",
     "집성공격",
     "애그리게이션"
    ],
    [
     "추론",
     "인퍼런스",
     "inference",
     "데이터추론",
     "추론공격"
    ]
   ],
   "explanation": "낮은 등급의 정보를 모아 높은 등급의 정보를 얻으면 집성(Aggregation), 접근이 허용된 일반 데이터로 비밀 정보를 미루어 알아내면 추론(Inference)이다. 추론은 같은 키의 데이터를 등급별로 다르게 보여 주는 다중 인스턴스화 등으로 막는다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c05-q1",
   "conceptId": "ep1-u03-c05",
   "type": "short",
   "stem": "블록 암호를 정리한 표이다. 빈칸에 들어갈 숫자나 이름을 쓰시오.",
   "code": "이름      블록(비트)   키(비트)\nAES       ( ① )        128 / 192 / 256\nDES       64           ( ② )\n( ③ )     64           128          국내에서 개발한 저전력·경량 블록 암호",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "128",
     "128비트",
     "128bit"
    ],
    [
     "56",
     "56비트",
     "56bit"
    ],
    [
     "HIGHT",
     "하이트"
    ]
   ],
   "explanation": "AES의 블록 크기는 키 길이와 관계없이 128비트다. DES의 실제 키 길이는 56비트라 전수조사에 약하다. HIGHT는 저전력 환경을 위해 국내에서 개발한 64비트 블록 암호로 키는 128비트다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c05-q2",
   "conceptId": "ep1-u03-c05",
   "type": "short",
   "stem": "디피-헬만 키 교환에서 p=17, g=3이고 A의 비밀값이 4, B의 비밀값이 7이다. ① A가 보내는 공개값과 ② 두 사람이 공유하는 키를 숫자로 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "13"
    ],
    [
     "4"
    ]
   ],
   "explanation": "A의 공개값은 3^4 mod 17 = 81 mod 17 = 13이다. B의 공개값은 3^7 mod 17 = 2187 mod 17 = 11이고, 공유키는 11^4 mod 17 = 14641 mod 17 = 4이다. B가 계산하는 13^7 mod 17도 4로 같다.",
   "difficulty": 3
  },
  {
   "id": "ep1-u03-c05-q3",
   "conceptId": "ep1-u03-c05",
   "type": "mc",
   "stem": "갑이 을에게 전자서명과 전자봉투를 함께 적용해 계약서를 보낸다. 쓰는 키가 바르게 짝지어진 것은?",
   "choices": [
    "서명 생성 - 을의 공개키, 대칭키 암호화 - 갑의 개인키",
    "서명 생성 - 갑의 개인키, 대칭키 암호화 - 을의 공개키",
    "서명 생성 - 갑의 공개키, 대칭키 암호화 - 을의 개인키",
    "서명 생성 - 을의 개인키, 대칭키 암호화 - 갑의 공개키"
   ],
   "answer": 1,
   "explanation": "서명은 갑만 가진 갑의 개인키로 만들어야 부인방지가 된다. 계약서를 암호화한 대칭키는 을만 풀 수 있도록 을의 공개키로 암호화한다. 을은 자기 개인키로 대칭키를 꺼내고 갑의 공개키로 서명을 검증한다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c05-q4",
   "conceptId": "ep1-u03-c05",
   "type": "short",
   "stem": "PKI와 커버로스에 대한 설명이다. 빈칸에 들어갈 약어를 쓰시오.",
   "code": "( ① ) : 인증서의 유효 여부를 온라인으로 바로 묻고 응답받는 프로토콜\n( ② ) : 인증기관이 주기적으로 발표하는 폐지된 인증서의 목록\n( ③ ) : 커버로스의 인증 서버(AS)가 사용자에게 발급하며 TGS에 제시하는 티켓",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "OCSP",
     "OnlineCertificateStatusProtocol",
     "온라인인증서상태프로토콜"
    ],
    [
     "CRL",
     "CertificateRevocationList",
     "인증서폐지목록",
     "인증서폐기목록",
     "인증서취소목록",
     "인증서효력정지및폐지목록"
    ],
    [
     "TGT",
     "TicketGrantingTicket",
     "Ticket-GrantingTicket",
     "티켓승인티켓",
     "티켓부여티켓"
    ]
   ],
   "explanation": "OCSP는 인증서 상태를 온라인으로 묻는 프로토콜이고 CRL은 주기적으로 발표되는 폐지 목록이다. 커버로스에서 인증 서버(AS)가 주는 TGT로 티켓 발급 서버(TGS)에게 서비스 티켓을 받는다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u03-c05-q5",
   "conceptId": "ep1-u03-c05",
   "type": "short",
   "stem": "같은 평문 블록이 항상 같은 암호문 블록으로 바뀌어 원본의 무늬가 드러날 수 있으므로 사용을 피해야 하는 블록 암호 운영 모드의 약어를 쓰시오.",
   "answers": [
    [
     "ECB",
     "ECB모드",
     "ElectronicCodebook",
     "ElectronicCodebookMode",
     "전자코드북",
     "전자코드북모드",
     "ElectronicCodeBook"
    ]
   ],
   "explanation": "ECB는 블록마다 따로 암호화하므로 같은 평문 블록은 같은 암호문이 된다. CBC는 앞 암호문과 XOR하고 CTR은 카운터를 쓰므로 같은 평문이라도 다른 암호문이 나온다.",
   "difficulty": 1
  },
  {
   "id": "ep1-u03-c05-q6",
   "conceptId": "ep1-u03-c05",
   "type": "mc",
   "stem": "사용자의 보안 등급보다 높은 문서는 읽지 못하고, 낮은 등급의 문서에는 쓰지 못하게 해 기밀성을 지키는 접근통제 모델은?",
   "choices": [
    "비바(Biba) 모델",
    "역할 기반 접근통제(RBAC)",
    "임의적 접근통제(DAC)",
    "벨-라파둘라(BLP) 모델"
   ],
   "answer": 3,
   "explanation": "위로 읽기 금지(No Read Up)와 아래로 쓰기 금지(No Write Down)는 기밀성을 위한 벨-라파둘라 모델이다. 비바 모델은 무결성을 위해 방향이 반대다. RBAC은 역할, DAC은 소유자의 결정에 따라 권한을 준다.",
   "difficulty": 1
  }
 ]
}
);
