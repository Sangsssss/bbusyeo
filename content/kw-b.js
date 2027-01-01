window.BB_CONTENT.push(
{
 "file": "kw-b",
 "concepts": [
  {
   "id": "kw2-u03-c06",
   "summary": "패킷 분석은 네트워크를 지나는 프레임을 캡처해 헤더를 계층별로 읽는 일이다. 이더넷 II의 타입 값, TCP 플래그, 포트 번호를 보고 프로토콜과 장애 원인을 판별하는 문제가 나온다.",
   "body": "## 패킷 분석 도구\n| 도구 | 특징 |\n|---|---|\n| Wireshark | 그래픽 화면에서 패킷 목록, 계층별 헤더, 16진수 원본을 함께 보여 준다 |\n| tcpdump | 리눅스·유닉스의 명령행 캡처 도구. 파일로 저장해 Wireshark에서 열 수도 있다 |\n\nNIC는 보통 자기 MAC 주소로 온 프레임과 브로드캐스트 등만 받아들인다. **프러미스큐어스 모드(Promiscuous Mode)** 로 바꾸면 목적지가 자신이 아닌 프레임도 모두 받아들인다. 다만 스위치는 다른 장치로 가는 유니캐스트를 내 포트로 보내지 않으므로, 이를 보려면 스위치의 포트 미러링이 필요하다.\n\n## 이더넷 II 프레임\n| 필드 | 크기 | 내용 |\n|---|---|---|\n| 목적지 MAC | 6바이트 | 받는 장치. `ff:ff:ff:ff:ff:ff` 는 브로드캐스트 |\n| 출발지 MAC | 6바이트 | 보내는 장치 |\n| 타입(EtherType) | 2바이트 | 데이터에 담긴 상위 프로토콜 |\n| 데이터 | 46~1500바이트 | IP 패킷 등 |\n| FCS | 4바이트 | CRC 방식의 오류 검출 값 |\n\nVLAN 태그가 없을 때 프레임 길이는 64~1518바이트이다. 앞에 붙는 프리앰블은 NIC가 떼어 내므로 캡처 화면에 나오지 않는다.\n\n주요 타입 값: `0x0800` IPv4, `0x0806` ARP, `0x8100` 802.1Q VLAN 태그, `0x86DD` IPv6.\n\n## 헤더를 읽는 순서\n타입 값 → IP 헤더의 프로토콜 번호(1 ICMP, 6 TCP, 17 UDP) → 포트 번호 순으로 좁힌다.\n\n```\n00 1a 2b 3c 4d 5e  00 50 56 c0 00 08  08 00   이더넷 헤더 14바이트\n45 00 00 54 00 01 00 00 40 01 ...             IP 헤더\n```\n\n타입이 `08 00` 이므로 IPv4이다. `45` 는 버전 4, 헤더 길이 5(5×4=20바이트)라는 뜻이다. IP 헤더의 9번째 바이트 `40` 은 TTL 64, 10번째 바이트 `01` 은 프로토콜 번호이므로 ICMP이다. TCP나 UDP라면 20바이트 IP 헤더 바로 뒤에 출발지 포트 2바이트, 목적지 포트 2바이트가 온다.\n\n## TCP 플래그로 상태 읽기\ntcpdump는 플래그를 S(SYN), F(FIN), P(PSH), R(RST), 점(ACK)으로 표시한다.\n\n| 캡처 모습 | 해석 |\n|---|---|\n| `[S]` → `[S.]` → `[.]` | 3방향 핸드셰이크 정상 완료 |\n| `[S]` 만 되풀이 | 응답 없음. 방화벽 차단이나 서버 중단 의심 |\n| `[S]` 다음 바로 `[R.]` | 서버에는 닿았으나 그 포트가 닫혀 있음 |\n| 같은 순서 번호의 데이터 반복 | 재전송. 패킷 손실 의심 |\n| 한 IP에 서로 다른 MAC의 ARP 응답 | IP 충돌이나 ARP 스푸핑 의심 |\n\n## 필터\n| 구분 | 예 |\n|---|---|\n| Wireshark 디스플레이 필터 | `ip.addr == 192.168.0.1`, `tcp.port == 80`, `tcp.flags.syn == 1` |\n| tcpdump 캡처 필터 | `host 192.168.0.1 and tcp port 80` |\n\n조건은 `and`(`&&`), `or`(`||`), `not`(`!`)으로 묶는다. tcpdump 옵션은 `-i` 인터페이스, `-n` 이름 변환 안 함, `-c` 개수, `-w` 파일로 저장, `-r` 파일 읽기이다.\n\n> 암기: 0800은 IPv4, 0806은 ARP. 프로토콜 번호는 1 ICMP, 6 TCP, 17 UDP.",
   "keyPoints": [
    "이더넷 II 프레임은 목적지 MAC(6)·출발지 MAC(6)·타입(2)·데이터(46~1500)·FCS(4바이트)로 구성된다.",
    "타입 값 0x0800은 IPv4, 0x0806은 ARP, 0x86DD는 IPv6이다.",
    "IP 헤더의 프로토콜 번호 1은 ICMP, 6은 TCP, 17은 UDP이다.",
    "프러미스큐어스 모드는 목적지가 자신이 아닌 프레임도 NIC가 받아들이게 하는 동작 방식이다.",
    "SYN에 응답이 없으면 차단이나 서버 중단을, 바로 RST가 오면 닫힌 포트를 의심한다."
   ],
   "sources": [
    {
     "title": "tcpdump 매뉴얼 페이지",
     "url": "https://www.tcpdump.org/manpages/tcpdump.1.html"
    },
    {
     "title": "Wireshark User's Guide - Building Display Filter Expressions",
     "url": "https://www.wireshark.org/docs/wsug_html_chunked/ChWorkBuildDisplayFilterSection.html"
    },
    {
     "title": "IANA IEEE 802 Numbers (EtherType)",
     "url": "https://www.iana.org/assignments/ieee-802-numbers/ieee-802-numbers.xhtml"
    }
   ]
  },
  {
   "id": "kw3-u01-c01",
   "summary": "Windows Server는 에디션과 설치 형태를 고른 뒤 필요한 역할과 기능만 추가해 쓰는 서버 운영체제이다. 상황에 맞는 역할 이름 고르기와 서버 코어, 도메인과 작업 그룹의 차이가 출제된다.",
   "body": "## 에디션\nWindows Server의 대표 에디션은 Standard와 Datacenter이다. 기본 역할은 대부분 같고, 가상화 권한과 일부 저장소 기능이 다르다 (Windows Server 2025 기준).\n\n| 구분 | Standard | Datacenter |\n|---|---|---|\n| 라이선스당 가상 머신 | 2대 | 무제한 |\n| 저장소 공간 다이렉트(S2D) | 없음 | 있음 |\n| 알맞은 곳 | 가상화가 적은 환경 | 가상 머신이 많은 데이터센터 |\n\n## 설치 형태\n| 형태 | 특징 |\n|---|---|\n| 데스크톱 환경(Desktop Experience) | 바탕 화면과 관리 도구 등 GUI를 모두 설치한다 |\n| 서버 코어(Server Core) | GUI 바탕 화면이 없는 최소 설치. 디스크를 적게 쓰고 공격 표면이 작다 |\n\n서버 코어는 PowerShell 같은 명령행으로 관리하거나, 다른 컴퓨터의 RSAT(원격 서버 관리 도구), Windows Admin Center로 원격 관리한다.\n\n## 역할과 기능 추가\n**서버 관리자(Server Manager)** 의 '역할 및 기능 추가' 마법사로 설치한다. 역할(Role)은 서버가 맡는 주된 업무이고, 기능(Feature)은 이를 돕는 부가 요소이다.\n\n| 이름 | 용도 |\n|---|---|\n| AD DS | 도메인의 사용자·컴퓨터를 중앙에서 관리하는 디렉터리 서비스 |\n| DHCP / DNS 서버 | IP 주소 자동 할당 / 이름 풀이 |\n| 웹 서버(IIS) | 웹 사이트와 FTP 사이트 운영 |\n| 원격 액세스 | VPN 접속과 라우팅 제공 (RRAS) |\n| 원격 데스크톱 서비스(RDS) | 서버의 바탕 화면과 응용 프로그램을 여러 사용자에게 제공 |\n| WSUS | 사내 컴퓨터에 배포할 마이크로소프트 업데이트를 중앙에서 관리 |\n| WDS | 네트워크 부팅(PXE)으로 운영체제를 설치·배포 |\n| Hyper-V | 가상 머신 실행 |\n| 장애 조치 클러스터링, NLB (기능) | 고가용성과 부하 분산 |\n\n**NAP(네트워크 액세스 보호)** 는 보안 상태 기준에 맞지 않는 컴퓨터의 접속을 제한하던 기능으로, Windows 10 세대부터 제공되지 않는다. 원격 데스크톱 연결은 RDP를 쓰며 기본 포트는 TCP 3389이다.\n\n## 작업 그룹과 도메인\n| 구분 | 작업 그룹(Workgroup) | 도메인(Domain) |\n|---|---|---|\n| 계정 관리 | 컴퓨터마다 따로(로컬 계정) | 도메인 컨트롤러가 중앙에서 관리 |\n| 로그온 | 각 컴퓨터에 계정이 있어야 한다 | 도메인 계정 하나로 여러 컴퓨터에 로그온 |\n| 알맞은 규모 | 소규모 | 중·대규모 |\n\n## PowerShell 기초\n명령은 **동사-명사** 꼴의 cmdlet이다.\n\n| cmdlet | 하는 일 |\n|---|---|\n| `Get-Help` | 도움말 보기 |\n| `Get-Service` / `Restart-Service` | 서비스 목록 보기 / 다시 시작 |\n| `Get-Process` / `Stop-Process` | 프로세스 보기 / 종료 |\n| `Install-WindowsFeature` | 역할·기능 설치 |\n| `Rename-Computer` / `Add-Computer` | 컴퓨터 이름 변경 / 도메인·작업 그룹 가입 |\n\n예: `Install-WindowsFeature -Name Web-Server -IncludeManagementTools` 는 IIS와 그 관리 도구를 설치한다.\n\n> 구분: 업데이트 배포는 WSUS, 운영체제 배포는 WDS.",
   "keyPoints": [
    "서버 코어는 GUI 바탕 화면이 없는 최소 설치로, 디스크 사용량과 공격 표면이 작다.",
    "역할과 기능은 서버 관리자의 '역할 및 기능 추가' 또는 Install-WindowsFeature로 설치한다.",
    "WSUS는 업데이트 배포, WDS는 네트워크를 통한 운영체제 배포에 쓴다.",
    "작업 그룹은 컴퓨터마다 계정을 따로 관리하고, 도메인은 도메인 컨트롤러가 중앙에서 관리한다.",
    "PowerShell cmdlet은 동사-명사 형식이다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn - Comparison of locks and limits in Windows Server",
     "url": "https://learn.microsoft.com/en-us/windows-server/get-started/locks-limits"
    },
    {
     "title": "Microsoft Learn - What is Server Core",
     "url": "https://learn.microsoft.com/en-us/windows-server/administration/server-core/what-is-server-core"
    },
    {
     "title": "Microsoft Learn - WSUS Overview",
     "url": "https://learn.microsoft.com/en-us/windows-server/administration/windows-server-update-services/get-started/windows-server-update-services-wsus"
    }
   ]
  },
  {
   "id": "kw3-u01-c02",
   "summary": "Active Directory는 사용자·컴퓨터·그룹 같은 개체를 중앙에서 관리하는 디렉터리 서비스이다. 도메인·트리·포리스트·OU의 구분, FSMO 5개 역할, RODC와 글로벌 카탈로그, 그룹 정책 적용 순서가 자주 나온다.",
   "body": "## 논리 구조\n| 용어 | 뜻 |\n|---|---|\n| 개체(Object) | 사용자, 컴퓨터, 그룹, 프린터 등 관리 대상 |\n| OU(조직 구성 단위) | 도메인 안에서 개체를 묶는 컨테이너. 그룹 정책 연결과 관리 권한 위임의 단위 |\n| 도메인(Domain) | 같은 디렉터리 데이터베이스를 공유하는 기본 관리 단위 |\n| 트리(Tree) | `corp.com` 과 `seoul.corp.com` 처럼 연속된 DNS 이름을 쓰는 도메인의 묶음 |\n| 포리스트(Forest) | 하나 이상의 도메인(트리)이 스키마·구성·글로벌 카탈로그를 공유하는 최상위 단위 |\n\n같은 포리스트의 도메인끼리는 **양방향 전이적 트러스트(Trust)** 가 자동으로 맺어져 서로의 사용자를 인증할 수 있다.\n\n## 물리 구조\n- **도메인 컨트롤러(DC)**: AD 데이터베이스를 가지고 인증을 처리하는 서버. 여러 대를 두면 서로 복제한다.\n- **RODC(읽기 전용 DC)**: 읽기 전용 복사본을 가진 DC. 물리적 보안이 약한 지점에 둔다. 복제는 들어오는 방향만 하고, 기본적으로 사용자 암호를 저장하지 않는다.\n- **글로벌 카탈로그(GC)**: 포리스트 모든 개체의 정보를 담아 포리스트 전체 검색과 로그온을 돕는 서버.\n- **사이트(Site)**: 빠른 회선으로 연결된 IP 서브넷의 묶음. 복제와 로그온 트래픽을 조절한다.\n- **KCC(지식 일관성 검사기)**: 모든 DC에서 돌며 복제 토폴로지를 자동으로 만든다.\n\n## 사용하는 프로토콜\n| 프로토콜 | 포트 | 쓰임 |\n|---|---|---|\n| DNS | 53 | SRV 레코드로 DC 위치 찾기. AD에 꼭 필요하다 |\n| 커버로스(Kerberos) | 88 | 사용자 인증 |\n| LDAP | 389 (SSL 636) | 디렉터리 조회·수정 |\n| 글로벌 카탈로그 | 3268 | 포리스트 전체 검색 |\n\n## FSMO 역할\n대부분의 변경은 아무 DC에서나 할 수 있지만, 충돌하면 안 되는 작업은 DC 한 대가 맡는다.\n\n| 범위 | 역할 | 하는 일 |\n|---|---|---|\n| 포리스트에 하나 | 스키마 마스터 | 스키마 변경 |\n| 포리스트에 하나 | 도메인 명명 마스터 | 도메인 추가·제거 |\n| 도메인마다 하나 | RID 마스터 | SID 생성에 쓰는 RID 풀 배분 |\n| 도메인마다 하나 | PDC 에뮬레이터 | 시간 동기화, 암호 변경 우선 반영, 계정 잠금 처리 |\n| 도메인마다 하나 | 인프라 마스터 | 다른 도메인 개체에 대한 참조 갱신 |\n\n## 그룹 정책(GPO) 적용 순서\n**로컬 → 사이트 → 도메인 → OU** 순으로 적용하고, 설정이 충돌하면 나중에 적용된 것(사용자·컴퓨터에 가까운 OU)이 이긴다. 상위 정책을 **적용(Enforced)** 으로 지정하면 하위에서 덮어쓸 수 없고, **상속 차단**은 상위 정책이 내려오는 것을 막지만 '적용'으로 지정한 정책은 막지 못한다. 기본 새로 고침은 90분(0~30분 임의 추가)마다이며, 바로 반영하려면 `gpupdate /force` 를 실행한다.\n\n## 도메인 컨트롤러 승격\n1. 고정 IP와 DNS 주소를 설정한다.\n2. 서버 관리자에서 AD DS 역할을 추가한다.\n3. '이 서버를 도메인 컨트롤러로 승격'을 선택하고 새 포리스트 추가, 기존 포리스트에 도메인 추가, 기존 도메인에 DC 추가 가운데 고른다.\n4. 기능 수준, DNS·GC 여부, 디렉터리 서비스 복원 모드(DSRM) 암호를 정하고 설치한 뒤 다시 시작한다.\n\n> 암기: 포리스트에 하나는 '스키마·도메인 명명', 도메인마다 하나는 'RID·PDC·인프라'.",
   "keyPoints": [
    "포리스트는 스키마·구성·글로벌 카탈로그를 공유하는 도메인의 묶음이며, 그 안의 도메인은 양방향 전이적 트러스트로 연결된다.",
    "FSMO 가운데 스키마 마스터와 도메인 명명 마스터는 포리스트에 하나, RID·PDC 에뮬레이터·인프라 마스터는 도메인마다 하나이다.",
    "RODC는 읽기 전용 데이터베이스를 가지며 물리적 보안이 약한 지점에 적합하다.",
    "그룹 정책은 로컬 → 사이트 → 도메인 → OU 순으로 적용되고 충돌하면 나중 것이 우선한다.",
    "KCC는 도메인 컨트롤러 사이의 복제 토폴로지를 자동으로 만든다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn - FSMO roles in Windows",
     "url": "https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/fsmo-roles"
    },
    {
     "title": "Microsoft Learn - Group Policy processing",
     "url": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing"
    },
    {
     "title": "Microsoft Learn - Active Directory Replication Concepts",
     "url": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/replication/active-directory-replication-concepts"
    }
   ]
  },
  {
   "id": "kw3-u01-c03",
   "summary": "Windows Server의 계정은 로컬 계정과 도메인 계정으로 나뉘고, 권한은 그룹에 주어 관리한다. 기본 그룹의 권한, 도메인 그룹 범위, 암호·계정 잠금 정책 항목, net user 명령이 자주 출제된다.",
   "body": "## 로컬 계정과 도메인 계정\n| 구분 | 로컬 계정 | 도메인 계정 |\n|---|---|---|\n| 저장 위치 | 그 컴퓨터의 SAM 데이터베이스 | 도메인 컨트롤러의 Active Directory |\n| 사용 범위 | 그 컴퓨터에서만 | 도메인의 여러 컴퓨터 |\n| 관리 도구 | 로컬 사용자 및 그룹(`lusrmgr.msc`) | Active Directory 사용자 및 컴퓨터(`dsa.msc`) |\n\n기본 계정 **Administrator** 는 삭제할 수 없지만 이름을 바꾸거나 사용 안 함으로 둘 수 있다. **Guest** 는 임시 사용자용 계정이다.\n\n## 기본 그룹\n| 그룹 | 권한 |\n|---|---|\n| Administrators | 컴퓨터의 모든 권한 |\n| Users | 프로그램 실행 등 일반 사용. 시스템 전체 설정은 바꿀 수 없다 |\n| Backup Operators | 파일 권한과 관계없이 파일을 백업·복원 |\n| Remote Desktop Users | 원격 데스크톱으로 로그온 |\n| Event Log Readers | 이벤트 로그 읽기 |\n| Network Configuration Operators | TCP/IP 설정 변경 |\n| Performance Monitor Users | 성능 카운터 보기 |\n\n업무에 필요한 만큼만 권한을 주는 **최소 권한 원칙**에 따라, 로그만 볼 사람은 Administrators가 아니라 Event Log Readers에 넣는다.\n\n## 도메인 그룹의 범위\n| 범위 | 구성원이 될 수 있는 계정 | 권한을 줄 수 있는 곳 |\n|---|---|---|\n| 글로벌(Global) | 같은 도메인의 계정 | 포리스트의 모든 도메인 |\n| 도메인 로컬(Domain Local) | 모든 도메인의 계정 | 그 그룹이 있는 도메인 안 |\n| 유니버설(Universal) | 포리스트 모든 도메인의 계정 | 포리스트의 모든 도메인 |\n\n보통 사용자를 글로벌 그룹에 넣고, 글로벌 그룹을 도메인 로컬 그룹에 넣은 뒤, 도메인 로컬 그룹에 권한을 준다.\n\n## 계정 정책\n로컬 보안 정책(`secpol.msc`)의 '계정 정책'이나 도메인 그룹 정책에서 정한다.\n\n| 항목 | 뜻 |\n|---|---|\n| 최근 암호 기억 | 이전에 쓴 암호를 다시 쓰지 못하게 기억하는 개수 (0~24) |\n| 최대 암호 사용 기간 | 이 기간이 지나면 암호를 바꿔야 한다 (기본 42일) |\n| 최소 암호 사용 기간 | 바꾼 암호를 적어도 이 기간은 써야 한다 |\n| 최소 암호 길이 | 암호의 최소 글자 수 |\n| 암호는 복잡성을 만족해야 함 | 대문자·소문자·숫자·특수문자 등 가운데 세 종류 이상을 쓰고 계정 이름을 넣지 않는다 |\n| 계정 잠금 임계값 | 몇 번 실패하면 잠글지 정한다. 0이면 잠그지 않는다 |\n| 계정 잠금 기간 | 잠긴 상태를 유지하는 시간(분). 0이면 관리자가 풀 때까지 잠긴다 |\n| 다음 시간 후 계정 잠금 수를 원래대로 설정 | 실패 횟수를 0으로 되돌리기까지의 시간(분) |\n\n예: 임계값 5, 잠금 기간 30분이면 암호를 5번 틀린 계정은 30분 동안 로그온할 수 없다.\n\n## 사용자 프로필\n- **로컬**: 그 컴퓨터에만 저장된다.\n- **로밍**: 서버 공유 폴더에 저장되어 어느 컴퓨터에서든 같은 환경을 쓴다.\n- **강제(Mandatory)**: 사용자가 바꾼 내용이 로그오프하면 사라진다. 프로필의 `NTUSER.DAT` 를 `NTUSER.MAN` 으로 바꿔 만든다.\n\n## 명령어\n| 명령 | 하는 일 |\n|---|---|\n| `net user` | 사용자 목록 보기 |\n| `net user kim P@ss12 /add` | kim 계정 만들기 |\n| `net user kim /active:no` | 계정 사용 안 함 |\n| `net user kim /delete` | 계정 삭제 |\n| `net localgroup Administrators kim /add` | 로컬 그룹에 추가 |\n\n> 구분: 임계값은 '횟수', 잠금 기간은 '시간'이다.",
   "keyPoints": [
    "로컬 계정은 그 컴퓨터의 SAM에, 도메인 계정은 도메인 컨트롤러의 Active Directory에 저장된다.",
    "Backup Operators는 파일 권한과 관계없이 백업·복원할 수 있고, Event Log Readers는 이벤트 로그를 읽을 수 있다.",
    "글로벌 그룹은 같은 도메인의 계정만 구성원으로 받고, 도메인 로컬 그룹은 그 도메인 안의 자원에만 권한을 줄 수 있다.",
    "계정 잠금 임계값이 0이면 계정이 잠기지 않고, 잠금 기간이 0이면 관리자가 풀 때까지 잠긴다.",
    "net user 계정이름 /active:no 는 계정을 사용 안 함으로 바꾼다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn - Active Directory security groups",
     "url": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-groups"
    },
    {
     "title": "Microsoft Learn - Account lockout threshold",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/security-policy-settings/account-lockout-threshold"
    },
    {
     "title": "Microsoft Learn - Net user",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/cc771865(v=ws.11)"
    }
   ]
  },
  {
   "id": "kw3-u01-c04",
   "summary": "파일 서버는 NTFS 권한과 공유 권한을 함께 써서 접근을 통제한다. 두 권한을 결합할 때 더 제한적인 쪽이 적용된다는 규칙, EFS와 BitLocker의 구분, DFS·FSRM, 프린터 풀링이 자주 나온다.",
   "body": "## 파일 시스템 비교\n| 항목 | FAT32 | NTFS | ReFS |\n|---|---|---|---|\n| 파일 하나의 최대 크기 | 4GB | 매우 큼 | 매우 큼 |\n| 파일·폴더 권한(ACL) | 없음 | 있음 | 있음 |\n| 디스크 할당량 | 없음 | 있음 | 없음 |\n| 특징 | 호환성이 좋다 | 저널링, 압축, EFS 지원. Windows의 기본 | 체크섬으로 손상을 찾아 복구. 대용량·가상화용 |\n\n`convert D: /fs:ntfs` 를 쓰면 FAT32 볼륨을 데이터를 지우지 않고 NTFS로 바꿀 수 있다.\n\n## NTFS 권한과 공유 권한\n| 구분 | NTFS 권한 | 공유 권한 |\n|---|---|---|\n| 적용 대상 | 로컬 접근과 네트워크 접근 모두 | 네트워크 접근만 |\n| 종류 | 모든 권한, 수정, 읽기 및 실행, 폴더 내용 보기, 읽기, 쓰기 | 모든 권한, 변경, 읽기 |\n\n권한을 계산하는 규칙은 다음과 같다.\n\n1. 여러 그룹에 속하면 허용 권한을 **합친다**.\n2. **거부**는 허용보다 우선한다.\n3. 직접 준(명시적) 권한은 부모 폴더에서 **상속**받은 권한보다 우선한다.\n4. 네트워크로 접근하면 NTFS 권한의 결과와 공유 권한의 결과 가운데 **더 제한적인 쪽**이 적용된다.\n\n예: 사용자가 속한 영업 그룹의 NTFS 권한이 읽기, 사원 그룹이 수정이고 공유 권한은 읽기이다. NTFS 권한은 합쳐서 수정이지만, 네트워크로 접근하면 공유 권한인 읽기만 적용된다. 그 서버에 직접 로그온해 열면 공유 권한은 상관없으므로 수정할 수 있다.\n\n파일을 **같은 볼륨 안에서 이동**하면 원래 권한을 유지하고, 복사하거나 다른 볼륨으로 옮기면 대상 폴더의 권한을 상속받는다.\n\n공유 이름 끝에 `$` 를 붙이면(예: `data$`) 네트워크 목록에 보이지 않는 **숨김 공유**가 된다. 경로를 직접 입력하면 접근할 수 있다.\n\n## 저장소 관리 기능\n| 기능 | 내용 |\n|---|---|\n| EFS | NTFS의 파일·폴더를 하나씩 공개키 방식으로 암호화 |\n| BitLocker | 볼륨 전체를 암호화. TPM 칩과 함께 써서 디스크 도난에 대비 |\n| 디스크 할당량 | NTFS 볼륨에서 사용자별 사용 용량을 제한 |\n| DFS 네임스페이스 | 여러 서버의 공유 폴더를 하나의 경로로 묶어 보여 준다 |\n| DFS 복제 | 여러 서버의 폴더 내용을 같게 맞춘다 |\n| FSRM | 폴더 할당량, 확장자별 파일 차단, 저장소 보고서 제공 |\n\n## 프린트 서버\n- **프린터 풀링(Printer Pooling)**: 논리 프린터 하나에 여러 대의 인쇄 장치를 연결해 쉬는 장치로 작업을 보낸다. 같은 드라이버를 쓰는 장치여야 한다.\n- **우선순위**: 같은 장치를 가리키는 논리 프린터를 둘 이상 만들고 1(가장 낮음)~99(가장 높음)로 정한다. 급한 부서에는 높은 값을 준다.\n- **스풀러(Spooler)**: 인쇄 작업을 디스크에 모아 두었다가 차례로 보내는 서비스. 작업이 멈춰 지워지지 않으면 Print Spooler 서비스를 다시 시작한다.\n\n> 암기: 허용끼리는 합치고, NTFS와 공유는 좁은 쪽. 거부가 우선.",
   "keyPoints": [
    "네트워크로 접근할 때는 NTFS 권한과 공유 권한 가운데 더 제한적인 쪽이 적용된다.",
    "공유 권한은 네트워크 접근에만, NTFS 권한은 로컬과 네트워크 접근 모두에 적용된다.",
    "공유 이름 끝에 $를 붙이면 숨김 공유가 된다.",
    "EFS는 파일·폴더 단위, BitLocker는 볼륨 단위 암호화이다.",
    "FSRM은 폴더 할당량·파일 차단·저장소 보고서를, DFS는 공유 폴더의 통합 경로와 복제를 제공한다.",
    "프린터 풀링은 논리 프린터 하나에 여러 인쇄 장치를 연결하는 것이다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn - Share and NTFS Permissions on a File Server",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754178(v=ws.10)"
    },
    {
     "title": "Microsoft Learn - File Server Resource Manager overview",
     "url": "https://learn.microsoft.com/en-us/windows-server/storage/fsrm/fsrm-overview"
    },
    {
     "title": "Microsoft Learn - ReFS overview",
     "url": "https://learn.microsoft.com/en-us/windows-server/storage/refs/refs-overview"
    }
   ]
  },
  {
   "id": "kw3-u01-c05",
   "summary": "IIS는 Windows Server의 웹·FTP 서버 역할이다. 사이트 바인딩(IP·포트·호스트 이름), 기본 문서와 디렉터리 검색, 가상 디렉터리, 인증 방식, FTP 사이트 설정이 필기와 실기에서 모두 중요하다.",
   "body": "## 웹 사이트 추가\nIIS 관리자에서 '웹 사이트 추가'를 선택하고 다음 값을 넣는다.\n\n| 항목 | 내용 |\n|---|---|\n| 사이트 이름 | 관리용 이름 |\n| 실제 경로 | 웹 문서가 있는 폴더 (예: `C:\\inetpub\\wwwroot`) |\n| 바인딩 종류 | http 또는 https |\n| IP 주소 | 요청을 받을 IP 주소. '지정하지 않은 모든 IP'도 가능 |\n| 포트 | http 기본 80, https 기본 443 |\n| 호스트 이름 | 접속할 때 쓰는 도메인 이름 (예: `www.corp.com`) |\n\n**바인딩(Binding)** 은 IP 주소·포트·호스트 이름의 조합이다. 한 서버에서 여러 사이트를 운영하려면 셋 중 하나는 달라야 한다. IP와 포트가 같다면 호스트 이름으로 구분하며, 이때 그 이름이 DNS에 등록되어 있어야 한다.\n\n## 사이트 구성 요소\n| 항목 | 내용 |\n|---|---|\n| 기본 문서 | 주소에 파일 이름이 없을 때 보여 줄 파일. 목록의 위에서부터 차례로 찾는다 (`Default.htm`, `index.html` 등) |\n| 디렉터리 검색 | 기본 문서가 없을 때 파일 목록을 보여 주는 기능. 기본은 사용 안 함이며, 보안을 위해 꺼 둔다 |\n| 가상 디렉터리 | 사이트 폴더 밖의 실제 폴더를 별칭으로 연결 (예: `/img` → `D:\\images`) |\n| 응용 프로그램 풀 | 작업자 프로세스를 나누어 한 사이트의 장애가 다른 사이트에 번지지 않게 한다 |\n| 로깅 | 접속 기록. 기본 형식은 W3C, 기본 위치는 `%SystemDrive%\\inetpub\\logs\\LogFiles` |\n\n기본 문서도 없고 디렉터리 검색도 꺼져 있으면 **403.14** 오류가 난다.\n\n## 접근 통제\n| 인증 방식 | 특징 |\n|---|---|\n| 익명 인증 | 계정을 묻지 않는다. 기본 계정은 IUSR이며 기본으로 켜져 있다 |\n| 기본 인증(Basic) | 이름과 암호를 암호화하지 않고 보내므로 HTTPS와 함께 쓴다 |\n| 다이제스트 인증 | 암호를 해시로 바꾸어 보낸다 |\n| Windows 인증 | 커버로스나 NTLM을 쓴다. 사내망에 알맞다 |\n\n**IP 주소 및 도메인 제한**에서는 특정 IP나 대역을 허용하거나 거부한다. 목록에 없는 클라이언트를 허용할지 거부할지도 정할 수 있고, 거부된 요청에는 기본으로 403 오류를 보낸다.\n\n## HTTPS 설정\n서버 인증서를 준비한 뒤 사이트 바인딩에 종류 https, 포트 443을 추가하고 인증서를 선택한다. 인증서의 이름이 접속 주소와 다르거나 기간이 지나면 브라우저가 경고한다.\n\n## FTP 사이트\nIIS 관리자에서 'FTP 사이트 추가'를 선택해 이름과 실제 경로, 바인딩(기본 포트 21), SSL 사용 여부, 인증(익명·기본), 권한 부여(대상 사용자와 읽기·쓰기)를 정한다.\n\n| 기능 | 내용 |\n|---|---|\n| FTP 사용자 격리 | 사용자가 자기 이름의 홈 디렉터리만 보도록 가둔다 |\n| FTP 권한 부여 규칙 | 사용자·그룹별로 읽기와 쓰기를 허용하거나 거부한다 |\n| FTP 방화벽 지원 | 수동 모드에서 쓸 데이터 채널 포트 범위를 정한다 |\n| 연결 제한 | 최대 연결 수와 연결 시간 제한을 정한다 |\n\n내려받기만 허용하는 공개 자료실이라면 익명 인증을 켜고 모든 익명 사용자에게 '읽기'만 준다.\n\n> 구분: 기본 문서는 '무엇을 먼저 보여 줄까', 디렉터리 검색은 '없을 때 목록을 보여 줄까'.",
   "keyPoints": [
    "바인딩은 IP 주소·포트·호스트 이름의 조합이며, 여러 사이트를 운영하려면 이 조합이 서로 달라야 한다.",
    "기본 문서는 목록의 위에서부터 차례로 찾고, 디렉터리 검색은 기본으로 꺼져 있다.",
    "가상 디렉터리는 사이트 폴더 밖의 실제 폴더를 별칭으로 연결한다.",
    "기본 인증은 이름과 암호를 암호화하지 않고 보내므로 HTTPS와 함께 써야 한다.",
    "FTP 사용자 격리는 사용자를 자기 홈 디렉터리에 가두어 남의 폴더를 보지 못하게 한다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn - IIS Binding",
     "url": "https://learn.microsoft.com/en-us/iis/configuration/system.applicationhost/sites/site/bindings/binding"
    },
    {
     "title": "Microsoft Learn - IIS Authentication",
     "url": "https://learn.microsoft.com/en-us/iis/configuration/system.webserver/security/authentication/"
    },
    {
     "title": "Microsoft Learn - FTP User Isolation",
     "url": "https://learn.microsoft.com/en-us/iis/configuration/system.applicationhost/sites/site/ftpserver/userisolation/"
    }
   ]
  },
  {
   "id": "kw3-u01-c06",
   "summary": "Windows Server의 DNS 서버 역할을 설치한 뒤 영역을 만들고 레코드를 넣어 이름 풀이를 제공한다. 정방향·역방향 영역, 보조·스텁 영역, SOA 탭의 값, 레코드 종류, 조건부 전달자가 자주 출제된다.",
   "body": "## 영역 만들기\n서버 관리자에서 DNS 서버 역할을 추가하고, DNS 관리자에서 새 영역을 만든다.\n\n| 구분 | 내용 |\n|---|---|\n| 정방향 조회 영역 | 이름 → IP 주소 (A 레코드 등) |\n| 역방향 조회 영역 | IP 주소 → 이름 (PTR 레코드) |\n\n역방향 영역 이름은 네트워크 주소를 **거꾸로** 쓰고 `in-addr.arpa` 를 붙인다. 예: 192.168.10.0/24의 역방향 영역은 `10.168.192.in-addr.arpa` 이다.\n\n## 영역의 종류\n| 종류 | 특징 |\n|---|---|\n| 주 영역(Primary) | 레코드를 만들고 고칠 수 있는 원본 |\n| 보조 영역(Secondary) | 주 영역의 읽기 전용 사본. 부하 분산과 장애 대비 |\n| 스텁 영역(Stub) | 그 영역의 권한 있는 DNS 서버를 알려 주는 레코드(NS 등)만 가진 사본 |\n| AD 통합 영역 | 영역을 파일 대신 Active Directory에 저장. 도메인 컨트롤러에서만 쓸 수 있고, AD 복제와 보안 동적 업데이트를 이용한다 |\n\n## SOA(권한 시작) 탭\n보조 서버가 주 서버의 영역을 언제 다시 확인하고 언제까지 쓸지 정한다.\n\n| 항목 | 뜻 | 기본값 |\n|---|---|---|\n| 일련 번호 | 영역의 버전. 레코드가 바뀌면 커진다 | - |\n| 새로 고침 간격 | 보조 서버가 변경을 확인하는 주기 | 15분 |\n| 다시 시도 간격 | 새로 고침에 실패했을 때 다시 시도하는 주기 | 10분 |\n| 다음 날짜 이후에 만료 | 이 시간 동안 연결하지 못하면 보조 서버가 응답을 멈춘다 | 1일 |\n| 최소(기본값) TTL | 다른 서버가 레코드를 캐시에 보관하는 기본 시간 | 1시간 |\n\n보조 서버는 주 서버의 일련 번호가 자기 것보다 크면 영역을 다시 받아 온다. 이를 **영역 전송(Zone Transfer)** 이라고 한다. 영역 정보가 밖으로 새지 않도록 영역 전송 탭에서 '이름 서버 탭에 나열된 서버로만'이나 '다음 서버로만'으로 제한한다.\n\n## 주요 레코드\n| 레코드 | 내용 |\n|---|---|\n| A / AAAA | 이름 → IPv4 / IPv6 주소 |\n| CNAME | 이름에 붙이는 별칭 |\n| MX | 메일 서버 지정. 우선순위 숫자가 작을수록 먼저 쓴다 |\n| PTR | IP 주소 → 이름 |\n| NS | 영역을 담당하는 이름 서버 |\n| SRV | 서비스를 제공하는 서버의 이름과 포트. AD가 도메인 컨트롤러를 찾을 때 쓴다 |\n\n예: 웹 서버(192.168.10.5)를 `www` 로 등록하려면 A 레코드에 이름 www, IP 주소 192.168.10.5를 넣는다. 같은 서버를 `web` 으로도 부르려면 CNAME 레코드를 추가한다.\n\n## 모르는 이름의 처리\n서버는 자기 영역과 캐시에서 답을 찾고, 없으면 전달자에게 묻는다. 전달자를 쓸 수 없으면 루트 힌트를 이용한다.\n\n- **전달자(Forwarder)**: 스스로 풀지 못한 질의를 넘겨받는 DNS 서버.\n- **조건부 전달자**: 특정 도메인 이름의 질의만 지정한 DNS 서버로 보낸다.\n- **루트 힌트**: 인터넷 루트 DNS 서버의 주소 목록.\n\n같은 이름에 A 레코드를 여러 개 넣으면 **라운드 로빈(Round Robin)** 으로 응답 순서를 돌려 부하를 나눈다. 기본으로 켜져 있다. 서버가 살아 있는지는 확인하지 않는다.\n\n## 확인 명령\n`nslookup www.corp.com` 은 이름 풀이 결과를 보여 준다. `ipconfig /displaydns` 는 클라이언트의 DNS 캐시를 보여 주고, `/flushdns` 는 비우며, `/registerdns` 는 자기 이름을 DNS에 다시 등록한다.\n\n> 암기: 새로 고침은 평소 주기, 다시 시도는 실패했을 때 주기, 만료는 포기하는 시점.",
   "keyPoints": [
    "정방향 조회 영역은 이름을 IP로, 역방향 조회 영역은 IP를 이름으로 바꾼다.",
    "192.168.10.0/24의 역방향 조회 영역 이름은 10.168.192.in-addr.arpa이다.",
    "보조 영역은 주 영역의 읽기 전용 사본이고, 스텁 영역은 권한 있는 DNS 서버를 알려 주는 레코드만 가진다.",
    "보조 서버는 주 서버의 SOA 일련 번호가 더 크면 영역 전송으로 내용을 다시 받는다.",
    "조건부 전달자는 특정 도메인에 대한 질의만 지정한 DNS 서버로 보낸다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn - DNS zone types",
     "url": "https://learn.microsoft.com/en-us/windows-server/networking/dns/zone-types"
    },
    {
     "title": "Microsoft Learn - Modify the SOA resource record for a zone",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc816941(v=ws.10)"
    },
    {
     "title": "Microsoft Learn - Understanding forwarders",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc730756(v=ws.10)"
    }
   ]
  },
  {
   "id": "kw3-u01-c07",
   "summary": "DHCP 서버 역할은 범위(Scope)를 만들어 클라이언트에 IP 주소와 게이트웨이·DNS 정보를 자동으로 나누어 준다. 제외와 예약의 구분, 옵션 번호, AD 권한 부여, 릴레이 에이전트, 장애 조치가 자주 나온다.",
   "body": "## 범위 설정 값\n| 항목 | 내용 |\n|---|---|\n| 시작·끝 IP 주소 | 나누어 줄 주소의 구간 |\n| 서브넷 마스크 | 클라이언트에 함께 주는 마스크 |\n| 제외(Exclusion) | 구간 안에서 나누어 주지 않을 주소. 서버·프린터처럼 고정 IP를 쓰는 장치용 |\n| 임대 기간 | 주소를 빌려 쓰는 시간. 기본 8일 |\n| 예약(Reservation) | 특정 MAC 주소의 장치에 항상 같은 IP 주소를 준다 |\n\n제외한 주소는 DHCP가 아무에게도 주지 않고, 예약한 주소는 정해진 장치에만 준다.\n\n**계산 예**: 범위가 192.168.10.11~192.168.10.200이고 192.168.10.50~192.168.10.59를 제외했다. 범위의 주소는 200-11+1 = 190개, 제외는 59-50+1 = 10개이므로 임대할 수 있는 주소는 180개이다.\n\n노트북이나 손님 기기가 자주 바뀌는 무선망은 임대 기간을 짧게, 변화가 적은 사무실은 길게 잡는다.\n\n## DHCP 옵션\n| 번호 | 이름 | 내용 |\n|---|---|---|\n| 003 | 라우터 | 기본 게이트웨이 주소 |\n| 006 | DNS 서버 | DNS 서버 주소 |\n| 015 | DNS 도메인 이름 | 클라이언트가 쓸 도메인 접미사 |\n\n**서버 옵션**은 그 서버의 모든 범위에, **범위 옵션**은 해당 범위에만 적용된다. 둘이 다르면 범위 옵션이 우선하고, 예약에 따로 지정한 옵션은 범위 옵션보다 우선한다.\n\n## Active Directory 권한 부여\n도메인 환경에서는 DHCP 서버를 AD에서 **권한 부여(Authorize)** 해야 주소를 임대한다. 허가받지 않은 DHCP 서버가 잘못된 주소를 나누어 주는 것을 막기 위한 절차이다. 설치 순서는 역할 추가 → 권한 부여 → 범위 만들기 → 범위 활성화로 이해하면 된다.\n\n## 가용성과 확장\n| 방법 | 내용 |\n|---|---|\n| 슈퍼 범위(Superscope) | 여러 범위를 하나로 묶어 관리. 한 물리 네트워크에서 여러 IP 대역을 쓸 때 사용 |\n| 분할 범위(Split Scope) | 한 범위를 두 서버가 나누어 가진다. 보통 80:20으로 나눈다 |\n| 장애 조치(Failover) | 서버 두 대가 임대 정보를 서로 복제한다 |\n\n장애 조치에는 두 가지 방식이 있다. **부하 분산** 방식은 두 서버가 함께 임대하고, **상시 대기(Hot Standby)** 방식은 한 대가 맡다가 멈추면 다른 대가 이어받는다. IPv4 범위에만 쓸 수 있고, 한 범위에 서버는 두 대까지이다.\n\n## DHCP 릴레이 에이전트\n클라이언트의 첫 요청은 브로드캐스트라서 라우터를 넘지 못한다. DHCP 서버가 다른 서브넷에 있으면 라우터나 중간 서버에 **릴레이 에이전트**를 두어 요청을 DHCP 서버로 전달하게 한다.\n\n## 문제 확인\n| 명령 | 하는 일 |\n|---|---|\n| `ipconfig /all` | 할당받은 주소, DHCP 서버, 임대 시간 확인 |\n| `ipconfig /release` | 임대한 주소를 반납 |\n| `ipconfig /renew` | 주소를 다시 요청 |\n\n클라이언트 주소가 169.254로 시작하면 DHCP 서버에서 응답을 받지 못해 스스로 주소를 정한 상태(APIPA)이다. 서버 동작, 권한 부여, 범위 활성화, 남은 주소, 릴레이 설정을 확인한다.\n\n> 암기: 3은 게이트웨이, 6은 DNS, 15는 도메인 이름.",
   "keyPoints": [
    "제외는 DHCP가 나누어 주지 않을 주소이고, 예약은 특정 MAC 주소의 장치에 항상 같은 IP를 주는 설정이다.",
    "DHCP 옵션 003은 라우터(기본 게이트웨이), 006은 DNS 서버, 015는 DNS 도메인 이름이다.",
    "도메인 환경의 DHCP 서버는 Active Directory에서 권한을 부여받아야 주소를 임대한다.",
    "DHCP 요청은 브로드캐스트라 라우터를 넘지 못하므로 다른 서브넷에는 릴레이 에이전트가 필요하다.",
    "장애 조치는 서버 두 대가 임대 정보를 복제하며 부하 분산 방식과 상시 대기 방식이 있다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn - Install and configure DHCP Server",
     "url": "https://learn.microsoft.com/en-us/windows-server/networking/technologies/dhcp/quickstart-install-configure-dhcp-server"
    },
    {
     "title": "Microsoft Learn - DHCP failover",
     "url": "https://learn.microsoft.com/en-us/windows-server/networking/technologies/dhcp/dhcp-failover"
    },
    {
     "title": "IANA - BOOTP/DHCP Parameters",
     "url": "https://www.iana.org/assignments/bootp-dhcp-parameters/bootp-dhcp-parameters.xhtml"
    }
   ]
  },
  {
   "id": "kw3-u01-c08",
   "summary": "Hyper-V는 Windows Server에 들어 있는 하이퍼바이저로 한 서버에서 여러 가상 머신을 실행한다. 가상 스위치 세 종류, 가상 디스크 종류, 라이브 마이그레이션과 복제의 차이, 장애 조치 클러스터와 NLB의 구분이 출제된다.",
   "body": "## Hyper-V 개요\nHyper-V는 하드웨어 바로 위에서 동작하는 **Type 1(베어메탈) 하이퍼바이저**이다. 설치하려면 다음 조건이 필요하다.\n\n- SLAT(2단계 주소 변환)를 지원하는 64비트 CPU\n- 하드웨어 가상화(Intel VT 또는 AMD-V)와 DEP(데이터 실행 방지)를 BIOS/UEFI에서 켠 상태\n- 최소 4GB 메모리\n\n## 가상 스위치\n| 종류 | 통신할 수 있는 범위 |\n|---|---|\n| 외부(External) | 실제 NIC에 연결되어 외부 네트워크까지 통신 |\n| 내부(Internal) | 같은 호스트의 가상 머신끼리, 그리고 가상 머신과 호스트 사이 |\n| 개인(Private) | 같은 호스트의 가상 머신끼리만 |\n\n## 가상 하드 디스크\n형식은 VHD(최대 2,040GB)와 VHDX(최대 64TB)가 있다.\n\n| 종류 | 특징 |\n|---|---|\n| 고정 크기 | 만들 때 전체 용량을 모두 차지한다 |\n| 동적 확장 | 작게 시작해 데이터가 늘어나는 만큼 커진다 |\n| 차이점 보관용 | 부모 디스크는 그대로 두고 바뀐 내용만 따로 저장한다 |\n\n## 주요 기능\n| 기능 | 내용 |\n|---|---|\n| 동적 메모리 | 시작·최소·최대 RAM을 정해 두고 필요에 따라 메모리를 조절한다 |\n| 체크포인트 | 특정 시점의 상태를 저장해 되돌릴 수 있게 한다. 백업을 대신하지는 못한다 |\n| 라이브 마이그레이션 | 실행 중인 가상 머신을 멈추지 않고 다른 호스트로 옮긴다 |\n| Hyper-V 복제(Replica) | 가상 머신의 복사본을 다른 호스트에 비동기로 유지한다. 주기는 30초·5분·15분 가운데 고른다 |\n\n체크포인트는 게스트의 백업 기술로 일관된 상태를 저장하는 **프로덕션**(기본)과 메모리 상태까지 저장하는 **표준**이 있다.\n\n## 컨테이너\n| 구분 | 가상 머신 | 컨테이너 |\n|---|---|---|\n| 운영체제 | 머신마다 커널을 포함한 전체 OS | 호스트의 커널을 공유(프로세스 격리) |\n| 크기와 시작 | 크고 느리다 | 작고 빠르다 |\n| 격리 수준 | 높다 | 상대적으로 낮다 |\n\nWindows 컨테이너는 전용 커널을 쓰는 Hyper-V 격리 방식도 지원한다.\n\n## 고가용성\n| 구분 | 장애 조치 클러스터(Failover Cluster) | 네트워크 부하 분산(NLB) |\n|---|---|---|\n| 목적 | 한 노드가 멈추면 다른 노드가 서비스를 이어받음 | 들어오는 요청을 여러 서버에 나눔 |\n| 알맞은 서비스 | DB, 파일 서버, 가상 머신 | 웹 서버처럼 상태를 저장하지 않는 서비스 |\n| 저장소 | 보통 공유 저장소 사용 | 서버마다 따로 |\n| 상태 확인 | 하트비트와 쿼럼(Quorum) | 호스트가 멈추면 나머지에 다시 분배 |\n\n쿼럼은 노드와 감시(Witness)의 투표로 클러스터를 계속 운영할지 정하는 방식이다. NLB 클러스터는 최대 32대까지 묶을 수 있다.\n\n## 클라우드 기초\n- **IaaS**: 서버·저장소·네트워크를 빌린다. 운영체제부터는 사용자가 관리한다.\n- **PaaS**: 개발·실행 환경까지 빌린다. 사용자는 응용 프로그램과 데이터를 관리한다.\n- **SaaS**: 완성된 소프트웨어를 빌려 쓴다.\n\n> 암기: 외부는 바깥까지, 내부는 호스트까지, 개인은 가상 머신끼리만.",
   "keyPoints": [
    "외부 스위치는 외부 네트워크까지, 내부 스위치는 호스트와 가상 머신까지, 개인 스위치는 가상 머신끼리만 통신한다.",
    "라이브 마이그레이션은 실행 중인 가상 머신을 중단 없이 옮기고, Hyper-V 복제는 복사본을 다른 호스트에 비동기로 유지한다.",
    "차이점 보관용 디스크는 부모 디스크를 바꾸지 않고 변경 내용만 저장한다.",
    "컨테이너는 호스트의 커널을 공유하므로 가상 머신보다 가볍고 빨리 시작한다.",
    "장애 조치 클러스터는 서비스를 이어받는 구조, NLB는 요청을 여러 서버에 나누는 구조이다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn - Plan for Hyper-V networking",
     "url": "https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/plan/plan-hyper-v-networking-in-windows-server"
    },
    {
     "title": "Microsoft Learn - Hyper-V Replica overview",
     "url": "https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/replication-overview"
    },
    {
     "title": "Microsoft Learn - Network Load Balancing",
     "url": "https://learn.microsoft.com/en-us/windows-server/networking/technologies/network-load-balancing"
    }
   ]
  },
  {
   "id": "kw3-u01-c09",
   "summary": "서버 운영자는 이벤트 뷰어와 성능 모니터로 상태를 확인하고, 디스크와 백업을 관리한다. 이벤트 로그의 종류, 성능 카운터의 의미, 동적 디스크의 볼륨 종류, 감사 정책, 레지스트리 루트 키가 자주 출제된다.",
   "body": "## 이벤트 뷰어(eventvwr.msc)\n| Windows 로그 | 기록하는 내용 |\n|---|---|\n| 응용 프로그램 | 프로그램이 남긴 이벤트 |\n| 보안 | 로그온 성공·실패, 파일 접근 등 감사 결과 |\n| 설치(Setup) | 설치와 관련된 이벤트 |\n| 시스템 | 드라이버·서비스 등 Windows 구성 요소의 이벤트 |\n| 전달된 이벤트 | 구독으로 다른 컴퓨터에서 모은 이벤트 |\n\n이벤트 수준은 **위험, 오류, 경고, 정보**이고, 보안 로그에는 **성공 감사, 실패 감사**로 표시된다. 자주 보는 보안 이벤트 ID는 4624(로그온 성공), 4625(로그온 실패), 4740(계정 잠금), 1102(감사 로그 지움)이다.\n\n## 감사 정책\n| 항목 | 기록 대상 |\n|---|---|\n| 로그온 이벤트 감사 | 그 컴퓨터에 로그온·로그오프 |\n| 계정 관리 감사 | 계정·그룹의 생성, 변경, 삭제 |\n| 개체 액세스 감사 | 파일, 폴더, 레지스트리 키, 프린터 접근 |\n| 정책 변경 감사 | 감사 정책과 사용자 권한 등의 변경 |\n\n**개체 액세스 감사**는 정책을 켜는 것만으로 부족하고, 감시할 파일·폴더의 속성(보안 → 고급 → 감사)에서 대상 사용자와 동작을 지정해야 기록된다.\n\n## 성능 확인\n| 성능 모니터 카운터 | 의미 |\n|---|---|\n| Processor: % Processor Time | CPU 사용률. 계속 85%를 넘으면 CPU 병목을 의심 |\n| Memory: Available MBytes | 바로 쓸 수 있는 메모리 양 |\n| Memory: Pages/sec | 디스크와 주고받은 페이지 수. 계속 높으면 메모리 부족 의심 |\n| PhysicalDisk: Avg. Disk Queue Length | 디스크를 기다리는 요청 수. 디스크 수의 2배를 넘으면 디스크 병목 의심 |\n\n- **작업 관리자**: 실행 중인 프로세스와 사용률을 바로 본다.\n- **리소스 모니터(`resmon`)**: 어떤 프로세스가 CPU·메모리·디스크·네트워크를 쓰는지 자세히 본다.\n- **성능 모니터(`perfmon`)**: 카운터를 골라 그래프로 보고 기록으로 남긴다.\n\n## 서비스와 작업 스케줄러\n서비스(`services.msc`)의 시작 유형은 자동, 자동(지연된 시작), 수동, 사용 안 함이다. **작업 스케줄러**(`taskschd.msc`, 명령은 `schtasks`)는 정해진 시각이나 로그온, 특정 이벤트 발생 같은 **트리거**에 맞춰 프로그램을 자동으로 실행한다.\n\n## 디스크 관리\n**기본 디스크**는 파티션을, **동적 디스크**는 여러 디스크에 걸친 볼륨을 만든다.\n\n| 동적 볼륨 | 디스크 수 | 특징 |\n|---|---|---|\n| 단순 | 1개 | 한 디스크의 공간만 사용 |\n| 스팬 | 2개 이상 | 남은 공간을 이어 붙여 용량을 늘린다 |\n| 스트라이프 | 2개 이상 | 나누어 저장해 빠르다. 내결함성 없음 (RAID 0) |\n| 미러 | 2개 | 같은 내용을 두 디스크에 저장 (RAID 1) |\n| RAID-5 | 3개 이상 | 패리티를 나누어 저장. 디스크 1개 고장까지 견딘다 |\n\n예: 2TB 디스크 4개로 RAID-5 볼륨을 만들면 (4-1)×2 = 6TB를 쓸 수 있다.\n\n동적 디스크는 부팅 볼륨 미러링을 빼고는 더 권장되지 않으며, 대신 **저장소 공간(Storage Spaces)** 을 쓴다. 여러 디스크를 저장소 풀로 묶고 단순·미러·패리티 방식의 가상 디스크를 만든다. 디스크 검사는 `chkdsk` 로 하며, `/f` 는 오류 수정, `/r` 은 불량 섹터 검색과 데이터 복구까지 한다.\n\n## 백업과 레지스트리\n**Windows Server 백업**은 기능으로 추가하며 명령은 `wbadmin` 이다. 전체 서버, 볼륨, 파일, 시스템 상태를 백업한다. 도메인 컨트롤러의 시스템 상태에는 Active Directory가 들어 있다.\n\n레지스트리는 `regedit` 으로 편집하며 고치기 전에 백업해야 한다.\n\n| 루트 키 | 내용 |\n|---|---|\n| HKEY_LOCAL_MACHINE | 컴퓨터 전체의 하드웨어·소프트웨어 설정 |\n| HKEY_CURRENT_USER | 지금 로그온한 사용자의 설정 |\n| HKEY_USERS | 불러온 모든 사용자 프로필의 설정 |\n| HKEY_CLASSES_ROOT | 파일 확장자 연결 등 |\n| HKEY_CURRENT_CONFIG | 현재 하드웨어 프로필 |\n\n> 암기: 로그온 실패는 '보안' 로그의 4625, 드라이버·서비스 문제는 '시스템' 로그.",
   "keyPoints": [
    "로그온 성공·실패는 보안 로그에, 드라이버와 서비스의 문제는 시스템 로그에 기록된다.",
    "이벤트 ID 4624는 로그온 성공, 4625는 로그온 실패이다.",
    "개체 액세스 감사는 정책을 켠 뒤 감시할 파일·폴더의 속성에서도 감사 항목을 지정해야 한다.",
    "RAID-5 볼륨은 디스크가 3개 이상 필요하고 1개 고장까지 견디며, 스트라이프 볼륨은 내결함성이 없다.",
    "HKEY_LOCAL_MACHINE은 컴퓨터 전체, HKEY_CURRENT_USER는 지금 로그온한 사용자의 설정이다.",
    "Windows Server 백업의 명령행 도구는 wbadmin이다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn - Event Logs",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc722404(v=ws.11)"
    },
    {
     "title": "Microsoft Learn - Basic and Dynamic Disks",
     "url": "https://learn.microsoft.com/en-us/windows/win32/fileio/basic-and-dynamic-disks"
    },
    {
     "title": "Microsoft Learn - Use Performance Monitor to identify performance problems",
     "url": "https://learn.microsoft.com/en-us/training/modules/monitor-windows-server-performance/2-use-performance-monitor-to-identify-performance-problems"
    }
   ]
  },
  {
   "id": "kw3-u02-c01",
   "summary": "리눅스는 커널·셸·응용 프로그램으로 이루어진 공개 운영체제이다. 디렉터리의 용도, 부팅 과정과 런레벨, /etc/fstab의 필드, df와 du, 하드 링크와 심벌릭 링크의 차이가 거의 매번 출제된다.",
   "body": "## 기본 구성\n- **커널(Kernel)**: 프로세스·메모리·장치를 관리하는 핵심.\n- **셸(Shell)**: 사용자의 명령을 해석해 커널에 전달하는 프로그램. 대표는 bash.\n- **배포판**: 커널에 도구와 패키지 관리자를 묶은 것. 레드햇 계열(RHEL, Rocky Linux)은 rpm·dnf, 데비안 계열(Debian, Ubuntu)은 dpkg·apt를 쓴다.\n\n설치할 때 보통 `/`, `/boot`, `/home` 과 **스왑(swap)** 영역을 나눈다. 스왑은 메모리가 부족할 때 디스크 일부를 메모리처럼 쓰는 공간이며, `mkswap` 으로 만들고 `swapon` 으로 켠다.\n\n## 부팅 과정\n펌웨어(BIOS/UEFI) → 부트 로더(GRUB) → 커널과 initramfs → systemd(PID 1) → 기본 타깃(default.target) 순으로 진행된다.\n\n| 런레벨 | systemd 타깃 | 의미 |\n|---|---|---|\n| 0 | poweroff.target | 시스템 종료 |\n| 1 | rescue.target | 단일 사용자(복구) 모드 |\n| 3 | multi-user.target | 텍스트 다중 사용자 모드 |\n| 5 | graphical.target | 그래픽 모드 |\n| 6 | reboot.target | 재부팅 |\n\n기본 타깃은 `systemctl set-default multi-user.target` 처럼 바꾼다.\n\n## 주요 디렉터리\n| 디렉터리 | 용도 |\n|---|---|\n| `/etc` | 시스템 설정 파일 |\n| `/var` | 로그(`/var/log`)처럼 내용이 계속 바뀌는 파일 |\n| `/home`, `/root` | 일반 사용자의 홈, root의 홈 |\n| `/boot` | 커널과 부트 로더 파일 |\n| `/dev` | 디스크 같은 장치 파일 |\n| `/proc` | 프로세스와 커널 정보를 보여 주는 가상 파일 시스템 |\n| `/bin`, `/sbin` | 기본 명령, 시스템 관리 명령 |\n| `/tmp` | 임시 파일 |\n\n## 파일 시스템과 마운트\n대표 파일 시스템은 ext4와 xfs이고, 둘 다 저널링을 지원한다. 장치를 디렉터리에 연결하는 일을 **마운트(mount)** 라고 한다. 예: `mount -t ext4 /dev/sdb1 /data`, 해제는 `umount /data`.\n\n부팅할 때 자동으로 마운트할 내용은 `/etc/fstab` 에 적는다.\n\n```\n/dev/sdb1   /data   ext4   defaults   0   2\n```\n\n필드는 차례대로 장치, 마운트 지점, 파일 시스템 종류, 옵션, dump 여부, fsck 검사 순서이다. 검사 순서는 루트(`/`)가 1, 나머지는 2, 검사하지 않으면 0으로 둔다.\n\n| 명령 | 하는 일 |\n|---|---|\n| `df -h` | 파일 시스템별 전체·사용·남은 용량을 읽기 쉬운 단위로 표시 |\n| `df -i` | 파일 시스템별 아이노드 사용량 |\n| `du -sh 디렉터리` | 그 디렉터리가 차지하는 용량의 합계 |\n| `fsck` | 파일 시스템 검사·복구. 마운트를 해제한 상태에서 실행한다 |\n\n## 아이노드와 링크\n**아이노드(inode)** 는 파일의 소유자, 권한, 크기, 시각, 데이터 위치를 담는다. 파일 이름은 아이노드가 아니라 디렉터리에 저장된다.\n\n| 구분 | 하드 링크 | 심벌릭 링크 |\n|---|---|---|\n| 만들기 | `ln 원본 링크` | `ln -s 원본 링크` |\n| 아이노드 | 원본과 같다 | 다르다 (원본의 경로를 저장) |\n| 원본을 지우면 | 내용을 계속 볼 수 있다 | 끊어져 열 수 없다 |\n| 다른 파일 시스템 | 만들 수 없다 | 만들 수 있다 |\n| 디렉터리 대상 | 일반적으로 만들 수 없다 | 만들 수 있다 |\n\n## 종료 명령\n| 명령 | 하는 일 |\n|---|---|\n| `shutdown -h now` | 즉시 종료 |\n| `shutdown -r +10` | 10분 뒤 재부팅 |\n| `shutdown -c` | 예약한 종료 취소 |\n| `poweroff`, `init 0` | 종료 |\n| `reboot`, `init 6` | 재부팅 |\n\n> 암기: df는 디스크(파일 시스템) 전체, du는 디렉터리 사용량.",
   "keyPoints": [
    "/etc는 설정 파일, /var는 로그처럼 바뀌는 파일, /proc은 커널·프로세스 정보를 보여 주는 가상 파일 시스템이다.",
    "런레벨 3은 multi-user.target, 5는 graphical.target, 0은 종료, 6은 재부팅에 해당한다.",
    "/etc/fstab의 필드는 장치, 마운트 지점, 파일 시스템 종류, 옵션, dump, fsck 순서이다.",
    "df는 파일 시스템의 사용량을, du는 디렉터리와 파일이 차지하는 용량을 보여 준다.",
    "하드 링크는 원본과 아이노드가 같아 원본 이름을 지워도 내용이 남고, 심벌릭 링크는 경로만 저장해 끊어진다.",
    "shutdown -r은 재부팅, -h는 종료, -c는 예약 취소이다."
   ],
   "sources": [
    {
     "title": "Linux man-pages - fstab(5)",
     "url": "https://man7.org/linux/man-pages/man5/fstab.5.html"
    },
    {
     "title": "Linux man-pages - hier(7)",
     "url": "https://man7.org/linux/man-pages/man7/hier.7.html"
    },
    {
     "title": "Linux man-pages - runlevel(8)",
     "url": "https://man7.org/linux/man-pages/man8/runlevel.8.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "kw2-u03-c06-q1",
   "conceptId": "kw2-u03-c06",
   "type": "mc",
   "stem": "캡처한 이더넷 II 프레임의 앞부분이 다음과 같다. 이 프레임에 대한 설명으로 옳은 것은?",
   "code": "ff ff ff ff ff ff  00 1a 2b 3c 4d 5e  08 06 ...",
   "choices": [
    "IPv4 패킷을 담은 브로드캐스트 프레임이다",
    "ARP 메시지를 담은 유니캐스트 프레임이다",
    "ARP 메시지를 담은 브로드캐스트 프레임이다",
    "IPv6 패킷을 담은 멀티캐스트 프레임이다"
   ],
   "answer": 2,
   "explanation": "앞 6바이트가 모두 ff이므로 목적지는 브로드캐스트이고, 출발지 MAC 6바이트 다음의 타입 값 0x0806은 ARP를 뜻한다. IPv4의 타입 값은 0x0800, IPv6는 0x86DD이다.",
   "difficulty": 2
  },
  {
   "id": "kw2-u03-c06-q2",
   "conceptId": "kw2-u03-c06",
   "type": "mc",
   "stem": "사내 PC에서 웹 서버에 접속이 되지 않아 tcpdump로 캡처했더니 다음과 같았다. 가장 적절한 해석은?",
   "code": "10:00:01 IP 192.168.0.10.50001 > 203.0.113.5.80: Flags [S], seq 1000\n10:00:02 IP 192.168.0.10.50001 > 203.0.113.5.80: Flags [S], seq 1000\n10:00:04 IP 192.168.0.10.50001 > 203.0.113.5.80: Flags [S], seq 1000",
   "choices": [
    "SYN에 대한 응답이 없으므로 중간의 방화벽 차단이나 서버 중단을 의심한다",
    "3방향 핸드셰이크가 끝났으므로 웹 서비스 설정을 의심한다",
    "서버가 RST를 보냈으므로 해당 포트가 닫혀 있다",
    "양쪽이 FIN을 주고받았으므로 연결이 정상 종료되었다"
   ],
   "answer": 0,
   "explanation": "[S]는 SYN만 켜진 연결 요청이다. 같은 요청이 되풀이되고 서버 쪽에서 오는 패킷이 하나도 없으므로 응답이 없는 상태이다. 포트가 닫혀 있다면 [R.]이, 정상이라면 [S.]이 돌아와야 한다.",
   "difficulty": 2
  },
  {
   "id": "kw2-u03-c06-q3",
   "conceptId": "kw2-u03-c06",
   "type": "mc",
   "stem": "NIC가 목적지 MAC 주소가 자신이 아닌 프레임까지 모두 받아들이도록 하는 동작 방식은?",
   "choices": [
    "브로드캐스트 모드",
    "전이중 모드",
    "패시브 모드",
    "프러미스큐어스 모드"
   ],
   "answer": 3,
   "explanation": "패킷 분석 도구는 지나가는 프레임을 모두 보기 위해 NIC를 프러미스큐어스 모드로 둔다. 전이중은 양쪽이 동시에 송수신하는 전송 방식이고, 패시브 모드는 FTP의 데이터 연결 방식이다.",
   "difficulty": 1
  },
  {
   "id": "kw2-u03-c06-q4",
   "conceptId": "kw2-u03-c06",
   "type": "mc",
   "stem": "Wireshark의 디스플레이 필터로 IP 주소 192.168.0.10이 주고받은 TCP 80번 포트 패킷만 보려고 한다. 알맞은 필터는?",
   "choices": [
    "ip.addr == 192.168.0.10 || tcp.port == 80",
    "ip.addr == 192.168.0.10 && tcp.port == 80",
    "host 192.168.0.10 and tcp port 80",
    "ip.port == 80 && tcp.addr == 192.168.0.10"
   ],
   "answer": 1,
   "explanation": "디스플레이 필터는 ip.addr, tcp.port 같은 필드 이름과 비교 연산자를 쓰고, 두 조건을 모두 만족해야 하므로 &&로 묶는다. ||는 둘 중 하나만 맞아도 표시한다. host와 port를 쓰는 표기는 tcpdump 등의 캡처 필터 문법이다.",
   "difficulty": 2
  },
  {
   "id": "kw2-u03-c06-q5",
   "conceptId": "kw2-u03-c06",
   "type": "short",
   "stem": "다음은 캡처한 이더넷 II 프레임의 앞부분이다. IP 헤더의 길이는 20바이트이다. IP 패킷에 담긴 4계층 프로토콜 이름(①)과 목적지 포트 번호(②, 10진수)를 쓰시오.",
   "code": "00 1a 2b 3c 4d 5e 00 50 56 c0 00 08 08 00\n45 00 00 28 1c 46 40 00 40 06 9d 1b c0 a8 00 0a\nc0 a8 00 14\nc3 50 01 bb ...",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "TCP",
     "전송 제어 프로토콜",
     "Transmission Control Protocol"
    ],
    [
     "443",
     "443번",
     "TCP 443"
    ]
   ],
   "explanation": "IP 헤더의 10번째 바이트가 06이므로 프로토콜은 TCP이다. IP 헤더 20바이트 뒤의 c3 50은 출발지 포트(50000), 01 bb는 목적지 포트이다. 0x01bb = 256 + 187 = 443이므로 HTTPS 접속이다.",
   "difficulty": 3
  },
  {
   "id": "kw3-u01-c01-q1",
   "conceptId": "kw3-u01-c01",
   "type": "mc",
   "stem": "Windows Server의 서버 코어(Server Core) 설치에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "데스크톱 환경 설치보다 디스크를 적게 사용한다",
    "GUI 바탕 화면이 함께 설치되어 로컬에서 그래픽 도구로 관리하는 것이 기본이다",
    "불필요한 구성 요소가 적어 공격 표면이 작다",
    "PowerShell이나 다른 컴퓨터의 원격 관리 도구로 관리할 수 있다"
   ],
   "answer": 1,
   "explanation": "서버 코어는 GUI 바탕 화면을 뺀 최소 설치 형태이다. 그래서 디스크 사용량과 공격 표면이 줄고, 명령행이나 원격 관리 도구(RSAT, Windows Admin Center)로 관리한다. GUI를 모두 갖춘 형태는 데스크톱 환경 설치이다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c01-q2",
   "conceptId": "kw3-u01-c01",
   "type": "mc",
   "stem": "관리자가 사내 PC 200대에 적용할 마이크로소프트 업데이트를 한 서버에서 승인하고 내려보내려 한다. 이 서버에 설치할 역할은?",
   "choices": [
    "WDS",
    "RDS",
    "RRAS",
    "WSUS"
   ],
   "answer": 3,
   "explanation": "WSUS(Windows Server Update Services)는 업데이트를 사내 서버에서 받아 승인하고 배포하는 역할이다. WDS는 네트워크 부팅으로 운영체제를 배포하고, RDS는 바탕 화면과 응용 프로그램을 원격 제공하며, RRAS는 라우팅과 VPN 등 원격 액세스를 맡는다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c01-q3",
   "conceptId": "kw3-u01-c01",
   "type": "mc",
   "stem": "작업 그룹(Workgroup)과 비교한 도메인(Domain) 환경의 특징으로 옳은 것은?",
   "choices": [
    "도메인 컨트롤러가 사용자 계정과 정책을 중앙에서 관리한다",
    "컴퓨터마다 로컬 계정을 따로 만들어야만 로그온할 수 있다",
    "서버 없이 소규모 PC끼리 묶을 때만 사용할 수 있다",
    "사용자 계정 정보가 각 PC에 나뉘어 저장되어 중앙 관리가 불가능하다"
   ],
   "answer": 0,
   "explanation": "도메인에서는 도메인 컨트롤러의 Active Directory가 계정과 정책을 중앙 관리하므로 도메인 계정 하나로 여러 컴퓨터에 로그온할 수 있다. 컴퓨터마다 로컬 계정을 따로 관리하는 것은 작업 그룹의 특징이다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c01-q4",
   "conceptId": "kw3-u01-c01",
   "type": "mc",
   "stem": "PowerShell로 웹 서버(IIS) 역할과 관리 도구를 함께 설치하는 명령으로 알맞은 것은?",
   "choices": [
    "Get-Service -Name Web-Server -IncludeManagementTools",
    "Add-Computer -Name Web-Server -IncludeManagementTools",
    "Install-WindowsFeature -Name Web-Server -IncludeManagementTools",
    "Start-Process -Name Web-Server -IncludeManagementTools"
   ],
   "answer": 2,
   "explanation": "역할과 기능 설치에는 Install-WindowsFeature를 쓰고, -IncludeManagementTools를 붙이면 관리 도구까지 설치된다. Get-Service는 서비스 조회, Add-Computer는 도메인·작업 그룹 가입, Start-Process는 프로그램 실행에 쓰는 cmdlet이다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c01-q5",
   "conceptId": "kw3-u01-c01",
   "type": "short",
   "stem": "PXE 네트워크 부팅을 이용해 여러 컴퓨터에 운영체제를 설치·배포하는 Windows Server 역할의 영문 약어를 쓰시오.",
   "answers": [
    [
     "WDS",
     "Windows Deployment Services",
     "윈도우 배포 서비스",
     "Windows 배포 서비스"
    ]
   ],
   "explanation": "WDS(Windows Deployment Services)는 PXE로 부팅한 컴퓨터에 네트워크로 운영체제 이미지를 배포한다. 이름이 비슷한 WSUS는 운영체제가 아니라 업데이트를 배포한다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c02-q1",
   "conceptId": "kw3-u01-c02",
   "type": "mc",
   "stem": "Active Directory의 FSMO 역할 중 포리스트 전체에 하나만 존재하는 것끼리 묶은 것은?",
   "choices": [
    "RID 마스터, PDC 에뮬레이터",
    "스키마 마스터, 인프라 마스터",
    "도메인 명명 마스터, PDC 에뮬레이터",
    "스키마 마스터, 도메인 명명 마스터"
   ],
   "answer": 3,
   "explanation": "스키마 변경과 도메인 추가·제거는 포리스트 전체에 영향을 주므로 스키마 마스터와 도메인 명명 마스터는 포리스트에 하나씩만 둔다. RID 마스터, PDC 에뮬레이터, 인프라 마스터는 도메인마다 하나씩 있다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c02-q2",
   "conceptId": "kw3-u01-c02",
   "type": "mc",
   "stem": "같은 항목을 로컬 정책, 사이트 GPO, 도메인 GPO, OU GPO에서 서로 다르게 설정했다. '적용(Enforced)'이나 상속 차단을 쓰지 않았을 때 최종으로 적용되는 것은?",
   "choices": [
    "도메인 GPO의 설정",
    "OU GPO의 설정",
    "사이트 GPO의 설정",
    "로컬 정책의 설정"
   ],
   "answer": 1,
   "explanation": "그룹 정책은 로컬, 사이트, 도메인, OU 순으로 적용되고 충돌하면 나중에 적용된 값이 앞의 값을 덮어쓴다. 그래서 사용자·컴퓨터에 가장 가까운 OU의 설정이 남는다. 로컬 정책은 가장 먼저 적용되므로 우선순위가 가장 낮다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c02-q3",
   "conceptId": "kw3-u01-c02",
   "type": "mc",
   "stem": "서버실이 따로 없어 물리적 보안이 약한 지점에 도메인 컨트롤러를 두려고 한다. 디렉터리를 읽기 전용으로 유지하고 기본적으로 사용자 암호를 저장하지 않는 것은?",
   "choices": [
    "글로벌 카탈로그 서버",
    "PDC 에뮬레이터",
    "RODC",
    "스키마 마스터"
   ],
   "answer": 2,
   "explanation": "RODC(Read-Only Domain Controller)는 읽기 전용 AD 데이터베이스를 가지고 들어오는 방향의 복제만 하므로, 도난당하거나 침해되어도 피해가 작다. 글로벌 카탈로그는 포리스트 전체 검색을 돕는 서버이고, 나머지 둘은 쓰기 가능한 DC가 맡는 FSMO 역할이다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c02-q4",
   "conceptId": "kw3-u01-c02",
   "type": "mc",
   "stem": "Active Directory의 구성 요소에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "트리는 서로 연속되지 않는 DNS 이름을 쓰는 도메인들의 묶음이다",
    "OU는 그룹 정책을 연결하고 관리 권한을 위임하는 단위로 쓸 수 있다",
    "포리스트 안의 도메인들은 같은 스키마와 글로벌 카탈로그를 공유한다",
    "사이트는 IP 서브넷을 기준으로 나누며 복제 트래픽을 조절하는 데 쓴다"
   ],
   "answer": 0,
   "explanation": "트리는 corp.com과 seoul.corp.com처럼 연속된 DNS 이름을 쓰는 도메인의 묶음이다. 이름이 이어지지 않는 트리들도 하나의 포리스트에 속할 수 있다. OU, 포리스트, 사이트에 대한 나머지 설명은 옳다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c02-q5",
   "conceptId": "kw3-u01-c02",
   "type": "mc",
   "stem": "포리스트에 여러 도메인이 있을 때, 다른 도메인의 개체까지 포함해 포리스트 전체를 검색할 수 있게 해 주는 것은?",
   "choices": [
    "그룹 정책 개체",
    "조직 구성 단위(OU)",
    "글로벌 카탈로그",
    "RID 마스터"
   ],
   "answer": 2,
   "explanation": "글로벌 카탈로그는 포리스트에 있는 모든 개체의 정보를 담고 있어 어느 도메인에 있는 개체인지 몰라도 찾을 수 있게 한다. 기본 포트는 TCP 3268이다. 그룹 정책 개체는 설정을 배포하고, OU는 개체를 묶으며, RID 마스터는 RID 풀을 나누어 준다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c02-q6",
   "conceptId": "kw3-u01-c02",
   "type": "short",
   "stem": "모든 도메인 컨트롤러에서 실행되며 도메인 컨트롤러 사이의 복제 토폴로지(연결 개체)를 자동으로 만드는 Active Directory 구성 요소의 영문 약어를 쓰시오.",
   "answers": [
    [
     "KCC",
     "Knowledge Consistency Checker",
     "지식 일관성 검사기"
    ]
   ],
   "explanation": "KCC(Knowledge Consistency Checker)는 사이트 안과 사이트 사이의 복제 경로를 계산해 연결 개체를 자동으로 만들고, 도메인 컨트롤러가 추가되거나 빠지면 다시 조정한다.",
   "difficulty": 3
  },
  {
   "id": "kw3-u01-c03-q1",
   "conceptId": "kw3-u01-c03",
   "type": "mc",
   "stem": "신입 직원에게 서버의 백업과 복원만 맡기려고 한다. 파일의 NTFS 권한과 관계없이 백업·복원을 할 수 있으면서 불필요한 관리 권한은 주지 않으려면 어느 그룹에 넣어야 하는가?",
   "choices": [
    "Backup Operators",
    "Administrators",
    "Users",
    "Remote Desktop Users"
   ],
   "answer": 0,
   "explanation": "Backup Operators는 파일을 보호하는 권한과 관계없이 백업하고 복원할 수 있다. Administrators로도 가능하지만 모든 권한을 갖게 되어 최소 권한 원칙에 어긋난다. Users는 일반 사용 권한만, Remote Desktop Users는 원격 로그온 권한만 가진다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c03-q2",
   "conceptId": "kw3-u01-c03",
   "type": "mc",
   "stem": "보안 담당자가 서버의 이벤트 로그를 읽기만 하면 된다. 최소 권한 원칙에 가장 알맞은 그룹은?",
   "choices": [
    "Administrators",
    "Backup Operators",
    "Network Configuration Operators",
    "Event Log Readers"
   ],
   "answer": 3,
   "explanation": "Event Log Readers의 구성원은 이벤트 로그를 읽을 수 있다. Administrators는 필요 이상의 권한을 주게 된다. Backup Operators는 백업·복원, Network Configuration Operators는 TCP/IP 설정 변경을 위한 그룹이다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c03-q3",
   "conceptId": "kw3-u01-c03",
   "type": "mc",
   "stem": "로컬 보안 정책의 계정 잠금 정책을 다음과 같이 설정했다. 이에 대한 설명으로 옳은 것은?",
   "code": "계정 잠금 임계값: 5번의 잘못된 로그온 시도\n계정 잠금 기간: 0\n다음 시간 후 계정 잠금 수를 원래대로 설정: 30분",
   "choices": [
    "암호를 5번 틀려도 잠금 기간이 0이므로 계정이 잠기지 않는다",
    "암호를 5번 틀리면 계정이 잠기고 관리자가 풀어 주기 전에는 잠금이 유지된다",
    "암호를 5번 틀리면 계정이 잠겼다가 30분 뒤 자동으로 풀린다",
    "암호를 30번 틀리면 계정이 5분 동안 잠긴다"
   ],
   "answer": 1,
   "explanation": "임계값 5는 실패 5번에 잠근다는 뜻이고, 잠금 기간 0은 관리자가 직접 풀 때까지 잠긴 상태를 유지한다는 뜻이다. 계정이 아예 잠기지 않는 것은 임계값이 0일 때이다. 30분은 잠기기 전의 실패 횟수를 0으로 되돌리는 데 걸리는 시간이다.",
   "difficulty": 3
  },
  {
   "id": "kw3-u01-c03-q4",
   "conceptId": "kw3-u01-c03",
   "type": "mc",
   "stem": "Active Directory 그룹의 범위 중, 같은 도메인의 계정만 구성원으로 넣을 수 있지만 포리스트의 다른 도메인 자원에도 권한을 받을 수 있는 것은?",
   "choices": [
    "도메인 로컬 그룹",
    "글로벌 그룹",
    "유니버설 그룹",
    "로컬 그룹"
   ],
   "answer": 1,
   "explanation": "글로벌 그룹은 구성원이 자기 도메인으로 제한되는 대신 권한은 포리스트의 모든 도메인에서 받을 수 있다. 도메인 로컬 그룹은 반대로 구성원은 여러 도메인에서 받지만 권한은 자기 도메인 안에서만 줄 수 있다. 유니버설 그룹은 구성원과 권한 모두 포리스트 전체가 대상이다.",
   "difficulty": 3
  },
  {
   "id": "kw3-u01-c03-q5",
   "conceptId": "kw3-u01-c03",
   "type": "mc",
   "stem": "휴직한 직원의 계정 kim을 삭제하지 않고 로그온만 할 수 없게 하려고 한다. 알맞은 명령은?",
   "choices": [
    "net user kim /delete",
    "net user kim /passwordchg:no",
    "net localgroup Users kim /add",
    "net user kim /active:no"
   ],
   "answer": 3,
   "explanation": "/active:no는 계정을 사용 안 함 상태로 바꾸며, 복직하면 /active:yes로 되돌릴 수 있다. /delete는 계정을 지우고, /passwordchg:no는 사용자가 스스로 암호를 바꾸지 못하게 할 뿐이다. net localgroup은 로컬 그룹을 다루는 명령이다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c03-q6",
   "conceptId": "kw3-u01-c03",
   "type": "short",
   "stem": "사용자가 바꾼 바탕 화면 설정이 로그오프할 때 저장되지 않는 강제(Mandatory) 프로필을 만들려면 프로필의 NTUSER.DAT 파일을 어떤 이름으로 바꾸어야 하는가? (확장자까지 쓰시오)",
   "answers": [
    [
     "NTUSER.MAN",
     ".MAN",
     "MAN"
    ]
   ],
   "explanation": "NTUSER.DAT를 NTUSER.MAN으로 바꾸면 프로필이 읽기 전용처럼 동작해 사용자의 변경이 저장되지 않는다. MAN은 mandatory(강제)에서 온 확장자이다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c04-q1",
   "conceptId": "kw3-u01-c04",
   "type": "mc",
   "stem": "사용자 A는 영업 그룹과 사원 그룹에 속해 있다. 공유 폴더의 권한이 다음과 같을 때, A가 다른 PC에서 네트워크로 이 폴더에 접근하면 적용되는 권한은? (거부 설정은 없다)",
   "code": "NTFS 권한   영업 그룹: 읽기\n            사원 그룹: 수정\n공유 권한   Everyone: 읽기",
   "choices": [
    "읽기",
    "수정",
    "모든 권한",
    "접근할 수 없음"
   ],
   "answer": 0,
   "explanation": "NTFS 권한은 두 그룹의 허용을 합쳐 수정이 된다. 네트워크 접근에는 NTFS 권한과 공유 권한 가운데 더 제한적인 쪽이 적용되므로 결과는 공유 권한인 읽기이다. 서버에 직접 로그온했다면 공유 권한이 적용되지 않아 수정할 수 있다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c04-q2",
   "conceptId": "kw3-u01-c04",
   "type": "mc",
   "stem": "NTFS 권한에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "여러 그룹에서 받은 허용 권한은 합쳐서 적용된다",
    "직접 준 권한은 부모 폴더에서 상속받은 권한보다 우선한다",
    "공유 권한과 마찬가지로 네트워크로 접근할 때만 적용된다",
    "같은 볼륨 안에서 파일을 이동하면 원래 권한이 유지된다"
   ],
   "answer": 2,
   "explanation": "NTFS 권한은 서버에 직접 로그온한 사용자에게도, 네트워크로 접근한 사용자에게도 적용된다. 네트워크 접근에만 적용되는 것은 공유 권한이다. 허용의 누적, 명시적 권한 우선, 같은 볼륨 이동 시 권한 유지는 옳은 설명이다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c04-q3",
   "conceptId": "kw3-u01-c04",
   "type": "mc",
   "stem": "인쇄량이 많은 부서에서 같은 모델의 프린터 3대를 논리 프린터 하나로 묶어, 쉬고 있는 장치로 인쇄 작업이 자동으로 가게 하려 한다. 사용할 기능은?",
   "choices": [
    "프린터 우선순위",
    "인쇄 스풀링",
    "프린터 리디렉션",
    "프린터 풀링"
   ],
   "answer": 3,
   "explanation": "프린터 풀링은 논리 프린터 하나에 여러 포트(인쇄 장치)를 연결해 사용 가능한 장치로 작업을 보낸다. 우선순위는 같은 장치를 쓰는 논리 프린터 사이의 처리 순서를 정하는 기능이고, 스풀링은 작업을 디스크에 모아 두는 동작이다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c04-q4",
   "conceptId": "kw3-u01-c04",
   "type": "mc",
   "stem": "노트북을 잃어버렸을 때 디스크를 떼어 내 다른 컴퓨터에 연결해도 내용을 읽지 못하도록, TPM과 함께 볼륨 전체를 암호화하는 기능은?",
   "choices": [
    "EFS",
    "BitLocker",
    "DFS",
    "FSRM"
   ],
   "answer": 1,
   "explanation": "BitLocker는 볼륨 전체를 암호화하며 TPM을 이용해 키를 보호한다. EFS도 암호화 기능이지만 NTFS의 파일·폴더 단위로 동작한다. DFS는 공유 폴더 통합·복제, FSRM은 할당량과 파일 차단을 맡는다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c04-q5",
   "conceptId": "kw3-u01-c04",
   "type": "mc",
   "stem": "파일 서버의 특정 공유 폴더에 MP3 같은 확장자의 파일을 저장하지 못하게 막고, 폴더별 사용 용량도 제한하려고 한다. 추가할 역할 서비스는?",
   "choices": [
    "DFS 네임스페이스",
    "DFS 복제",
    "파일 서버 리소스 관리자(FSRM)",
    "인쇄 서버"
   ],
   "answer": 2,
   "explanation": "FSRM은 확장자별 파일 차단과 폴더 할당량, 저장소 보고서를 제공한다. NTFS의 디스크 할당량은 볼륨에서 사용자별로 제한하는 기능이라 폴더별 제한에는 맞지 않는다. DFS는 공유 폴더를 하나의 경로로 묶거나 복제할 때 쓴다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c04-q6",
   "conceptId": "kw3-u01-c04",
   "type": "short",
   "stem": "폴더를 공유하되 네트워크 탐색 목록에는 나타나지 않게 하려면 공유 이름의 맨 끝에 어떤 문자를 붙여야 하는가? 문자 하나를 쓰시오.",
   "answers": [
    [
     "$",
     "달러",
     "달러 기호",
     "data$"
    ]
   ],
   "explanation": "공유 이름 끝에 $를 붙이면 숨김 공유가 된다. 목록에 보이지 않을 뿐 경로(예: \\\\서버이름\\data$)를 직접 입력하면 접근할 수 있으므로 권한 설정은 따로 해야 한다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c05-q1",
   "conceptId": "kw3-u01-c05",
   "type": "mc",
   "stem": "IP 주소가 하나뿐인 웹 서버에서 www.a.com과 www.b.com 두 사이트를 모두 80번 포트로 운영하려고 한다. 바인딩에서 서로 다르게 지정할 항목은?",
   "choices": [
    "호스트 이름",
    "실제 경로",
    "사이트 이름",
    "응용 프로그램 풀"
   ],
   "answer": 0,
   "explanation": "바인딩은 IP 주소, 포트, 호스트 이름의 조합이다. IP와 포트가 같으므로 호스트 이름이 달라야 IIS가 요청을 구분할 수 있다. 실제 경로, 사이트 이름, 응용 프로그램 풀도 사이트마다 정하지만 바인딩 항목이 아니어서 요청을 나누는 기준이 되지 못한다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c05-q2",
   "conceptId": "kw3-u01-c05",
   "type": "mc",
   "stem": "IIS 웹 사이트에 파일 이름 없이 주소만 입력해 접속하니 403.14 오류(디렉터리의 내용을 나열하지 않도록 구성됨)가 나왔다. 첫 화면을 정상으로 보여 주기 위한 조치로 가장 알맞은 것은?",
   "choices": [
    "사이트의 포트를 80에서 443으로 바꾼다",
    "응용 프로그램 풀을 새로 만들어 연결한다",
    "사이트 폴더에 있는 첫 화면 파일의 이름을 기본 문서 목록에 추가한다",
    "로그 파일 형식을 W3C로 바꾼다"
   ],
   "answer": 2,
   "explanation": "403.14는 기본 문서를 찾지 못했고 디렉터리 검색도 꺼져 있을 때 나온다. 첫 화면 파일을 기본 문서 목록에 넣으면 해결된다. 디렉터리 검색을 켜면 오류는 사라지지만 파일 목록이 드러나므로 첫 화면을 보여 주는 해결책이 아니다. 포트, 응용 프로그램 풀, 로그 형식은 이 오류와 관계가 없다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c05-q3",
   "conceptId": "kw3-u01-c05",
   "type": "mc",
   "stem": "IIS의 인증 방식 중 사용자 이름과 암호를 암호화하지 않은 형태로 전송하므로 반드시 HTTPS와 함께 쓰도록 권장되는 것은?",
   "choices": [
    "기본 인증",
    "익명 인증",
    "Windows 인증",
    "다이제스트 인증"
   ],
   "answer": 0,
   "explanation": "기본 인증(Basic)은 널리 지원되지만 이름과 암호를 암호화하지 않고 보내므로 HTTPS로 통신을 보호해야 한다. 익명 인증은 계정을 묻지 않고, Windows 인증은 커버로스나 NTLM을 쓰며, 다이제스트 인증은 암호를 해시로 바꾸어 보낸다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c05-q4",
   "conceptId": "kw3-u01-c05",
   "type": "mc",
   "stem": "웹 사이트의 실제 경로는 C:\\web 이다. D:\\images 폴더의 파일을 복사하지 않고 http://www.corp.com/img 주소로 제공하려면 무엇을 추가해야 하는가?",
   "choices": [
    "기본 문서",
    "호스트 이름",
    "FTP 사용자 격리",
    "가상 디렉터리"
   ],
   "answer": 3,
   "explanation": "가상 디렉터리는 사이트 폴더 밖에 있는 실제 폴더를 별칭(img)으로 사이트에 연결한다. 기본 문서는 파일 이름이 없을 때 보여 줄 파일이고, 호스트 이름은 바인딩 항목이며, 사용자 격리는 FTP 기능이다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c05-q5",
   "conceptId": "kw3-u01-c05",
   "type": "mc",
   "stem": "여러 사용자가 함께 쓰는 FTP 사이트에서 각 사용자가 자기 홈 디렉터리 밖의 다른 사용자 폴더를 보지 못하게 하는 기능은?",
   "choices": [
    "FTP 방화벽 지원",
    "FTP 사용자 격리",
    "FTP 로깅",
    "FTP 메시지"
   ],
   "answer": 1,
   "explanation": "FTP 사용자 격리를 쓰면 로그온한 사용자가 자기 이름의 홈 디렉터리에서 시작하고 그 위로 올라갈 수 없다. FTP 방화벽 지원은 수동 모드의 데이터 채널 포트 범위를 정하고, 로깅은 접속 기록을 남기며, 메시지는 환영·종료 문구를 정한다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c05-q6",
   "conceptId": "kw3-u01-c05",
   "type": "short",
   "stem": "IIS에서 작업자 프로세스를 나누어, 한 웹 사이트에서 문제가 생겨도 다른 사이트에 영향을 주지 않도록 하는 구성 단위의 이름을 쓰시오.",
   "answers": [
    [
     "응용 프로그램 풀",
     "응용프로그램풀",
     "애플리케이션 풀",
     "어플리케이션 풀",
     "앱 풀",
     "Application Pool",
     "App Pool"
    ]
   ],
   "explanation": "응용 프로그램 풀(Application Pool)은 하나 이상의 작업자 프로세스를 같은 설정으로 묶은 단위이다. 사이트마다 다른 풀을 쓰면 서로 격리되어 장애가 번지지 않는다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c06-q1",
   "conceptId": "kw3-u01-c06",
   "type": "mc",
   "stem": "네트워크 192.168.20.0/24에 대한 역방향 조회 영역의 이름으로 옳은 것은?",
   "choices": [
    "192.168.20.in-addr.arpa",
    "20.168.192.in-addr.arpa",
    "0.20.168.192.in-addr.arpa",
    "20.168.192.ip6.arpa"
   ],
   "answer": 1,
   "explanation": "역방향 조회 영역은 네트워크 부분의 숫자를 거꾸로 쓰고 in-addr.arpa를 붙인다. /24이므로 네트워크 부분은 192.168.20이고, 뒤집으면 20.168.192가 된다. 순서를 뒤집지 않은 이름은 쓰지 않으며, ip6.arpa는 IPv6에 쓴다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c06-q2",
   "conceptId": "kw3-u01-c06",
   "type": "mc",
   "stem": "DNS 영역의 SOA 설정 중, 보조 서버가 주 서버와 계속 연결하지 못할 때 그 영역에 대한 응답을 중단하는 시점을 정하는 값은?",
   "choices": [
    "새로 고침 간격",
    "다시 시도 간격",
    "일련 번호",
    "만료 시간"
   ],
   "answer": 3,
   "explanation": "만료 시간이 지나도록 주 서버와 연결하지 못하면 보조 서버는 가진 정보를 믿을 수 없다고 보고 응답을 멈춘다. 새로 고침 간격은 평소 변경을 확인하는 주기, 다시 시도 간격은 새로 고침에 실패했을 때의 주기, 일련 번호는 영역의 버전이다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c06-q3",
   "conceptId": "kw3-u01-c06",
   "type": "mc",
   "stem": "협력사의 도메인 partner.co.kr에 대한 질의만 협력사의 DNS 서버로 보내고, 나머지 외부 이름은 평소처럼 처리하려고 한다. 설정할 것은?",
   "choices": [
    "조건부 전달자",
    "루트 힌트",
    "라운드 로빈",
    "역방향 조회 영역"
   ],
   "answer": 0,
   "explanation": "조건부 전달자는 질의한 이름의 도메인에 따라 지정한 DNS 서버로 질의를 보낸다. 루트 힌트는 인터넷 루트 서버의 주소 목록이고, 라운드 로빈은 같은 이름의 여러 레코드 순서를 돌려 주는 기능이며, 역방향 조회 영역은 IP를 이름으로 바꿀 때 쓴다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c06-q4",
   "conceptId": "kw3-u01-c06",
   "type": "mc",
   "stem": "DNS 영역의 종류에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "주 영역은 레코드를 만들고 고칠 수 있는 원본이다",
    "스텁 영역은 그 영역의 권한 있는 DNS 서버를 알려 주는 레코드만 가진다",
    "보조 영역에서는 관리자가 레코드를 직접 추가하고 수정할 수 있다",
    "Active Directory 통합 영역은 도메인 컨트롤러인 DNS 서버에서 사용할 수 있다"
   ],
   "answer": 2,
   "explanation": "보조 영역은 주 영역에서 영역 전송으로 받아 온 읽기 전용 사본이므로 레코드를 직접 고칠 수 없다. 수정은 주 영역에서 하고, 보조 서버는 일련 번호가 커진 것을 확인해 다시 받아 간다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c06-q5",
   "conceptId": "kw3-u01-c06",
   "type": "mc",
   "stem": "www.corp.com이라는 이름에 웹 서버 3대의 IP 주소를 A 레코드로 각각 등록했더니, 질의할 때마다 응답되는 주소의 순서가 바뀌었다. 이 기능의 이름은?",
   "choices": [
    "영역 전송",
    "동적 업데이트",
    "조건부 전달",
    "라운드 로빈"
   ],
   "answer": 3,
   "explanation": "라운드 로빈은 같은 이름에 여러 레코드가 있을 때 응답 순서를 돌려 접속을 나누는 간단한 부하 분산 방법이다. 영역 전송은 주 서버의 내용을 보조 서버로 복사하는 것이고, 동적 업데이트는 클라이언트가 자기 레코드를 스스로 등록하는 기능이다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c06-q6",
   "conceptId": "kw3-u01-c06",
   "type": "short",
   "stem": "이미 A 레코드로 등록된 호스트 server1.corp.com을 www.corp.com이라는 별칭으로도 부르려고 한다. 추가할 DNS 레코드의 종류를 영문으로 쓰시오.",
   "answers": [
    [
     "CNAME",
     "CNAME 레코드",
     "Canonical Name"
    ]
   ],
   "explanation": "CNAME 레코드는 이미 있는 이름에 별칭을 붙인다. A 레코드를 하나 더 만들어도 접속은 되지만, 서버 IP가 바뀌면 두 곳을 고쳐야 한다. CNAME은 원래 이름의 A 레코드만 고치면 된다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c07-q1",
   "conceptId": "kw3-u01-c07",
   "type": "mc",
   "stem": "DHCP 범위를 다음과 같이 설정했다. 클라이언트에 임대할 수 있는 IP 주소는 모두 몇 개인가?",
   "code": "시작 IP 주소: 192.168.0.101\n끝 IP 주소:   192.168.0.250\n제외 범위:    192.168.0.101 ~ 192.168.0.120\n예약:         없음",
   "choices": [
    "131개",
    "130개",
    "150개",
    "151개"
   ],
   "answer": 1,
   "explanation": "범위의 주소는 250-101+1 = 150개이고, 제외한 주소는 120-101+1 = 20개이다. 150-20 = 130개가 임대 가능한 주소이다. 양 끝 주소를 모두 포함해 세어야 하므로 1을 더하는 것을 잊지 않는다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c07-q2",
   "conceptId": "kw3-u01-c07",
   "type": "mc",
   "stem": "DHCP 클라이언트가 IP 주소는 받았지만 기본 게이트웨이가 비어 있어 다른 네트워크와 통신하지 못한다. 범위 옵션에서 설정해야 할 것은?",
   "choices": [
    "006 DNS 서버",
    "015 DNS 도메인 이름",
    "003 라우터",
    "051 임대 시간"
   ],
   "answer": 2,
   "explanation": "기본 게이트웨이는 003 라우터 옵션으로 전달한다. 006은 DNS 서버 주소, 015는 도메인 접미사, 051은 주소의 임대 시간을 전달하는 옵션이라 게이트웨이와 관계가 없다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c07-q3",
   "conceptId": "kw3-u01-c07",
   "type": "mc",
   "stem": "네트워크 프린터가 DHCP를 쓰면서도 항상 같은 IP 주소를 받게 하려고 한다. DHCP 서버에서 해야 할 설정은?",
   "choices": [
    "프린터의 MAC 주소로 예약을 만든다",
    "프린터가 쓸 주소를 제외 범위에 넣는다",
    "범위의 임대 기간을 짧게 줄인다",
    "프린터가 쓸 주소로 슈퍼 범위를 만든다"
   ],
   "answer": 0,
   "explanation": "예약은 MAC 주소를 기준으로 특정 장치에 항상 같은 IP 주소를 준다. 제외한 주소는 DHCP가 누구에게도 주지 않으므로 DHCP를 쓰는 프린터는 그 주소를 받을 수 없다. 임대 기간을 줄이면 주소가 바뀔 가능성이 커지고, 슈퍼 범위는 여러 범위를 묶는 기능이다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c07-q4",
   "conceptId": "kw3-u01-c07",
   "type": "mc",
   "stem": "Active Directory 도메인에 속한 Windows Server에 DHCP 역할을 설치하고 범위도 만들어 활성화했지만 클라이언트에 주소를 임대하지 않는다. 서버와 클라이언트는 같은 서브넷에 있고 남은 주소도 충분하다. 가장 먼저 확인할 것은?",
   "choices": [
    "DNS 서버에 역방향 조회 영역이 있는지 여부",
    "DHCP 릴레이 에이전트가 설치되었는지 여부",
    "Active Directory에서 DHCP 서버에 권한이 부여되었는지 여부",
    "클라이언트에 고정 IP 주소가 입력되었는지 여부"
   ],
   "answer": 2,
   "explanation": "도메인 환경에서는 Active Directory에서 권한을 부여받지 않은 DHCP 서버는 주소를 임대하지 못한다. 릴레이 에이전트는 서버와 클라이언트가 다른 서브넷에 있을 때 필요하고, 역방향 조회 영역은 주소 임대와 관계가 없다. 고정 IP를 쓰는 클라이언트는 DHCP로 주소를 요청하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c07-q5",
   "conceptId": "kw3-u01-c07",
   "type": "mc",
   "stem": "DHCP 서버의 장애 조치(Failover)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "한 범위에 서버를 세 대 이상 묶어 임대 정보를 공유할 수 있다",
    "부하 분산 방식에서는 두 서버가 함께 주소를 임대한다",
    "상시 대기 방식에서는 활성 서버가 멈추면 대기 서버가 이어받는다",
    "두 서버가 임대 정보를 서로 복제한다"
   ],
   "answer": 0,
   "explanation": "DHCP 장애 조치는 한 범위에 대해 서버 두 대까지만 구성할 수 있다. 두 서버는 임대 정보를 복제하므로 한 대가 멈춰도 기존 클라이언트가 같은 주소를 계속 쓸 수 있다. 분할 범위는 임대 정보를 공유하지 않고 주소만 나누어 가지는 점이 다르다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c07-q6",
   "conceptId": "kw3-u01-c07",
   "type": "short",
   "stem": "DHCP 서버가 다른 서브넷에 있을 때, 클라이언트의 브로드캐스트 요청을 받아 DHCP 서버로 전달해 주는 구성 요소의 이름을 쓰시오.",
   "answers": [
    [
     "DHCP 릴레이 에이전트",
     "릴레이 에이전트",
     "DHCP 릴레이",
     "릴레이",
     "DHCP Relay Agent",
     "Relay Agent",
     "DHCP Relay",
     "중계 에이전트",
     "DHCP 중계 에이전트"
    ]
   ],
   "explanation": "DHCP 요청은 브로드캐스트라서 라우터를 넘지 못한다. 릴레이 에이전트는 클라이언트와 같은 서브넷에서 요청을 받아 DHCP 서버에 유니캐스트로 전달하고 응답을 되돌려 준다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c08-q1",
   "conceptId": "kw3-u01-c08",
   "type": "mc",
   "stem": "Hyper-V에서 가상 머신끼리, 그리고 가상 머신과 호스트 사이에는 통신이 되지만 외부 네트워크와는 통신할 수 없게 하려고 한다. 만들 가상 스위치의 종류는?",
   "choices": [
    "외부(External)",
    "개인(Private)",
    "브리지(Bridge)",
    "내부(Internal)"
   ],
   "answer": 3,
   "explanation": "내부 스위치는 같은 호스트의 가상 머신과 호스트까지만 통신하게 한다. 외부 스위치는 실제 NIC에 연결되어 외부와 통신하고, 개인 스위치는 호스트와도 통신하지 못하고 가상 머신끼리만 통신한다. 브리지는 Hyper-V 가상 스위치의 종류가 아니다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c08-q2",
   "conceptId": "kw3-u01-c08",
   "type": "mc",
   "stem": "기준이 되는 부모 디스크는 그대로 두고 바뀐 내용만 별도의 파일에 저장하는 Hyper-V 가상 하드 디스크의 종류는?",
   "choices": [
    "고정 크기 디스크",
    "차이점 보관용 디스크",
    "동적 확장 디스크",
    "통과 디스크"
   ],
   "answer": 1,
   "explanation": "차이점 보관용(Differencing) 디스크는 부모 디스크를 읽기 전용처럼 두고 변경분만 저장하므로, 같은 기준 이미지로 여러 가상 머신을 만들 때 공간을 아낀다. 고정 크기는 처음부터 전체 용량을 차지하고, 동적 확장은 부모 없이 쓰는 만큼 커진다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c08-q3",
   "conceptId": "kw3-u01-c08",
   "type": "mc",
   "stem": "Hyper-V 호스트를 점검하기 위해 실행 중인 가상 머신을 서비스 중단 없이 다른 호스트로 옮기려고 한다. 사용할 기능은?",
   "choices": [
    "Hyper-V 복제",
    "라이브 마이그레이션",
    "체크포인트",
    "동적 메모리"
   ],
   "answer": 1,
   "explanation": "라이브 마이그레이션은 실행 중인 가상 머신을 사용자가 느낄 만한 중단 없이 다른 호스트로 옮긴다. Hyper-V 복제는 재해에 대비해 복사본을 다른 호스트에 비동기로 유지하는 기능이다. 체크포인트는 특정 시점의 상태 저장, 동적 메모리는 메모리 양 조절이다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c08-q4",
   "conceptId": "kw3-u01-c08",
   "type": "mc",
   "stem": "장애 조치 클러스터와 네트워크 부하 분산(NLB)을 비교한 설명으로 옳은 것은?",
   "choices": [
    "NLB는 공유 저장소가 반드시 필요하고, 장애 조치 클러스터는 공유 저장소를 쓸 수 없다",
    "NLB는 데이터베이스처럼 상태를 저장하는 서비스에 주로 쓰고, 장애 조치 클러스터는 정적 웹 서버에 주로 쓴다",
    "NLB는 쿼럼 투표로 운영 여부를 정하고, 장애 조치 클러스터는 요청을 32대에 똑같이 나눈다",
    "NLB는 여러 웹 서버에 요청을 나누고, 장애 조치 클러스터는 멈춘 노드의 서비스를 다른 노드가 이어받는다"
   ],
   "answer": 3,
   "explanation": "NLB는 상태를 저장하지 않는 웹 서버 등에 들어오는 요청을 나누어 처리량과 가용성을 높인다. 장애 조치 클러스터는 하트비트로 노드를 감시하다가 장애가 나면 다른 노드가 서비스를 이어받으며, 보통 공유 저장소와 쿼럼을 쓴다. 나머지 설명은 두 기술의 특징을 서로 바꾸거나 잘못 적었다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c08-q5",
   "conceptId": "kw3-u01-c08",
   "type": "short",
   "stem": "가상 머신은 머신마다 전체 운영체제를 가지지만, 프로세스 격리 방식의 컨테이너는 호스트 운영체제의 이 부분을 공유하므로 가볍다. 이 부분의 이름을 쓰시오.",
   "answers": [
    [
     "커널",
     "kernel",
     "OS 커널",
     "운영체제 커널"
    ]
   ],
   "explanation": "컨테이너는 호스트의 커널을 공유하고 응용 프로그램과 필요한 라이브러리만 이미지에 담는다. 그래서 가상 머신보다 작고 빨리 시작하지만, 커널을 함께 쓰는 만큼 격리 수준은 낮다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c09-q1",
   "conceptId": "kw3-u01-c09",
   "type": "mc",
   "stem": "누군가 서버에 여러 번 로그온을 시도했다가 실패한 흔적을 확인하려고 한다. 이벤트 뷰어에서 볼 로그와 이벤트 ID를 바르게 짝지은 것은?",
   "choices": [
    "보안 로그 - 4625",
    "시스템 로그 - 4625",
    "보안 로그 - 4624",
    "응용 프로그램 로그 - 1102"
   ],
   "answer": 0,
   "explanation": "로그온 성공과 실패는 보안 로그에 기록되며, 실패의 이벤트 ID는 4625이다. 4624는 로그온 성공이다. 1102는 감사 로그가 지워졌음을 뜻하며 이것도 보안 로그에 남는다. 시스템 로그에는 드라이버와 서비스 등의 이벤트가 기록된다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c09-q2",
   "conceptId": "kw3-u01-c09",
   "type": "mc",
   "stem": "Windows Server의 동적 디스크에서 1TB 디스크 5개를 모두 사용해 RAID-5 볼륨을 만들었다. 사용할 수 있는 용량과 견딜 수 있는 디스크 고장 수는?",
   "choices": [
    "5TB, 0개",
    "3TB, 2개",
    "4TB, 1개",
    "2.5TB, 1개"
   ],
   "answer": 2,
   "explanation": "RAID-5는 디스크 1개 분량을 패리티에 쓰므로 (5-1)×1TB = 4TB를 쓸 수 있고, 1개가 고장 나도 나머지 데이터와 패리티로 복구한다. 5TB에 내결함성이 없는 것은 스트라이프 볼륨이고, 2개 고장까지 견디려면 패리티를 이중으로 저장해야 한다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c09-q3",
   "conceptId": "kw3-u01-c09",
   "type": "mc",
   "stem": "중요 폴더의 파일을 누가 삭제했는지 기록하려고 '개체 액세스 감사' 정책의 성공·실패를 모두 켰지만 아무 기록도 남지 않았다. 추가로 해야 할 일은?",
   "choices": [
    "해당 폴더를 BitLocker로 암호화한다",
    "작업 스케줄러에 감사 작업을 등록한다",
    "로그온 이벤트 감사를 사용 안 함으로 바꾼다",
    "해당 폴더의 고급 보안 설정에서 감사 항목을 지정한다"
   ],
   "answer": 3,
   "explanation": "개체 액세스 감사는 감사 항목(SACL)이 지정된 파일·폴더에 대해서만 기록한다. 폴더 속성의 보안 → 고급 → 감사에서 대상 사용자와 삭제 같은 동작을 지정해야 보안 로그에 남는다. 암호화나 작업 스케줄러, 로그온 감사는 파일 접근 기록과 관계가 없다.",
   "difficulty": 3
  },
  {
   "id": "kw3-u01-c09-q4",
   "conceptId": "kw3-u01-c09",
   "type": "mc",
   "stem": "성능 모니터로 서버를 관찰했더니 결과가 다음과 같이 계속 유지되었다. 가장 먼저 의심할 병목은?",
   "code": "Processor: % Processor Time      30\nMemory: Available MBytes         40 (전체 메모리 16GB)\nMemory: Pages/sec                1500",
   "choices": [
    "CPU",
    "메모리",
    "네트워크 카드",
    "디스크 용량"
   ],
   "answer": 1,
   "explanation": "사용 가능한 메모리가 매우 적고 디스크와 주고받는 페이지 수(Pages/sec)가 계속 높으면 물리 메모리가 부족해 페이지 파일을 자주 쓰고 있다는 뜻이다. CPU 사용률은 30%로 여유가 있고, 제시된 값에는 네트워크나 디스크 용량의 문제를 보여 주는 항목이 없다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u01-c09-q5",
   "conceptId": "kw3-u01-c09",
   "type": "mc",
   "stem": "컴퓨터에 설치된 하드웨어와 소프트웨어의 설정처럼, 로그온한 사용자와 관계없이 컴퓨터 전체에 적용되는 값을 담은 레지스트리 루트 키는?",
   "choices": [
    "HKEY_CURRENT_USER",
    "HKEY_USERS",
    "HKEY_LOCAL_MACHINE",
    "HKEY_CLASSES_ROOT"
   ],
   "answer": 2,
   "explanation": "HKEY_LOCAL_MACHINE은 컴퓨터 전체의 하드웨어·소프트웨어 설정을 담는다. HKEY_CURRENT_USER는 지금 로그온한 사용자, HKEY_USERS는 불러온 사용자 프로필들의 설정이고, HKEY_CLASSES_ROOT에는 파일 형식 연결 정보가 있다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u01-c09-q6",
   "conceptId": "kw3-u01-c09",
   "type": "short",
   "stem": "Windows Server 백업 기능을 명령 프롬프트에서 실행할 때 쓰는 명령의 이름을 쓰시오. (예: ( ) start backup, ( ) get versions)",
   "answers": [
    [
     "wbadmin",
     "wbadmin.exe"
    ]
   ],
   "explanation": "wbadmin은 Windows Server 백업의 명령행 도구이다. wbadmin start backup은 한 번 백업을 실행하고, wbadmin get versions는 복구할 수 있는 백업 목록을 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u02-c01-q1",
   "conceptId": "kw3-u02-c01",
   "type": "mc",
   "stem": "/etc/fstab에 다음 줄이 있다. 이에 대한 설명으로 옳지 않은 것은?",
   "code": "/dev/sdb1   /data   ext4   defaults   0   2",
   "choices": [
    "다섯 번째 필드의 0은 부팅할 때 이 장치를 마운트하지 않는다는 뜻이다",
    "장치 /dev/sdb1을 /data 디렉터리에 마운트한다",
    "파일 시스템의 종류는 ext4이다",
    "여섯 번째 필드의 2는 루트 파일 시스템 다음 순서로 fsck 검사를 한다는 뜻이다"
   ],
   "answer": 0,
   "explanation": "다섯 번째 필드는 dump 백업 대상인지를 정하며 0은 dump하지 않는다는 뜻이다. 부팅 때 자동 마운트할지는 네 번째 옵션 필드에서 정하며, defaults이면 자동으로 마운트된다. 여섯 번째 필드는 fsck 검사 순서로, 루트는 1, 나머지는 2로 둔다.",
   "difficulty": 3
  },
  {
   "id": "kw3-u02-c01-q2",
   "conceptId": "kw3-u02-c01",
   "type": "mc",
   "stem": "리눅스의 하드 링크와 심벌릭 링크에 대한 설명으로 옳은 것은?",
   "choices": [
    "심벌릭 링크는 원본과 같은 아이노드를 가리키므로 원본을 지워도 내용을 볼 수 있다",
    "하드 링크는 다른 파일 시스템에 있는 파일에도 만들 수 있다",
    "하드 링크는 원본과 같은 아이노드를 가리키므로 원본 이름을 지워도 내용을 볼 수 있다",
    "ln 명령은 옵션이 없으면 심벌릭 링크를 만든다"
   ],
   "answer": 2,
   "explanation": "하드 링크는 같은 아이노드에 이름을 하나 더 붙인 것이어서 원본 이름을 지워도 데이터가 남는다. 심벌릭 링크는 원본의 경로만 저장하므로 원본이 없어지면 끊어진다. 하드 링크는 파일 시스템을 넘을 수 없고, 심벌릭 링크를 만들려면 ln에 -s를 붙여야 한다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u02-c01-q3",
   "conceptId": "kw3-u02-c01",
   "type": "mc",
   "stem": "systemd를 쓰는 리눅스 서버가 그래픽 화면 없이 텍스트 다중 사용자 모드로 부팅되게 하려고 한다. 기본 타깃으로 지정할 것은?",
   "choices": [
    "multi-user.target",
    "graphical.target",
    "rescue.target",
    "reboot.target"
   ],
   "answer": 0,
   "explanation": "텍스트 다중 사용자 모드는 예전 런레벨 3에 해당하며 systemd에서는 multi-user.target이다. graphical.target은 런레벨 5(그래픽), rescue.target은 런레벨 1(복구), reboot.target은 런레벨 6(재부팅)에 해당한다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u02-c01-q4",
   "conceptId": "kw3-u02-c01",
   "type": "mc",
   "stem": "실행 중인 프로세스와 커널의 정보를 파일 형태로 보여 주며, 실제 디스크 공간을 차지하지 않는 가상 파일 시스템이 연결된 디렉터리는?",
   "choices": [
    "/etc",
    "/boot",
    "/home",
    "/proc"
   ],
   "answer": 3,
   "explanation": "/proc은 커널이 메모리에서 만들어 보여 주는 가상 파일 시스템으로, 프로세스와 시스템 정보를 파일처럼 읽을 수 있다. /etc는 설정 파일, /boot는 커널과 부트 로더 파일, /home은 일반 사용자의 홈 디렉터리이다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u02-c01-q5",
   "conceptId": "kw3-u02-c01",
   "type": "mc",
   "stem": "/var/log 디렉터리가 차지하는 전체 용량만 읽기 쉬운 단위로 한 줄에 확인하려고 한다. 알맞은 명령은?",
   "choices": [
    "df -i /var/log",
    "du -sh /var/log",
    "fsck /var/log",
    "mount /var/log"
   ],
   "answer": 1,
   "explanation": "du는 디렉터리와 파일이 차지하는 용량을 보여 주며, -s는 합계만, -h는 읽기 쉬운 단위로 표시한다. df는 파일 시스템 단위의 사용량을 보여 주고 -i는 아이노드 사용량을 표시한다. fsck는 파일 시스템 검사, mount는 마운트 명령이다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u02-c01-q6",
   "conceptId": "kw3-u02-c01",
   "type": "short",
   "stem": "리눅스 서버를 지금부터 10분 뒤에 재부팅하도록 예약하려고 한다. 빈칸 ①에 들어갈 옵션과 ②에 들어갈 시간 표기를 쓰시오.",
   "code": "shutdown ( ① ) ( ② )",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "-r",
     "--reboot",
     "r"
    ],
    [
     "+10"
    ]
   ],
   "explanation": "shutdown의 -r은 재부팅, -h는 종료 옵션이다. 시간은 +분 형식이나 시:분(예: 23:30) 형식으로 쓰며, 즉시 실행하려면 now를 쓴다. 예약을 취소하려면 shutdown -c를 실행한다.",
   "difficulty": 2
  }
 ]
}
);
