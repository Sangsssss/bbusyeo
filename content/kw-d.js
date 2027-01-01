window.BB_CONTENT.push(
{
 "file": "kw-d",
 "concepts": [
  {
   "id": "kp2-u01-c05",
   "summary": "IIS 관리자에서 FTP 사이트를 만들 때 넣는 이름·경로·바인딩·SSL·인증·권한 값과, 고급 설정의 연결 제한을 다룬다. 지시문의 말을 어느 칸의 어떤 값으로 옮기는지가 핵심이다.",
   "body": "## FTP 사이트 추가 마법사\nIIS(인터넷 정보 서비스) 관리자에서 사이트를 마우스 오른쪽 단추로 눌러 **FTP 사이트 추가**를 고른다. 세 화면에 차례로 값을 넣는다.\n\n| 화면 | 넣는 값 |\n|---|---|\n| 사이트 정보 | FTP 사이트 이름, 실제 경로(콘텐츠 폴더) |\n| 바인딩 및 SSL 설정 | IP 주소, 포트(기본 21), 가상 호스트 이름, SSL 옵션 |\n| 인증 및 권한 부여 | 인증(익명·기본), 액세스 허용 대상, 사용 권한(읽기·쓰기) |\n\n## SSL 옵션\n| 옵션 | 뜻 |\n|---|---|\n| SSL 사용 안 함 | SSL을 쓰지 않는다 |\n| SSL 허용 | 클라이언트가 원하면 SSL로 접속한다 |\n| SSL 필요 | 항상 SSL로만 접속한다 |\n\nSSL 허용이나 SSL 필요를 고르면 인증서도 지정한다. 처음부터 SSL로 연결하는 암시적(Implicit) FTPS는 포트 **990**을 쓴다.\n\n## 인증과 권한 부여\n- **익명 인증**: 계정 없이 누구나 접속한다. 공개 자료실이면 대상은 '익명 사용자', 권한은 읽기로 둔다.\n- **기본 인증**: Windows 계정의 이름과 암호로 접속한다. 대상은 '지정된 사용자'로 고르고 계정 이름을 적는다.\n- **읽기**는 내려받기, **쓰기**는 올리기에 필요하다.\n\n## 고급 설정의 연결 항목\n| 항목 | 뜻 | 기본값 |\n|---|---|---|\n| 최대 연결 수 | 동시에 접속할 수 있는 수 | 사실상 제한 없음 |\n| 제어 채널 시간 제한 | 명령이 없을 때 세션을 끊는 시간 | 120초 |\n| 데이터 채널 시간 제한 | 전송이 없을 때 데이터 채널만 끊는 시간 | 30초 |\n| 소켓 풀링 사용 안 함 | True면 IP가 다른 사이트끼리 소켓을 함께 쓰지 않는다 | False |\n\n> 시간 제한 칸의 단위는 **초**이다. 지시문이 '3분'이면 180을 넣는다.\n\n## 나머지 기능\n- **FTP 메시지**: 배너(접속 직후), 시작(로그인 뒤), 종료(끊을 때), 최대 연결 수 초과 때의 메시지를 적는다.\n- **FTP 방화벽 지원**: 수동(Passive) 모드 데이터 채널의 포트 범위와 방화벽의 외부 IP 주소를 적는다. 포트 범위는 서버 전체에 적용되며 `5000-6000`처럼 쓴다.\n- **FTP IP 주소 및 도메인 제한**: 허용 항목이나 거부 항목에 주소 하나 또는 네트워크 주소와 마스크를 적는다.\n\n예: '210.100.20.64/26 대역만 허용'이면 허용 항목에 주소 `210.100.20.64`, 마스크 `255.255.255.192`를 넣고, 목록에 없는 클라이언트의 액세스는 거부로 둔다.\n\n> 판마다 메뉴 위치가 다를 수 있으므로 항목 이름과 값을 기준으로 익힌다. 지시문에 없는 항목은 기본값 그대로 둔다.",
   "keyPoints": [
    "FTP의 기본 포트는 21, 암시적 FTPS는 990이다.",
    "SSL 허용은 선택, SSL 필요는 강제이다.",
    "읽기는 내려받기, 쓰기는 올리기에 필요한 권한이다.",
    "제어·데이터 채널 시간 제한의 단위는 초이다.",
    "수동 모드의 데이터 포트 범위는 FTP 방화벽 지원에서 정한다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn: FTP Site-level Settings <ftpServer>",
     "url": "https://learn.microsoft.com/en-us/iis/configuration/system.applicationhost/sites/site/ftpserver/"
    },
    {
     "title": "Microsoft Learn: FTP Connections <connections>",
     "url": "https://learn.microsoft.com/en-us/iis/configuration/system.applicationhost/sites/site/ftpserver/connections"
    },
    {
     "title": "Microsoft Learn: FTP Firewall Support",
     "url": "https://learn.microsoft.com/en-us/iis/configuration/system.ftpserver/firewallsupport"
    }
   ]
  },
  {
   "id": "kp2-u02-c01",
   "summary": "로컬 보안 정책(secpol.msc)의 암호 정책·계정 잠금 정책·감사 정책·보안 옵션과 로컬 사용자 만들기 항목을 다룬다. 지시문에 맞는 정책 이름과 값을 고르는 것이 핵심이다.",
   "body": "## 로컬 보안 정책의 구조\n실행 창에서 `secpol.msc`로 연다. 로컬 사용자와 그룹은 `lusrmgr.msc`로 관리한다.\n\n| 큰 갈래 | 하위 항목 |\n|---|---|\n| 계정 정책 | 암호 정책, 계정 잠금 정책 |\n| 로컬 정책 | 감사 정책, 사용자 권한 할당, 보안 옵션 |\n\n## 암호 정책\n| 정책 | 정하는 것 | 값 |\n|---|---|---|\n| 암호는 복잡성을 만족해야 함 | 복잡한 암호 강제 | 사용 / 사용 안 함 |\n| 최소 암호 길이 | 최소 글자 수 | 0~14 (0은 암호 없이도 허용) |\n| 최대 암호 사용 기간 | 이 날수가 지나면 바꿔야 함 | 0~999일 (0은 만료 없음) |\n| 최소 암호 사용 기간 | 이 날수가 지나야 바꿀 수 있음 | 0~998일 (0은 바로 변경 가능) |\n| 최근 암호 기억 | 다시 쓸 수 없는 예전 암호의 수 | 0~24개 |\n\n복잡성 조건은 여섯 자 이상이고, **영문 대문자·소문자·숫자·특수 문자 가운데 세 가지 이상**을 섞으며, 계정 이름을 넣지 않는 것이다. 예를 들어 `Server2027`은 대문자·소문자·숫자로 세 가지를 채운다.\n\n## 계정 잠금 정책\n| 정책 | 뜻 | 0의 의미 |\n|---|---|---|\n| 계정 잠금 임계값 | 몇 번 틀리면 잠글지 (0~999) | 잠그지 않는다 |\n| 계정 잠금 기간 | 몇 분 동안 잠글지 (0~99,999분) | 관리자가 풀 때까지 잠근다 |\n| 다음 시간 후 계정 잠금 수를 원래대로 설정 | 틀린 횟수를 0으로 되돌릴 때까지의 분 | 1분부터 정할 수 있다 |\n\n임계값을 정했다면 잠금 기간은 횟수를 되돌리는 시간보다 같거나 길어야 한다 (잠금 기간이 0인 경우는 따로 본다).\n\n> 임계값 0은 '잠그지 않음', 잠금 기간 0은 '관리자가 풀 때까지'로 뜻이 정반대에 가깝다.\n\n## 감사 정책\n성공과 실패를 골라 보안 로그에 남긴다.\n- **로그온 이벤트 감사**: 이 컴퓨터에 로그온·로그오프한 기록\n- **개체 액세스 감사**: 파일·폴더·프린터 등에 접근한 기록 (대상 폴더에도 감사 설정을 한다)\n- **계정 관리 감사**: 사용자·그룹을 만들거나 바꾼 기록\n- **정책 변경 감사**: 권한 할당·감사 정책 등을 바꾼 기록\n\n## 보안 옵션과 사용자 권한 할당\n- 보안 옵션의 `계정: Administrator 계정 이름 바꾸기`에 새 이름을 넣고, `계정: Guest 계정 상태`를 **사용 안 함**으로 둔다.\n- 사용자 권한 할당은 '로컬 로그온 허용', '시스템 종료'처럼 누가 무엇을 할 수 있는지를 사용자·그룹에게 준다.\n\n## 새 사용자 만들기 항목\n| 항목 | 뜻 |\n|---|---|\n| 다음 로그온 시 사용자가 반드시 암호를 변경해야 함 | 첫 로그온 때 새 암호를 정하게 한다 |\n| 암호를 변경할 수 없음 | 사용자가 스스로 바꾸지 못한다 |\n| 암호 사용 기간 제한 없음 | 최대 암호 사용 기간의 적용을 받지 않는다 |\n| 계정 사용 안 함 | 지우지 않고 로그온만 막는다 |\n\n첫 항목이 선택되어 있으면 가운데 두 항목은 함께 고를 수 없다.",
   "keyPoints": [
    "복잡성 조건은 대문자·소문자·숫자·특수 문자 가운데 세 가지 이상이다.",
    "계정 잠금 임계값 0은 잠그지 않음, 잠금 기간 0은 관리자가 풀 때까지 잠금이다.",
    "최대 암호 사용 기간 0은 만료 없음이다.",
    "관리자 계정 이름 바꾸기와 Guest 계정 상태는 로컬 정책의 보안 옵션에 있다.",
    "파일·폴더 접근 기록은 개체 액세스 감사로 남긴다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn: Account lockout threshold",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/security-policy-settings/account-lockout-threshold"
    },
    {
     "title": "Microsoft Learn: Password must meet complexity requirements",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/security-policy-settings/password-must-meet-complexity-requirements"
    },
    {
     "title": "Microsoft Learn: Enforce password history",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/security-policy-settings/enforce-password-history"
    }
   ]
  },
  {
   "id": "kp2-u02-c02",
   "summary": "서비스, 작업 스케줄러, 이벤트 뷰어, 성능 모니터, 공유 권한, 원격 데스크톱, Hyper-V의 기본 설정과 실행 명령을 정리한다. 도구 이름과 명령을 짝짓고 지시문의 값을 옮기는 연습이 필요하다.",
   "body": "## 실행 명령 짝짓기\n| 명령 | 도구 |\n|---|---|\n| `services.msc` | 서비스 |\n| `taskschd.msc` | 작업 스케줄러 |\n| `eventvwr.msc` | 이벤트 뷰어 |\n| `perfmon.msc` | 성능 모니터 |\n| `secpol.msc` | 로컬 보안 정책 |\n| `lusrmgr.msc` | 로컬 사용자 및 그룹 |\n| `fsmgmt.msc` | 공유 폴더 |\n| `compmgmt.msc` | 컴퓨터 관리 |\n| `diskmgmt.msc` / `devmgmt.msc` | 디스크 관리 / 장치 관리자 |\n\n## 서비스의 시작 유형\n| 시작 유형 | 동작 |\n|---|---|\n| 자동 | 컴퓨터가 켜질 때마다 시작한다. 로그온한 사람이 없어도 실행된다 |\n| 자동(지연된 시작) | 다른 자동 서비스가 시작된 뒤 조금 늦게 시작한다 |\n| 수동 | 사용자나 다른 프로그램이 요청할 때 시작한다 |\n| 사용 안 함 | 시작할 수 없다. 쓰려면 먼저 시작 유형을 바꿔야 한다 |\n\n시작 유형은 '앞으로 어떻게 시작할지'이고, 지금 실행 중인 서비스를 멈추려면 **중지**를 따로 눌러야 한다. '중지하고 사용하지 않게 하라'는 지시는 두 가지를 모두 해야 한다.\n\n## 작업 스케줄러\n- **트리거**: 언제 시작할지를 정한다. 한 번, 매일, 매주, 매월, 시작할 때, 로그온할 때, 특정 이벤트가 생겼을 때 등이다.\n- **동작**: 무엇을 할지를 정한다. 프로그램 시작, 전자 메일 보내기, 메시지 표시가 있으며, 뒤의 두 가지는 최근 판의 Windows에서 더 쓰지 않는다.\n\n예: '매주 월요일 02:00에 backup.bat 실행'이면 트리거는 매주·월요일·02:00, 동작은 프로그램 시작·backup.bat이다.\n\n## 이벤트 뷰어와 성능 모니터\n- Windows 로그에는 응용 프로그램, 보안, 시스템 로그 등이 있다. 로그온 감사 기록은 **보안** 로그에서 찾는다.\n- **필터**는 한 로그 안에서 조건에 맞는 것만 보여 준다. **사용자 지정 보기**는 여러 로그를 묶은 조건을 이름을 붙여 저장한다.\n- 조건에는 기간, 이벤트 수준(위험·오류·경고·정보 등), 로그, 이벤트 ID가 있다.\n- 성능 모니터는 CPU·메모리·디스크·네트워크의 카운터를 그래프로 보여 준다.\n\n## 공유 권한과 NTFS 권한\n| 구분 | 적용되는 접근 | 권한 |\n|---|---|---|\n| 공유 권한 | 네트워크로 들어올 때만 | 읽기, 변경, 모든 권한 |\n| NTFS 권한 | 로컬과 네트워크 모두 | 읽기, 쓰기, 읽기 및 실행, 폴더 내용 보기, 수정, 모든 권한 |\n\n네트워크로 접근하면 두 권한을 함께 따져 **더 제한적인 쪽**이 적용된다. 공유 권한이 읽기이고 NTFS 권한이 수정이면 네트워크에서는 읽기만 된다. 공유 이름 끝에 `$`를 붙이면 목록에 보이지 않는 숨김 공유가 된다.\n\n## 원격 데스크톱과 Hyper-V\n- 원격 데스크톱(RDP)의 기본 포트는 **3389**이다. 관리자가 아닌 사용자는 `Remote Desktop Users` 그룹에 넣어 접속을 허용한다.\n- Hyper-V 가상 컴퓨터를 만들 때는 이름과 저장 위치, 세대(1세대·2세대), 시작 메모리, 연결할 가상 스위치, 가상 하드 디스크, 운영체제 설치 방법을 차례로 정한다. 세대는 만든 뒤에 바꿀 수 없다.",
   "keyPoints": [
    "시작 유형을 바꾸는 것과 실행 중인 서비스를 중지하는 것은 별개이다.",
    "작업 스케줄러에서 트리거는 언제, 동작은 무엇을 할지이다.",
    "공유 권한과 NTFS 권한이 다르면 네트워크 접근에는 더 제한적인 권한이 적용된다.",
    "이벤트 뷰어는 eventvwr.msc, 서비스는 services.msc, 작업 스케줄러는 taskschd.msc이다.",
    "원격 데스크톱의 기본 포트는 3389이다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn: sc.exe config (서비스 시작 유형)",
     "url": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/sc-config"
    },
    {
     "title": "Microsoft Learn: Task Actions",
     "url": "https://learn.microsoft.com/en-us/windows/win32/taskschd/task-actions"
    },
    {
     "title": "Microsoft Learn: Share and NTFS Permissions on a File Server",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754178(v=ws.10)"
    }
   ]
  },
  {
   "id": "kp3-u01-c01",
   "summary": "IP 주소와 프리픽스를 보고 네트워크 주소, 브로드캐스트 주소, 사용 가능 범위, 호스트 수를 구한다. 블록 크기를 쓰면 2진수로 모두 바꾸지 않고도 빠르게 풀 수 있다.",
   "body": "## 먼저 외울 표\n마스크의 한 옥텟에 들어가는 값은 아래뿐이다. 블록 크기는 256에서 그 값을 뺀 수이다.\n\n| 1의 개수 | 마스크 값 | 블록 크기 | 마지막 옥텟일 때 |\n|---|---|---|---|\n| 1 | 128 | 128 | /25 |\n| 2 | 192 | 64 | /26 |\n| 3 | 224 | 32 | /27 |\n| 4 | 240 | 16 | /28 |\n| 5 | 248 | 8 | /29 |\n| 6 | 252 | 4 | /30 |\n| 7 | 254 | 2 | /31 |\n| 8 | 255 | 1 | /32 |\n\n세 번째 옥텟에서 나뉘면 같은 순서로 /17(128), /18(192), /19(224), /20(240), /21(248), /22(252), /23(254), /24(255)이다.\n\n## 블록 크기로 푸는 순서\n1. 마스크가 255도 0도 아닌 옥텟을 찾고, 256에서 그 값을 빼 블록 크기를 구한다.\n2. 그 옥텟의 값을 넘지 않는 가장 큰 블록의 배수가 **네트워크 주소**의 값이다. 뒤 옥텟은 0이다.\n3. 다음 블록의 시작에서 1을 뺀 값이 **브로드캐스트 주소**이다. 뒤 옥텟은 255이다.\n4. 네트워크 주소 + 1부터 브로드캐스트 주소 - 1까지가 사용 가능한 범위이다.\n5. 사용 가능한 호스트 수는 2의 (32 - 프리픽스)제곱에서 2를 뺀 값이다.\n\n## 풀이 예\n**172.20.77.130/19**\n- 마스크는 255.255.224.0이고 세 번째 옥텟의 블록 크기는 256 - 224 = 32이다.\n- 32의 배수 0, 32, 64, 96 가운데 77을 넘지 않는 것은 64이다. 네트워크 주소는 **172.20.64.0**이다.\n- 다음 블록은 96이므로 브로드캐스트 주소는 **172.20.95.255**이다.\n- 사용 가능 범위는 172.20.64.1 ~ 172.20.95.254, 호스트 수는 2의 13제곱 - 2 = **8,190개**이다.\n\n**192.168.5.77/28**\n- 블록 크기 16, 77을 넘지 않는 배수는 64이다. 네트워크 주소 192.168.5.64, 브로드캐스트 192.168.5.79, 호스트 14개이다.\n\n## 같은 네트워크인지 판정하기\n두 주소의 네트워크 주소를 각각 구해 같으면 같은 네트워크이다. 192.168.5.77/28과 192.168.5.80/28은 숫자가 가깝지만 64 블록과 80 블록으로 서로 다르므로, 통신하려면 라우터가 필요하다.\n\n## 사설 주소\n| 클래스 | 사설 주소 범위 | 프리픽스 |\n|---|---|---|\n| A | 10.0.0.0 ~ 10.255.255.255 | 10.0.0.0/8 |\n| B | 172.16.0.0 ~ 172.31.255.255 | 172.16.0.0/12 |\n| C | 192.168.0.0 ~ 192.168.255.255 | 192.168.0.0/16 |\n\n첫 옥텟으로 보는 클래스는 A가 1~126, B가 128~191, C가 192~223이다. 127은 루프백에 쓴다.\n\n## 2진수와 10진수\n자리값은 128, 64, 32, 16, 8, 4, 2, 1이다. `11001000`은 128 + 64 + 8 = 200이다. 반대로 바꿀 때는 큰 자리부터 뺄 수 있으면 1, 없으면 0을 적는다.\n\n> 172.32.x.x와 192.169.x.x는 사설 주소가 아니다. 범위의 끝을 정확히 외운다.",
   "keyPoints": [
    "블록 크기는 256에서 마스크 값을 뺀 수이다.",
    "블록의 배수 가운데 해당 옥텟을 넘지 않는 가장 큰 값이 네트워크 주소이다.",
    "브로드캐스트 주소는 다음 블록의 시작에서 1을 뺀 값이다.",
    "사용 가능한 호스트 수는 2의 호스트 비트 수 제곱에서 2를 뺀 값이다.",
    "사설 주소는 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16이다."
   ],
   "sources": [
    {
     "title": "RFC 1918: Address Allocation for Private Internets",
     "url": "https://www.rfc-editor.org/rfc/rfc1918.txt"
    },
    {
     "title": "RFC 4632: Classless Inter-domain Routing (CIDR)",
     "url": "https://www.rfc-editor.org/rfc/rfc4632.txt"
    }
   ]
  },
  {
   "id": "kp3-u01-c02",
   "summary": "설명을 읽고 프로토콜·장비·기술의 이름을 쓰는 단답을 준비한다. 구별되는 낱말(홉 수, 비용, MAC 주소, 논리적 분할 등)을 이름과 묶어 외우는 것이 빠르다.",
   "body": "## 설명의 열쇠말과 이름\n| 열쇠말 | 이름 |\n|---|---|\n| 거리 벡터, 메트릭이 홉(hop) 수, 최대 15홉 | RIP |\n| 링크 상태, 메트릭이 비용(cost), 영역 0(백본 영역)을 중심으로 나눈다 | OSPF |\n| IP 주소로 MAC 주소를 알아낸다 | ARP |\n| MAC 주소로 IP 주소를 알아낸다 | RARP |\n| 오류 보고와 제어 메시지, ping이 사용 | ICMP |\n| 멀티캐스트 그룹 가입·탈퇴 관리 | IGMP |\n| IP 주소 등 설정을 자동으로 나눠 준다 | DHCP |\n| 사설 IP와 공인 IP를 서로 바꾼다 | NAT |\n| 공중망을 사설망처럼 안전하게 쓴다 | VPN |\n| 스위치 하나를 논리적으로 여러 LAN으로 나눈다 | VLAN |\n| 장비의 상태를 관리자와 에이전트가 주고받는다 | SNMP |\n| SNMP로 모은 트래픽을 그래프로 보여 주는 도구 | MRTG |\n| 스위치 포트의 트래픽을 다른 포트로 복사한다 | 포트 미러링 |\n\n## 장비와 계층\n| 장비 | 동작 계층 | 기준 |\n|---|---|---|\n| 리피터·허브 | 1계층 | 신호를 그대로 다시 보낸다 |\n| 브리지·L2 스위치 | 2계층 | MAC 주소 |\n| 라우터·L3 스위치 | 3계층 | IP 주소 |\n| L4 스위치 | 4계층 | IP 주소와 TCP·UDP 포트로 부하 분산 |\n| L7 스위치 | 7계층 | URL·쿠키 같은 응용 계층 내용 |\n\nOSI 7계층은 아래부터 **물리 - 데이터 링크 - 네트워크 - 전송 - 세션 - 표현 - 응용**이다. 전송 단위는 2계층 프레임, 3계층 패킷, 4계층 세그먼트(TCP)이다.\n\n## 잘 알려진 포트\n| 포트 | 서비스 | 전송 |\n|---|---|---|\n| 20 / 21 | FTP 데이터 / 제어 | TCP |\n| 22 | SSH | TCP |\n| 23 | Telnet | TCP |\n| 25 | SMTP | TCP |\n| 53 | DNS | UDP·TCP |\n| 67 / 68 | DHCP 서버 / 클라이언트 | UDP |\n| 69 | TFTP | UDP |\n| 80 / 443 | HTTP / HTTPS | TCP |\n| 110 / 143 | POP3 / IMAP | TCP |\n| 161 / 162 | SNMP / SNMP 트랩 | UDP |\n\n## 주소 길이\nIPv4는 32비트, **IPv6는 128비트**, MAC 주소는 48비트이다. IPv6는 16비트씩 여덟 묶음을 콜론으로 나눠 16진수로 적는다.\n\n## RAID와 클라우드\n| 이름 | 특징 |\n|---|---|\n| RAID 0 | 나눠 저장(스트라이핑), 빠르지만 복구 불가 |\n| RAID 1 | 똑같이 복제(미러링) |\n| RAID 5 | 패리티를 나눠 저장, 디스크 3개 이상, 1개 고장까지 복구 |\n| RAID 6 | 패리티 두 벌, 디스크 4개 이상, 2개 고장까지 복구 |\n\n클라우드는 빌려 쓰는 범위로 나눈다. 서버·저장소 같은 기반은 **IaaS**, 개발·실행 환경은 **PaaS**, 완성된 소프트웨어는 **SaaS**이다.\n\n> 답은 묻는 모양대로 쓴다. '프로토콜 이름'이면 약어로, '포트 번호'면 숫자만 적는다.",
   "keyPoints": [
    "RIP의 메트릭은 홉 수, OSPF의 메트릭은 비용이다.",
    "IP로 MAC을 찾으면 ARP, 오류 보고는 ICMP이다.",
    "VLAN은 논리적으로 나눈 LAN, VPN은 공중망 위의 사설망이다.",
    "SNMP는 UDP 161, 트랩은 UDP 162를 쓴다.",
    "IPv6는 128비트, MAC 주소는 48비트이다."
   ],
   "sources": [
    {
     "title": "IANA Service Name and Port Number Registry",
     "url": "https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.csv"
    },
    {
     "title": "RFC 2328: OSPF Version 2",
     "url": "https://www.rfc-editor.org/rfc/rfc2328.txt"
    },
    {
     "title": "RFC 2453: RIP Version 2",
     "url": "https://www.rfc-editor.org/rfc/rfc2453.txt"
    },
    {
     "title": "MRTG 공식 사이트",
     "url": "https://oss.oetiker.ch/mrtg/"
    }
   ]
  },
  {
   "id": "kp3-u01-c03",
   "summary": "상황에 맞는 리눅스 명령과 옵션, 설정 파일 이름을 쓰는 단답을 준비한다. 명령·옵션·대상을 순서대로 쓰고 대소문자를 구별하는 습관이 필요하다.",
   "body": "## 사용자와 권한\n| 할 일 | 명령 |\n|---|---|\n| 사용자 만들기 | `useradd kim` |\n| 암호 정하기·바꾸기 | `passwd kim` |\n| 계정 암호 잠금 / 풀기 | `passwd -l kim` / `passwd -u kim` |\n| 권한 바꾸기 | `chmod 755 a.sh` |\n| 소유자와 그룹 바꾸기 | `chown kim:dev a.sh` |\n\n권한 숫자는 읽기 4, 쓰기 2, 실행 1을 더해 **소유자·그룹·기타** 순서로 쓴다. `rw-r-----`는 6·4·0이므로 640이다. 하위 디렉터리까지 바꾸려면 `chmod`와 `chown` 모두 `-R`을 붙인다.\n\n## 파일과 디렉터리\n| 명령 | 자주 쓰는 옵션 |\n|---|---|\n| `ls` | `-l` 자세히, `-a` 숨김 파일까지 |\n| `cp` | `-r` 디렉터리째 복사 |\n| `mv` | 옮기기와 이름 바꾸기 |\n| `rm` | `-r` 디렉터리째, `-f` 묻지 않고 지우기 |\n| `pwd` / `find` | 현재 위치 / 파일 찾기 |\n| `tar` | `-c` 묶기, `-x` 풀기, `-t` 목록, `-z` gzip, `-f` 파일 이름 |\n\n`tar -czf back.tar.gz /home`은 묶어 압축하고, `tar -xzf back.tar.gz`는 푼다.\n\n## 시스템과 프로세스\n| 할 일 | 명령 |\n|---|---|\n| 모든 프로세스 보기 | `ps -ef` 또는 `ps aux` |\n| 프로세스 종료 요청 / 강제 종료 | `kill 1234` / `kill -9 1234` |\n| 디스크 사용량 | `df -h` |\n| 장치 연결 / 해제 | `mount /dev/sdb1 /mnt` / `umount /mnt` |\n| 즉시 재시작 / 즉시 종료 | `shutdown -r now` / `shutdown -h now` |\n| 명령 기록 보기 / 모두 지우기 | `history` / `history -c` |\n| 도움말 | `man ls` |\n\n`kill`은 신호를 정하지 않으면 TERM(15)을 보낸다. 9는 프로세스가 막을 수 없는 KILL 신호이다.\n\n## 네트워크 명령과 파일\n- `ifconfig`: 인터페이스의 IP·MAC 주소 확인과 설정. `ifconfig eth0 down`으로 끈다.\n- `netstat`: `-a` 모두, `-n` 숫자로, `-t` TCP, `-u` UDP, `-l` 대기 중, `-p` 프로그램, `-r` 라우팅 테이블\n\n| 파일 | 내용 |\n|---|---|\n| `/etc/resolv.conf` | DNS 서버 주소(`nameserver`) |\n| `/etc/hosts` | 호스트 이름과 IP 주소의 짝 |\n| `/etc/services` | 서비스 이름과 포트 번호 |\n| `/etc/sysconfig/network-scripts/ifcfg-eth0` | 레드햇 계열(버전 8까지 기본)의 인터페이스 설정 |\n\n## ping 응답 켜고 끄기\n`/proc/sys/net/ipv4/icmp_echo_ignore_all`은 '에코 요청을 모두 무시할까'를 뜻한다. **1이면 무시(응답 안 함), 0이면 응답**이며 기본값은 0이다.\n\n```\necho 1 > /proc/sys/net/ipv4/icmp_echo_ignore_all\n```\n\n> 파일 이름에 ignore(무시)가 들어 있으므로 1이 '응답 안 함'이다.",
   "keyPoints": [
    "암호를 정하거나 바꾸는 명령은 passwd이다.",
    "권한 숫자는 읽기 4, 쓰기 2, 실행 1의 합을 소유자·그룹·기타 순서로 쓴다.",
    "kill -9는 강제 종료 신호(KILL)를 보낸다.",
    "history -c는 명령 기록을 모두 지운다.",
    "icmp_echo_ignore_all이 1이면 ping에 응답하지 않고 0이면 응답한다."
   ],
   "sources": [
    {
     "title": "Linux man-pages: useradd(8)",
     "url": "https://man7.org/linux/man-pages/man8/useradd.8.html"
    },
    {
     "title": "Linux man-pages: kill(1)",
     "url": "https://man7.org/linux/man-pages/man1/kill.1.html"
    },
    {
     "title": "Linux kernel documentation: ip-sysctl",
     "url": "https://www.kernel.org/doc/Documentation/networking/ip-sysctl.txt"
    }
   ]
  },
  {
   "id": "kp3-u01-c04",
   "summary": "공격 기법과 보안 장비·보안 프로토콜의 설명을 보고 이름을 쓰는 단답을 준비한다. 공격은 무엇을 속이거나 고갈시키는지, 장비는 탐지만 하는지 차단까지 하는지로 구별한다.",
   "body": "## 공격 이름과 대응\n| 공격 | 설명의 열쇠말 | 대응 |\n|---|---|---|\n| SYN Flooding | TCP 연결 요청(SYN)만 대량으로 보내고 마지막 응답을 하지 않아 대기열을 채운다 | SYN 쿠키, 대기열 늘리기, 방화벽 |\n| Smurf | 출발지를 피해자 주소로 속인 ICMP 에코 요청을 브로드캐스트로 보내 응답이 피해자에게 몰린다 | 라우터에서 직접 브로드캐스트 차단 |\n| DDoS | 감염된 여러 대의 PC가 한꺼번에 공격한다 | 트래픽 분산·차단 장비 |\n| IP 스푸핑 | 출발지 IP 주소를 속인다 | 들어오고 나가는 패킷의 출발지 주소 검사 |\n| ARP 스푸핑 | 가짜 ARP 응답으로 MAC 주소를 속여 트래픽을 가로챈다 | 정적 ARP, 스위치의 ARP 검사 |\n| 스니핑 | 네트워크를 지나는 패킷을 몰래 엿본다 | 암호화 통신(SSH·TLS·VPN) |\n| 랜섬웨어 | 파일을 암호화하고 돈을 요구한다 | 분리된 곳에 백업, 보안 갱신 |\n\n## 피싱 계열\n| 이름 | 방법 |\n|---|---|\n| 피싱 | 믿을 만한 기관으로 꾸민 메일·사이트로 정보를 빼낸다 |\n| 파밍 | DNS나 hosts 파일을 조작해, 바른 주소를 입력해도 가짜 사이트로 보낸다 |\n| 스미싱 | 문자 메시지(SMS)의 링크로 악성 앱 설치나 정보 입력을 유도한다 |\n\n## 보안 장비\n| 장비 | 하는 일 |\n|---|---|\n| 방화벽 | IP·포트 등 규칙으로 트래픽을 허용하거나 막는다 |\n| IDS | 침입을 **탐지**해 알린다 |\n| IPS | 침입을 탐지하고 **자동으로 차단**한다 |\n| 웹 방화벽(WAF) | HTTP 내용을 검사해 웹 공격을 막는다 |\n| 허니팟 | 공격자를 끌어들여 행동을 살피는 미끼 시스템 |\n| DMZ | 외부에 공개할 서버를 두는, 내부망과 외부망 사이의 구역 |\n\nIDS의 탐지 방식은 두 가지이다. **오용 탐지**는 알려진 공격 패턴과 비교하므로 오탐이 적지만 새로운 공격을 놓치기 쉽다. **이상 탐지**는 평소와 다른 행동을 찾으므로 새로운 공격도 찾을 수 있지만 오탐이 많다.\n\n## 보안 프로토콜\n- **SSH**: 원격 접속을 암호화한다. Telnet을 대신하며 포트 22를 쓴다.\n- **SSL/TLS**: 전송 계층 위에서 통신을 암호화한다. HTTPS에 쓰인다.\n- **IPSec**: 네트워크 계층에서 IP 패킷을 보호한다. VPN에 쓰인다. AH는 인증과 무결성, ESP는 여기에 암호화까지 맡는다.\n\n## 암호 방식\n| 방식 | 특징 | 예 |\n|---|---|---|\n| 대칭키 | 암호화와 복호화에 같은 키를 쓴다. 빠르다 | DES, 3DES, AES, SEED |\n| 공개키(비대칭키) | 공개키와 개인키 한 쌍을 쓴다. 느리지만 키 전달이 쉽다 | RSA, ElGamal, ECC |\n| 해시 | 일정한 길이의 값을 만들며 되돌릴 수 없다. 무결성 확인에 쓴다 | MD5, SHA-1, SHA-256 |\n\n> 설명에 '탐지'만 있으면 IDS, '탐지와 차단'이면 IPS로 답한다.",
   "keyPoints": [
    "SYN 패킷만 대량으로 보내 연결 대기열을 채우는 공격은 SYN Flooding이다.",
    "IDS는 탐지, IPS는 탐지와 차단까지 한다.",
    "파밍은 DNS나 hosts 파일을 조작해 가짜 사이트로 보낸다.",
    "오용 탐지는 알려진 패턴, 이상 탐지는 평소와 다른 행동을 기준으로 한다.",
    "해시는 되돌릴 수 없는 일방향 함수이다."
   ],
   "sources": [
    {
     "title": "RFC 4987: TCP SYN Flooding Attacks and Common Mitigations",
     "url": "https://www.rfc-editor.org/rfc/rfc4987.txt"
    },
    {
     "title": "NIST SP 800-94: Guide to Intrusion Detection and Prevention Systems",
     "url": "https://csrc.nist.gov/pubs/sp/800/94/final"
    },
    {
     "title": "NIST CSRC Glossary: pharming",
     "url": "https://csrc.nist.gov/glossary/term/pharming"
    }
   ]
  },
  {
   "id": "kp4-u01-c01",
   "summary": "라우터 문제는 알맞은 모드로 들어가 명령을 넣고 저장하는 것으로 끝난다. 프롬프트로 현재 모드를 알아보고, 확인 명령(show)과 저장 명령을 정확히 쓰는 것이 기본이다.",
   "body": "## 모드와 프롬프트\n| 모드 | 프롬프트 | 들어가는 명령 |\n|---|---|---|\n| 사용자 모드 | `Router>` | 접속하면 처음 만난다 |\n| 관리자(특권) 모드 | `Router#` | `enable` |\n| 전역 설정 모드 | `Router(config)#` | `configure terminal` |\n| 인터페이스 모드 | `Router(config-if)#` | `interface fastethernet 0/0` |\n| 라인 모드 | `Router(config-line)#` | `line console 0`, `line vty 0 4` |\n| 라우팅 프로토콜 모드 | `Router(config-router)#` | `router rip` 등 |\n\n- `exit`: 한 단계 위로 나온다. 인터페이스 모드에서 두 번 입력하면 관리자 모드이다.\n- `end` 또는 Ctrl+Z: 어느 설정 모드에서든 **바로 관리자 모드**로 나온다.\n- `disable`: 관리자 모드에서 사용자 모드로 돌아간다.\n\n## 확인 명령\n관리자 모드(`Router#`)에서 입력한다.\n\n| 알고 싶은 것 | 명령 |\n|---|---|\n| IOS 버전, 가동 시간 | `show version` |\n| 현재 동작 중인 설정 | `show running-config` |\n| 저장된 설정 | `show startup-config` |\n| 인터페이스의 자세한 상태 | `show interface` |\n| 인터페이스별 IP와 상태 요약 | `show ip interface brief` |\n| 라우팅 테이블 | `show ip route` |\n| 플래시 메모리의 파일 | `show flash` |\n| 실행 중인 프로세스 | `show processes` |\n| 접속한 사용자 | `show users` |\n| 시각 | `show clock` |\n\n## 설정과 저장\n라우터 이름은 전역 설정 모드에서 `hostname 이름`으로 바꾼다. 바꾸면 프롬프트 앞부분도 새 이름이 된다.\n\n설정은 입력하는 즉시 적용되지만 **RAM의 running-config**에만 들어간다. 저장하지 않고 전원을 끄거나 다시 시작하면 사라진다. 관리자 모드에서 아래 명령으로 **NVRAM의 startup-config**에 복사한다.\n\n```\nRouter# copy running-config startup-config\nDestination filename [startup-config]?\n```\n\n대괄호는 기본값이라는 뜻이므로 그대로 Enter를 누르면 된다.\n\n## 풀이 예: 이름을 ICQA로 바꾸고 저장\n```\nRouter> enable\nRouter# configure terminal\nRouter(config)# hostname ICQA\nICQA(config)# exit\nICQA# copy running-config startup-config\n```\n\n## 줄임꼴\n다른 명령과 헷갈리지 않는 길이까지만 쓰면 IOS가 알아듣는다.\n\n| 원래 명령 | 줄임꼴 |\n|---|---|\n| `enable` | `en` |\n| `configure terminal` | `conf t` |\n| `interface fastethernet 0/0` | `int fa0/0` |\n| `copy running-config startup-config` | `copy run start` |\n\n> 저장은 설정 모드가 아니라 관리자 모드에서 한다. 설정 문제는 `end`로 나와 저장하는 것까지 한 묶음으로 익힌다.",
   "keyPoints": [
    "enable은 관리자 모드로, configure terminal은 전역 설정 모드로 들어간다.",
    "exit는 한 단계 위로, end는 바로 관리자 모드로 나온다.",
    "running-config는 RAM, startup-config는 NVRAM에 있다.",
    "저장 명령은 copy running-config startup-config이다.",
    "라우팅 테이블은 show ip route, IOS 버전은 show version으로 본다."
   ],
   "sources": [
    {
     "title": "Cisco: Using Cisco IOS Software (명령 모드와 저장)",
     "url": "https://www.cisco.com/en/US/docs/ios/12_3/vvf_r/vrgusing_ps1839_TSD_Products_Command_Reference_Chapter.html"
    },
    {
     "title": "Cisco: Cisco IOS Hierarchy (프롬프트)",
     "url": "https://cisco.com/E-Learning/bulk/public/tac/cim/cib/using_cisco_ios_software/02_cisco_ios_hierarchy.htm"
    }
   ]
  },
  {
   "id": "kp4-u01-c02",
   "summary": "인터페이스에 IP 주소를 넣고 켜는 명령과 시리얼 회선의 대역폭·클럭·캡슐화 명령을 다룬다. 지시문의 프리픽스를 마스크로 바꾸고 단위를 맞추는 것이 점수를 가른다.",
   "body": "## 기본 순서\n1. `interface`로 대상 인터페이스에 들어간다.\n2. `ip address`에 주소와 **서브넷 마스크**를 쓴다.\n3. `no shutdown`으로 켠다.\n4. `end`로 나와 저장한다.\n\n예: FastEthernet 0/0에 172.16.40.1/22를 넣고 켠다. /22의 마스크는 255.255.252.0이다.\n\n```\nRouter# configure terminal\nRouter(config)# interface fastethernet 0/0\nRouter(config-if)# ip address 172.16.40.1 255.255.252.0\nRouter(config-if)# no shutdown\nRouter(config-if)# end\nRouter# copy running-config startup-config\n```\n\n## 인터페이스 모드의 명령\n| 명령 | 하는 일 |\n|---|---|\n| `ip address 주소 마스크` | 기본 IP 주소를 정한다 |\n| `ip address 주소 마스크 secondary` | 보조 IP 주소를 추가한다 |\n| `no shutdown` | 인터페이스를 켠다 |\n| `shutdown` | 인터페이스를 끈다 |\n| `description 글` | 설명을 붙인다 |\n| `bandwidth 값` | 대역폭 정보를 적는다 (kbps) |\n| `clock rate 값` | 시리얼 DCE 쪽의 클럭을 정한다 (bps) |\n| `encapsulation 방식` | 시리얼의 캡슐화를 정한다 |\n\n- `secondary`를 빠뜨리면 추가되는 것이 아니라 **기본 주소가 바뀐다**.\n- 관리자가 꺼 둔 인터페이스는 `show ip interface brief`에서 `administratively down`으로 보인다. `no shutdown`을 입력하면 켜진다.\n\n## bandwidth와 clock rate\n| 구분 | bandwidth | clock rate |\n|---|---|---|\n| 단위 | **kbps** | **bps** |\n| 64kbps를 적으면 | `bandwidth 64` | `clock rate 64000` |\n| 역할 | 라우팅 프로토콜 등이 참고하는 정보 값 | 실제 회선의 전송 속도 |\n| 대상 | 모든 인터페이스 | 시리얼의 DCE 쪽 |\n\n`bandwidth`는 정보일 뿐이라 바꿔도 실제 속도는 그대로이다. 지시문에 '2048k'라고 쓰여 있으면 `bandwidth 2048`이고, 클럭 '72k'는 `clock rate 72000`이다.\n\n## 시리얼 캡슐화\n| 명령 | 방식 |\n|---|---|\n| `encapsulation hdlc` | HDLC. 시스코 동기식 시리얼의 기본값 |\n| `encapsulation ppp` | PPP. 다른 회사 장비와 연결할 때도 쓴다 |\n| `encapsulation frame-relay` | 프레임 릴레이 |\n\n양쪽 라우터의 캡슐화가 같아야 통신할 수 있다.\n\n```\nRouter(config)# interface serial 2/0\nRouter(config-if)# encapsulation frame-relay\n```\n\n> `ip address`에는 `/24` 같은 프리픽스 대신 255.255.255.0처럼 마스크를 쓴다. 인터페이스 번호는 지시문에 나온 그대로 적는다.",
   "keyPoints": [
    "ip address 뒤에는 주소와 서브넷 마스크를 쓴다.",
    "보조 주소에는 끝에 secondary를 붙인다.",
    "no shutdown은 인터페이스를 켠다.",
    "bandwidth의 단위는 kbps, clock rate의 단위는 bps이다.",
    "동기식 시리얼의 기본 캡슐화는 HDLC이다."
   ],
   "sources": [
    {
     "title": "Cisco: ip address 명령",
     "url": "https://www.cisco.com/E-Learning/bulk/public/tac/cim/cib/using_cisco_ios_software/cmdrefs/ip_address.htm"
    },
    {
     "title": "Cisco: bandwidth 명령",
     "url": "https://www.cisco.com/E-Learning/bulk/public/tac/cim/cib/using_cisco_ios_software/cmdrefs/bandwidth.htm"
    },
    {
     "title": "Cisco: encapsulation 명령",
     "url": "https://www.cisco.com/E-Learning/bulk/public/tac/cim/cib/using_cisco_ios_software/cmdrefs/encapsulation.htm"
    }
   ]
  },
  {
   "id": "kp4-u01-c03",
   "summary": "콘솔과 원격 접속 회선에 암호·시간 제한을 걸고, 관리자 모드 암호와 DHCP 주소 풀을 설정하는 명령을 다룬다. 어느 모드에서 입력하는지를 함께 외워야 한다.",
   "body": "## 회선(line)에 암호 걸기\n| 회선 | 명령 | 쓰임 |\n|---|---|---|\n| 콘솔 | `line console 0` | 콘솔 케이블로 직접 연결 |\n| 가상 터미널 | `line vty 0 4` | Telnet·SSH 원격 접속. 0~4의 다섯 회선 |\n\n```\nRouter(config)# line vty 0 4\nRouter(config-line)# password net77\nRouter(config-line)# login\nRouter(config-line)# exec-timeout 5 30\n```\n\n- `password`는 암호를 정하고, `login`은 **접속할 때 그 암호를 묻게** 한다. 둘을 함께 쓴다.\n- `exec-timeout 분 초`는 입력이 없을 때 접속을 끊는 시간이다. 위 예는 5분 30초이다. 초는 생략할 수 있고 기본값은 10분이며, `exec-timeout 0 0`은 끊지 않는다는 뜻이다.\n- `transport input ssh`를 넣으면 그 회선은 SSH 접속만 받는다.\n\n## 관리자 모드 암호\n| 명령 | 설정 파일에 남는 모습 |\n|---|---|\n| `enable password 암호` | 평문으로 남는다 |\n| `enable secret 암호` | 해시로 바뀌어 남는다 |\n\n둘 다 설정하면 **enable secret이 우선**한다. 그래서 관리자 모드에 들어갈 때 secret의 암호를 입력해야 한다.\n\n`service password-encryption`은 전역 설정 모드에서 입력하며, 회선 암호처럼 평문으로 보이는 암호를 알아보기 어렵게 바꾼다. 되돌릴 수 있는 약한 방식이라 enable secret보다 안전하지 않다.\n\n## 배너\n`banner motd # 글 #`은 접속한 사람에게 로그인하기 전에 보여 줄 문구를 정한다. `#`은 글의 시작과 끝을 알리는 구분 문자로, 글 안에 나오지 않는 문자면 무엇이든 된다.\n\n## DHCP 서버 설정\n| 명령 | 모드 | 뜻 |\n|---|---|---|\n| `ip dhcp excluded-address 시작 끝` | 전역 설정 | 나눠 주지 않을 주소 |\n| `ip dhcp pool 이름` | 전역 설정 | 주소 풀을 만들고 들어간다 |\n| `network 네트워크 마스크` | DHCP 풀 | 나눠 줄 네트워크 |\n| `default-router 주소` | DHCP 풀 | 클라이언트의 기본 게이트웨이 |\n| `dns-server 주소` | DHCP 풀 | DNS 서버 |\n| `lease 일 시 분` | DHCP 풀 | 임대 기간. 기본 1일 |\n\n풀에 들어가면 프롬프트가 `Router(dhcp-config)#`로 바뀐다.\n\n```\nRouter(config)# ip dhcp excluded-address 192.168.30.1 192.168.30.20\nRouter(config)# ip dhcp pool LAB\nRouter(dhcp-config)# network 192.168.30.0 255.255.255.0\nRouter(dhcp-config)# default-router 192.168.30.1\nRouter(dhcp-config)# dns-server 192.168.30.2\n```\n\n> 제외 주소는 풀 안이 아니라 **전역 설정 모드**에서 정한다. 게이트웨이 명령의 이름은 gateway가 아니라 default-router이다.",
   "keyPoints": [
    "line vty 0 4는 원격 접속용 다섯 회선을 한꺼번에 설정한다.",
    "password로 암호를 정하고 login으로 암호를 묻게 한다.",
    "exec-timeout은 분, 초 순서로 쓴다.",
    "enable password와 enable secret을 모두 설정하면 enable secret이 우선한다.",
    "DHCP 제외 주소는 전역 설정 모드에서 ip dhcp excluded-address로 정한다."
   ],
   "sources": [
    {
     "title": "Cisco: Configuring Security with Passwords, Privileges, and Logins",
     "url": "https://cisco.com/en/US/docs/ios-xml/ios/sec_usr_cfg/configuration/15-1sg/sec-cfg-sec-4cli.html"
    },
    {
     "title": "Cisco: Configuring the Cisco IOS DHCP Server",
     "url": "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipaddr_dhcp/configuration/15-mt/dhcp-15-mt-book/config-dhcp-server.html"
    },
    {
     "title": "Cisco: banner motd 명령",
     "url": "https://www.cisco.com/E-Learning/bulk/public/tac/cim/cib/using_cisco_ios_software/cmdrefs/banner_motd.htm"
    }
   ]
  },
  {
   "id": "kp4-u01-c04",
   "summary": "정적 경로와 기본 경로, RIP·OSPF, 액세스 리스트를 설정하는 명령을 다룬다. 목적지를 네트워크 주소로 바꾸는 계산과 와일드카드 마스크가 자주 함께 나온다.",
   "body": "## 정적 경로\n```\nip route 목적지네트워크 서브넷마스크 다음홉\n```\n\n목적지에는 호스트 주소가 아니라 **네트워크 주소**를 쓴다.\n\n예: 100.50.77.9/21이 있는 네트워크로 가는 패킷을 10.0.0.2로 보낸다. /21의 블록 크기는 8이고 77을 넘지 않는 8의 배수는 72이므로 네트워크 주소는 100.50.72.0, 마스크는 255.255.248.0이다.\n\n```\nRouter(config)# ip route 100.50.72.0 255.255.248.0 10.0.0.2\n```\n\n## 기본 경로를 정하는 세 명령\n| 명령 | 언제 쓰나 | 뒤에 쓰는 값 |\n|---|---|---|\n| `ip route 0.0.0.0 0.0.0.0 다음홉` | 라우팅을 하는 라우터의 기본 경로 | 다음 홉 주소 |\n| `ip default-network` | 라우팅을 할 때, 아는 네트워크를 기본 경로 후보로 삼는다 | **네트워크** 주소 |\n| `ip default-gateway` | **IP 라우팅을 끈** 장비가 쓸 게이트웨이 | 게이트웨이 주소 |\n\n지시문이 '디폴트 네트워크'인지 '디폴트 게이트웨이'인지 보고 명령을 고른다.\n\n## RIP\n```\nRouter(config)# router rip\nRouter(config-router)# version 2\nRouter(config-router)# network 10.0.0.0\n```\n\n`network`에는 이 라우터가 직접 연결된 네트워크를 클래스 단위 주소로 적는다. 마스크는 쓰지 않는다. `version`을 적지 않으면 버전 1만 보내고 1과 2를 모두 받는다.\n\n## OSPF\n```\nRouter(config)# router ospf 1\nRouter(config-router)# network 172.16.8.0 0.0.0.255 area 0\n```\n\n- `router ospf` 뒤의 숫자는 프로세스 번호로, 라우터 안에서만 쓰므로 이웃과 달라도 된다.\n- `network`에는 **와일드카드 마스크**와 영역(area)을 함께 쓴다.\n- 와일드카드 마스크는 255.255.255.255에서 서브넷 마스크를 뺀 값이다. /24는 0.0.0.255, /22(255.255.252.0)는 0.0.3.255이다.\n\n## 액세스 리스트(ACL)\n| 종류 | 번호 | 검사하는 것 |\n|---|---|---|\n| 표준 | 1~99, 1300~1999 | 출발지 주소 |\n| 확장 | 100~199, 2000~2699 | 출발지·목적지 주소, 프로토콜, 포트 |\n\n```\nRouter(config)# access-list 20 permit 192.168.7.0 0.0.0.255\nRouter(config)# interface fastethernet 0/0\nRouter(config-if)# ip access-group 20 in\n```\n\n- 위에서부터 차례로 비교해 처음 맞는 줄을 적용한다.\n- 끝에는 보이지 않는 **모두 거부**가 있다. 그래서 거부 규칙만 쓰면 나머지도 모두 막힌다.\n- 만든 것만으로는 동작하지 않는다. 인터페이스에서 `ip access-group 번호 in` 또는 `out`으로 적용한다. `in`은 라우터로 들어오는 쪽, `out`은 나가는 쪽이다.\n\n> `ip route`에는 서브넷 마스크, OSPF와 ACL에는 와일드카드 마스크를 쓴다.",
   "keyPoints": [
    "ip route는 목적지 네트워크, 서브넷 마스크, 다음 홉 순서로 쓴다.",
    "기본 경로는 ip route 0.0.0.0 0.0.0.0 다음 홉이다.",
    "ip default-gateway는 IP 라우팅을 끈 장비에서 쓴다.",
    "OSPF의 network에는 와일드카드 마스크와 area를 쓴다.",
    "표준 ACL은 1~99, 확장 ACL은 100~199이며 끝에 모두 거부가 숨어 있다."
   ],
   "sources": [
    {
     "title": "Cisco: Configure a Gateway of Last Resort Using IP Commands",
     "url": "https://www.cisco.com/c/en/us/support/docs/ip/routing-information-protocol-rip/16448-default.html"
    },
    {
     "title": "Cisco: Configure Commonly Used IP ACLs",
     "url": "https://www.cisco.com/c/en/us/support/docs/security/ios-firewall/23602-confaccesslists.html"
    },
    {
     "title": "Cisco: ip route 명령",
     "url": "https://www.cisco.com/E-Learning/bulk/public/tac/cim/cib/using_cisco_ios_software/cmdrefs/ip_route.htm"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "kp2-u01-c05-q1",
   "conceptId": "kp2-u01-c05",
   "type": "mc",
   "stem": "FTP 사이트를 만들면서, 클라이언트가 원하면 SSL로 접속하고 원하지 않으면 SSL 없이도 접속하게 하려고 한다. SSL 설정에서 골라야 할 옵션은?",
   "choices": [
    "SSL 사용 안 함",
    "SSL 필요",
    "SSL 허용",
    "암시적 FTPS"
   ],
   "answer": 2,
   "explanation": "SSL 허용은 SSL 사용을 클라이언트의 선택에 맡긴다. SSL 필요는 SSL을 쓰지 않는 접속을 받지 않고, SSL 사용 안 함은 SSL 자체를 쓰지 않는다. 암시적 FTPS는 포트 990에서 처음부터 SSL로 연결하는 방식이다.",
   "difficulty": 1
  },
  {
   "id": "kp2-u01-c05-q2",
   "conceptId": "kp2-u01-c05",
   "type": "short",
   "stem": "빈칸 ①, ②에 들어갈 포트 번호를 숫자로 쓰시오.",
   "code": "FTP 사이트 바인딩의 기본 포트      : ①\n암시적(Implicit) FTPS를 쓸 때의 포트 : ②",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "21"
    ],
    [
     "990"
    ]
   ],
   "explanation": "FTP의 제어 연결은 기본으로 포트 21을 쓴다. 명령을 보내기 전에 SSL 연결부터 맺는 암시적 FTPS는 포트 990을 쓴다.",
   "difficulty": 1
  },
  {
   "id": "kp2-u01-c05-q3",
   "conceptId": "kp2-u01-c05",
   "type": "short",
   "stem": "다음 지시에 맞게 FTP 사이트의 인증 및 권한 부여 화면을 채우려고 한다. ①, ②에 들어갈 말을 쓰시오.",
   "code": "[지시] Windows 계정 webmaster만 로그인해서 파일을\n       내려받고 올릴 수 있게 하시오.\n\n인증          : ①\n액세스 허용   : 지정된 사용자 - webmaster\n사용 권한     : 읽기, ②",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "기본",
     "기본 인증",
     "basic",
     "basic authentication"
    ],
    [
     "쓰기",
     "쓰기 권한",
     "write"
    ]
   ],
   "explanation": "계정 이름과 암호로 로그인하게 하려면 기본 인증을 고르고, 익명 인증은 고르지 않는다. 내려받기에는 읽기, 올리기에는 쓰기 권한이 필요하므로 둘 다 선택한다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c05-q4",
   "conceptId": "kp2-u01-c05",
   "type": "short",
   "stem": "다음 지시에 맞게 값을 넣으려고 한다. ①, ②에 들어갈 값을 쓰시오.",
   "code": "[지시 1] 210.100.20.128/26 대역의 접속을 허용하시오.\n  허용 항목 - 주소: 210.100.20.128  마스크: ①\n[지시 2] 명령이 없는 세션을 3분 뒤에 끊으시오.\n  고급 설정 - 제어 채널 시간 제한: ②",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "255.255.255.192"
    ],
    [
     "180",
     "180초"
    ]
   ],
   "explanation": "/26은 앞의 26비트가 1이므로 마스크의 마지막 옥텟이 11000000, 곧 192이다. 시간 제한 칸의 단위는 초이므로 3분은 3 × 60 = 180으로 바꿔 넣는다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c05-q5",
   "conceptId": "kp2-u01-c05",
   "type": "mc",
   "stem": "수동(Passive) 모드로 접속하는 클라이언트를 위해 데이터 채널이 쓸 포트 범위를 5000-6000으로 정하고, 방화벽에서도 그 범위만 열려고 한다. IIS에서 포트 범위를 넣는 기능은?",
   "choices": [
    "FTP 방화벽 지원",
    "FTP 메시지",
    "FTP 권한 부여 규칙",
    "FTP IP 주소 및 도메인 제한"
   ],
   "answer": 0,
   "explanation": "수동 모드의 데이터 채널 포트 범위와 방화벽의 외부 IP 주소는 FTP 방화벽 지원에서 정한다. 권한 부여 규칙은 사용자별 읽기·쓰기를, IP 주소 및 도메인 제한은 접속할 수 있는 클라이언트 주소를 정한다. FTP 메시지는 접속·종료 때 보여 줄 문구를 적는 곳이다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u02-c01-q1",
   "conceptId": "kp2-u02-c01",
   "type": "short",
   "stem": "다음 지시를 계정 잠금 정책에 넣으려고 한다. ①, ②에 들어갈 값을 숫자로 쓰시오.",
   "code": "[지시] 암호를 5번 틀리면 계정을 잠그고,\n       관리자가 직접 풀 때까지 잠근 상태로 두시오.\n\n계정 잠금 임계값 : ①\n계정 잠금 기간   : ②",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "5",
     "5번",
     "5회"
    ],
    [
     "0",
     "0분"
    ]
   ],
   "explanation": "임계값은 계정을 잠그기까지의 실패 횟수이므로 5이다. 잠금 기간을 0으로 두면 시간이 지나도 저절로 풀리지 않고 관리자가 직접 풀어야 한다. 임계값을 0으로 두면 아예 잠그지 않는다는 뜻이므로 혼동하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u02-c01-q2",
   "conceptId": "kp2-u02-c01",
   "type": "short",
   "stem": "다음 지시에 해당하는 암호 정책의 이름을 ①, ②에 쓰시오.",
   "code": "① 최근에 쓴 암호 5개는 다시 쓸 수 없게 한다.\n② 암호를 바꾼 지 90일이 지나면 새 암호로 바꾸게 한다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "최근 암호 기억",
     "최근 암호 기억 개수",
     "enforce password history"
    ],
    [
     "최대 암호 사용 기간",
     "maximum password age"
    ]
   ],
   "explanation": "예전에 쓴 암호를 다시 쓰지 못하게 하는 정책은 최근 암호 기억이고, 일정 날수가 지나면 암호를 바꾸게 하는 정책은 최대 암호 사용 기간이다. 최소 암호 사용 기간은 바꾼 뒤 그 날수가 지나야 다시 바꿀 수 있게 하는 정책이다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u02-c01-q3",
   "conceptId": "kp2-u02-c01",
   "type": "mc",
   "stem": "'암호는 복잡성을 만족해야 함'을 사용으로 두고 최소 암호 길이를 8로 정했다. 사용자 minsu가 새 암호로 쓸 수 있는 것은?",
   "choices": [
    "network2027",
    "Ab1!xy",
    "NETWORK!!",
    "Network2027"
   ],
   "answer": 3,
   "explanation": "Network2027은 11자이고 대문자·소문자·숫자의 세 가지가 섞여 조건을 만족한다. network2027은 소문자와 숫자, NETWORK!!은 대문자와 특수 문자의 두 가지뿐이다. Ab1!xy는 네 가지를 섞었지만 6자라서 최소 길이 8에 모자란다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u02-c01-q4",
   "conceptId": "kp2-u02-c01",
   "type": "short",
   "stem": "실행 창에 입력할 이름을 ①, ②에 확장자까지 쓰시오.",
   "code": "① 로컬 보안 정책\n② 로컬 사용자 및 그룹",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "secpol.msc"
    ],
    [
     "lusrmgr.msc"
    ]
   ],
   "explanation": "로컬 보안 정책은 secpol.msc, 로컬 사용자 및 그룹은 lusrmgr.msc로 연다. 이름의 sec은 보안(security), pol은 정책(policy)에서, lusrmgr는 local user manager에서 온 것으로 기억하면 쉽다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u02-c01-q5",
   "conceptId": "kp2-u02-c01",
   "type": "short",
   "stem": "Administrator 계정의 이름을 바꾸고 Guest 계정으로 로그온하지 못하게 하려고 한다. ①, ②에 들어갈 말을 쓰시오.",
   "code": "로컬 보안 정책 - 로컬 정책 - ①\n  계정: Administrator 계정 이름 바꾸기 : 새 이름 입력\n  계정: Guest 계정 상태               : ②",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "보안 옵션",
     "security options"
    ],
    [
     "사용 안 함",
     "사용안함",
     "disabled"
    ]
   ],
   "explanation": "두 설정은 모두 로컬 정책 아래의 보안 옵션에 있다. Guest 계정은 상태를 사용 안 함으로 두면 로그온할 수 없다. 사용자 권한 할당은 로컬 로그온 허용 같은 권리를 누구에게 줄지 정하는 곳이다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u02-c01-q6",
   "conceptId": "kp2-u02-c01",
   "type": "mc",
   "stem": "특정 폴더의 파일을 누가 열거나 지웠는지 보안 로그에 남기려고 한다. 감사 정책에서 사용으로 바꿔야 할 항목은?",
   "choices": [
    "로그온 이벤트 감사",
    "개체 액세스 감사",
    "계정 관리 감사",
    "정책 변경 감사"
   ],
   "answer": 1,
   "explanation": "파일·폴더·프린터 같은 개체에 접근한 기록은 개체 액세스 감사로 남기며, 대상 폴더에도 감사 설정을 해야 한다. 로그온 이벤트 감사는 로그온·로그오프를, 계정 관리 감사는 사용자·그룹의 변경을, 정책 변경 감사는 정책 자체의 변경을 기록한다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u02-c02-q1",
   "conceptId": "kp2-u02-c02",
   "type": "short",
   "stem": "실행 중인 World Wide Web Publishing Service를 지금 멈추고, 앞으로 사람이나 다른 프로그램도 시작할 수 없게 하려고 한다. 서비스 속성에서 ①, ②에 들어갈 말을 쓰시오.",
   "code": "서비스 상태에서 누를 단추 : ①\n시작 유형                 : ②",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "중지",
     "stop"
    ],
    [
     "사용 안 함",
     "사용안함",
     "disabled"
    ]
   ],
   "explanation": "실행 중인 서비스를 멈추려면 중지를 누르고, 다시 시작하지 못하게 하려면 시작 유형을 사용 안 함으로 둔다. 시작 유형만 바꾸면 이미 실행 중인 서비스는 그대로 돈다. 수동은 요청이 있으면 시작되므로 지시에 맞지 않는다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u02-c02-q2",
   "conceptId": "kp2-u02-c02",
   "type": "short",
   "stem": "실행 창에 입력할 이름을 ①, ②, ③에 확장자까지 쓰시오.",
   "code": "① 이벤트 뷰어\n② 서비스\n③ 작업 스케줄러",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "eventvwr.msc"
    ],
    [
     "services.msc"
    ],
    [
     "taskschd.msc"
    ]
   ],
   "explanation": "이벤트 뷰어는 eventvwr.msc, 서비스는 services.msc, 작업 스케줄러는 taskschd.msc이다. 성능 모니터는 perfmon.msc, 컴퓨터 관리는 compmgmt.msc로 연다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u02-c02-q3",
   "conceptId": "kp2-u02-c02",
   "type": "mc",
   "stem": "폴더 DATA의 공유 권한은 사용자 kim에게 읽기, NTFS 권한은 kim에게 수정으로 주었다. 다른 권한은 없다. kim이 다른 PC에서 네트워크로 DATA에 접근할 때 할 수 있는 일은?",
   "choices": [
    "파일을 읽을 수만 있다",
    "파일을 읽고 고치고 지울 수 있다",
    "접근이 완전히 거부된다",
    "모든 권한을 가진다"
   ],
   "answer": 0,
   "explanation": "네트워크로 접근하면 공유 권한과 NTFS 권한을 함께 따져 더 제한적인 쪽이 적용되므로 읽기만 된다. 서버에 직접 로그온해 로컬로 열 때는 공유 권한이 적용되지 않아 NTFS의 수정 권한을 쓸 수 있다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u02-c02-q4",
   "conceptId": "kp2-u02-c02",
   "type": "mc",
   "stem": "작업 스케줄러로 매일 새벽 3시에 backup.bat을 실행하려고 한다. 설정이 바르게 짝지어진 것은?",
   "choices": [
    "트리거: backup.bat / 동작: 매일 03:00",
    "트리거: 로그온할 때 / 동작: 프로그램 시작 - backup.bat",
    "트리거: 매일 03:00 / 동작: 프로그램 시작 - backup.bat",
    "트리거: 매일 03:00 / 동작: 메시지 표시 - backup.bat"
   ],
   "answer": 2,
   "explanation": "트리거에는 언제 시작할지(매일 03:00), 동작에는 무엇을 할지(프로그램 시작 - backup.bat)를 넣는다. 로그온할 때를 트리거로 고르면 정해진 시각에 실행되지 않고, 메시지 표시는 파일을 실행하는 동작이 아니다.",
   "difficulty": 1
  },
  {
   "id": "kp2-u02-c02-q5",
   "conceptId": "kp2-u02-c02",
   "type": "short",
   "stem": "원격 데스크톱과 공유 폴더에 대한 설명이다. ①에는 숫자, ②에는 알맞은 권한 이름을 쓰시오.",
   "code": "원격 데스크톱(RDP)의 기본 포트 번호 : ①\n공유 권한의 세 단계                : ②, 변경, 모든 권한",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "3389"
    ],
    [
     "읽기",
     "read"
    ]
   ],
   "explanation": "원격 데스크톱 프로토콜(RDP)은 기본으로 포트 3389를 쓴다. 공유 권한은 읽기·변경·모든 권한의 세 단계이며, 내용을 보기만 하고 고치지 못하게 하려면 읽기를 준다.",
   "difficulty": 1
  },
  {
   "id": "kp3-u01-c01-q1",
   "conceptId": "kp3-u01-c01",
   "type": "short",
   "stem": "호스트의 IP 주소가 192.168.100.150/26일 때 네트워크 주소(①)와 브로드캐스트 주소(②)를 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "192.168.100.128",
     "192.168.100.128/26"
    ],
    [
     "192.168.100.191"
    ]
   ],
   "explanation": "/26의 마스크는 255.255.255.192이고 블록 크기는 64이다. 0, 64, 128, 192 가운데 150을 넘지 않는 값은 128이므로 네트워크 주소는 192.168.100.128이다. 다음 블록이 192이므로 브로드캐스트 주소는 192.168.100.191이다.",
   "difficulty": 2
  },
  {
   "id": "kp3-u01-c01-q2",
   "conceptId": "kp3-u01-c01",
   "type": "short",
   "stem": "호스트의 IP 주소가 172.16.77.10/20일 때 네트워크 주소(①)와 사용 가능한 마지막 호스트 주소(②)를 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "172.16.64.0",
     "172.16.64.0/20"
    ],
    [
     "172.16.79.254"
    ]
   ],
   "explanation": "/20의 마스크는 255.255.240.0이고 세 번째 옥텟의 블록 크기는 16이다. 77을 넘지 않는 16의 배수는 64이므로 네트워크 주소는 172.16.64.0이다. 다음 블록이 80이므로 브로드캐스트는 172.16.79.255이고, 마지막 호스트는 그보다 하나 작은 172.16.79.254이다.",
   "difficulty": 3
  },
  {
   "id": "kp3-u01-c01-q3",
   "conceptId": "kp3-u01-c01",
   "type": "mc",
   "stem": "PC의 IP 주소가 10.10.5.40/27이다. 라우터를 거치지 않고 이 PC와 통신할 수 있는 같은 네트워크의 호스트 주소는?",
   "choices": [
    "10.10.5.30",
    "10.10.5.64",
    "10.10.5.95",
    "10.10.5.62"
   ],
   "answer": 3,
   "explanation": "/27의 블록 크기는 32이므로 10.10.5.40은 10.10.5.32 ~ 10.10.5.63 블록에 속한다. 10.10.5.62는 이 범위의 마지막 호스트 주소이다. 10.10.5.30은 0 블록, 10.10.5.64와 10.10.5.95는 64 블록에 속해 다른 네트워크이다.",
   "difficulty": 2
  },
  {
   "id": "kp3-u01-c01-q4",
   "conceptId": "kp3-u01-c01",
   "type": "short",
   "stem": "프리픽스가 /27인 네트워크의 서브넷 마스크(①)와 사용 가능한 호스트 수(②)를 쓰시오.",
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
     "30개",
     "30대"
    ]
   ],
   "explanation": "/27은 마지막 옥텟의 앞 3비트가 1이므로 128 + 64 + 32 = 224이다. 호스트 비트는 5개이므로 2의 5제곱인 32에서 네트워크 주소와 브로드캐스트 주소를 뺀 30개를 쓸 수 있다.",
   "difficulty": 1
  },
  {
   "id": "kp3-u01-c01-q5",
   "conceptId": "kp3-u01-c01",
   "type": "mc",
   "stem": "다음 중 RFC 1918의 사설 IP 주소에 해당하는 것은?",
   "choices": [
    "172.32.1.10",
    "172.31.200.5",
    "192.169.0.1",
    "11.0.0.1"
   ],
   "answer": 1,
   "explanation": "B 클래스의 사설 주소는 172.16.0.0 ~ 172.31.255.255이므로 172.31.200.5가 여기에 든다. 172.32.1.10은 범위를 벗어났고, C 클래스는 192.168로 시작해야 하므로 192.169.0.1도 아니다. A 클래스의 사설 주소는 10으로 시작하는 것뿐이다.",
   "difficulty": 1
  },
  {
   "id": "kp3-u01-c01-q6",
   "conceptId": "kp3-u01-c01",
   "type": "short",
   "stem": "2진수로 적힌 다음 IP 주소를 점으로 구분한 10진수로 쓰시오.",
   "code": "11000000.10101000.00001010.11001000",
   "answers": [
    [
     "192.168.10.200"
    ]
   ],
   "explanation": "옥텟마다 1인 자리의 값을 더한다. 11000000은 128 + 64 = 192, 10101000은 128 + 32 + 8 = 168, 00001010은 8 + 2 = 10, 11001000은 128 + 64 + 8 = 200이다.",
   "difficulty": 1
  },
  {
   "id": "kp3-u01-c02-q1",
   "conceptId": "kp3-u01-c02",
   "type": "short",
   "stem": "다음은 라우팅 프로토콜이 경로를 고를 때 쓰는 메트릭이다. ①, ②에 해당하는 라우팅 프로토콜의 이름을 영문 약어로 쓰시오.",
   "code": "① 메트릭: 홉(hop) 수, 최대 15홉, 거리 벡터 방식\n② 메트릭: 비용(cost), 링크 상태 방식, 영역 0이 백본",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "RIP",
     "RIPv1",
     "RIPv2"
    ],
    [
     "OSPF",
     "OSPFv2",
     "OSPFv3"
    ]
   ],
   "explanation": "거쳐 가는 라우터의 수, 곧 홉 수만으로 경로를 고르는 거리 벡터 프로토콜은 RIP이다. OSPF는 링크의 비용을 더해 가장 작은 경로를 고르는 링크 상태 프로토콜이다.",
   "difficulty": 1
  },
  {
   "id": "kp3-u01-c02-q2",
   "conceptId": "kp3-u01-c02",
   "type": "short",
   "stem": "설명에 해당하는 프로토콜의 이름을 영문 약어로 쓰시오.",
   "code": "① 같은 네트워크에서 IP 주소에 해당하는 MAC 주소를 알아낸다.\n② 오류 보고와 제어 메시지를 전달하며 ping 명령이 사용한다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "ARP"
    ],
    [
     "ICMP",
     "ICMPv4"
    ]
   ],
   "explanation": "목적지의 IP 주소는 알지만 MAC 주소를 모를 때 ARP로 물어본다. ICMP는 IP 통신의 오류를 보고하고 상태를 점검하는 프로토콜로, ping은 ICMP의 에코 요청과 에코 응답을 쓴다.",
   "difficulty": 1
  },
  {
   "id": "kp3-u01-c02-q3",
   "conceptId": "kp3-u01-c02",
   "type": "mc",
   "stem": "서비스와 기본 포트 번호, 전송 계층 프로토콜이 바르게 짝지어진 것은?",
   "choices": [
    "TFTP - TCP 69",
    "SMTP - UDP 25",
    "SNMP - UDP 161",
    "SSH - TCP 23"
   ],
   "answer": 2,
   "explanation": "SNMP의 관리 요청은 UDP 161을 쓰고, 트랩은 UDP 162로 보낸다. TFTP는 포트 69가 맞지만 UDP를 쓰고, SMTP는 TCP 25이다. SSH는 TCP 22이며 TCP 23은 Telnet이다.",
   "difficulty": 2
  },
  {
   "id": "kp3-u01-c02-q4",
   "conceptId": "kp3-u01-c02",
   "type": "short",
   "stem": "설명에 해당하는 용어를 영문 약어로 쓰시오.",
   "code": "① 스위치 하나를 논리적으로 나누어 브로드캐스트 영역을 분리한다.\n② SNMP로 수집한 네트워크 트래픽을 그래프로 그려 주는 도구이다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "VLAN",
     "Virtual LAN",
     "가상랜",
     "가상 LAN"
    ],
    [
     "MRTG",
     "Multi Router Traffic Grapher"
    ]
   ],
   "explanation": "VLAN은 물리적 배치와 관계없이 스위치 포트 등을 논리적으로 묶어 브로드캐스트 영역을 나누는 기술이다. MRTG는 SNMP로 장비의 값을 읽어 트래픽 변화를 그래프로 보여 주는 도구이다. VPN은 공중망을 사설망처럼 쓰는 기술이므로 구별한다.",
   "difficulty": 2
  },
  {
   "id": "kp3-u01-c02-q5",
   "conceptId": "kp3-u01-c02",
   "type": "mc",
   "stem": "웹 서버 여러 대 앞에서 IP 주소와 TCP·UDP 포트 번호를 보고 접속을 나눠 보내 부하를 분산하는 장비는?",
   "choices": [
    "L2 스위치",
    "L4 스위치",
    "리피터",
    "브리지"
   ],
   "answer": 1,
   "explanation": "전송 계층의 포트 번호까지 보고 서버 부하를 분산하는 장비는 L4 스위치이다. L2 스위치와 브리지는 MAC 주소를 기준으로 프레임을 전달하고, 리피터는 신호를 다시 만들어 보낼 뿐이다.",
   "difficulty": 1
  },
  {
   "id": "kp3-u01-c02-q6",
   "conceptId": "kp3-u01-c02",
   "type": "short",
   "stem": "①에는 숫자를, ②에는 RAID 레벨의 숫자를 쓰시오.",
   "code": "① IPv6 주소의 길이(비트)\n② 같은 데이터를 두 디스크에 똑같이 저장하는 미러링 방식",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "128",
     "128비트",
     "128bit"
    ],
    [
     "1",
     "RAID 1",
     "RAID-1",
     "레벨 1"
    ]
   ],
   "explanation": "IPv6 주소는 128비트로, 32비트인 IPv4보다 네 배 길다. 같은 데이터를 두 디스크에 똑같이 기록하는 미러링은 RAID 1이다. RAID 0은 나눠 저장하는 스트라이핑이라 복구할 수 없고, RAID 5는 패리티로 복구한다.",
   "difficulty": 1
  },
  {
   "id": "kp3-u01-c03-q1",
   "conceptId": "kp3-u01-c03",
   "type": "short",
   "stem": "리눅스에서 사용자 계정 lee를 만들고(①), 그 계정의 암호를 정하려고(②) 한다. root로 입력할 명령을 쓰시오. 옵션은 쓰지 않는다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "useradd lee",
     "adduser lee"
    ],
    [
     "passwd lee"
    ]
   ],
   "explanation": "계정을 만드는 명령은 useradd이고, 암호를 정하거나 바꾸는 명령은 passwd이다. 계정 이름 없이 passwd만 입력하면 현재 사용자의 암호를 바꾸게 되므로 이름을 꼭 적는다.",
   "difficulty": 1
  },
  {
   "id": "kp3-u01-c03-q2",
   "conceptId": "kp3-u01-c03",
   "type": "short",
   "stem": "파일 report.sh에 다음 지시를 적용하는 명령을 쓰시오. ①은 숫자 세 자리로 권한을 지정한다.",
   "code": "① 권한을 rwxr-xr--로 바꾼다.\n② 소유자를 kim, 그룹을 dev로 한 번에 바꾼다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "chmod 754 report.sh",
     "chmod 0754 report.sh"
    ],
    [
     "chown kim:dev report.sh",
     "chown kim.dev report.sh"
    ]
   ],
   "explanation": "소유자 rwx는 4+2+1=7, 그룹 r-x는 4+1=5, 기타 r--는 4이므로 754이다. 소유자와 그룹을 함께 바꿀 때는 chown 뒤에 소유자:그룹을 적는다.",
   "difficulty": 2
  },
  {
   "id": "kp3-u01-c03-q3",
   "conceptId": "kp3-u01-c03",
   "type": "short",
   "stem": "다음 일을 하는 명령을 옵션까지 쓰시오.",
   "code": "① 지금까지 입력한 명령의 기록 목록을 모두 지운다.\n② PID가 1234인 프로세스를 KILL 신호로 강제 종료한다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "history -c"
    ],
    [
     "kill -9 1234",
     "kill -KILL 1234",
     "kill -SIGKILL 1234",
     "kill -s 9 1234",
     "kill -n 9 1234",
     "kill -s KILL 1234",
     "kill -s SIGKILL 1234"
    ]
   ],
   "explanation": "history는 입력한 명령의 기록을 보여 주고, -c 옵션은 그 기록을 모두 지운다. kill에 신호를 정하지 않으면 TERM을 보내 정상 종료를 요청하지만, 신호 9(KILL)는 프로세스가 막을 수 없어 강제로 끝난다.",
   "difficulty": 2
  },
  {
   "id": "kp3-u01-c03-q4",
   "conceptId": "kp3-u01-c03",
   "type": "mc",
   "stem": "리눅스 서버에서 /proc/sys/net/ipv4/icmp_echo_ignore_all의 값을 1에서 0으로 바꾸었다. 결과로 옳은 것은? (방화벽은 ICMP를 막지 않는다.)",
   "choices": [
    "ping 요청에 응답하지 않게 된다",
    "ping 요청에 응답하게 된다",
    "모든 TCP 연결이 끊긴다",
    "서버가 라우터로 동작하게 된다"
   ],
   "answer": 1,
   "explanation": "이 값은 에코 요청을 모두 무시할지를 뜻하므로 1이면 응답하지 않고, 0이면 응답한다. TCP 연결과는 관계가 없다. 패킷을 전달하는 라우터로 동작하게 하는 값은 ip_forward이다.",
   "difficulty": 2
  },
  {
   "id": "kp3-u01-c03-q5",
   "conceptId": "kp3-u01-c03",
   "type": "short",
   "stem": "설명에 해당하는 설정 파일을 절대 경로로 쓰시오.",
   "code": "① nameserver 항목으로 DNS 서버의 주소를 지정한다.\n② http 80/tcp처럼 서비스 이름과 포트 번호의 짝이 적혀 있다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "/etc/resolv.conf"
    ],
    [
     "/etc/services"
    ]
   ],
   "explanation": "이름 풀이에 쓸 DNS 서버는 /etc/resolv.conf에 nameserver 항목으로 적는다. 서비스 이름과 포트 번호, 프로토콜의 짝은 /etc/services에 있다. /etc/hosts는 호스트 이름과 IP 주소의 짝을 적는 파일이다.",
   "difficulty": 2
  },
  {
   "id": "kp3-u01-c03-q6",
   "conceptId": "kp3-u01-c03",
   "type": "mc",
   "stem": "다음과 같은 결과를 보여 주는 명령은?",
   "code": "Kernel IP routing table\nDestination     Gateway         Genmask         Flags   MSS Window  irtt Iface\n0.0.0.0         192.168.0.1     0.0.0.0         UG        0 0          0 eth0\n192.168.0.0     0.0.0.0         255.255.255.0   U         0 0          0 eth0",
   "choices": [
    "ps -ef",
    "df -h",
    "ls -al",
    "netstat -rn"
   ],
   "answer": 3,
   "explanation": "목적지·게이트웨이·넷마스크·인터페이스가 나오는 표는 라우팅 테이블이며, netstat의 -r 옵션으로 본다. -n을 붙이면 이름 대신 숫자로 보여 준다. ps는 프로세스, df는 디스크 사용량, ls는 파일 목록을 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "kp3-u01-c04-q1",
   "conceptId": "kp3-u01-c04",
   "type": "short",
   "stem": "설명에 해당하는 공격의 이름을 쓰시오.",
   "code": "① TCP 연결 요청 패킷만 대량으로 보내 서버의 연결 대기열을 가득 채운다.\n② 출발지를 피해자의 주소로 속인 ICMP 에코 요청을 브로드캐스트로 보낸다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "SYN Flooding",
     "SYN Flood",
     "SYN 플러딩",
     "SYN 플러드",
     "TCP SYN Flooding",
     "TCP SYN Flood",
     "신 플러딩",
     "SYN Flooding 공격",
     "SYN 플러딩 공격",
     "SYN Flooding Attack",
     "SYN Flood Attack",
     "SYN Flood 공격",
     "SYN 플러드 공격",
     "TCP SYN 플러딩"
    ],
    [
     "Smurf",
     "스머프",
     "Smurf 공격",
     "스머프 공격",
     "Smurf Attack",
     "스머핑",
     "Smurfing"
    ]
   ],
   "explanation": "연결 요청만 보내고 마지막 확인을 하지 않아 반쯤 열린 연결로 대기열을 채우는 공격은 SYN Flooding이다. Smurf는 출발지를 피해자로 속인 ICMP 에코 요청을 브로드캐스트 주소로 보내, 많은 호스트의 응답이 피해자에게 몰리게 한다.",
   "difficulty": 2
  },
  {
   "id": "kp3-u01-c04-q2",
   "conceptId": "kp3-u01-c04",
   "type": "mc",
   "stem": "같은 LAN의 공격자가 가짜 응답을 보내 게이트웨이의 MAC 주소를 자기 것으로 속이고 트래픽을 가로챘다. 이 공격에 대한 대응으로 가장 알맞은 것은?",
   "choices": [
    "서버의 TCP 연결 대기열을 늘린다",
    "게이트웨이의 MAC 주소를 정적 ARP로 등록한다",
    "라우터에서 직접 브로드캐스트를 막는다",
    "DNS 서버를 두 대로 늘린다"
   ],
   "answer": 1,
   "explanation": "IP 주소에 대응하는 MAC 주소를 속이는 ARP 스푸핑이므로, 게이트웨이의 짝을 정적 ARP로 고정하면 가짜 응답으로 바뀌지 않는다. 연결 대기열은 SYN Flooding, 직접 브로드캐스트 차단은 Smurf에 대한 대응이다. DNS 서버의 수는 이 공격과 관계가 없다.",
   "difficulty": 2
  },
  {
   "id": "kp3-u01-c04-q3",
   "conceptId": "kp3-u01-c04",
   "type": "short",
   "stem": "설명에 해당하는 보안 장비나 시스템의 이름을 쓰시오. ①은 영문 약어로 쓴다.",
   "code": "① 공격을 탐지할 뿐 아니라 자동으로 차단까지 한다.\n② 공격자를 끌어들여 행동과 수법을 살피기 위한 미끼 시스템이다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "IPS",
     "침입방지시스템",
     "침입 방지 시스템",
     "Intrusion Prevention System"
    ],
    [
     "허니팟",
     "허니 팟",
     "Honeypot",
     "Honey pot"
    ]
   ],
   "explanation": "침입을 탐지하는 데 그치지 않고 바로 차단까지 하는 것은 IPS이다. 탐지해서 알리기만 하면 IDS이다. 일부러 공격자를 끌어들여 행동을 분석하는 미끼 시스템은 허니팟이다.",
   "difficulty": 1
  },
  {
   "id": "kp3-u01-c04-q4",
   "conceptId": "kp3-u01-c04",
   "type": "mc",
   "stem": "암호 알고리즘과 방식이 바르게 짝지어진 것은?",
   "choices": [
    "AES - 대칭키",
    "RSA - 해시",
    "SHA-256 - 공개키",
    "MD5 - 대칭키"
   ],
   "answer": 0,
   "explanation": "AES는 암호화와 복호화에 같은 키를 쓰는 대칭키 방식이다. RSA는 공개키와 개인키를 쓰는 공개키 방식이고, SHA-256과 MD5는 일정한 길이의 값을 만드는 해시 함수이다.",
   "difficulty": 1
  },
  {
   "id": "kp3-u01-c04-q5",
   "conceptId": "kp3-u01-c04",
   "type": "short",
   "stem": "설명에 해당하는 용어를 쓰시오.",
   "code": "① DNS나 hosts 파일을 조작해, 바른 주소를 입력해도 가짜 사이트로 접속하게 한다.\n② 파일을 암호화해 쓰지 못하게 하고, 풀어 주는 대가로 돈을 요구한다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "파밍",
     "Pharming"
    ],
    [
     "랜섬웨어",
     "Ransomware",
     "랜섬 웨어"
    ]
   ],
   "explanation": "바른 주소를 입력해도 가짜 사이트로 연결되게 하는 것은 파밍이다. 피싱은 사용자가 가짜 링크를 누르게 속이는 점이 다르다. 파일을 암호화하고 대가를 요구하는 악성 코드는 랜섬웨어이며, 분리 보관한 백업이 가장 중요한 대비책이다.",
   "difficulty": 1
  },
  {
   "id": "kp4-u01-c01-q1",
   "conceptId": "kp4-u01-c01",
   "type": "short",
   "stem": "사용자 모드에서 관리자 모드로(①), 관리자 모드에서 전역 설정 모드로(②) 들어가는 명령을 쓰시오. 널리 쓰는 줄임꼴도 정답으로 인정한다.",
   "code": "Router> ①\nRouter# ②\nRouter(config)#",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "enable",
     "en",
     "ena",
     "enab"
    ],
    [
     "configure terminal",
     "configure term",
     "configure t",
     "config terminal",
     "config term",
     "config t",
     "conf terminal",
     "conf term",
     "conf t"
    ]
   ],
   "explanation": "enable을 입력하면 프롬프트가 >에서 #으로 바뀌고, configure terminal을 입력하면 (config)#으로 바뀐다. 모든 설정 작업은 이 두 명령으로 시작한다.",
   "difficulty": 1
  },
  {
   "id": "kp4-u01-c01-q2",
   "conceptId": "kp4-u01-c01",
   "type": "mc",
   "stem": "프롬프트가 Router(config-if)#일 때, 한 번의 입력으로 Router# 상태로 나오는 명령은?",
   "choices": [
    "exit",
    "disable",
    "logout",
    "end"
   ],
   "answer": 3,
   "explanation": "end는 어느 설정 모드에서든 바로 관리자 모드로 나오며 Ctrl+Z도 같은 일을 한다. exit는 한 단계 위인 전역 설정 모드로만 나온다. disable은 관리자 모드에서 사용자 모드로 내려가는 명령이고, logout은 접속을 끝내는 명령이다.",
   "difficulty": 1
  },
  {
   "id": "kp4-u01-c01-q3",
   "conceptId": "kp4-u01-c01",
   "type": "short",
   "stem": "라우터의 IOS 버전을 확인하고(①), 현재 설정을 시작 설정으로 저장하는(②) 명령을 쓰시오. 널리 쓰는 줄임꼴도 정답으로 인정한다.",
   "code": "Router# ①\nRouter# ②\nDestination filename [startup-config]?",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "show version",
     "show ver",
     "show vers",
     "sh version",
     "sh ver",
     "sh vers",
     "sho version",
     "sho ver",
     "sho vers"
    ],
    [
     "copy running-config startup-config",
     "copy running-config startup",
     "copy running-config start",
     "copy running-config s",
     "copy running startup-config",
     "copy running startup",
     "copy running start",
     "copy running s",
     "copy run startup-config",
     "copy run startup",
     "copy run start",
     "copy run s",
     "copy r startup-config",
     "copy r startup",
     "copy r start",
     "copy r s",
     "copy running-config st",
     "copy run st",
     "copy ru st",
     "copy r st"
    ]
   ],
   "explanation": "IOS 버전과 가동 시간은 show version으로 본다. 저장은 동작 중인 설정(running-config)을 시작 설정(startup-config)으로 복사하는 것이므로 원본을 먼저, 대상을 나중에 쓴다. write memory도 저장하는 명령이지만 대상 파일 이름을 묻지 않으므로 이 화면과 맞지 않는다.",
   "difficulty": 1
  },
  {
   "id": "kp4-u01-c01-q4",
   "conceptId": "kp4-u01-c01",
   "type": "short",
   "stem": "라우터의 이름을 SEOUL로 바꾸는 명령을 쓰시오. 널리 쓰는 줄임꼴도 정답으로 인정한다.",
   "code": "Router(config)# (          )\nSEOUL(config)#",
   "answers": [
    [
     "hostname SEOUL",
     "host SEOUL",
     "hostn SEOUL",
     "hostna SEOUL",
     "hostnam SEOUL"
    ]
   ],
   "explanation": "이름은 전역 설정 모드에서 hostname 뒤에 적는다. 입력하면 프롬프트가 SEOUL(config)#으로 바로 바뀐다.",
   "difficulty": 1
  },
  {
   "id": "kp4-u01-c01-q5",
   "conceptId": "kp4-u01-c01",
   "type": "mc",
   "stem": "관리자가 라우터에 IP 주소를 설정한 뒤 정상 동작을 확인했다. 며칠 뒤 정전으로 라우터가 다시 켜지자 그 설정이 사라졌다. 가장 그럴듯한 원인은?",
   "choices": [
    "hostname을 설정하지 않았다",
    "show ip route로 확인하지 않았다",
    "running-config를 startup-config에 저장하지 않았다",
    "사용자 모드에서 IP 주소를 설정했다"
   ],
   "answer": 2,
   "explanation": "입력한 설정은 RAM의 running-config에만 들어가므로 저장하지 않으면 전원이 꺼질 때 사라진다. 켜질 때는 NVRAM의 startup-config를 읽는다. 사용자 모드에서는 IP 주소를 설정할 수 없고, 이름 설정이나 확인 명령은 저장과 관계가 없다.",
   "difficulty": 2
  },
  {
   "id": "kp4-u01-c01-q6",
   "conceptId": "kp4-u01-c01",
   "type": "short",
   "stem": "라우팅 테이블을 보는 명령(①)과 현재 접속한 사용자를 보는 명령(②)을 show로 시작하게 쓰시오. 널리 쓰는 줄임꼴도 정답으로 인정한다.",
   "code": "Router# ①\nRouter# ②",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "show ip route",
     "show ip ro",
     "show ip rou",
     "sh ip route",
     "sh ip ro",
     "sh ip rou",
     "sho ip route",
     "sho ip ro",
     "sho ip rou"
    ],
    [
     "show users",
     "show user",
     "sh users",
     "sh user",
     "sho users",
     "sho user",
     "sh us",
     "show us"
    ]
   ],
   "explanation": "라우팅 테이블은 show ip route로, 접속한 사용자는 show users로 본다. show ip interface brief는 인터페이스별 IP와 상태를 요약해 보여 주는 명령이므로 구별한다.",
   "difficulty": 1
  },
  {
   "id": "kp4-u01-c02-q1",
   "conceptId": "kp4-u01-c02",
   "type": "short",
   "stem": "FastEthernet 0/0에 IP 주소 192.168.50.1/24를 설정하고 켜려고 한다. ①은 인터페이스로 들어가기, ②는 주소 설정, ③은 켜기이다. 빈칸에 들어갈 명령을 쓰시오. 널리 쓰는 줄임꼴도 정답으로 인정한다.",
   "code": "Router(config)# ①\nRouter(config-if)# ②\nRouter(config-if)# ③",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "interface fastethernet 0/0",
     "interface fast 0/0",
     "interface fas 0/0",
     "interface fa 0/0",
     "interface f 0/0",
     "int fastethernet 0/0",
     "int fast 0/0",
     "int fas 0/0",
     "int fa 0/0",
     "int f 0/0",
     "interface fastether 0/0",
     "interface fasteth 0/0",
     "int fastether 0/0",
     "int fasteth 0/0"
    ],
    [
     "ip address 192.168.50.1 255.255.255.0",
     "ip addr 192.168.50.1 255.255.255.0",
     "ip add 192.168.50.1 255.255.255.0"
    ],
    [
     "no shutdown",
     "no shut",
     "no shu",
     "no sh"
    ]
   ],
   "explanation": "인터페이스 모드로 들어가 주소와 마스크를 쓰고 no shutdown으로 켠다. /24의 마스크는 255.255.255.0이다. no shutdown을 빠뜨리면 주소는 들어가도 인터페이스가 꺼진 채로 남을 수 있다.",
   "difficulty": 1
  },
  {
   "id": "kp4-u01-c02-q2",
   "conceptId": "kp4-u01-c02",
   "type": "short",
   "stem": "FastEthernet 0/0에는 이미 기본 IP 주소가 있다. 이 주소를 그대로 두고 10.20.64.1/18을 보조 주소로 추가하는 명령을 쓰시오. 널리 쓰는 줄임꼴도 정답으로 인정한다.",
   "code": "Router(config-if)# (          )",
   "answers": [
    [
     "ip address 10.20.64.1 255.255.192.0 secondary",
     "ip address 10.20.64.1 255.255.192.0 sec",
     "ip address 10.20.64.1 255.255.192.0 second",
     "ip addr 10.20.64.1 255.255.192.0 secondary",
     "ip addr 10.20.64.1 255.255.192.0 sec",
     "ip addr 10.20.64.1 255.255.192.0 second",
     "ip add 10.20.64.1 255.255.192.0 secondary",
     "ip add 10.20.64.1 255.255.192.0 sec",
     "ip add 10.20.64.1 255.255.192.0 second"
    ]
   ],
   "explanation": "/18은 세 번째 옥텟의 앞 2비트까지 1이므로 마스크가 255.255.192.0이다. 끝에 secondary를 붙여야 기존 주소를 두고 추가된다. 빠뜨리면 기본 주소가 새 주소로 바뀐다.",
   "difficulty": 2
  },
  {
   "id": "kp4-u01-c02-q3",
   "conceptId": "kp4-u01-c02",
   "type": "mc",
   "stem": "시리얼 인터페이스에 대역폭 정보를 64kbps로, DCE 쪽 클럭을 64kbps로 맞추려고 한다. 바르게 입력한 것은?",
   "choices": [
    "bandwidth 64 / clock rate 64000",
    "bandwidth 64000 / clock rate 64",
    "bandwidth 64 / clock rate 64",
    "bandwidth 64000 / clock rate 64000"
   ],
   "answer": 0,
   "explanation": "bandwidth는 kbps 단위이므로 64, clock rate는 bps 단위이므로 64000을 쓴다. bandwidth는 라우팅 프로토콜 등이 참고하는 값이고, 실제 회선의 속도는 clock rate가 정한다.",
   "difficulty": 2
  },
  {
   "id": "kp4-u01-c02-q4",
   "conceptId": "kp4-u01-c02",
   "type": "short",
   "stem": "Serial 2/0에 들어가 캡슐화를 프레임 릴레이로 설정하는 명령을 차례로 쓰시오. 널리 쓰는 줄임꼴도 정답으로 인정한다.",
   "code": "Router(config)# ①\nRouter(config-if)# ②",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "interface serial 2/0",
     "interface ser 2/0",
     "interface se 2/0",
     "interface s 2/0",
     "int serial 2/0",
     "int ser 2/0",
     "int se 2/0",
     "int s 2/0"
    ],
    [
     "encapsulation frame-relay",
     "encapsulation frame",
     "encapsulation fr",
     "encapsulation frame-r",
     "encap frame-relay",
     "encap frame",
     "encap fr",
     "encap frame-r",
     "enc frame-relay",
     "enc frame",
     "enc fr",
     "enc frame-r",
     "encaps frame-relay",
     "encaps frame",
     "encaps fr",
     "encaps frame-r"
    ]
   ],
   "explanation": "시리얼 인터페이스의 캡슐화는 인터페이스 모드에서 encapsulation 뒤에 방식을 적어 정한다. 방식 이름은 가운데 붙임표를 넣어 frame-relay로 쓴다. 따로 정하지 않은 동기식 시리얼은 HDLC를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "kp4-u01-c02-q5",
   "conceptId": "kp4-u01-c02",
   "type": "short",
   "stem": "인터페이스에 SALES라는 설명을 붙이는 명령을 쓰시오. 널리 쓰는 줄임꼴도 정답으로 인정한다.",
   "code": "Router(config-if)# (          )",
   "answers": [
    [
     "description SALES",
     "desc SALES",
     "des SALES",
     "descr SALES"
    ]
   ],
   "explanation": "인터페이스의 설명은 description 뒤에 적는다. 통신에는 영향을 주지 않고 show running-config나 show interface에서 용도를 알아보기 위한 값이다. hostname은 라우터 전체의 이름이므로 다르다.",
   "difficulty": 1
  },
  {
   "id": "kp4-u01-c02-q6",
   "conceptId": "kp4-u01-c02",
   "type": "mc",
   "stem": "IP 주소를 바르게 넣었는데 show ip interface brief에 FastEthernet0/0의 상태가 administratively down으로 나온다. 해결하는 방법은?",
   "choices": [
    "전역 설정 모드에서 hostname을 다시 정한다",
    "인터페이스 모드에서 no shutdown을 입력한다",
    "인터페이스 모드에서 description을 입력한다",
    "관리자 모드에서 show running-config를 입력한다"
   ],
   "answer": 1,
   "explanation": "administratively down은 관리자가 인터페이스를 꺼 둔 상태라는 뜻이므로 no shutdown으로 켠다. hostname과 description은 이름과 설명을 붙일 뿐이고, show running-config는 설정을 보여 주기만 한다.",
   "difficulty": 1
  },
  {
   "id": "kp4-u01-c03-q1",
   "conceptId": "kp4-u01-c03",
   "type": "short",
   "stem": "콘솔로 접속할 때 암호 star9를 묻게 하려고 한다. ①은 콘솔 회선으로 들어가기, ②는 암호 정하기, ③은 접속할 때 암호를 묻게 하기이다. 빈칸에 들어갈 명령을 쓰시오. 널리 쓰는 줄임꼴도 정답으로 인정한다.",
   "code": "Router(config)# ①\nRouter(config-line)# ②\nRouter(config-line)# ③",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "line console 0",
     "line con 0",
     "line cons 0",
     "line c 0",
     "lin console 0",
     "lin con 0",
     "lin cons 0",
     "lin c 0",
     "li console 0",
     "li con 0",
     "li cons 0",
     "li c 0"
    ],
    [
     "password star9",
     "pass star9",
     "passw star9",
     "passwo star9"
    ],
    [
     "login",
     "logi"
    ]
   ],
   "explanation": "콘솔 회선은 line console 0으로 들어간다. password로 암호를 정하고 login을 입력해야 접속할 때 암호를 묻는다. 원격 접속에 암호를 걸려면 line vty 0 4로 들어가 같은 방법으로 설정한다.",
   "difficulty": 2
  },
  {
   "id": "kp4-u01-c03-q2",
   "conceptId": "kp4-u01-c03",
   "type": "short",
   "stem": "입력이 없는 접속을 3분 20초 뒤에 끊도록 설정하는 명령을 쓰시오. 널리 쓰는 줄임꼴도 정답으로 인정한다.",
   "code": "Router(config-line)# (          )",
   "answers": [
    [
     "exec-timeout 3 20",
     "exec-t 3 20",
     "exec-time 3 20"
    ]
   ],
   "explanation": "exec-timeout은 분과 초를 차례로 쓰므로 3 20이 된다. 전체를 초로 바꿔 200으로 쓰면 200분이라는 뜻이 되어 틀린다.",
   "difficulty": 2
  },
  {
   "id": "kp4-u01-c03-q3",
   "conceptId": "kp4-u01-c03",
   "type": "mc",
   "stem": "라우터에 다음과 같이 설정했다. 사용자 모드에서 enable을 입력한 뒤 관리자 모드로 들어가려면 어떤 암호를 입력해야 하는가?",
   "code": "Router(config)# enable password apple1\nRouter(config)# enable secret grape2",
   "choices": [
    "apple1",
    "둘을 이어 쓴 apple1grape2",
    "두 암호 가운데 아무것이나",
    "grape2"
   ],
   "answer": 3,
   "explanation": "enable password와 enable secret을 모두 설정하면 enable secret이 우선하므로 grape2를 입력해야 한다. apple1은 쓰이지 않으며, 두 암호를 이어 쓰거나 골라 쓸 수 없다. enable secret은 설정 파일에 해시로 저장되어 더 안전하다.",
   "difficulty": 2
  },
  {
   "id": "kp4-u01-c03-q4",
   "conceptId": "kp4-u01-c03",
   "type": "short",
   "stem": "이름이 OFFICE인 DHCP 풀을 만들어 192.168.10.0/24의 주소를 나눠 주고, 클라이언트의 기본 게이트웨이를 192.168.10.1로 알려 주려고 한다. ①은 풀 만들기, ②는 나눠 줄 네트워크(마스크까지 쓴다), ③은 게이트웨이이다. 빈칸에 들어갈 명령을 쓰시오. 널리 쓰는 줄임꼴도 정답으로 인정한다.",
   "code": "Router(config)# ①\nRouter(dhcp-config)# ②\nRouter(dhcp-config)# ③",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "ip dhcp pool OFFICE",
     "ip dhcp po OFFICE"
    ],
    [
     "network 192.168.10.0 255.255.255.0",
     "network 192.168.10.0 /24",
     "netw 192.168.10.0 255.255.255.0",
     "netw 192.168.10.0 /24"
    ],
    [
     "default-router 192.168.10.1",
     "default-r 192.168.10.1",
     "default-rout 192.168.10.1",
     "default-ro 192.168.10.1"
    ]
   ],
   "explanation": "전역 설정 모드에서 ip dhcp pool 뒤에 이름을 적으면 풀 설정 모드로 들어간다. network에는 호스트 주소가 아니라 네트워크 주소와 마스크를 쓰고, 기본 게이트웨이는 default-router로 알려 준다.",
   "difficulty": 2
  },
  {
   "id": "kp4-u01-c03-q5",
   "conceptId": "kp4-u01-c03",
   "type": "short",
   "stem": "DHCP 서버로 동작하는 라우터가 192.168.10.1부터 192.168.10.10까지의 주소는 나눠 주지 않게 하는 명령을 쓰시오. 널리 쓰는 줄임꼴도 정답으로 인정한다.",
   "code": "Router(config)# (          )",
   "answers": [
    [
     "ip dhcp excluded-address 192.168.10.1 192.168.10.10",
     "ip dhcp excluded 192.168.10.1 192.168.10.10",
     "ip dhcp excl 192.168.10.1 192.168.10.10",
     "ip dhcp exclude 192.168.10.1 192.168.10.10",
     "ip dhcp ex 192.168.10.1 192.168.10.10",
     "ip dhcp exc 192.168.10.1 192.168.10.10",
     "ip dhcp excluded-add 192.168.10.1 192.168.10.10",
     "ip dhcp excluded-addr 192.168.10.1 192.168.10.10"
    ]
   ],
   "explanation": "나눠 주지 않을 주소는 전역 설정 모드에서 ip dhcp excluded-address 뒤에 시작 주소와 끝 주소를 적어 정한다. 게이트웨이나 서버처럼 고정으로 쓰는 주소를 빼 둘 때 쓴다.",
   "difficulty": 2
  },
  {
   "id": "kp4-u01-c03-q6",
   "conceptId": "kp4-u01-c03",
   "type": "mc",
   "stem": "line vty 0 4에 대한 설명으로 옳은 것은?",
   "choices": [
    "콘솔 케이블로 직접 연결하는 회선을 설정한다",
    "FastEthernet 0/4 인터페이스를 설정한다",
    "원격 접속에 쓰는 0부터 4까지의 다섯 회선을 함께 설정한다",
    "원격 접속을 4분 뒤에 끊도록 설정한다"
   ],
   "answer": 2,
   "explanation": "vty는 Telnet이나 SSH로 들어오는 가상 터미널 회선이며, 0 4는 첫 회선과 마지막 회선의 번호이므로 모두 다섯 개이다. 콘솔은 line console 0으로 설정하고, 접속을 끊는 시간은 exec-timeout으로 정한다.",
   "difficulty": 1
  },
  {
   "id": "kp4-u01-c04-q1",
   "conceptId": "kp4-u01-c04",
   "type": "short",
   "stem": "호스트 172.16.35.7/20이 속한 네트워크로 가는 패킷을 10.1.1.2로 보내는 정적 경로를 설정하시오. 널리 쓰는 줄임꼴도 정답으로 인정한다.",
   "code": "Router(config)# (          )",
   "answers": [
    [
     "ip route 172.16.32.0 255.255.240.0 10.1.1.2",
     "ip ro 172.16.32.0 255.255.240.0 10.1.1.2",
     "ip rou 172.16.32.0 255.255.240.0 10.1.1.2"
    ]
   ],
   "explanation": "/20의 마스크는 255.255.240.0이고 블록 크기는 16이다. 35를 넘지 않는 16의 배수는 32이므로 목적지 네트워크는 172.16.32.0이다. 호스트 주소 172.16.35.7을 그대로 쓰면 마스크와 맞지 않는다.",
   "difficulty": 3
  },
  {
   "id": "kp4-u01-c04-q2",
   "conceptId": "kp4-u01-c04",
   "type": "short",
   "stem": "라우팅 테이블에 없는 목적지로 가는 모든 패킷을 203.0.113.1로 보내는 기본 경로를 ip route 명령으로 설정하시오. 널리 쓰는 줄임꼴도 정답으로 인정한다.",
   "code": "Router(config)# (          )",
   "answers": [
    [
     "ip route 0.0.0.0 0.0.0.0 203.0.113.1",
     "ip ro 0.0.0.0 0.0.0.0 203.0.113.1",
     "ip rou 0.0.0.0 0.0.0.0 203.0.113.1"
    ]
   ],
   "explanation": "목적지와 마스크를 모두 0.0.0.0으로 쓰면 어떤 주소와도 맞는 기본 경로가 된다. 더 자세히 맞는 경로가 있으면 그 경로를 먼저 쓰고, 없을 때만 기본 경로를 쓴다.",
   "difficulty": 1
  },
  {
   "id": "kp4-u01-c04-q3",
   "conceptId": "kp4-u01-c04",
   "type": "mc",
   "stem": "ip default-gateway 명령을 쓰는 경우로 알맞은 것은?",
   "choices": [
    "IP 라우팅을 끈 장비가 다른 네트워크와 통신할 게이트웨이를 정할 때",
    "OSPF가 사용할 영역 번호를 정할 때",
    "DHCP 클라이언트에게 알려 줄 게이트웨이를 정할 때",
    "특정 네트워크로 가는 정적 경로를 추가할 때"
   ],
   "answer": 0,
   "explanation": "ip default-gateway는 IP 라우팅을 끈 장비에서 쓴다. 라우팅을 하는 라우터의 기본 경로는 ip route 0.0.0.0 0.0.0.0이나 ip default-network로 정한다. DHCP 클라이언트에게 알려 줄 게이트웨이는 풀 안의 default-router이고, 정적 경로는 ip route로 추가한다.",
   "difficulty": 2
  },
  {
   "id": "kp4-u01-c04-q4",
   "conceptId": "kp4-u01-c04",
   "type": "short",
   "stem": "프로세스 번호 1로 OSPF를 시작하고, 192.168.4.0/22 네트워크를 영역 0에 넣으려고 한다. 빈칸에 들어갈 명령을 차례로 쓰시오. 널리 쓰는 줄임꼴도 정답으로 인정한다.",
   "code": "Router(config)# ①\nRouter(config-router)# ②",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "router ospf 1",
     "router os 1"
    ],
    [
     "network 192.168.4.0 0.0.3.255 area 0",
     "network 192.168.4.0 0.0.3.255 area 0.0.0.0",
     "network 192.168.4.0 0.0.3.255 ar 0",
     "network 192.168.4.0 0.0.3.255 ar 0.0.0.0",
     "network 192.168.4.0 0.0.3.255 a 0",
     "network 192.168.4.0 0.0.3.255 a 0.0.0.0",
     "net 192.168.4.0 0.0.3.255 area 0",
     "net 192.168.4.0 0.0.3.255 area 0.0.0.0",
     "net 192.168.4.0 0.0.3.255 ar 0",
     "net 192.168.4.0 0.0.3.255 ar 0.0.0.0",
     "net 192.168.4.0 0.0.3.255 a 0",
     "net 192.168.4.0 0.0.3.255 a 0.0.0.0",
     "netw 192.168.4.0 0.0.3.255 area 0"
    ]
   ],
   "explanation": "/22의 서브넷 마스크는 255.255.252.0이므로 와일드카드 마스크는 255.255.255.255에서 이를 뺀 0.0.3.255이다. OSPF의 network 명령에는 서브넷 마스크 대신 와일드카드 마스크를 쓰고 끝에 area와 영역 번호를 적는다.",
   "difficulty": 3
  },
  {
   "id": "kp4-u01-c04-q5",
   "conceptId": "kp4-u01-c04",
   "type": "mc",
   "stem": "10.0.0.0 네트워크에 연결된 라우터에서 RIP 버전 2를 켜려고 한다. 전역 설정 모드에서 시작해 바르게 입력한 순서는?",
   "choices": [
    "router rip 2 → network 10.0.0.0 area 0",
    "router rip → version 2 → network 10.0.0.0",
    "ip route rip → version 2 → network 10.0.0.0",
    "router rip → version 2 → network 10.0.0.0 0.255.255.255 area 0"
   ],
   "answer": 1,
   "explanation": "router rip으로 들어가 version 2를 정하고, network에는 연결된 네트워크 주소만 적는다. area와 와일드카드 마스크는 OSPF의 network 명령에 쓴다. ip route는 정적 경로를 넣는 명령이다.",
   "difficulty": 2
  },
  {
   "id": "kp4-u01-c04-q6",
   "conceptId": "kp4-u01-c04",
   "type": "short",
   "stem": "표준 액세스 리스트 10으로 192.168.1.0/24에서 오는 트래픽만 허용하고, FastEthernet 0/0으로 들어오는 쪽에 적용하려고 한다. 빈칸에 들어갈 명령을 차례로 쓰시오. 널리 쓰는 줄임꼴도 정답으로 인정한다.",
   "code": "Router(config)# ①\nRouter(config)# interface fastethernet 0/0\nRouter(config-if)# ②",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "access-list 10 permit 192.168.1.0 0.0.0.255",
     "access-list 10 per 192.168.1.0 0.0.0.255",
     "access-list 10 p 192.168.1.0 0.0.0.255",
     "access-list 10 perm 192.168.1.0 0.0.0.255",
     "access-l 10 permit 192.168.1.0 0.0.0.255",
     "access-l 10 per 192.168.1.0 0.0.0.255",
     "access-l 10 p 192.168.1.0 0.0.0.255",
     "access-l 10 perm 192.168.1.0 0.0.0.255",
     "access 10 permit 192.168.1.0 0.0.0.255",
     "access-list 10 permi 192.168.1.0 0.0.0.255"
    ],
    [
     "ip access-group 10 in",
     "ip access-g 10 in",
     "ip access 10 in"
    ]
   ],
   "explanation": "표준 ACL은 번호와 허용 여부, 출발지 주소와 와일드카드 마스크를 차례로 쓴다. /24의 와일드카드는 0.0.0.255이다. 만든 목록은 인터페이스에서 ip access-group으로 적용해야 동작하며, 나머지 트래픽은 끝에 숨은 모두 거부 규칙에 걸린다.",
   "difficulty": 3
  }
 ]
}
);
