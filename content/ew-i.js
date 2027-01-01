window.BB_CONTENT.push(
{
 "file": "ew-i",
 "concepts": [
  {
   "id": "ep1-u04-c01",
   "summary": "라우터와 스위치를 안전하게 쓰기 위한 설정을 다룬다. 접근 제어 목록(ACL)과 와일드카드 마스크, 위조 주소 필터링, 관리 접속 제한, 포트 보안, SNMP 설정을 명령 빈칸 형태로 쓸 수 있어야 한다.",
   "body": "## ACL: 표준과 확장\n접근 제어 목록(ACL, Access Control List)은 패킷을 허용(permit)하거나 거부(deny)하는 규칙 목록이다.\n\n| 구분 | 번호 | 검사 대상 |\n|---|---|---|\n| 표준(Standard) | 1~99, 1300~1999 | 출발지 IP 주소만 |\n| 확장(Extended) | 100~199, 2000~2699 | 출발지·목적지 IP, 프로토콜, 포트 |\n\n- 위에서 아래로 검사하다가 **처음 일치한 줄**에서 멈춘다.\n- 끝에는 보이지 않는 **모두 거부(implicit deny)** 가 있다.\n- 만들기만 해서는 효과가 없다. 인터페이스에는 `ip access-group`, 원격 접속 회선(vty)에는 `access-class` 로 적용한다.\n\n```\naccess-list 120 permit tcp any host 198.51.100.7 eq 443\naccess-list 120 deny ip any any log\ninterface g0/1\n ip access-group 120 in\n```\n\n## 와일드카드 마스크\n비트 0은 '반드시 일치', 1은 '무시'라는 뜻이다. **255.255.255.255에서 서브넷 마스크를 뺀 값**이다.\n\n예: 192.168.4.0/26의 서브넷 마스크는 255.255.255.192이므로 와일드카드 마스크는 0.0.0.63이다. 호스트 하나(0.0.0.0)는 `host`, 모든 주소(255.255.255.255)는 `any` 로 줄여 쓴다.\n\n## 위조·공격 트래픽 필터링\n| 방식 | 내용 |\n|---|---|\n| 유입 필터링(Ingress) | 외부에서 들어오는 패킷 가운데 출발지가 사설·루프백·내부 대역인 것을 막는다 |\n| 유출 필터링(Egress) | 내부에서 나가는 패킷 가운데 출발지가 내부 대역이 아닌 것을 막는다 |\n| 블랙홀(Null) 라우팅 | 특정 목적지로 가는 패킷을 가상 인터페이스 `Null0` 으로 보내 버린다 |\n| uRPF(Unicast RPF) | 출발지 주소를 라우팅 테이블에서 찾아, 되돌아갈 경로가 맞지 않으면 버린다 |\n\n```\nip route 192.0.2.77 255.255.255.255 Null0\ninterface g0/0\n ip verify unicast source reachable-via rx\n```\n\nuRPF의 `rx` 는 들어온 인터페이스가 되돌아갈 경로와 같아야 하는 **엄격(strict) 모드**, `any` 는 경로가 있기만 하면 되는 **느슨한(loose) 모드**이다. 오가는 길이 다른 비대칭 경로에서는 엄격 모드가 정상 패킷을 버릴 수 있다.\n\n## 비밀번호와 관리 접속\n- `enable secret`: 관리자 비밀번호를 해시(일방향)로 저장한다. `enable password` 와 함께 있으면 secret이 우선한다.\n- `service password-encryption`: 설정 파일의 평문 비밀번호를 가린다. 쉽게 풀리는 방식(Type 7)이라 눈으로 훔쳐보는 것만 막는다.\n\n```\naccess-list 10 permit 10.1.1.0 0.0.0.255\nline vty 0 4\n access-class 10 in\n transport input ssh\n exec-timeout 5 0\n```\n\n## 스위치: VLAN과 포트 보안\nVLAN은 하나의 스위치를 논리적인 여러 네트워크로 나눈다. 안 쓰는 포트는 `shutdown` 한다. 포트 보안(port security)은 포트에 허용할 MAC 주소의 수와 값을 제한해 MAC 플러딩을 막는다. 기본 허용 수는 1개이다.\n\n| 위반 모드 | 위반 프레임 | 알림(로그·카운터) | 포트 |\n|---|---|---|---|\n| protect | 버림 | 없음 | 유지 |\n| restrict | 버림 | 있음 | 유지 |\n| shutdown(기본) | 버림 | 있음 | err-disabled로 차단 |\n\n## SNMP와 불필요한 서비스\n- v1·v2c의 커뮤니티 문자열은 평문이다. 기본값 `public`, `private` 를 바꾸고, 읽기 전용(RO)과 ACL을 함께 건다: `snmp-server community 문자열 RO 10`\n- v3은 인증과 암호화를 지원한다. `authPriv` 수준이 인증과 암호화를 모두 쓴다.\n- 중지할 것: `no ip source-route`, `no ip directed-broadcast`(스머프 공격 방지), `no cdp run`, `no service tcp-small-servers`\n\n> 적용 명령 구분: 인터페이스는 access-**group**, vty 회선은 access-**class**.",
   "keyPoints": [
    "표준 ACL(1~99, 1300~1999)은 출발지 IP만, 확장 ACL(100~199, 2000~2699)은 출발지·목적지·프로토콜·포트를 검사한다.",
    "ACL은 처음 일치한 줄에서 멈추고, 끝에는 모두 거부(implicit deny)가 있다.",
    "와일드카드 마스크는 255.255.255.255에서 서브넷 마스크를 뺀 값이다.",
    "uRPF는 출발지 주소를 라우팅 테이블에서 확인해 위조 패킷을 버리며, 엄격 모드는 rx, 느슨한 모드는 any이다.",
    "enable secret은 해시로 저장하고, service password-encryption(Type 7)은 쉽게 풀리는 가림 처리이다.",
    "포트 보안 위반 모드는 protect(조용히 버림), restrict(버리고 알림), shutdown(포트 차단, 기본값)이다."
   ],
   "sources": [
    {
     "title": "Cisco: Configure Commonly Used IP ACLs",
     "url": "https://www.cisco.com/c/en/us/support/docs/security/ios-firewall/23602-confaccesslists.html"
    },
    {
     "title": "Cisco Guide to Harden Cisco IOS Devices",
     "url": "https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html"
    },
    {
     "title": "KISA 주요정보통신기반시설 기술적 취약점 분석·평가 방법 상세가이드(2026)",
     "url": "https://www.kisa.or.kr/2060204/form?postSeq=22&page=1"
    }
   ]
  },
  {
   "id": "ep1-u04-c02",
   "summary": "iptables는 리눅스 커널의 패킷 필터(netfilter)를 다루는 명령이다. 테이블·체인·대상과 옵션을 정확히 쓰고, 요구사항을 규칙으로 옮기고, 순서가 잘못된 규칙을 찾는 문제가 나온다.",
   "body": "## 테이블과 체인\n| 테이블 | 쓰임 | 주요 체인 |\n|---|---|---|\n| filter(기본) | 허용·차단 | INPUT, FORWARD, OUTPUT |\n| nat | 주소·포트 변환 | PREROUTING, OUTPUT, POSTROUTING |\n\n- **INPUT**: 방화벽 서버 자신에게 들어오는 패킷\n- **OUTPUT**: 자신이 만들어 내보내는 패킷\n- **FORWARD**: 자신을 거쳐 다른 곳으로 가는 패킷\n- **PREROUTING / POSTROUTING**: 라우팅 결정 전 / 후\n\n## 명령과 옵션\n| 옵션 | 뜻 |\n|---|---|\n| `-A`, `-I`, `-D` | 체인 끝에 추가, 앞에 삽입, 삭제 |\n| `-P` | 체인의 기본 정책 지정 |\n| `-L`, `-F` | 목록 보기, 모두 비우기 |\n| `-p`, `-s`, `-d` | 프로토콜, 출발지, 목적지 |\n| `--sport`, `--dport` | 출발지·목적지 포트 (`-p tcp` 등과 함께) |\n| `-i`, `-o` | 들어온·나가는 인터페이스 |\n| `-j` | 대상(target) 지정 |\n\n| 대상 | 동작 |\n|---|---|\n| ACCEPT | 허용 |\n| DROP | 응답 없이 버림 |\n| REJECT | 버리고 거부 응답을 보냄 |\n| LOG | 로그만 남기고 **다음 규칙으로 계속** 진행 |\n\n## 확장 모듈 (-m)\n| 모듈 | 예 | 뜻 |\n|---|---|---|\n| conntrack | `--ctstate NEW,ESTABLISHED` | 연결 상태. 옛 표기는 `-m state --state` |\n| limit | `--limit 5/s --limit-burst 10` | 평균 속도 이내일 때만 일치 |\n| connlimit | `--connlimit-above 30` | 출발지 IP별 **동시 연결 수**가 30을 넘으면 일치 |\n| multiport | `--dports 80,443` | 여러 포트를 한 번에 지정 |\n\n상태는 새 연결(NEW), 이미 성립한 연결(ESTABLISHED), 관련 연결(RELATED), 비정상(INVALID)으로 나뉜다.\n\n## 상태 기반 서버 방화벽 예\n```\niptables -P INPUT DROP\niptables -A INPUT -i lo -j ACCEPT\niptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT\niptables -A INPUT -p tcp --dport 443 -m conntrack --ctstate NEW -j ACCEPT\niptables -A INPUT -p tcp -s 10.1.1.7 --dport 3306 -j ACCEPT\n```\n응답 패킷은 ESTABLISHED 규칙이 허용하므로 서비스마다 새 연결만 열면 된다.\n\n## 규칙 순서\n위에서부터 비교해 ACCEPT, DROP, REJECT가 걸리면 그 체인의 검사를 끝낸다. 그래서 **좁은 예외 허용을 먼저, 넓은 차단을 나중**에 둔다. 모든 규칙에 걸리지 않으면 `-P` 로 정한 기본 정책을 따른다.\n\n## NAT\n| 대상 | 바꾸는 것 | 체인 | 쓰임 |\n|---|---|---|---|\n| SNAT | 출발지 | POSTROUTING | 내부 → 외부. 고정 공인 IP |\n| MASQUERADE | 출발지 | POSTROUTING | 내부 → 외부. 유동 공인 IP |\n| DNAT | 목적지 | PREROUTING | 외부 → 내부 서버 공개 |\n\n```\niptables -t nat -A POSTROUTING -s 10.0.0.0/24 -o eth0 -j SNAT --to-source 198.51.100.1\niptables -t nat -A PREROUTING -p tcp --dport 443 -j DNAT --to-destination 10.0.0.30:8443\n```\nDNAT은 FORWARD 체인보다 먼저 일어난다. 따라서 FORWARD 규칙에는 **바뀐 뒤의 내부 주소와 포트**를 쓴다.\n\n| NAT 종류 | 변환 |\n|---|---|\n| 정적 NAT(Static) | 사설 IP와 공인 IP를 1:1로 고정 |\n| 동적 NAT(Dynamic) | 공인 IP 묶음에서 남는 주소를 그때그때 배정 |\n| PAT(NAPT) | 공인 IP 하나를 여러 대가 함께 쓰고 **포트 번호로 구분** |\n\n> 암기: 출발지를 바꾸는 SNAT은 나갈 때(POST), 목적지를 바꾸는 DNAT은 들어올 때(PRE).",
   "keyPoints": [
    "INPUT은 자신에게 오는 패킷, FORWARD는 거쳐 가는 패킷, OUTPUT은 자신이 내보내는 패킷을 검사한다.",
    "규칙은 위에서부터 비교하므로 예외 허용을 넓은 차단보다 앞에 둔다. LOG는 기록만 하고 다음 규칙으로 넘어간다.",
    "상태 기반 허용은 -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT로 쓴다.",
    "connlimit는 출발지별 동시 연결 수를, limit는 평균 속도를 기준으로 한다.",
    "SNAT·MASQUERADE는 POSTROUTING, DNAT은 PREROUTING 체인에서 쓴다.",
    "PAT(NAPT)는 공인 IP 하나를 여러 내부 호스트가 포트 번호로 구분해 함께 쓴다."
   ],
   "sources": [
    {
     "title": "iptables(8) 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man8/iptables.8.html"
    },
    {
     "title": "iptables-extensions(8) 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man8/iptables-extensions.8.html"
    }
   ]
  },
  {
   "id": "ep1-u04-c03",
   "summary": "Snort는 규칙에 맞는 패킷을 찾아 경보를 내거나 막는 공개 침입 탐지·방지 시스템이다. 규칙의 헤더와 옵션을 읽고 쓰는 문제, 임계치 종류별 경보 횟수를 세는 문제가 자주 나온다.",
   "body": "## 규칙의 구조\n규칙은 **헤더**와 괄호 안의 **옵션**으로 이루어진다. 아래는 Snort 2.9 문법이다.\n\n```\nalert tcp any any -> 10.0.0.0/8 23 (msg:\"telnet root\"; content:\"root\"; nocase; sid:1000010; rev:1;)\n```\n\n헤더 순서: 동작 → 프로토콜 → 출발지 IP → 출발지 포트 → 방향(`->` 한쪽, `<>` 양쪽) → 목적지 IP → 목적지 포트\n\n| 동작(action) | 내용 |\n|---|---|\n| alert | 경보를 내고 패킷을 기록 |\n| log | 패킷만 기록 |\n| pass | 무시 |\n| drop | 차단하고 기록 |\n| reject | 차단·기록하고 TCP면 RST, UDP면 ICMP 포트 도달 불가를 보냄 |\n| sdrop | 차단하고 기록하지 않음 |\n\n## 주요 옵션\n| 옵션 | 뜻 |\n|---|---|\n| msg / sid / rev | 경보 문구 / 규칙 번호(사용자 규칙은 1000000 이상) / 수정 번호 |\n| content | 찾을 문자열. 이진 값은 세로줄로 감싼 16진수로 쓴다 |\n| nocase | 대소문자를 구분하지 않음 |\n| pcre | 정규 표현식으로 검사 |\n| flags | TCP 플래그 검사 (S, A, F, R, P, U) |\n| flow | 연결 방향과 상태. 예: `flow:to_server,established;` |\n\n`flags:S;` 는 SYN만 켜진 패킷에 일치한다. FIN·PSH·URG만 켜진 패킷은 `flags:FPU;` 로 찾으며 Xmas 스캔의 특징이다.\n\n## 검색 위치 지정\n| 옵션 | 기준점 | 뜻 |\n|---|---|---|\n| offset | 페이로드 처음 | 몇 바이트를 건너뛰고 찾기 시작할지 |\n| depth | offset 위치 | 거기서 몇 바이트 안에서 찾을지 |\n| distance | 앞 content가 일치한 끝 | 몇 바이트를 건너뛸지 |\n| within | 앞 content 기준의 상대 위치 | 몇 바이트 안에서 찾을지 |\n\n예: `content:\"ABC\"; offset:2; depth:5;` 는 처음 2바이트를 건너뛴 뒤 5바이트, 즉 3~7번째 바이트 안에 ABC 전체가 들어 있어야 일치한다.\n\n## 임계치: 경보 횟수 조절\n```\nthreshold:type both, track by_src, count 10, seconds 60;\n```\n\n| type | 경보 시점 | 60초 안에 25번 일치, count 10이면 |\n|---|---|---|\n| limit | 처음 count번까지만 | 10건 |\n| threshold | count번마다 한 번 | 2건 (10, 20번째) |\n| both | 기간 안에 count번이 되면 한 번만 | 1건 |\n\n`track by_src` 는 출발지 IP별로, `by_dst` 는 목적지 IP별로 센다. 규칙 안의 threshold는 매뉴얼에서 더 쓰지 않도록 권하며, 대신 `detection_filter`(규칙 안)와 `event_filter`(별도 설정)를 쓴다. `detection_filter:track by_src, count 10, seconds 60;` 은 10번을 **넘긴** 11번째부터 경보를 낸다.\n\n## 오탐·미탐 조정\n- **오탐(False Positive)**: 정상을 공격으로 판단. content를 구체적으로 쓰고, 목적지·포트·flow를 좁히고, 예외를 둔다.\n- **미탐(False Negative)**: 공격을 놓침. 규칙을 최신으로 바꾸고 nocase·pcre로 변형을 잡는다.\n\n## IDS와 IPS 배치\n- **탐지(passive) 모드**: 복사된 트래픽을 본다(미러링·탭). 경보만 내며 서비스에 영향이 없다.\n- **인라인(inline) 모드**: 통신 경로 위에 놓는다. drop·reject로 실제 차단한다.\n- **바이패스(bypass)**: 인라인 장비가 고장 나거나 과부하일 때 트래픽을 그대로 통과시켜 가용성을 지키는 기능이다. 통과 중에는 검사가 이루어지지 않는다.\n\n> 새 규칙은 alert로 먼저 운영해 오탐을 확인한 뒤 drop으로 바꾼다.",
   "keyPoints": [
    "규칙 헤더는 동작, 프로토콜, 출발지 IP·포트, 방향, 목적지 IP·포트 순서이다.",
    "offset·depth는 페이로드 처음을 기준으로, distance·within은 앞 content가 일치한 끝을 기준으로 위치를 정한다.",
    "threshold type은 limit(처음 n건), threshold(n번마다 1건), both(기간에 1건)이다.",
    "drop은 차단·기록, reject는 차단·기록 후 거부 응답, sdrop은 기록 없이 차단이다.",
    "실제 차단은 인라인 모드에서 이루어지며, 바이패스는 장비 장애 때 트래픽을 통과시켜 가용성을 지킨다."
   ],
   "sources": [
    {
     "title": "Snort 2 Users Manual: Rule Headers",
     "url": "http://manual-snort-org.s3-website-us-east-1.amazonaws.com/node29.html"
    },
    {
     "title": "Snort 2 Users Manual: Payload Detection Rule Options",
     "url": "http://manual-snort-org.s3-website-us-east-1.amazonaws.com/node32.html"
    },
    {
     "title": "Snort 2 Users Manual: Rule Thresholds",
     "url": "http://manual-snort-org.s3-website-us-east-1.amazonaws.com/node35.html"
    }
   ]
  },
  {
   "id": "ep2-u01-c01",
   "summary": "서버 운영체제의 설정을 기준과 비교해 양호·취약을 판단하고 조치 명령을 쓰는 내용이다. KISA의 2026년판 주요정보통신기반시설 기술적 취약점 상세가이드 기준값(권한, 잠금 횟수, 시간)을 외워 두어야 한다.",
   "body": "## 점검 기준\n주요정보통신기반시설의 취약점 점검에는 KISA의 「기술적 취약점 분석·평가 방법 상세가이드」를 널리 쓴다. 아래 값은 **2026년판** 기준이다. 권한의 \"이하\"는 그보다 더 많은 권한을 주지 않는다는 뜻이다.\n\n## Linux: 계정\n| 점검 항목 | 양호 기준 | 확인·조치 |\n|---|---|---|\n| root 원격 접속 | 직접 접속 차단 | `sshd_config` 에 `PermitRootLogin no` |\n| UID 0 계정 | root 외에 없음 | `/etc/passwd` 셋째 필드 확인 후 UID 변경·계정 삭제 |\n| 계정 잠금 임계값 | 10회 이하 | PAM 잠금 모듈 설정 |\n| 비밀번호 저장 | shadow 사용 | `pwconv` |\n| 비밀번호 정책 | 8자 이상 조합, 최대 90일 | `login.defs` 의 `PASS_MAX_DAYS` 등 |\n| 로그인이 필요 없는 계정 | 셸이 `/sbin/nologin` 또는 `/bin/false` | `usermod -s /sbin/nologin 계정` |\n| 세션 종료 시간 | 600초 이하 | `TMOUT=600` |\n\n```\nawk -F: '$3==0 {print $1}' /etc/passwd     # UID가 0인 계정\nawk -F: '$2==\"\" {print $1}' /etc/shadow    # 비밀번호가 빈 계정\n```\n\n## Linux: 파일 권한\n| 파일 | 소유자 | 권한 |\n|---|---|---|\n| `/etc/passwd` | root | 644 이하 |\n| `/etc/shadow` | root | 400 이하 |\n| `/etc/hosts` | root | 644 이하 |\n| `/etc/services` | root(또는 bin, sys) | 644 이하 |\n| `/etc/(x)inetd.conf` | root | 600 이하 |\n| `/etc/(r)syslog.conf` | root(또는 bin, sys) | 640 이하 |\n\nUMASK는 022 이상이어야 한다. 027이면 새 파일은 640, 새 디렉터리는 750이 된다.\n\n```\nfind / -type f -perm -4000 -exec ls -l {} \\;   # SetUID 파일\nfind / -type f -perm -2 -exec ls -l {} \\;      # 누구나 쓸 수 있는 파일\nfind / -nouser -o -nogroup                     # 소유자가 없는 파일\nchmod -s 파일      # SetUID·SetGID 제거\nchmod o-w 파일     # 다른 사용자의 쓰기 권한 제거\n```\n\n`-perm -4000` 의 빼기 기호는 '그 비트가 모두 켜져 있으면'이라는 뜻이다. SetUID 파일은 실행하는 동안 소유자의 권한을 얻으므로 불필요한 것은 없앤다.\n\n## Linux: 배너·패치·로그\n- 로그인 화면에는 운영체제와 버전을 감추고 경고 문구를 둔다 (`/etc/issue`, `/etc/issue.net`, `/etc/motd`).\n- 패치 정책을 세워 주기적으로 적용하고, NTP로 시각을 맞춘다.\n- 로그 파일은 소유자 root, 권한 644 이하로 둔다.\n\n## Windows\n| 점검 항목 | 양호 기준 |\n|---|---|\n| Administrator | 이름 변경 또는 강화된 비밀번호 |\n| Guest 계정 | 비활성화: `net user guest /active:no` |\n| 계정 잠금 임계값 | 5회 이하 |\n| 해독 가능한 암호화를 사용하여 암호 저장 | 사용 안 함 |\n| 마지막 사용자 이름 표시 안 함 | 사용 |\n| 공유 폴더 | Everyone 권한 없음 (`net share` 로 확인) |\n| 기본 공유(C$, ADMIN$) | 제거하고 레지스트리 `AutoShareServer` 값을 0으로 |\n| 불필요한 서비스 | 중지 후 '사용 안 함' |\n\n기본 공유는 `net share C$ /delete` 로 지워도 다시 시작하면 생긴다. 그래서 `HKLM\\SYSTEM\\CurrentControlSet\\Services\\LanmanServer\\Parameters` 의 AutoShareServer 값까지 0으로 바꾼다.\n\n> 잠금 임계값은 Linux 10회 이하, Windows 5회 이하로 서로 다르다.",
   "keyPoints": [
    "/etc/passwd는 644 이하, /etc/shadow는 400 이하, /etc/(x)inetd.conf는 600 이하, 소유자는 root여야 한다.",
    "root 이외에 UID가 0인 계정은 root와 같은 권한을 가지므로 취약이다.",
    "SetUID 파일은 find의 -perm -4000, 누구나 쓸 수 있는 파일은 -perm -2로 찾는다.",
    "계정 잠금 임계값은 Linux 10회 이하, Windows 5회 이하, 세션 종료 시간은 600초 이하가 기준이다.",
    "Windows 기본 공유는 레지스트리 AutoShareServer 값을 0으로 바꿔 다시 생기지 않게 한다."
   ],
   "sources": [
    {
     "title": "KISA 주요정보통신기반시설 기술적 취약점 분석·평가 방법 상세가이드(2026)",
     "url": "https://www.kisa.or.kr/2060204/form?postSeq=22&page=1"
    },
    {
     "title": "find(1) 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man1/find.1.html"
    }
   ]
  },
  {
   "id": "ep2-u01-c02",
   "summary": "쓰지 않는 서비스를 찾아 끄고, 파일 공유·메일·보안장비의 정책이 제대로 되어 있는지 점검하는 내용이다. 설정 파일을 읽고 잘못된 곳을 고치는 형태로 나온다.",
   "body": "## 비인가 서비스 확인과 중지\n| 목적 | 명령 |\n|---|---|\n| 열린 포트와 프로세스 확인 | `ss -tulnp`, `netstat -tulnp` |\n| 자동 시작 서비스 확인 | `systemctl list-unit-files --state=enabled` |\n| 지금 중지 | `systemctl stop 서비스` |\n| 부팅할 때 시작하지 않게 | `systemctl disable 서비스` |\n\n`stop` 만 하면 다시 부팅할 때 살아난다. 반드시 `disable` 까지 한다. xinetd로 관리하는 서비스는 `/etc/xinetd.d/` 의 파일에 `disable = yes` 를 적고 xinetd를 다시 시작한다. telnet, finger, rlogin·rsh·rexec, tftp, talk는 쓰지 않는 것이 원칙이다.\n\n## 파일 공유와 메일\n| 서비스 | 점검할 것 |\n|---|---|\n| FTP | 익명 접속 차단, root 접속 차단(ftpusers), SFTP·FTPS 사용 |\n| Windows 공유 | Everyone 권한 제거, 필요한 계정에 읽기만 허용 |\n| SMTP | 아무나 메일을 중계시키는 **오픈 릴레이** 금지. 허용할 IP·도메인만 `RELAY` |\n| NFS | `/etc/exports` 에 허용 호스트와 최소 권한만 지정, 파일 권한 644 이하 |\n\n```\n/data 192.168.10.0/24(ro,root_squash)\n```\n- `root_squash`: 클라이언트의 root를 서버에서 익명 사용자로 바꾼다. `no_root_squash` 는 이를 꺼서 위험하다.\n- 호스트와 괄호 사이에 **공백이 있으면 안 된다**. `/data host1 (rw)` 라고 쓰면 괄호의 권한이 모든 호스트에 적용된다.\n- 수정한 뒤 `exportfs -ra` 로 반영하고 `showmount -e` 로 확인한다.\n\n## 보안장비 정책 점검\n| 장비 | 점검 포인트 |\n|---|---|\n| 공통 | 기본 계정 변경, 관리자 IP 제한, 암호화 접속, 로그인 실패 5회 이하 잠금, 정책 백업, 원격 로그 서버 |\n| 방화벽 | 끝에 모두 거부(All Deny), 출발지·포트가 any인 허용 규칙, 미사용·중복 규칙 정리 |\n| IDS/IPS | 탐지 패턴 최신화, 오탐 예외의 적정성, 차단 모드 여부 |\n| WAF | 탐지 모드로 방치되지 않았는지, 예외 URL |\n| Anti-DDoS | 평상시 트래픽에 맞춘 임계치, 우회 경로 |\n| Anti-APT | 첨부 파일·내려받은 파일의 샌드박스 분석 범위 |\n| 무선 AP | WPA2·WPA3 사용, 기본 관리자 비밀번호와 SSID 변경, 비인가 AP 탐지 |\n\n공개 웹 방화벽 ModSecurity는 `SecRuleEngine` 값으로 동작을 정한다.\n\n| 값 | 동작 |\n|---|---|\n| On | 규칙을 처리하고 차단한다 |\n| DetectionOnly | 규칙을 처리하고 기록하지만 차단하지 않는다 |\n| Off | 규칙을 처리하지 않는다 |\n\n## EPP와 EDR\n| 구분 | EPP | EDR |\n|---|---|---|\n| 이름 | 단말 보호 플랫폼(Endpoint Protection Platform) | 단말 탐지·대응(Endpoint Detection and Response) |\n| 초점 | 감염 **전** 예방·차단 | 침투 **후** 탐지·조사·대응 |\n| 방법 | 백신, 단말 방화벽 등으로 알려진 위협 차단 | 프로세스·파일·통신 행위를 계속 기록하고 분석, 단말 격리 |\n\n둘은 대체 관계가 아니라 함께 쓰는 보완 관계이다.\n\n## 점검 이력과 개선 계획\n점검 결과는 회차별로 비교해 조치율과 미조치 항목의 추이를 본다. 미조치 항목은 **사유, 위험도, 임시 보완책, 담당자, 완료 예정일**을 적고 위험도가 높은 것부터 처리한다. 조치한 뒤에는 이행 점검(재점검)으로 확인한다.\n\n> 서비스 중지는 stop과 disable이 한 쌍이다.",
   "keyPoints": [
    "stop은 지금 중지, disable은 부팅할 때 자동 시작 해제이며 둘 다 해야 한다. xinetd 서비스는 disable = yes로 끈다.",
    "NFS의 root_squash는 클라이언트 root를 익명 사용자로 바꾸고, 호스트와 괄호 사이의 공백은 모든 호스트에 권한을 준다.",
    "ModSecurity의 SecRuleEngine DetectionOnly는 탐지·기록만 하고 차단하지 않는다.",
    "EPP는 감염 전 예방·차단, EDR은 침투 후 행위 기록·탐지·대응에 초점을 둔다.",
    "방화벽은 모두 거부를 기본으로 두고 any 허용, 미사용·중복 규칙을 정리한다."
   ],
   "sources": [
    {
     "title": "KISA 주요정보통신기반시설 기술적 취약점 분석·평가 방법 상세가이드(2026)",
     "url": "https://www.kisa.or.kr/2060204/form?postSeq=22&page=1"
    },
    {
     "title": "exports(5) 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man5/exports.5.html"
    },
    {
     "title": "ModSecurity Reference Manual (v2.x) Configuration Directives",
     "url": "https://github.com/owasp-modsecurity/ModSecurity/wiki/Reference-Manual-(v2.x)-Configuration-Directives"
    }
   ]
  },
  {
   "id": "ep2-u01-c03",
   "summary": "짧은 소스 코드를 보고 보안 약점의 이름을 쓰고 안전한 코드로 고치는 내용이다. 입력값을 그대로 믿는 곳, 비밀 정보를 허술하게 다루는 곳을 찾는 것이 핵심이다.",
   "body": "## 약점 이름과 고치는 법\n| 약점 | 코드에서 보이는 특징 | 고치는 법 |\n|---|---|---|\n| SQL 삽입 | 입력값을 이어 붙여 쿼리를 만든다 | PreparedStatement로 값을 바인딩 |\n| 크로스사이트 스크립팅(XSS) | 입력값을 그대로 화면에 출력한다 | 출력할 때 HTML 특수문자를 인코딩 |\n| 경로 조작 | 입력값으로 파일 경로를 만든다 | 파일명만 추출, 허용 목록, 기준 폴더 확인 |\n| 운영체제 명령어 삽입 | 입력값을 셸 명령에 붙인다 | 셸을 부르지 않는 API, 허용 목록 |\n| 위험한 형식 파일 업로드 | 확장자 검사 없이 웹 경로에 저장한다 | 확장자 허용 목록, 이름 변경, 웹 루트 밖 저장, 실행 권한 제거 |\n| 크로스사이트 요청 위조(CSRF) | 중요한 요청에 세션 쿠키만 확인한다 | 예측할 수 없는 토큰 검증, SameSite 쿠키, 재인증 |\n| 하드코드된 비밀번호 | 소스에 비밀번호·키가 적혀 있다 | 암호화한 설정 파일이나 비밀 관리 도구로 분리 |\n| 취약한 해시 | MD5·SHA-1로 비밀번호를 저장한다 | 솔트를 넣은 느린 해시(Argon2, bcrypt, PBKDF2) |\n| 부적절한 난수 | `Random`, `rand()` 로 토큰을 만든다 | 암호용 난수(`SecureRandom`, `random_bytes()`) |\n| 버퍼 오버플로 | 길이를 확인하지 않는 함수로 복사한다 | 크기를 제한하는 함수와 길이 검사 |\n\n## SQL 삽입 (Java)\n```\n// 취약: 입력값이 쿼리 문법의 일부가 된다\nString sql = \"SELECT * FROM board WHERE no = \" + no;\nStatement st = con.createStatement();\nResultSet rs = st.executeQuery(sql);\n\n// 안전: 값은 물음표 자리에 데이터로만 들어간다\nString sql = \"SELECT * FROM board WHERE no = ?\";\nPreparedStatement ps = con.prepareStatement(sql);\nps.setInt(1, no);\nResultSet rs = ps.executeQuery();\n```\n문자열 값은 `setString` 으로 넣는다. 번호는 첫 물음표가 1이다. PreparedStatement를 써도 쿼리에 입력값을 이어 붙이면 여전히 취약하다.\n\n## XSS와 CSRF\n| 구분 | XSS | CSRF |\n|---|---|---|\n| 악용하는 것 | 사이트에 대한 사용자의 신뢰 | 사용자(브라우저)에 대한 사이트의 신뢰 |\n| 결과 | 피해자 브라우저에서 스크립트 실행 | 피해자 권한으로 원하지 않는 요청 전송 |\n| 대표 대책 | 출력 인코딩 | 요청마다 토큰 검증 |\n\nPHP에서는 `htmlspecialchars($v, ENT_QUOTES, 'UTF-8')` 로 `<` 를 `&lt;` 로 바꿔 출력한다. 화면에서만 하는 자바스크립트 검사는 우회되므로 반드시 **서버에서** 처리한다.\n\n## 경로 조작과 업로드\n```\nString name = request.getParameter(\"name\");\nFile f = new File(\"/data/report/\" + name);   // 취약\n```\n상위 폴더를 뜻하는 `../` 가 들어오면 지정한 폴더를 벗어난다. `new File(name).getName()` 처럼 파일명만 남기거나, 실제 경로(`getCanonicalPath()`)가 기준 폴더 안인지 확인한다.\n\n## 버퍼 오버플로 (C)\n| 위험한 함수 | 바꿔 쓸 함수 |\n|---|---|\n| `gets` | `fgets` |\n| `strcpy` | `strncpy`, `strlcpy` |\n| `strcat` | `strncat`, `strlcat` |\n| `sprintf` | `snprintf` |\n\n제한 길이는 **목적지 버퍼의 크기**를 기준으로 정한다. `strncpy` 는 원본이 길면 끝에 널 문자를 붙이지 않으므로 직접 넣어야 한다.\n\n> 답안 틀: 약점 이름 → 입력값이 어디서 검증 없이 쓰이는지 → 고친 코드나 대책.",
   "keyPoints": [
    "SQL 삽입은 PreparedStatement의 물음표 자리에 값을 바인딩해 막는다. 입력값을 이어 붙이면 여전히 취약하다.",
    "XSS의 기본 대책은 서버에서 출력할 때 HTML 특수문자를 인코딩하는 것이다.",
    "CSRF는 예측할 수 없는 토큰을 요청마다 검증해 막는다.",
    "경로 조작은 파일명만 추출하거나 실제 경로가 기준 폴더 안인지 확인해 막는다.",
    "비밀번호는 솔트를 넣은 느린 해시로 저장하고, 토큰은 SecureRandom 같은 암호용 난수로 만든다.",
    "strncpy의 길이는 목적지 버퍼 크기를 기준으로 하고 널 문자를 직접 넣는다."
   ],
   "sources": [
    {
     "title": "OWASP SQL Injection Prevention Cheat Sheet",
     "url": "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html"
    },
    {
     "title": "OWASP CSRF Prevention Cheat Sheet",
     "url": "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html"
    },
    {
     "title": "OWASP Password Storage Cheat Sheet",
     "url": "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html"
    }
   ]
  },
  {
   "id": "ep3-u01-c01",
   "summary": "서버와 보안장비가 남긴 로그를 읽어 공격 여부와 성공 여부를 판단하는 내용이다. 로그 파일과 명령, Windows 이벤트 번호를 쓰고, 여러 장비의 로그를 시간순으로 맞춰 해석할 수 있어야 한다.",
   "body": "## Linux 로그 파일과 명령\n| 파일 | 내용 | 보는 방법 |\n|---|---|---|\n| `/var/log/secure` (Debian 계열은 `auth.log`) | 인증, SSH, su, sudo | 텍스트로 읽는다 |\n| `/var/log/wtmp` | 로그인·로그아웃, 재부팅 이력 | `last` |\n| `/var/log/btmp` | **실패한** 로그인 | `lastb` |\n| `/var/log/lastlog` | 계정별 마지막 로그인 | `lastlog` |\n| `/var/run/utmp` | 지금 로그인한 사용자 | `w`, `who` |\n\n## 대입 공격 판별\n```\nMar 03 01:10:02 db01 sshd[811]: Failed password for root from 192.0.2.44 port 40110 ssh2\nMar 03 01:10:04 db01 sshd[811]: Failed password for root from 192.0.2.44 port 40110 ssh2\nMar 03 01:12:31 db01 sshd[902]: Accepted password for root from 192.0.2.44 port 40988 ssh2\n```\n- 짧은 시간에 같은 IP의 `Failed password` 가 이어지면 대입 공격을 의심한다.\n- 같은 IP에서 `Accepted password` 가 뒤따르면 **성공한 것으로 보고** 침해 조사를 시작한다.\n- `invalid user` 는 서버에 없는 계정으로 시도했다는 뜻이다.\n\n대응: 해당 IP 차단, 계정 비밀번호 변경, 잠금 임계값 설정, root 직접 접속 차단, 공개키 인증이나 다중 인증.\n\n## Windows 보안 이벤트\n| 번호 | 내용 |\n|---|---|\n| 4624 / 4625 | 로그온 성공 / 실패 |\n| 4720 / 4726 | 계정 생성 / 삭제 |\n| 4732 | 로컬 보안 그룹에 구성원 추가 |\n| 4740 | 계정 잠김 |\n| 4697 / 4698 | 서비스 설치 / 예약 작업 생성 |\n| 4719 | 감사 정책 변경 |\n| 1102 | **보안 로그가 지워짐** |\n\n4625가 반복된 뒤 4624, 4720, 4732, 1102가 차례로 나오면 대입 성공 → 계정 생성 → 관리자 그룹 추가 → 흔적 삭제로 해석한다.\n\n## 여러 장비의 로그를 묶어 보기\n먼저 **시각을 맞춘다**. 한국 표준시(KST)는 UTC보다 9시간 빠르다. UTC 15:30은 KST 다음 날 00:30이다. 평소에 NTP로 모든 장비의 시각을 동기화해 둔다.\n\n| 로그 | 알 수 있는 것 |\n|---|---|\n| 방화벽 | 어떤 IP·포트의 통신이 허용·차단되었는지, 전송량 |\n| IDS/IPS | 어떤 공격 패턴이 탐지되었는지 |\n| WAF·웹 서버 | 요청 주소와 매개변수, 응답 코드와 크기 |\n| 서버 | 로그인, 계정 변경, 실행 |\n\n탐지명으로 공격 단계를 짐작한다: 포트 스캔 → 취약점 공격 → 웹셸 업로드 → 외부 제어 서버(C2) 통신 → 내부 확산 → 대량 전송. 탐지 모드의 경보는 **차단되었다는 뜻이 아니므로** 웹 서버 응답 코드와 이후의 외부 통신까지 확인해 성공 여부를 판단한다.\n\n## 통합 관제 용어\n| 용어 | 뜻 |\n|---|---|\n| ESM | 여러 보안장비의 이벤트를 모아 통합 관리 |\n| SIEM | 보안장비뿐 아니라 서버·응용 프로그램 등의 로그를 대량으로 모아 상관 분석 |\n| SOAR | 대응 절차(플레이북)를 정해 두고 대응을 자동화·조율 |\n\n## 로그 수준과 무결성\nsyslog 심각도는 숫자가 작을수록 심각하다: 0 emerg, 1 alert, 2 crit, 3 err, 4 warning, 5 notice, 6 info, 7 debug.\n\n무결성 확보 방안은 원격 로그 서버로 실시간 전송, 한 번만 쓸 수 있는 저장장치(WORM) 보관, 접근 권한 최소화와 관리자 분리, 해시값 보관, 정기 백업이다.\n\n> last는 wtmp, lastb는 btmp. b는 bad(실패)로 외운다.",
   "keyPoints": [
    "실패한 로그인은 /var/log/btmp에 쌓이고 lastb로, 로그인 이력은 /var/log/wtmp에 쌓이고 last로 본다.",
    "같은 IP에서 Failed password가 반복된 뒤 Accepted password가 나오면 대입 공격이 성공한 것으로 보고 조사한다.",
    "Windows 이벤트 4625는 로그온 실패, 4720은 계정 생성, 1102는 보안 로그 삭제이다.",
    "KST는 UTC+9이므로 여러 장비의 로그는 시간대를 맞춘 뒤 비교한다.",
    "ESM은 보안장비 이벤트 통합, SIEM은 대량 로그 상관 분석, SOAR는 플레이북 기반 대응 자동화이다.",
    "로그 무결성은 원격 로그 서버, WORM 저장장치, 권한 분리, 해시로 확보한다."
   ],
   "sources": [
    {
     "title": "last, lastb(1) 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man1/last.1.html"
    },
    {
     "title": "Microsoft Learn: Events to Monitor",
     "url": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor"
    },
    {
     "title": "KISA 주요정보통신기반시설 기술적 취약점 분석·평가 방법 상세가이드(2026)",
     "url": "https://www.kisa.or.kr/2060204/form?postSeq=22&page=1"
    }
   ]
  },
  {
   "id": "ep3-u01-c02",
   "summary": "침해된 시스템에서 악성코드의 흔적을 찾고, 정해진 순서에 따라 대응하는 내용이다. 점검 명령, 대응 7단계, 휘발성 순서, 포렌식 원칙을 단답으로, 원인과 재발 방지 대책을 서술로 쓸 수 있어야 한다.",
   "body": "## 흔적을 찾는 곳과 명령 (Linux)\n| 대상 | 명령 | 의심할 점 |\n|---|---|---|\n| 프로세스 | `ps -ef`, `ls -l /proc/PID/exe` | `/tmp`, `/dev/shm` 에서 실행, 실행 파일이 `(deleted)` |\n| 네트워크 연결 | `ss -antp`, `lsof -i` | 낯선 외부 IP와 맺은 연결, 모르는 대기 포트 |\n| 예약 작업 | `crontab -l`, `/var/spool/cron`, `/etc/cron.d` | 외부에서 내려받아 실행하는 줄 |\n| 최근 바뀐 파일 | `find /var/www -name \"*.jsp\" -mtime -7` | 배포한 적이 없는 웹 파일(웹셸) |\n| 은닉 파일 | `find / -name \".*\"`, `find /dev -type f` | 점으로 시작하는 폴더, /dev 안의 일반 파일 |\n\n`-mtime -7` 은 내용이 수정된 지 7일이 안 된 파일을 찾는다. Windows에서는 `netstat -ano`, `tasklist`, `schtasks`, 레지스트리 Run 키를 본다. 웹셸은 업로드 폴더의 실행 파일, 한 IP만 접근하는 POST 요청으로 알아본다.\n\n## 루트킷 점검\n루트킷은 `ps`, `ls`, `netstat` 같은 명령을 바꿔치기해 자신을 숨긴다. 감염된 서버의 명령 결과를 그대로 믿지 말고 깨끗한 매체의 도구를 쓴다.\n\n- `chkrootkit`: 바뀐 시스템 명령과 루트킷의 징후를 검사한다.\n- `rpm -V 패키지`(전체는 `rpm -Va`): 설치 당시 정보와 지금 파일을 비교한다.\n\n| 표시 | 달라진 것 |\n|---|---|\n| S | 크기(Size) |\n| M | 권한·파일 종류(Mode) |\n| 5 | 다이제스트(해시값) |\n| U / G | 소유자 / 그룹 |\n| T | 수정 시각(mTime) |\n\n점(.)은 이상 없음을 뜻한다. 예: `..5....T.  /usr/bin/top` 은 해시값과 수정 시각이 달라졌다는 뜻이다.\n\n## 침해사고 대응 7단계\n1. 사고 전 준비: 대응팀과 절차, 도구를 갖춘다\n2. 사고 탐지: 이상 징후를 알아챈다\n3. 초기 대응: 초기 조사와 기록, 대응팀 소집, 관련 부서 통지\n4. 대응 전략 체계화: 최적의 전략을 정하고 관리자 승인을 받는다\n5. 사고 조사: 데이터를 수집·분석해 언제, 누가, 어떻게를 밝힌다\n6. 보고서 작성: 의사 결정자가 이해할 수 있게 쓴다\n7. 해결: 재발 방지를 위한 정책·절차·기술을 고친다\n\n## 증거 수집\n**휘발성이 큰 것부터** 모은다(RFC 3227): 레지스터·캐시 → 라우팅 테이블·ARP 캐시·프로세스 목록·메모리 → 임시 파일 → 디스크 → 원격 로그 → 물리적 구성 → 보관 매체\n\n| 포렌식 원칙 | 뜻 |\n|---|---|\n| 정당성 | 적법한 절차로 얻는다 |\n| 재현 | 같은 조건에서 같은 결과가 나온다 |\n| 신속성 | 지체 없이 진행한다 |\n| 연계 보관성(Chain of Custody) | 수집·이동·보관·분석·제출의 담당자와 과정이 끊김 없이 기록된다 |\n| 무결성 | 위조·변조되지 않았음을 해시값 등으로 증명한다 |\n\n## 랜섬웨어 대응 순서\n네트워크 분리와 외장 저장장치 분리 → 랜섬노트·확장자 등 기록과 증거 보존 → 보고·신고 → 감염 경로 확인과 제거 → 초기화·재설치 → **안전을 확인한 백업**으로 복원 → 취약점 보완. 백업은 평소에 네트워크와 분리해 둔다.\n\n## 유출 원인과 재발 방지\n| 원인 | 단서 | 대책 |\n|---|---|---|\n| 해킹 | 웹 공격 로그, 웹셸, 외부 통신 | 취약점 제거, 접근 통제, 다중 인증 |\n| 내부자 | 업무 시간 외 대량 조회·저장, 퇴직 예정자 | 최소 권한, 접속기록 점검, DLP, 퇴직 시 권한 회수 |\n| 관리 부실 | 공개된 폴더, 잘못 보낸 메일, 분실한 기기 | 설정 점검, 암호화, 교육 |\n\n> 7단계 앞글자: 준비 → 탐지 → 초기 → 전략 → 조사 → 보고 → 해결.",
   "keyPoints": [
    "침해사고 대응 7단계는 사고 전 준비, 사고 탐지, 초기 대응, 대응 전략 체계화, 사고 조사, 보고서 작성, 해결이다.",
    "rpm -V 결과에서 S는 크기, M은 권한, 5는 다이제스트, T는 수정 시각이 달라졌다는 뜻이다.",
    "증거는 휘발성이 큰 것부터 레지스터·캐시, 메모리·프로세스, 임시 파일, 디스크 순서로 모은다.",
    "포렌식 원칙은 정당성, 재현, 신속성, 연계 보관성, 무결성이다.",
    "랜섬웨어는 먼저 네트워크에서 분리하고, 안전을 확인한 백업으로 복원한다.",
    "루트킷은 시스템 명령을 바꿔치기하므로 깨끗한 매체의 도구로 점검한다."
   ],
   "sources": [
    {
     "title": "RFC 3227 Guidelines for Evidence Collection and Archiving",
     "url": "https://www.rfc-editor.org/rfc/rfc3227.txt"
    },
    {
     "title": "rpm(8) 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man8/rpm.8.html"
    },
    {
     "title": "IT위키 침해사고 대응절차 (KISA 안내서 7단계 정리)",
     "url": "https://itwiki.kr/w/침해사고_대응절차"
    }
   ]
  },
  {
   "id": "ep4-u01-c01",
   "summary": "자산·위협·취약점을 분석해 위험의 크기를 구하고 처리 방법을 정하는 과정이다. 접근법과 기법의 이름, ALE 계산, 위험도 표 완성, 처리 전략 판별이 단답으로 나온다.",
   "body": "## 위험분석 접근법\n| 접근법 | 내용 | 장단점 |\n|---|---|---|\n| 기준선(베이스라인) | 표준 대책 목록(체크리스트)과 비교 | 빠르고 저렴하나 조직 특성이 반영되지 않는다 |\n| 비정형(전문가 판단) | 구조적인 방법론 없이 경험자의 지식에 의존 | 작은 조직에 알맞으나 일관성과 근거가 약하다 |\n| 상세 위험분석 | 자산·위협·취약점을 단계별로 분석 | 정확하나 시간·비용·전문 인력이 많이 든다 |\n| 복합 | 고위험 영역은 상세 분석, 나머지는 기준선 | 효율적이나 고위험 영역을 잘못 고르면 낭비된다 |\n\n## 정성적·정량적 기법\n| 구분 | 기법 | 특징 |\n|---|---|---|\n| 정성적 | 델파이법(전문가 집단의 의견 수렴), 시나리오법, 순위결정법 | 높음·중간·낮음으로 표현. 빠르지만 주관적이다 |\n| 정량적 | 과거자료 분석법, 수학공식 접근법, 확률분포법, ALE | 금액·확률로 표현. 비용 대비 효과를 따질 수 있으나 계산이 복잡하다 |\n\n## ALE 계산\n- 단일 예상 손실액(SLE) = 자산 가치(AV) × 노출 계수(EF)\n- 연간 예상 손실액(ALE) = SLE × 연간 발생률(ARO)\n- 대책의 연간 가치 = 도입 전 ALE − 도입 후 ALE − 대책의 연간 비용\n\n예: 자산 가치 5,000만 원, 노출 계수 40%, 5년에 한 번 발생하면 ARO는 0.2이다. SLE는 2,000만 원, ALE는 400만 원이다. 대책으로 ALE가 100만 원이 되고 연간 비용이 200만 원이면 대책의 가치는 400 − 100 − 200 = 100만 원으로 도입할 만하다.\n\n## 위험도 표\n자산 중요도는 보통 기밀성·무결성·가용성(C·I·A)을 등급으로 매겨 정한다. 위험도는 정한 산식으로 구한다. 아래는 세 값을 **더하는** 방식이고, 조직에 따라 곱하기도 한다. 시험에서는 문제에 주어진 식을 따른다.\n\n| 자산 | 중요도 | 위협 | 취약성 | 위험도 |\n|---|---|---|---|---|\n| 회원 DB | 3 | 3 | 3 | 9 |\n| 홍보용 웹 서버 | 1 | 3 | 2 | 6 |\n\n## DoA와 잔여 위험\n- **수용 가능한 위험 수준(DoA, Degree of Assurance)**: 조직이 감당하기로 정한 위험의 기준. 경영진의 승인을 받는다.\n- **잔여 위험(Residual Risk)**: 대책을 적용한 뒤에도 남는 위험.\n\nDoA를 넘는 위험은 대책을 세우고, 대책 뒤의 잔여 위험이 DoA 이하인지 다시 확인한다. 위험을 0으로 만드는 것이 목표가 아니다.\n\n## 위험 처리 전략\n| 전략 | 뜻 | 사례 |\n|---|---|---|\n| 감소(완화) | 대책으로 가능성이나 영향을 줄인다 | 방화벽 설치, 패치, 암호화 |\n| 회피 | 위험이 생기는 일을 하지 않는다 | 주민등록번호 수집 중단, 서비스 폐지 |\n| 전가(이전) | 손실을 제3자와 나눈다 | 보험 가입, 전문 업체 위탁 |\n| 수용 | 대책 없이 받아들인다 | 위험이 DoA 이하이거나 대책 비용이 더 클 때 |\n\n위탁하거나 보험에 들어도 법적 책임과 신뢰 하락까지 모두 넘어가지는 않는다.\n\n## 우선순위와 이행계획\n대책의 순서는 **위험도, 시급성, 비용, 효과, 법적 의무**를 함께 보고 정한다. 이행계획에는 대상 위험, 대책 내용, 담당 부서·담당자, 일정, 예산, 완료 확인 방법을 적고 경영진의 승인을 받는다.\n\n> 사례에서 '그 일을 그만둔다'면 회피, '보험·위탁'이면 전가이다.",
   "keyPoints": [
    "위험분석 접근법은 기준선, 비정형, 상세, 복합이며 복합은 고위험 영역만 상세 분석한다.",
    "정성적 기법은 델파이법·시나리오법·순위결정법, 정량적 기법은 과거자료 분석법·수학공식 접근법·확률분포법이다.",
    "SLE = 자산 가치 × 노출 계수, ALE = SLE × 연간 발생률이다.",
    "대책의 연간 가치 = 도입 전 ALE − 도입 후 ALE − 연간 비용이다.",
    "DoA는 조직이 수용하기로 정한 위험 수준, 잔여 위험은 대책을 적용한 뒤에도 남는 위험이다.",
    "위험 처리 전략은 감소, 회피, 전가, 수용이다."
   ],
   "sources": [
    {
     "title": "IT위키 위험 분석",
     "url": "https://itwiki.kr/w/위험_분석"
    },
    {
     "title": "NIST SP 800-30 Rev.1 Guide for Conducting Risk Assessments",
     "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf"
    }
   ]
  },
  {
   "id": "ep4-u01-c02",
   "summary": "ISMS-P 인증기준의 구조와, 개인정보 보호법·정보통신망법·정보통신기반 보호법에서 빈칸으로 나오는 숫자와 용어를 정리한다. 법령 내용은 2027년 1월 1일에 시행 중인 조문을 기준으로 한다.",
   "body": "## ISMS-P 인증기준 (표준 기준 101개)\n| 영역 | 분야 | 항목 수 |\n|---|---|---|\n| 1. 관리체계 수립 및 운영 | 관리체계 기반 마련 → 위험 관리 → 관리체계 운영 → 관리체계 점검 및 개선 | 16 |\n| 2. 보호대책 요구사항 | 정책·조직·자산 관리부터 재해복구까지 12개 분야 | 64 |\n| 3. 개인정보 처리 단계별 요구사항 | 수집, 보유·이용, 제공, 파기, 정보주체 권리보호 | 21 |\n\nISMS 인증은 1·2영역의 **80개**, ISMS-P 인증은 세 영역의 **101개**를 심사한다. 유효기간은 **3년**이고 **연 1회 이상** 사후관리를 받는다. 2027년 7월 1일부터는 대통령령으로 정하는 기준에 해당하는 개인정보처리자가 개인정보 보호 인증을 의무로 받아야 한다(개인정보 보호법 제32조의2 개정).\n\n'관리체계 기반 마련'에는 경영진의 참여, 최고책임자의 지정, 조직 구성, 범위 설정, 정책 수립, 자원 할당이 있다. '위험 관리'는 정보자산 식별 → 현황 및 흐름분석 → 위험 평가 → 보호대책 선정으로 이어진다.\n\n## 개인정보 보호법\n**수집·이용 동의를 받을 때 알릴 사항 4가지 (제15조)**\n1. 수집·이용 목적\n2. 수집하려는 항목\n3. 보유 및 이용 기간\n4. 동의를 거부할 권리가 있다는 사실과, 거부에 따른 불이익이 있으면 그 내용\n\n제3자 제공 동의(제17조)에서는 여기에 **제공받는 자**가 더해져 5가지가 된다.\n\n**고정형 영상정보처리기기 안내판 (제25조)**: 설치 목적 및 장소, 촬영 범위 및 시간, 관리책임자의 연락처. 녹음 기능은 쓸 수 없고, 목욕실·화장실·탈의실처럼 사생활 침해 우려가 큰 곳의 내부가 보이게 설치할 수 없다.\n\n**위탁 문서에 적을 사항 (제26조, 시행령 제28조)**\n- 위탁업무 수행 목적 외 개인정보 처리 금지\n- 기술적·관리적 보호조치\n- 위탁업무의 목적 및 범위\n- 재위탁 제한\n- 접근 제한 등 안전성 확보 조치\n- 관리 현황 점검 등 감독\n- 의무를 위반한 경우의 손해배상 등 책임\n\n위탁자는 위탁 업무의 내용과 수탁자를 공개하고 수탁자를 교육·감독한다. 수탁자가 다시 위탁하려면 위탁자의 동의를 받아야 한다.\n\n## 기한과 숫자\n| 법 | 내용 | 기한 |\n|---|---|---|\n| 개인정보 보호법 | 유출 등을 안 때 정보주체에게 통지 | 72시간 이내 |\n| 개인정보 보호법 | 유출 등의 가능성을 안 때 정보주체에게 통지 | 72시간 이내 |\n| 개인정보 보호법 | 개인정보 보호위원회 또는 KISA에 신고 | 72시간 이내 |\n| 정보통신망법 | 침해사고를 안 때 과학기술정보통신부장관 또는 KISA에 신고 | 24시간 이내 |\n| 정보통신기반 보호법 | 주요정보통신기반시설의 최초 취약점 분석·평가 | 지정 후 6개월 이내 |\n| 정보통신기반 보호법 | 그 뒤의 취약점 분석·평가 | 매년 |\n\n유출 신고는 ① **1천 명 이상**의 개인정보, ② 민감정보나 고유식별정보, ③ 외부의 불법적인 접근에 의한 유출 가운데 하나에 해당하면 한다. 기반시설의 최초 평가는 특별한 사유가 있으면 승인을 받아 9개월 이내에 할 수 있다.\n\n## 개인정보처리시스템의 유출 위협요인\n| 위협요인 | 대책 |\n|---|---|\n| 관리자 페이지가 인터넷에 공개됨 | 접속 IP 제한, 안전한 인증수단 |\n| 주소의 번호만 바꾸면 남의 정보가 보임 | 서버에서 요청자 권한 확인 |\n| 퇴직자·공용 계정이 남아 있음 | 계정 회수, 1인 1계정 |\n| 대량 조회·내려받기를 모름 | 접속기록 점검, 이상 행위 탐지 |\n\n> 숫자 암기: 개인정보 유출은 72시간, 침해사고는 24시간.",
   "keyPoints": [
    "ISMS-P 인증기준은 관리체계 수립 및 운영 16개, 보호대책 요구사항 64개, 개인정보 처리 단계별 요구사항 21개로 모두 101개이며, ISMS는 80개이다.",
    "관리체계 수립 및 운영은 기반 마련, 위험 관리, 운영, 점검 및 개선의 순서이다.",
    "수집 동의 때는 목적, 항목, 보유·이용 기간, 거부할 권리와 불이익을 알린다.",
    "개인정보 유출 통지와 신고는 72시간 이내, 정보통신망법의 침해사고 신고는 24시간 이내이다.",
    "안내판에는 설치 목적 및 장소, 촬영 범위 및 시간, 관리책임자의 연락처를 적는다.",
    "주요정보통신기반시설은 지정 후 6개월 이내에 처음 취약점 분석·평가를 하고 그 뒤 매년 한다."
   ],
   "sources": [
    {
     "title": "국가법령정보센터 개인정보 보호법",
     "url": "https://www.law.go.kr/법령/개인정보보호법"
    },
    {
     "title": "국가법령정보센터 정보통신망법",
     "url": "https://www.law.go.kr/법령/정보통신망이용촉진및정보보호등에관한법률"
    },
    {
     "title": "국가법령정보센터 정보통신기반 보호법 시행령",
     "url": "https://www.law.go.kr/법령/정보통신기반보호법시행령"
    }
   ]
  },
  {
   "id": "ep4-u02-c01",
   "summary": "양자컴퓨터에 대비하는 양자내성암호, 암호화한 채로 계산하는 동형암호, 작은 기기를 위한 경량암호를 다룬다. 정의와 알고리즘 이름, 용도를 단답으로 쓸 수 있어야 한다.",
   "body": "## 양자내성암호(PQC)가 필요한 이유\n양자내성암호(Post-Quantum Cryptography)는 양자컴퓨터로도 풀기 어려운 수학 문제에 기반을 둔 공개키 암호이다. 지금의 일반 컴퓨터와 통신망에서 소프트웨어로 쓸 수 있다.\n\n| 양자 알고리즘 | 영향 |\n|---|---|\n| 쇼어(Shor) | 소인수분해와 이산대수를 빠르게 풀어 RSA, 디피-헬만, ECC를 무너뜨린다 |\n| 그로버(Grover) | 전수 조사를 빠르게 한다. 대칭키는 키 길이를 늘려(예: AES-256) 대비한다 |\n\n암호문을 지금 모아 두었다가 양자컴퓨터가 나오면 푸는 **'지금 수집, 나중에 해독(Harvest Now, Decrypt Later)'** 위협 때문에, 오래 지켜야 할 정보는 미리 전환해야 한다.\n\n## 표준과 국내 선정 알고리즘\n| 표준(2024년 8월) | 이름 | 바탕이 된 알고리즘 | 기반 | 용도 |\n|---|---|---|---|---|\n| FIPS 203 | ML-KEM | CRYSTALS-Kyber | 격자 | 키 캡슐화(키 교환) |\n| FIPS 204 | ML-DSA | CRYSTALS-Dilithium | 격자 | 전자서명 |\n| FIPS 205 | SLH-DSA | SPHINCS+ | 해시 | 전자서명 |\n\nNIST는 2025년 3월 부호 기반의 HQC를 키 캡슐화용으로 추가 선정했다. 국내 KpqC 공모전에서는 2025년 1월 4종을 뽑았다.\n\n| 용도 | KpqC 최종 선정 |\n|---|---|\n| 키 캡슐화 | NTRU+, SMAUG-T |\n| 전자서명 | HAETAE, AIMer |\n\n## 동형암호\n동형암호(Homomorphic Encryption)는 **암호문을 풀지 않은 채로 연산**할 수 있는 암호이다. 연산한 암호문을 복호화하면 평문끼리 계산한 결과와 같다. 비밀키를 넘기지 않고 계산만 맡길 수 있다.\n\n- 종류: 할 수 있는 연산의 종류와 범위에 따라 부분(PHE), 준(SHE), 완전(FHE) 동형암호로 나눈다.\n- 활용: 클라우드에 맡긴 의료·금융 데이터의 통계 분석, 개인정보를 쓰는 기계학습\n- CKKS 방식은 실수의 근사 계산을 지원하며 국내 연구진이 만든 라이브러리 HEaaN이 이를 쓴다.\n- 단점: 계산이 느리고 암호문이 크다.\n\n## 경량암호\n경량암호(Lightweight Cryptography)는 사물인터넷 센서나 RFID처럼 **연산 능력, 메모리, 전력이 부족한 기기**에서 쓰려고 만든 암호이다. 작은 회로 면적과 코드 크기, 낮은 전력, 짧은 지연이 요구조건이다.\n\n| 이름 | 특징 |\n|---|---|\n| HIGHT | 국산. 64비트 블록. RFID 등 저전력·경량 환경용 |\n| LEA | 국산. 128비트 블록, 128·192·256비트 키. 덧셈·회전·XOR(ARX) 구조로 소프트웨어에서 빠르다 |\n| Ascon | NIST 경량암호 표준 SP 800-232(2025년 8월). 인증 암호화(AEAD)와 해시 제공 |\n\n## 전환 전략 (서술형)\n1. 쓰고 있는 암호의 종류와 위치를 조사해 **암호 자산 목록**을 만든다.\n2. 오래 보호해야 하는 정보와 중요한 시스템부터 우선순위를 정한다.\n3. 기존 암호와 양자내성암호를 함께 쓰는 **하이브리드 방식**으로 단계적으로 바꾼다.\n4. 알고리즘을 쉽게 바꿀 수 있는 **암호 민첩성(Crypto Agility)** 을 갖춘다.\n\n> ML-KEM은 키, ML-DSA와 SLH-DSA는 서명(Digital Signature).",
   "keyPoints": [
    "양자내성암호는 양자컴퓨터로도 풀기 어려운 격자·해시·부호 등의 문제에 기반을 둔 공개키 암호이다.",
    "FIPS 203은 ML-KEM(키 캡슐화), FIPS 204는 ML-DSA(서명), FIPS 205는 SLH-DSA(해시 기반 서명)이다.",
    "KpqC 최종 선정은 키 캡슐화 NTRU+·SMAUG-T, 전자서명 HAETAE·AIMer이다.",
    "동형암호는 암호문을 풀지 않은 채로 연산할 수 있는 암호이다.",
    "경량암호 HIGHT는 64비트 블록, LEA는 128비트 블록 국산 암호이고, Ascon은 NIST 경량암호 표준이다.",
    "전환은 암호 자산 목록 작성, 우선순위 결정, 하이브리드 적용, 암호 민첩성 확보로 준비한다."
   ],
   "sources": [
    {
     "title": "NIST Post-Quantum Cryptography Standardization",
     "url": "https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization"
    },
    {
     "title": "KISA 암호이용활성화: 동형암호·양자내성암호",
     "url": "https://seed.kisa.or.kr/kisa/ngc/pec.do"
    },
    {
     "title": "NIST SP 800-232 Ascon-Based Lightweight Cryptography Standards",
     "url": "https://csrc.nist.gov/pubs/sp/800/232/final"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "ep1-u04-c01-q1",
   "conceptId": "ep1-u04-c01",
   "type": "short",
   "stem": "외부에서 웹 서버 203.0.113.10의 TCP 80 포트로 오는 접속만 허용하려고 확장 ACL을 만들어 인터페이스에 적용한다. 빈칸 ①~③에 들어갈 키워드를 쓰시오.",
   "code": "access-list 110 permit ( ① ) any ( ② ) 203.0.113.10 eq 80\ninterface g0/0\n ip ( ③ ) 110 in",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "tcp"
    ],
    [
     "host"
    ],
    [
     "access-group"
    ]
   ],
   "explanation": "웹 접속은 TCP를 쓰므로 프로토콜 자리는 tcp이다. 주소 하나만 지정할 때는 host를 앞에 붙인다(와일드카드 0.0.0.0과 같다). 인터페이스에 적용하는 명령은 ip access-group이고, access-class는 vty 회선에 적용할 때 쓴다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u04-c01-q2",
   "conceptId": "ep1-u04-c01",
   "type": "short",
   "stem": "ACL에서 172.16.32.0/20 대역 전체를 지정하려고 한다. 함께 써야 할 와일드카드 마스크를 점으로 구분한 십진수로 쓰시오.",
   "labels": [
    "답"
   ],
   "answers": [
    [
     "0.0.15.255"
    ]
   ],
   "explanation": "/20의 서브넷 마스크는 255.255.240.0이다. 255.255.255.255에서 빼면 0.0.15.255가 된다. 서브넷 마스크를 그대로 쓰면 뜻이 반대가 되어 엉뚱한 주소가 걸린다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u04-c01-q3",
   "conceptId": "ep1-u04-c01",
   "type": "short",
   "stem": "라우터가 받은 패킷의 출발지 주소를 라우팅 테이블에서 확인해, 되돌아갈 경로가 맞지 않으면 버리는 위조 주소 차단 기술의 이름(①)과, 아래 설정을 엄격(strict) 모드로 만드는 키워드(②)를 쓰시오.",
   "code": "interface g0/0\n ip verify unicast source reachable-via ( ② )",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "uRPF",
     "Unicast RPF",
     "Unicast Reverse Path Forwarding",
     "유니캐스트 RPF",
     "RPF",
     "Reverse Path Forwarding",
     "유니캐스트 역경로 전달",
     "유니캐스트 역방향 경로 전달",
     "역경로 전달",
     "역방향 경로 전달",
     "uRPF(Unicast Reverse Path Forwarding)",
     "Unicast Reverse Path Forwarding(uRPF)",
     "uRPF(Unicast RPF)",
     "Unicast RPF(uRPF)"
    ],
    [
     "rx"
    ]
   ],
   "explanation": "출발지 주소로 되돌아가는 경로를 확인하는 기술은 uRPF이다. rx는 패킷이 들어온 인터페이스가 되돌아갈 경로와 같아야 통과시키는 엄격 모드이다. any는 경로가 있기만 하면 통과시키는 느슨한 모드이다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u04-c01-q4",
   "conceptId": "ep1-u04-c01",
   "type": "mc",
   "stem": "스위치 포트에 허용한 수를 넘는 MAC 주소가 나타났을 때, 위반 프레임은 버리고 로그와 위반 카운터로 알리되 포트는 계속 쓸 수 있게 하려고 한다. 알맞은 설정은?",
   "choices": [
    "switchport port-security violation protect",
    "switchport port-security violation shutdown",
    "switchport port-security maximum 1",
    "switchport port-security violation restrict"
   ],
   "answer": 3,
   "explanation": "restrict는 위반 프레임을 버리면서 로그와 카운터로 알리고 포트는 유지한다. protect는 버리기만 하고 알리지 않는다. shutdown은 포트를 err-disabled 상태로 내리고, maximum은 허용할 MAC 주소 수를 정하는 명령이다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u04-c01-q5",
   "conceptId": "ep1-u04-c01",
   "type": "mc",
   "stem": "라우터 설정 일부이다. 점검 의견으로 가장 알맞은 것은?",
   "code": "service password-encryption\nenable password 7 0822455D0A16\nline vty 0 4\n access-class 10 in\n transport input ssh",
   "choices": [
    "Type 7 표기는 일방향 해시라서 설정 파일이 유출돼도 비밀번호를 알아낼 수 없다",
    "관리자 비밀번호가 쉽게 풀리는 방식으로 저장되어 있으므로 enable secret으로 바꿔야 한다",
    "service password-encryption을 켰으므로 SNMP 통신 내용까지 암호화된다",
    "vty 회선에 ACL을 적용하려면 access-class 대신 ip access-group을 써야 한다"
   ],
   "answer": 1,
   "explanation": "service password-encryption이 만드는 Type 7은 쉽게 되돌릴 수 있는 방식이므로 해시로 저장하는 enable secret을 써야 한다. 이 명령은 설정 파일에 보이는 비밀번호만 가릴 뿐 통신을 암호화하지 않는다. vty 회선에는 access-class를 쓰는 것이 맞다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u04-c01-q6",
   "conceptId": "ep1-u04-c01",
   "type": "short",
   "stem": "DDoS 공격 대상이 된 203.0.113.50으로 가는 패킷을 라우터에서 모두 버리려고 한다. 패킷을 가상 인터페이스로 보내 버리게 하는 이 라우팅 기법의 이름(①)과 명령의 빈칸(②)에 들어갈 인터페이스 이름을 쓰시오.",
   "code": "ip route 203.0.113.50 255.255.255.255 ( ② )",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "블랙홀",
     "블랙홀 라우팅",
     "블랙홀 필터링",
     "blackhole",
     "black hole",
     "blackhole routing",
     "black hole routing",
     "blackhole filtering",
     "black hole filtering",
     "널 라우팅",
     "null 라우팅",
     "null routing",
     "Null0 라우팅",
     "블랙홀(blackhole)",
     "블랙홀(Null) 라우팅",
     "블랙홀 라우팅(Null 라우팅)",
     "blackhole 라우팅",
     "blackhole 필터링",
     "블랙홀 처리"
    ],
    [
     "Null0",
     "Null 0"
    ]
   ],
   "explanation": "가상 인터페이스 Null0으로 보내면 라우터가 패킷을 조용히 버린다. 이를 블랙홀(Null) 라우팅이라고 한다. 공격 트래픽은 막지만 그 주소로 가는 정상 트래픽도 함께 버려진다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u04-c02-q1",
   "conceptId": "ep1-u04-c02",
   "type": "short",
   "stem": "관리자 대역 192.168.10.0/24에서 이 서버로 들어오는 새로운 SSH 연결만 허용하는 규칙이다. 빈칸 ①~③에 들어갈 옵션이나 대상을 쓰시오. (옵션은 앞의 빼기 기호까지 쓸 것)",
   "code": "iptables -A INPUT -p tcp -s 192.168.10.0/24 ( ① ) 22 -m conntrack ( ② ) NEW -j ( ③ )",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "--dport",
     "--destination-port"
    ],
    [
     "--ctstate"
    ],
    [
     "ACCEPT"
    ]
   ],
   "explanation": "목적지 포트는 --dport로 지정한다. conntrack 모듈의 연결 상태 옵션은 --ctstate이다(-m state를 쓸 때의 옵션이 --state이다). 허용하는 대상은 ACCEPT이다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u04-c02-q2",
   "conceptId": "ep1-u04-c02",
   "type": "mc",
   "stem": "10.0.0.5에서만 SSH 접속을 허용하려고 아래 규칙을 차례로 넣었다. 결과와 조치로 옳은 것은?",
   "code": "iptables -A INPUT -p tcp --dport 22 -j DROP\niptables -A INPUT -p tcp -s 10.0.0.5 --dport 22 -j ACCEPT",
   "choices": [
    "10.0.0.5의 접속도 차단되므로 허용 규칙을 차단 규칙보다 앞에 두어야 한다",
    "나중에 넣은 규칙이 우선하므로 의도한 대로 동작한다",
    "두 규칙이 충돌하면 기본 정책이 적용되므로 모든 접속이 허용된다",
    "INPUT 체인은 SSH를 검사하지 않으므로 두 규칙을 FORWARD 체인으로 옮겨야 한다"
   ],
   "answer": 0,
   "explanation": "iptables는 위에서부터 비교해 처음 걸린 DROP에서 검사를 끝낸다. 10.0.0.5의 패킷도 첫 규칙에 걸려 버려지므로 좁은 허용 규칙을 먼저 두어야 한다. 기본 정책은 어떤 규칙에도 걸리지 않았을 때만 적용되고, 서버 자신에게 오는 SSH는 INPUT 체인이 검사한다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u04-c02-q3",
   "conceptId": "ep1-u04-c02",
   "type": "short",
   "stem": "방화벽의 eth0으로 들어온 TCP 80 접속을 내부 웹 서버 10.0.0.20의 8080 포트로 보내려고 한다. 빈칸 ①에 들어갈 체인 이름과 ②에 들어갈 옵션을 쓰시오. (옵션은 앞의 빼기 기호까지 쓸 것)",
   "code": "iptables -t nat -A ( ① ) -i eth0 -p tcp --dport 80 -j DNAT ( ② ) 10.0.0.20:8080",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "PREROUTING"
    ],
    [
     "--to-destination",
     "--to"
    ]
   ],
   "explanation": "목적지 주소를 바꾸는 DNAT은 라우팅을 결정하기 전에 해야 하므로 PREROUTING 체인에 넣는다. 바꿀 목적지는 --to-destination으로 지정한다. --to-source는 SNAT에서 쓰는 옵션이다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u04-c02-q4",
   "conceptId": "ep1-u04-c02",
   "type": "short",
   "stem": "외부 인터페이스의 공인 IP가 접속할 때마다 바뀌는 환경에서 내부망 10.0.0.0/24가 인터넷을 쓰게 하려고 한다. 빈칸 ①의 체인과 ②의 대상(target)을 쓰시오.",
   "code": "iptables -t nat -A ( ① ) -s 10.0.0.0/24 -o eth0 -j ( ② )",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "POSTROUTING"
    ],
    [
     "MASQUERADE"
    ]
   ],
   "explanation": "출발지 주소 변환은 라우팅 결정이 끝난 뒤인 POSTROUTING 체인에서 한다. MASQUERADE는 나가는 인터페이스의 현재 IP를 자동으로 쓰므로 유동 IP에 알맞다. 고정 IP라면 SNAT과 --to-source를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u04-c02-q5",
   "conceptId": "ep1-u04-c02",
   "type": "mc",
   "stem": "한 출발지 IP가 웹 서버(TCP 80)에 동시에 20개를 넘는 연결을 맺으면 그 초과 연결을 버리려고 한다. 알맞은 규칙은?",
   "choices": [
    "iptables -A INPUT -p tcp --syn --dport 80 -m limit --limit 20/s -j DROP",
    "iptables -A INPUT -p tcp --syn --dport 80 -m connlimit --connlimit-above 20 -j ACCEPT",
    "iptables -A INPUT -p tcp --syn --dport 80 -m connlimit --connlimit-above 20 -j DROP",
    "iptables -A OUTPUT -p tcp --syn --dport 80 -m connlimit --connlimit-above 20 -j DROP"
   ],
   "answer": 2,
   "explanation": "동시 연결 수는 connlimit 모듈로 검사하고, 20개를 넘을 때 일치하는 옵션이 --connlimit-above 20이다. limit 모듈은 동시 연결 수가 아니라 평균 속도를 보며, 이 경우 오히려 한도 안의 패킷을 버리게 된다. 서버로 들어오는 접속이므로 체인은 INPUT이다.",
   "difficulty": 3
  },
  {
   "id": "ep1-u04-c02-q6",
   "conceptId": "ep1-u04-c02",
   "type": "short",
   "stem": "방화벽의 변환 기록이다. 공인 IP 하나를 여러 내부 호스트가 포트 번호로 구분해 함께 쓰는 이 NAT 방식의 이름을 쓰시오.",
   "code": "10.0.0.11:51000 -> 203.0.113.1:20001\n10.0.0.12:51000 -> 203.0.113.1:20002",
   "labels": [
    "답"
   ],
   "answers": [
    [
     "PAT",
     "NAPT",
     "포트 주소 변환",
     "네트워크 주소 포트 변환",
     "Port Address Translation",
     "Network Address Port Translation",
     "NAT 오버로드",
     "NAT overload",
     "PAT(NAPT)",
     "NAPT(PAT)",
     "PAT(Port Address Translation)",
     "NAPT(Network Address Port Translation)",
     "오버로딩 NAT",
     "NAT Overloading",
     "포트 주소 변환(PAT)",
     "PAT(포트 주소 변환)",
     "네트워크 주소 포트 변환(NAPT)",
     "NAPT(네트워크 주소 포트 변환)",
     "동적 PAT",
     "Dynamic PAT"
    ]
   ],
   "explanation": "두 호스트가 같은 공인 IP 203.0.113.1로 바뀌고 포트 번호로만 구분되므로 PAT(NAPT)이다. 정적 NAT은 사설 IP와 공인 IP를 1:1로 고정하고, 동적 NAT은 공인 IP 묶음에서 주소를 배정한다.",
   "difficulty": 1
  },
  {
   "id": "ep1-u04-c03-q1",
   "conceptId": "ep1-u04-c03",
   "type": "short",
   "stem": "192.168.10.5의 80번 포트로 가는 요청에 /admin 문자열이 대소문자 구분 없이 들어 있으면 경보를 내고 기록하는 Snort 규칙이다. 빈칸 ①~③을 채우시오.",
   "code": "( ① ) tcp any any ( ② ) 192.168.10.5 80 (msg:\"admin page access\"; content:\"/admin\"; ( ③ ); sid:1000001; rev:1;)",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "alert"
    ],
    [
     "->"
    ],
    [
     "nocase",
     "nocase;"
    ]
   ],
   "explanation": "경보를 내고 기록하는 동작은 alert이다. 출발지에서 목적지로 가는 한쪽 방향은 ->로 나타낸다. 대소문자를 구분하지 않게 하는 content 수식 옵션은 nocase이다.",
   "difficulty": 1
  },
  {
   "id": "ep1-u04-c03-q2",
   "conceptId": "ep1-u04-c03",
   "type": "short",
   "stem": "한 출발지에서 50초 동안 같은 규칙에 17번 일치하는 패킷이 왔다. 아래 설정에서 type만 바꿀 때 경보가 각각 몇 건 나는지 숫자로 쓰시오. (① limit, ② threshold, ③ both)",
   "code": "threshold:type ( ), track by_src, count 5, seconds 60;",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "5",
     "5건",
     "5번",
     "5회"
    ],
    [
     "3",
     "3건",
     "3번",
     "3회"
    ],
    [
     "1",
     "1건",
     "1번",
     "1회"
    ]
   ],
   "explanation": "limit은 처음 5건만 경보를 낸다. threshold는 5번마다 한 번이므로 5·10·15번째에 3건이 난다. both는 기간 안에 5번이 되면 한 번만 경보를 내므로 1건이다.",
   "difficulty": 3
  },
  {
   "id": "ep1-u04-c03-q3",
   "conceptId": "ep1-u04-c03",
   "type": "mc",
   "stem": "다음 옵션으로 검사할 때 일치하는 페이로드는? (따옴표 안의 글자가 페이로드 전체이다)",
   "code": "content:\"ABC\"; offset:3; depth:5;",
   "choices": [
    "\"ABC45678\"",
    "\"1ABC5678\"",
    "\"123456ABC\"",
    "\"1234ABC8\""
   ],
   "answer": 3,
   "explanation": "처음 3바이트를 건너뛴 뒤 5바이트, 즉 4~8번째 글자 안에 ABC 전체가 있어야 한다. 1234ABC8은 ABC가 5~7번째에 있어 일치한다. ABC45678과 1ABC5678은 ABC가 건너뛴 구간에서 시작해 걸리지 않고, 123456ABC는 마지막 C가 9번째라 범위를 벗어난다.",
   "difficulty": 3
  },
  {
   "id": "ep1-u04-c03-q4",
   "conceptId": "ep1-u04-c03",
   "type": "short",
   "stem": "Snort에서 앞의 content가 일치한 끝을 기준으로 다음 content를 찾을 위치를 정하는 옵션이다. 건너뛸 바이트 수를 정하는 옵션(①)과, 몇 바이트 안에서 찾을지 정하는 옵션(②)을 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "distance"
    ],
    [
     "within"
    ]
   ],
   "explanation": "distance와 within은 앞에서 일치한 위치를 기준으로 하는 상대 지정이다. offset과 depth는 페이로드의 처음을 기준으로 하는 지정이므로 기준점이 다르다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u04-c03-q5",
   "conceptId": "ep1-u04-c03",
   "type": "mc",
   "stem": "인라인으로 배치한 Snort에서 공격 패킷을 차단하고 기록을 남기면서, TCP 연결이면 보낸 쪽에 RST를 보내 연결을 바로 끊으려고 한다. 알맞은 동작(action)은?",
   "choices": [
    "reject",
    "drop",
    "sdrop",
    "alert"
   ],
   "answer": 0,
   "explanation": "reject는 차단하고 기록한 뒤 TCP면 RST, UDP면 ICMP 포트 도달 불가를 보낸다. drop은 차단과 기록만 하고, sdrop은 기록도 남기지 않는다. alert는 경보만 내고 차단하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ep1-u04-c03-q6",
   "conceptId": "ep1-u04-c03",
   "type": "short",
   "stem": "FIN, PSH, URG 플래그만 켜진 TCP 패킷을 찾는 규칙이다. 빈칸 ①에 들어갈 세 글자를 쓰고, 이런 패킷이 나타나는 포트 스캔의 이름(②)을 쓰시오.",
   "code": "alert tcp any any -> 192.168.10.0/24 any (msg:\"scan\"; flags:( ① ); sid:1000002;)",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "FPU",
     "FUP",
     "PFU",
     "PUF",
     "UFP",
     "UPF",
     "FPU;"
    ],
    [
     "Xmas 스캔",
     "Xmas",
     "크리스마스 스캔",
     "크리스마스 트리 스캔",
     "X-mas 스캔",
     "Xmas scan",
     "Xmas tree scan",
     "Xmas tree 스캔",
     "X-mas",
     "X-mas scan",
     "크리스마스트리",
     "엑스마스 스캔",
     "Xmas tree",
     "X-mas tree",
     "X-mas tree scan",
     "X-mas tree 스캔",
     "Xmas 트리 스캔",
     "Christmas scan",
     "Christmas tree scan",
     "TCP Xmas 스캔",
     "TCP Xmas scan"
    ]
   ],
   "explanation": "Snort의 flags 옵션은 플래그의 머리글자를 쓴다(순서는 상관없다). FIN·PSH·URG만 켜진 비정상 조합은 Xmas 스캔의 특징이다. SYN만 켜진 패킷은 flags:S로 찾는다.",
   "difficulty": 2
  },
  {
   "id": "ep2-u01-c01-q1",
   "conceptId": "ep2-u01-c01",
   "type": "short",
   "stem": "/etc/passwd에서 root와 같은 권한을 가진 계정을 찾으려고 한다. 명령의 빈칸 ①에 들어갈 숫자와, 아래 결과에서 UID를 바꾸거나 삭제해야 할 계정 이름 ②를 쓰시오.",
   "code": "# awk -F: '$( ① )==0 {print $1}' /etc/passwd\n\nroot:x:0:0:root:/root:/bin/bash\nsysbak:x:0:0::/home/sysbak:/bin/bash\noper:x:1001:0::/home/oper:/bin/bash",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "3"
    ],
    [
     "sysbak"
    ]
   ],
   "explanation": "passwd 파일은 콜론으로 나뉘며 셋째 필드가 UID이다. sysbak은 UID가 0이라 이름만 다를 뿐 root와 같은 권한을 가지므로 취약이다. 넷째 필드는 GID이므로 oper의 0은 UID가 아니다.",
   "difficulty": 2
  },
  {
   "id": "ep2-u01-c01-q2",
   "conceptId": "ep2-u01-c01",
   "type": "short",
   "stem": "KISA 상세가이드(2026년판)의 양호 기준이다. 소유자가 root일 때 각 파일의 권한을 세 자리 숫자로 쓰시오. ① /etc/passwd ( )이하 ② /etc/shadow ( )이하 ③ /etc/xinetd.conf ( )이하",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "644",
     "0644"
    ],
    [
     "400",
     "0400"
    ],
    [
     "600",
     "0600"
    ]
   ],
   "explanation": "passwd는 모든 사용자가 읽어야 하므로 644, 비밀번호 해시가 든 shadow는 소유자 읽기만 허용하는 400이 기준이다. 서비스 실행 설정인 (x)inetd.conf는 600 이하로 둔다.",
   "difficulty": 2
  },
  {
   "id": "ep2-u01-c01-q3",
   "conceptId": "ep2-u01-c01",
   "type": "short",
   "stem": "파일 시스템에서 위험한 권한을 가진 파일을 찾는 명령이다. ①에는 SetUID가 설정된 파일, ②에는 다른 사용자(others)에게 쓰기 권한이 있는 파일을 찾는 값을 쓰시오. (빼기 기호까지 쓸 것)",
   "code": "find / -type f -perm ( ① ) -exec ls -l {} \\;\nfind / -type f -perm ( ② ) -exec ls -l {} \\;",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "-4000",
     "-04000",
     "-u+s",
     "-u=s"
    ],
    [
     "-2",
     "-02",
     "-002",
     "-0002",
     "-o+w",
     "-o=w"
    ]
   ],
   "explanation": "SetUID 비트는 8진수 4000, others의 쓰기 비트는 8진수 2이다. 앞의 빼기 기호는 그 비트가 켜져 있으면 나머지 권한과 상관없이 일치시키라는 뜻이다. 빼기 없이 쓰면 권한이 정확히 그 값인 파일만 찾는다.",
   "difficulty": 2
  },
  {
   "id": "ep2-u01-c01-q4",
   "conceptId": "ep2-u01-c01",
   "type": "mc",
   "stem": "Linux 서버 점검 결과이다. KISA 상세가이드(2026년판) 기준으로 취약에 해당하는 것은?",
   "choices": [
    "세션 종료 시간이 TMOUT=300으로 설정되어 있다",
    "계정 잠금 임계값이 5회로 설정되어 있다",
    "/etc/xinetd.conf의 소유자가 root이고 권한이 644이다",
    "UMASK가 027로 설정되어 있다"
   ],
   "answer": 2,
   "explanation": "/etc/(x)inetd.conf는 소유자가 root이면서 권한이 600 이하여야 하므로 644는 취약이다. 세션 종료 시간은 600초 이하, 잠금 임계값은 10회 이하, UMASK는 022 이상이 기준이므로 나머지는 양호하다.",
   "difficulty": 2
  },
  {
   "id": "ep2-u01-c01-q5",
   "conceptId": "ep2-u01-c01",
   "type": "short",
   "stem": "Windows 서버에서 C$, ADMIN$ 같은 기본 공유가 재시작 후에도 다시 생기지 않게 하려고 한다. 수정할 레지스트리 값의 이름(①)과 설정할 숫자(②)를 쓰시오.",
   "code": "HKLM\\SYSTEM\\CurrentControlSet\\Services\\LanmanServer\\Parameters\n이름: ( ① )   데이터: ( ② )",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "AutoShareServer",
     "AutoShareServer(DWORD)"
    ],
    [
     "0"
    ]
   ],
   "explanation": "LanmanServer의 Parameters 키에 있는 AutoShareServer 값을 0으로 바꾼다. net share C$ /delete만 실행하면 그때만 지워지고 재시작하면 다시 생긴다.",
   "difficulty": 2
  },
  {
   "id": "ep2-u01-c01-q6",
   "conceptId": "ep2-u01-c01",
   "type": "mc",
   "stem": "Windows 서버의 정책 점검 결과이다. 취약으로 판단해야 하는 것은?",
   "choices": [
    "해독 가능한 암호화를 사용하여 암호 저장: 사용",
    "계정 잠금 임계값: 5회",
    "마지막 사용자 이름 표시 안 함: 사용",
    "Guest 계정: 비활성화"
   ],
   "answer": 0,
   "explanation": "해독 가능한 암호화로 저장하면 비밀번호를 평문으로 되돌릴 수 있으므로 '사용 안 함'이어야 한다. 잠금 임계값은 5회 이하가 기준이고, 마지막 사용자 이름은 표시하지 않는 것이 안전하며, Guest 계정은 비활성화해야 하므로 나머지는 양호하다.",
   "difficulty": 1
  },
  {
   "id": "ep2-u01-c02-q1",
   "conceptId": "ep2-u01-c02",
   "type": "short",
   "stem": "쓰지 않는 서비스를 끄려고 한다. systemd에서 지금 바로 중지하는 하위 명령(①), 부팅할 때 자동 시작하지 않게 하는 하위 명령(②), xinetd 설정 파일에서 서비스를 끄는 값(③)을 쓰시오.",
   "code": "systemctl ( ① ) 서비스명\nsystemctl ( ② ) 서비스명\n\n# /etc/xinetd.d/finger\ndisable = ( ③ )",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "stop"
    ],
    [
     "disable"
    ],
    [
     "yes"
    ]
   ],
   "explanation": "stop은 실행 중인 서비스를 멈추고, disable은 부팅할 때의 자동 시작을 해제한다. stop만 하면 다시 부팅했을 때 살아난다. xinetd에서는 disable 항목을 yes로 두어야 꺼지며, no는 켜져 있다는 뜻이다.",
   "difficulty": 1
  },
  {
   "id": "ep2-u01-c02-q2",
   "conceptId": "ep2-u01-c02",
   "type": "short",
   "stem": "NFS 클라이언트의 root가 서버에서도 root 권한을 갖지 못하도록 익명 사용자로 바꾸려고 한다. 빈칸에 들어갈 옵션을 쓰시오.",
   "code": "/data 192.168.10.0/24(ro,(    ))",
   "labels": [
    "답"
   ],
   "answers": [
    [
     "root_squash"
    ]
   ],
   "explanation": "root_squash는 UID 0의 요청을 익명 사용자로 바꾼다. no_root_squash는 이 기능을 꺼서 클라이언트의 root가 서버 파일을 root 권한으로 다룰 수 있게 하므로 위험하다. 모든 사용자를 익명으로 바꾸는 옵션은 all_squash이다.",
   "difficulty": 2
  },
  {
   "id": "ep2-u01-c02-q3",
   "conceptId": "ep2-u01-c02",
   "type": "mc",
   "stem": "NFS 서버의 /etc/exports를 점검했다. 가장 알맞은 점검 의견은?",
   "code": "/backup host1 (rw)",
   "choices": [
    "host1에만 읽기·쓰기가 허용되고 다른 호스트는 접근할 수 없으므로 양호하다",
    "괄호 앞에 공백이 있어 모든 호스트에 읽기·쓰기가 허용되므로 공백을 없애야 한다",
    "root_squash를 적지 않으면 모든 사용자가 root로 바뀌므로 all_squash로 고쳐야 한다",
    "rw는 읽기만 허용한다는 뜻이므로 백업에 쓰려면 ro로 바꿔야 한다"
   ],
   "answer": 1,
   "explanation": "호스트와 괄호 사이에 공백이 있으면 괄호의 권한은 host1이 아니라 모든 호스트에 적용된다. /backup host1(rw)처럼 붙여 써야 한다. rw는 읽기·쓰기이고, root_squash는 root를 익명 사용자로 바꾸는 옵션이라 나머지 설명은 사실과 다르다.",
   "difficulty": 3
  },
  {
   "id": "ep2-u01-c02-q4",
   "conceptId": "ep2-u01-c02",
   "type": "mc",
   "stem": "ModSecurity를 설치한 웹 서버에서 공격 요청이 로그에는 남는데 차단되지 않는다. 오탐 검토를 끝내고 실제로 차단하려면 어떻게 바꿔야 하는가?",
   "code": "SecRuleEngine DetectionOnly",
   "choices": [
    "SecRuleEngine 값을 Off로 바꾼다",
    "SecAuditLog에 적힌 로그 파일을 지운다",
    "SecRuleEngine 값을 DetectionOnly로 유지하고 웹 서버만 다시 시작한다",
    "SecRuleEngine 값을 On으로 바꾼다"
   ],
   "answer": 3,
   "explanation": "DetectionOnly는 규칙을 처리하고 기록하지만 차단 동작은 하지 않는다. 차단하려면 On으로 바꿔야 한다. Off는 규칙을 아예 처리하지 않고, 로그 파일을 지우는 것은 차단과 관계가 없다.",
   "difficulty": 1
  },
  {
   "id": "ep2-u01-c02-q5",
   "conceptId": "ep2-u01-c02",
   "type": "short",
   "stem": "단말(Endpoint) 보안 솔루션의 약어를 쓰시오. ① 백신·단말 방화벽 등을 묶어 감염되기 전에 알려진 위협을 막는 데 초점을 둔 것 ② 단말의 프로세스·파일·통신 행위를 계속 기록해 침투한 위협을 탐지·조사하고 격리 같은 대응을 하는 것",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "EPP",
     "Endpoint Protection Platform",
     "엔드포인트 보호 플랫폼",
     "단말 보호 플랫폼",
     "EPP(Endpoint Protection Platform)"
    ],
    [
     "EDR",
     "Endpoint Detection and Response",
     "Endpoint Detection & Response",
     "엔드포인트 탐지 및 대응",
     "엔드포인트 탐지 대응",
     "단말 탐지·대응",
     "단말 탐지 및 대응",
     "단말 탐지 대응",
     "EDR(Endpoint Detection and Response)"
    ]
   ],
   "explanation": "EPP는 감염 전 예방과 차단, EDR은 침투 후 탐지와 대응에 초점을 둔다. 두 솔루션은 대신하는 관계가 아니라 함께 쓰는 보완 관계이다.",
   "difficulty": 1
  },
  {
   "id": "ep2-u01-c03-q1",
   "conceptId": "ep2-u01-c03",
   "type": "short",
   "stem": "로그인 코드를 SQL 삽입에 안전하게 고쳤다. 빈칸 ①~③을 채우시오.",
   "code": "String sql = \"SELECT * FROM member WHERE id = ( ① ) AND pw_hash = ?\";\nPreparedStatement ps = con.( ② )(sql);\nps.( ③ )(1, id);\nps.( ③ )(2, pwHash);\nResultSet rs = ps.executeQuery();",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "?"
    ],
    [
     "prepareStatement"
    ],
    [
     "setString"
    ]
   ],
   "explanation": "값이 들어갈 자리는 물음표로 비워 두고, 연결 객체의 prepareStatement로 쿼리를 미리 준비한다. 문자열 값은 setString으로 넣으며 이때 입력값은 문법이 아니라 데이터로만 처리된다. createStatement는 쿼리를 그대로 실행하는 방식이라 알맞지 않다.",
   "difficulty": 2
  },
  {
   "id": "ep2-u01-c03-q2",
   "conceptId": "ep2-u01-c03",
   "type": "short",
   "stem": "내려받기 기능의 코드이다. 이용자가 name 값에 상위 폴더 표시를 넣으면 지정한 폴더 밖의 파일까지 읽을 수 있다. 이 보안 약점의 이름을 쓰시오.",
   "code": "String name = request.getParameter(\"name\");\nFile f = new File(\"/data/files/\" + name);\nFileInputStream in = new FileInputStream(f);",
   "labels": [
    "답"
   ],
   "answers": [
    [
     "경로 조작",
     "경로조작 및 자원 삽입",
     "경로 조작 및 자원 삽입",
     "Path Traversal",
     "Directory Traversal",
     "디렉터리 트래버설",
     "디렉토리 트래버설",
     "디렉터리 탐색",
     "디렉토리 탐색",
     "패스 트래버설",
     "경로 탐색",
     "경로 순회",
     "파일 다운로드",
     "파일 다운로드 취약점",
     "디렉터리 접근",
     "디렉토리 접근",
     "경로 조작(Path Traversal)",
     "경로 조작 공격",
     "파일 경로 조작",
     "경로 조작 및 자원 삽입(Path Traversal)",
     "디렉터리 순회",
     "디렉토리 순회",
     "디렉터리 트래버셜",
     "디렉토리 트래버셜",
     "디렉터리 접근 공격",
     "디렉토리 접근 공격",
     "경로 순회 공격",
     "경로 탐색 공격",
     "경로 추적",
     "Path Traversal Attack",
     "Directory Traversal Attack"
    ]
   ],
   "explanation": "입력값으로 만든 경로를 검증하지 않아 생기는 경로 조작(Path Traversal)이다. getName()으로 파일명만 남기거나, 실제 경로가 /data/files 안에 있는지 확인해 막는다.",
   "difficulty": 1
  },
  {
   "id": "ep2-u01-c03-q3",
   "conceptId": "ep2-u01-c03",
   "type": "mc",
   "stem": "게시판에서 글 제목을 출력하는 PHP 코드이다. 저장형 XSS를 막기 위해 가장 알맞게 고친 것은?",
   "code": "echo '<h3>' . $row['title'] . '</h3>';",
   "choices": [
    "echo '<h3>' . trim($row['title']) . '</h3>';",
    "echo '<h3>' . md5($row['title']) . '</h3>';",
    "echo '<h3>' . htmlspecialchars($row['title'], ENT_QUOTES, 'UTF-8') . '</h3>';",
    "echo '<h3>' . addslashes($row['title']) . '</h3>';"
   ],
   "answer": 2,
   "explanation": "htmlspecialchars는 꺾쇠와 따옴표를 HTML 엔티티로 바꾸므로 태그가 실행되지 않고 글자로 보인다. trim은 앞뒤 공백만 없애고, addslashes는 따옴표 앞에 역슬래시를 붙일 뿐 꺾쇠를 바꾸지 않는다. md5로 바꾸면 제목을 읽을 수 없다.",
   "difficulty": 1
  },
  {
   "id": "ep2-u01-c03-q4",
   "conceptId": "ep2-u01-c03",
   "type": "short",
   "stem": "비밀번호 변경 요청을 점검했더니 서버가 세션 쿠키만 확인하고 처리했다. 로그인한 이용자가 공격자의 페이지를 열면 자신도 모르게 변경 요청이 전송될 수 있다. 이 공격의 영문 약어(①)와, 요청마다 함께 보내 서버가 검증하도록 추가할 예측할 수 없는 값(②)을 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "CSRF",
     "XSRF",
     "Cross-Site Request Forgery",
     "Cross Site Request Forgery",
     "크로스사이트 요청 위조",
     "사이트 간 요청 위조",
     "CSRF(Cross-Site Request Forgery)"
    ],
    [
     "토큰",
     "CSRF 토큰",
     "token",
     "CSRF token",
     "Anti-CSRF 토큰",
     "Anti-CSRF token",
     "난수 토큰",
     "임의의 토큰",
     "랜덤 토큰",
     "시크릿 토큰",
     "동기화 토큰",
     "CSRF 방지 토큰",
     "안티 CSRF 토큰",
     "난수",
     "난수값",
     "nonce",
     "논스",
     "랜덤 값"
    ]
   ],
   "explanation": "이용자의 브라우저가 쿠키를 자동으로 붙여 보내는 점을 노려 원하지 않는 요청을 보내게 하는 공격이 CSRF이다. 공격자가 알 수 없는 토큰을 요청에 넣고 서버가 검증하면 위조 요청을 가려낼 수 있다. 피해자 브라우저에서 스크립트를 실행하는 XSS와 구분한다.",
   "difficulty": 1
  },
  {
   "id": "ep2-u01-c03-q5",
   "conceptId": "ep2-u01-c03",
   "type": "short",
   "stem": "비밀번호 재설정용 토큰을 만드는 Java 코드이다. java.util.Random은 값을 예측할 수 있어 적절하지 않다. 대신 써야 할 java.security 패키지의 클래스 이름을 쓰시오.",
   "code": "Random r = new Random();\nlong token = r.nextLong();",
   "labels": [
    "답"
   ],
   "answers": [
    [
     "SecureRandom",
     "java.security.SecureRandom"
    ]
   ],
   "explanation": "java.util.Random은 시드나 몇 개의 출력값을 알면 다음 값을 예측할 수 있다. 토큰, 세션 ID, 키처럼 추측되면 안 되는 값은 암호용 난수 생성기인 SecureRandom으로 만든다.",
   "difficulty": 2
  },
  {
   "id": "ep2-u01-c03-q6",
   "conceptId": "ep2-u01-c03",
   "type": "mc",
   "stem": "다음 C 코드의 버퍼 오버플로를 막기 위해 strcpy 줄을 고치려고 한다. 가장 알맞은 것은?",
   "code": "void save(const char *src) {\n    char buf[16];\n    strcpy(buf, src);\n    /* ... */\n}",
   "choices": [
    "strncpy(buf, src, strlen(src)); buf[strlen(src)] = '\\0';",
    "strncpy(buf, src, sizeof(buf) - 1); buf[sizeof(buf) - 1] = '\\0';",
    "sprintf(buf, \"%s\", src);",
    "strcat(buf, src);"
   ],
   "answer": 1,
   "explanation": "복사할 길이는 목적지 버퍼의 크기를 기준으로 제한하고, strncpy가 널 문자를 붙이지 않는 경우를 대비해 마지막 칸에 직접 넣어야 한다. 원본 길이를 기준으로 하면 긴 입력에서 그대로 넘친다. sprintf와 strcat은 길이를 확인하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ep3-u01-c01-q1",
   "conceptId": "ep3-u01-c01",
   "type": "short",
   "stem": "/var/log/secure의 일부이다. 대입 공격을 한 IP 주소(①)와, 그 공격으로 로그인에 성공한 것으로 보이는 계정(②)을 쓰시오.",
   "code": "Jan 12 02:11:03 web01 sshd[2101]: Failed password for root from 198.51.100.23 port 50112 ssh2\nJan 12 02:11:05 web01 sshd[2103]: Failed password for invalid user admin from 198.51.100.23 port 50118 ssh2\nJan 12 02:11:08 web01 sshd[2105]: Failed password for deploy from 198.51.100.23 port 50124 ssh2\nJan 12 02:11:20 web01 sshd[2110]: Accepted publickey for ops from 10.1.1.7 port 41822 ssh2\nJan 12 02:11:41 web01 sshd[2117]: Accepted password for deploy from 198.51.100.23 port 50160 ssh2",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "198.51.100.23"
    ],
    [
     "deploy"
    ]
   ],
   "explanation": "198.51.100.23에서 여러 계정으로 실패가 이어진 뒤 deploy 계정으로 Accepted password가 나왔으므로 대입이 성공한 것으로 보고 조사해야 한다. ops 계정의 접속은 다른 IP에서 공개키로 한 것으로 실패 기록이 없다.",
   "difficulty": 1
  },
  {
   "id": "ep3-u01-c01-q2",
   "conceptId": "ep3-u01-c01",
   "type": "short",
   "stem": "Linux에서 실패한 로그인 기록이 쌓이는 이진 파일의 이름(①, 경로 없이 써도 됨)과 그 내용을 보는 명령(②)을 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "btmp",
     "/var/log/btmp"
    ],
    [
     "lastb",
     "last -f /var/log/btmp"
    ]
   ],
   "explanation": "실패한 로그인은 /var/log/btmp에 기록되고 lastb로 본다. 성공한 로그인·로그아웃과 재부팅 이력은 /var/log/wtmp에 쌓이고 last로 본다.",
   "difficulty": 1
  },
  {
   "id": "ep3-u01-c01-q3",
   "conceptId": "ep3-u01-c01",
   "type": "short",
   "stem": "Windows 보안 로그를 추적하고 있다. 사용자 계정이 만들어졌을 때의 이벤트 번호(①)와, 공격자가 흔적을 없애려고 보안 로그를 지웠을 때 남는 이벤트 번호(②)를 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "4720"
    ],
    [
     "1102"
    ]
   ],
   "explanation": "4720은 사용자 계정 생성, 1102는 감사(보안) 로그가 지워졌음을 뜻한다. 4726은 계정 삭제, 4625는 로그온 실패, 4732는 로컬 보안 그룹에 구성원이 추가된 이벤트이다.",
   "difficulty": 2
  },
  {
   "id": "ep3-u01-c01-q4",
   "conceptId": "ep3-u01-c01",
   "type": "short",
   "stem": "WAF는 UTC로, 웹 서버는 한국 표준시(KST)로 로그를 남긴다. WAF에 2027-01-12 18:40:10(UTC)으로 기록된 공격 요청을 웹 서버 로그에서 찾으려고 한다. 찾아야 할 날짜의 일(日)(①)과 시각(②, 시:분)을 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "13",
     "13일",
     "1월 13일",
     "2027-01-13"
    ],
    [
     "03:40",
     "3:40",
     "03시 40분",
     "3시 40분",
     "오전 3시 40분",
     "오전 3:40",
     "03:40:10",
     "3:40:10"
    ]
   ],
   "explanation": "KST는 UTC보다 9시간 빠르다. 18시 40분에 9시간을 더하면 27시 40분이므로 다음 날인 1월 13일 03시 40분이다. 시간대를 맞추지 않으면 같은 공격을 서로 다른 사건으로 잘못 볼 수 있다.",
   "difficulty": 2
  },
  {
   "id": "ep3-u01-c01-q5",
   "conceptId": "ep3-u01-c01",
   "type": "mc",
   "stem": "같은 시간대로 맞춘 로그이다. 가장 알맞은 판단은?",
   "code": "03:12:07 WAF(DetectionOnly)  SQL Injection 탐지  src=198.51.100.9  /item.php?id=...\n03:12:07 웹 서버  GET /item.php  200  응답 4,812,330바이트 (평소 약 6,000바이트)\n03:15:40 방화벽   DB 서버 10.0.0.8 -> 203.0.113.77:443  허용  1.2GB 전송",
   "choices": [
    "WAF가 탐지했으므로 공격은 차단되었고 더 조사할 것이 없다",
    "응답 코드가 200이므로 정상 이용자의 검색이고 WAF의 오탐이다",
    "방화벽이 허용한 통신이므로 DB 서버의 외부 전송은 정상 업무로 본다",
    "SQL 삽입이 차단되지 않고 성공했을 가능성이 있으므로 DB 서버의 외부 통신과 유출 여부를 조사해야 한다"
   ],
   "answer": 3,
   "explanation": "WAF가 탐지 모드라 요청은 서버까지 전달되었고, 평소보다 훨씬 큰 200 응답은 데이터가 나갔을 가능성을 보여 준다. 이어진 DB 서버의 외부 대량 전송까지 묶어 보면 유출을 의심하고 조사해야 한다. 방화벽의 허용은 규칙에 맞았다는 뜻일 뿐 정상 업무라는 증거가 아니다.",
   "difficulty": 3
  },
  {
   "id": "ep3-u01-c01-q6",
   "conceptId": "ep3-u01-c01",
   "type": "mc",
   "stem": "로그의 무결성을 확보하는 방안으로 알맞지 않은 것은?",
   "choices": [
    "서버 관리자가 자기 서버의 로그를 직접 고치고 지울 수 있게 로그 관리 권한을 함께 준다",
    "로그를 원격 로그 서버로 실시간 전송해 따로 보관한다",
    "한 번만 기록할 수 있는 WORM 저장장치에 보관한다",
    "보관하는 로그의 해시값을 따로 저장해 변경 여부를 확인한다"
   ],
   "answer": 0,
   "explanation": "로그를 남기는 쪽이 로그를 고칠 수 있으면 침해나 내부자의 부정이 있어도 흔적을 믿을 수 없다. 서버 관리와 로그 관리 권한을 나누고 접근을 최소화해야 한다. 원격 전송, WORM 보관, 해시 확인은 모두 위조·변조를 막거나 알아내는 방법이다.",
   "difficulty": 1
  },
  {
   "id": "ep3-u01-c02-q1",
   "conceptId": "ep3-u01-c02",
   "type": "short",
   "stem": "루트킷이 의심되는 서버에서 rpm -V로 확인한 결과이다. 결과에 나온 표시 가운데 파일 내용의 다이제스트(해시값)가 달라졌음을 뜻하는 문자(①)와, 권한이 달라졌음을 뜻하는 문자(②)를 쓰시오.",
   "code": "# rpm -V procps-ng\nSM5....T.    /usr/bin/ps",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "5"
    ],
    [
     "M"
    ]
   ],
   "explanation": "5는 다이제스트(예전에는 MD5)가, M은 권한이나 파일 종류(Mode)가 달라졌다는 뜻이다. S는 크기, T는 수정 시각이 달라졌다는 표시이다. 시스템 명령의 해시값이 바뀌었다면 바꿔치기를 의심해야 한다.",
   "difficulty": 2
  },
  {
   "id": "ep3-u01-c02-q2",
   "conceptId": "ep3-u01-c02",
   "type": "short",
   "stem": "침해사고 대응 7단계이다. 빈칸 ①~③에 들어갈 단계의 이름을 쓰시오.",
   "code": "사고 전 준비 → 사고 탐지 → ( ① ) → ( ② ) → 사고 조사 → 보고서 작성 → ( ③ )",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "초기 대응",
     "초기대응 단계",
     "초기 대응 단계"
    ],
    [
     "대응 전략 체계화",
     "대응전략 수립",
     "대응 전략 수립",
     "전략 체계화",
     "대응 전략 체계화 단계",
     "대응전략",
     "전략 수립"
    ],
    [
     "해결",
     "복구 및 해결",
     "해결 단계",
     "복구 및 해결 단계"
    ]
   ],
   "explanation": "탐지한 다음에는 초기 조사와 대응팀 소집을 하는 초기 대응, 최적의 전략을 정하고 승인을 받는 대응 전략 체계화가 이어진다. 조사와 보고서 작성이 끝나면 재발 방지를 위해 정책과 기술을 고치는 해결 단계로 마무리한다.",
   "difficulty": 2
  },
  {
   "id": "ep3-u01-c02-q3",
   "conceptId": "ep3-u01-c02",
   "type": "mc",
   "stem": "RFC 3227의 휘발성 순서에 따라 증거를 수집할 때 알맞은 순서는?",
   "choices": [
    "디스크 → 임시 파일 시스템 → 메모리·프로세스 목록 → 레지스터·캐시",
    "메모리·프로세스 목록 → 디스크 → 레지스터·캐시 → 임시 파일 시스템",
    "레지스터·캐시 → 메모리·프로세스 목록 → 임시 파일 시스템 → 디스크",
    "보관 매체 → 디스크 → 메모리·프로세스 목록 → 임시 파일 시스템"
   ],
   "answer": 2,
   "explanation": "사라지기 쉬운 것부터 수집해야 하므로 레지스터·캐시, 메모리·프로세스 목록, 임시 파일 시스템, 디스크 순서이다. 전원을 끄거나 시간이 지나면 메모리의 정보는 사라지지만 디스크는 남는다.",
   "difficulty": 1
  },
  {
   "id": "ep3-u01-c02-q4",
   "conceptId": "ep3-u01-c02",
   "type": "short",
   "stem": "웹셸이 올라왔는지 확인하려고, 웹 폴더에서 내용이 수정된 지 2일이 안 된 PHP 파일을 찾는다. 빈칸에 들어갈 find 옵션을 쓰시오. (빼기 기호까지 쓸 것)",
   "code": "find /var/www/html -name \"*.php\" (    ) -2 -exec ls -l {} \\;",
   "labels": [
    "답"
   ],
   "answers": [
    [
     "-mtime"
    ]
   ],
   "explanation": "-mtime은 파일 내용이 수정된 때를 일 단위로 비교하며, 값 앞의 빼기 기호는 그보다 최근이라는 뜻이다. -atime은 접근한 때, -ctime은 권한·소유자 같은 속성까지 포함해 상태가 바뀐 때를 비교한다.",
   "difficulty": 1
  },
  {
   "id": "ep3-u01-c02-q5",
   "conceptId": "ep3-u01-c02",
   "type": "mc",
   "stem": "직원 PC에서 문서의 확장자가 차례로 바뀌고 금전을 요구하는 안내문이 떴다. 가장 먼저 해야 할 조치는?",
   "choices": [
    "백업 서버를 연결해 바로 문서를 복원한다",
    "PC를 네트워크와 외장 저장장치에서 분리해 확산을 막는다",
    "바뀐 확장자를 원래대로 고쳐 문서가 열리는지 확인한다",
    "안내문과 암호화된 파일을 모두 지우고 업무를 계속한다"
   ],
   "answer": 1,
   "explanation": "랜섬웨어는 공유 폴더와 외장 저장장치로 번지므로 먼저 분리해 확산을 막아야 한다. 감염된 상태에서 백업을 연결하면 백업까지 암호화될 수 있다. 확장자를 바꿔도 내용은 복구되지 않으며, 안내문과 파일은 분석과 복구에 쓰일 증거이므로 보존한다.",
   "difficulty": 1
  },
  {
   "id": "ep3-u01-c02-q6",
   "conceptId": "ep3-u01-c02",
   "type": "short",
   "stem": "디지털 증거를 수집한 때부터 이동, 보관, 분석, 법정 제출까지 담당자와 과정이 끊김 없이 기록되고 추적되어야 한다는 포렌식 원칙의 이름을 쓰시오.",
   "labels": [
    "답"
   ],
   "answers": [
    [
     "연계 보관성",
     "연계보관성의 원칙",
     "연계 보관성의 원칙",
     "연계보관성 원칙",
     "Chain of Custody",
     "CoC",
     "절차 연속성",
     "절차연속성의 원칙",
     "절차 연속성의 원칙",
     "절차 연속성 원칙",
     "연속성",
     "보관의 연속성",
     "관리 연속성",
     "관리의 연속성",
     "연계 보관성(Chain of Custody)",
     "연계보관의 원칙",
     "연계 보관",
     "보관 연속성",
     "연계 보관성의 원칙(Chain of Custody)"
    ]
   ],
   "explanation": "증거를 다룬 사람과 과정을 끊김 없이 기록하는 원칙은 연계 보관성(Chain of Custody)이다. 무결성은 증거가 바뀌지 않았음을 해시값 등으로 증명하는 원칙이므로 구분한다.",
   "difficulty": 2
  },
  {
   "id": "ep4-u01-c01-q1",
   "conceptId": "ep4-u01-c01",
   "type": "short",
   "stem": "자산 가치가 2억 원인 서버실에서 화재가 나면 자산의 30%가 손실되고, 화재는 2년에 한 번 일어날 것으로 본다. 단일 예상 손실액 SLE(①)와 연간 예상 손실액 ALE(②)를 만 원 단위의 숫자로 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "6000",
     "6,000",
     "6000만원",
     "6,000만원",
     "6천만원",
     "6000만",
     "6천만",
     "60000000원",
     "60,000,000원"
    ],
    [
     "3000",
     "3,000",
     "3000만원",
     "3,000만원",
     "3천만원",
     "3000만",
     "3천만",
     "30000000원",
     "30,000,000원"
    ]
   ],
   "explanation": "SLE는 20,000만 원 × 0.3 = 6,000만 원이다. 2년에 한 번이면 연간 발생률은 0.5이므로 ALE는 6,000만 원 × 0.5 = 3,000만 원이다.",
   "difficulty": 2
  },
  {
   "id": "ep4-u01-c01-q2",
   "conceptId": "ep4-u01-c01",
   "type": "short",
   "stem": "개인정보를 다루는 핵심 시스템은 자산·위협·취약점을 단계별로 상세히 분석하고, 나머지 시스템은 표준 체크리스트로 점검하기로 했다. 이 위험분석 접근법의 이름을 쓰시오.",
   "labels": [
    "답"
   ],
   "answers": [
    [
     "복합 접근법",
     "복합",
     "복합적 접근법",
     "복합 접근방법",
     "복합 위험분석",
     "복합적 접근방법",
     "Combined Approach",
     "혼합 접근법",
     "통합 접근법",
     "하이브리드 접근법",
     "복합접근"
    ]
   ],
   "explanation": "고위험 영역에는 상세 위험분석을, 나머지에는 기준선 접근법을 쓰는 방식은 복합 접근법이다. 비용을 효율적으로 쓸 수 있지만 고위험 영역을 잘못 고르면 자원이 낭비된다.",
   "difficulty": 1
  },
  {
   "id": "ep4-u01-c01-q3",
   "conceptId": "ep4-u01-c01",
   "type": "short",
   "stem": "위험도는 중요도 + 위협 + 취약성으로 구하고, 수용 가능한 위험 수준(DoA)은 7로 정했다. 위험도가 DoA를 넘어 대책을 세워야 하는 자산은 몇 개인지(①), 그 가운데 가장 높은 위험도는 얼마인지(②) 숫자로 쓰시오.",
   "code": "자산        중요도  위협  취약성\n고객 DB        3      3      3\n웹 서버        2      3      2\n업무용 PC      1      2      2\n메일 서버      3      2      3",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "2",
     "2개"
    ],
    [
     "9",
     "9점"
    ]
   ],
   "explanation": "위험도는 고객 DB 9, 웹 서버 7, 업무용 PC 5, 메일 서버 8이다. 7을 넘는 것은 고객 DB와 메일 서버 2개이다. 웹 서버는 7로 DoA와 같아 넘지 않으므로 수용할 수 있는 범위이다.",
   "difficulty": 2
  },
  {
   "id": "ep4-u01-c01-q4",
   "conceptId": "ep4-u01-c01",
   "type": "mc",
   "stem": "위험 처리 전략과 사례를 알맞게 연결한 것은?",
   "choices": [
    "회피 - 침입 차단 시스템을 설치해 침입 가능성을 낮춘다",
    "수용 - 사이버 보험에 가입해 손실을 보험사와 나눈다",
    "전가 - 꼭 필요하지 않은 주민등록번호 수집을 그만둔다",
    "감소 - 서버에 보안 패치를 적용해 취약점을 없앤다"
   ],
   "answer": 3,
   "explanation": "패치로 취약점을 없애 사고 가능성을 낮추는 것은 감소이다. 침입 차단 시스템 설치도 감소이고, 보험 가입은 전가, 위험이 생기는 수집 자체를 그만두는 것은 회피이다. 수용은 대책 없이 위험을 받아들이는 것이다.",
   "difficulty": 1
  },
  {
   "id": "ep4-u01-c01-q5",
   "conceptId": "ep4-u01-c01",
   "type": "mc",
   "stem": "현재 ALE가 4,000만 원인 위험에 대해 네 가지 대책을 비교했다. 연간 가치가 가장 큰 대책은?",
   "code": "대책     도입 후 ALE    연간 비용   (만 원)\n가         1,000         1,200\n나           500         2,000\n다         2,000           500\n라           200         2,500",
   "choices": [
    "대책 가",
    "대책 나",
    "대책 다",
    "대책 라"
   ],
   "answer": 0,
   "explanation": "대책의 연간 가치는 도입 전 ALE − 도입 후 ALE − 연간 비용이다. 가는 4,000 − 1,000 − 1,200 = 1,800만 원, 나는 1,500만 원, 다는 1,500만 원, 라는 1,300만 원이다. ALE를 가장 많이 줄이는 대책이 항상 가장 유리한 것은 아니다.",
   "difficulty": 2
  },
  {
   "id": "ep4-u01-c01-q6",
   "conceptId": "ep4-u01-c01",
   "type": "short",
   "stem": "위험관리 용어를 쓰시오. ① 조직이 감당하기로 정하고 경영진의 승인을 받은 위험의 기준 ② 보호대책을 적용한 뒤에도 남아 있는 위험",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "수용 가능한 위험 수준",
     "DoA",
     "수용 가능 위험 수준",
     "수용가능한 위험수준(DoA)",
     "수용 가능한 위험",
     "허용 가능한 위험 수준",
     "허용 가능 위험 수준",
     "허용 위험 수준",
     "위험 수용 수준",
     "목표 위험 수준",
     "수용 가능 위험수준(DoA)",
     "Degree of Assurance",
     "수용 위험 수준",
     "위험 수용 기준",
     "DoA(Degree of Assurance)",
     "수용 가능한 위험 수준(DoA, Degree of Assurance)",
     "수용 가능 위험수준(DoA, Degree of Assurance)",
     "수용 가능한 목표 위험 수준"
    ],
    [
     "잔여 위험",
     "잔류 위험",
     "Residual Risk",
     "잔존 위험",
     "잔여 위험(Residual Risk)",
     "잔여 리스크"
    ]
   ],
   "explanation": "위험을 완전히 없앨 수는 없으므로 수용 가능한 위험 수준(DoA)을 정하고 그보다 큰 위험에 대책을 세운다. 대책을 적용한 뒤 남는 것이 잔여 위험이며, 이것이 DoA 이하인지 다시 확인한다.",
   "difficulty": 1
  },
  {
   "id": "ep4-u01-c02-q1",
   "conceptId": "ep4-u01-c02",
   "type": "short",
   "stem": "ISMS-P 인증기준의 영역별 항목 수를 숫자로 쓰시오. ① 관리체계 수립 및 운영 ② 보호대책 요구사항 ③ 개인정보 처리 단계별 요구사항",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "16",
     "16개"
    ],
    [
     "64",
     "64개"
    ],
    [
     "21",
     "21개"
    ]
   ],
   "explanation": "세 영역은 16개, 64개, 21개로 모두 101개이다. ISMS 인증만 받으면 개인정보 처리 단계별 요구사항을 뺀 80개를 심사한다.",
   "difficulty": 2
  },
  {
   "id": "ep4-u01-c02-q2",
   "conceptId": "ep4-u01-c02",
   "type": "short",
   "stem": "ISMS-P '관리체계 수립 및 운영' 영역의 네 분야를 순서대로 적었다. 빈칸 ①, ②를 쓰시오.",
   "code": "관리체계 기반 마련 → ( ① ) → ( ② ) → 관리체계 점검 및 개선",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "위험 관리",
     "위험관리 단계"
    ],
    [
     "관리체계 운영",
     "운영",
     "관리체계의 운영"
    ]
   ],
   "explanation": "기반을 마련한 뒤 자산을 식별하고 위험을 평가하는 위험 관리, 선정한 대책을 구현·공유하고 현황을 관리하는 관리체계 운영, 마지막으로 점검 및 개선이 이어진다.",
   "difficulty": 2
  },
  {
   "id": "ep4-u01-c02-q3",
   "conceptId": "ep4-u01-c02",
   "type": "mc",
   "stem": "개인정보 보호법 제15조에 따라 개인정보의 수집·이용 동의를 받을 때 정보주체에게 알려야 하는 사항이 아닌 것은?",
   "choices": [
    "개인정보의 수집·이용 목적",
    "개인정보의 보유 및 이용 기간",
    "개인정보를 제공받는 자",
    "동의를 거부할 권리가 있다는 사실"
   ],
   "answer": 2,
   "explanation": "제공받는 자는 제17조에 따라 제3자 제공 동의를 받을 때 알리는 사항이다. 수집·이용 동의에서는 목적, 항목, 보유 및 이용 기간, 거부할 권리와 불이익의 내용을 알린다.",
   "difficulty": 1
  },
  {
   "id": "ep4-u01-c02-q4",
   "conceptId": "ep4-u01-c02",
   "type": "short",
   "stem": "2027년 1월 1일 시행 법령 기준으로 빈칸에 들어갈 숫자를 쓰시오. 개인정보처리자는 ( ① )명 이상의 개인정보가 유출된 것을 알게 되면 ( ② )시간 이내에 개인정보 보호위원회나 한국인터넷진흥원에 신고해야 한다. 정보통신서비스 제공자는 침해사고 발생을 알게 된 때부터 ( ③ )시간 이내에 과학기술정보통신부장관이나 한국인터넷진흥원에 신고해야 한다.",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "1000",
     "1,000",
     "1천",
     "천",
     "1000명",
     "1,000명",
     "1천명",
     "천명"
    ],
    [
     "72",
     "72시간"
    ],
    [
     "24",
     "24시간"
    ]
   ],
   "explanation": "개인정보 유출은 1천 명 이상이면 72시간 이내에 신고한다(개인정보 보호법 시행령 제40조). 민감정보·고유식별정보의 유출이나 외부의 불법적인 접근에 의한 유출은 인원과 관계없이 신고한다. 침해사고는 24시간 이내에 신고한다(정보통신망법 제48조의3).",
   "difficulty": 2
  },
  {
   "id": "ep4-u01-c02-q5",
   "conceptId": "ep4-u01-c02",
   "type": "short",
   "stem": "개인정보 보호법 제25조에 따라 고정형 영상정보처리기기 안내판에 적어야 하는 사항이다. 빈칸 ①, ②를 쓰시오.",
   "code": "- 설치 목적 및 장소\n- 촬영 범위 및 ( ① )\n- 관리책임자의 ( ② )",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "시간",
     "촬영 시간",
     "촬영시간대"
    ],
    [
     "연락처"
    ]
   ],
   "explanation": "안내판에는 설치 목적 및 장소, 촬영 범위 및 시간, 관리책임자의 연락처를 적는다. 정보주체가 쉽게 알아볼 수 있는 곳에 설치해야 한다.",
   "difficulty": 1
  },
  {
   "id": "ep4-u01-c02-q6",
   "conceptId": "ep4-u01-c02",
   "type": "mc",
   "stem": "정보통신기반 보호법령에 따른 주요정보통신기반시설의 취약점 분석·평가 시기로 옳은 것은? (승인을 받은 연장이나 중대한 변화가 있는 경우는 제외)",
   "choices": [
    "지정 후 3개월 이내에 처음 실시하고, 그 뒤 2년마다 실시한다",
    "지정 후 6개월 이내에 처음 실시하고, 그 뒤 매년 실시한다",
    "지정 후 1년 이내에 처음 실시하고, 그 뒤 매년 실시한다",
    "지정 후 6개월 이내에 처음 실시하고, 그 뒤 3년마다 실시한다"
   ],
   "answer": 1,
   "explanation": "시행령 제17조는 지정 후 6개월 이내에 처음 분석·평가를 하고 그 뒤 매년 실시하도록 정한다. 특별한 사유가 있으면 관할 중앙행정기관의 장의 승인을 얻어 9개월 이내에 할 수 있다. 3년은 ISMS-P 인증의 유효기간이다.",
   "difficulty": 2
  },
  {
   "id": "ep4-u02-c01-q1",
   "conceptId": "ep4-u02-c01",
   "type": "short",
   "stem": "2024년 8월 NIST가 발표한 양자내성암호 표준의 이름을 쓰시오. ① FIPS 203, 격자 기반 키 캡슐화 ② FIPS 204, 격자 기반 전자서명 ③ FIPS 205, 해시 기반 전자서명",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "ML-KEM",
     "MLKEM",
     "ML KEM"
    ],
    [
     "ML-DSA",
     "MLDSA",
     "ML DSA"
    ],
    [
     "SLH-DSA",
     "SLHDSA",
     "SLH DSA"
    ]
   ],
   "explanation": "FIPS 203은 CRYSTALS-Kyber를 바탕으로 한 ML-KEM, FIPS 204는 CRYSTALS-Dilithium을 바탕으로 한 ML-DSA, FIPS 205는 SPHINCS+를 바탕으로 한 SLH-DSA이다. 이름 끝의 KEM은 키 캡슐화, DSA는 전자서명을 뜻한다.",
   "difficulty": 2
  },
  {
   "id": "ep4-u02-c01-q2",
   "conceptId": "ep4-u02-c01",
   "type": "short",
   "stem": "병원이 환자 데이터를 암호화해 클라우드에 맡겼다. 클라우드는 암호를 풀지 않은 채 평균을 계산하고, 병원이 그 결과를 복호화하자 평문으로 계산한 값과 같았다. 이때 쓴 암호 기술의 이름을 쓰시오.",
   "labels": [
    "답"
   ],
   "answers": [
    [
     "동형암호",
     "동형 암호화",
     "동형암호 기술",
     "Homomorphic Encryption",
     "HE",
     "완전동형암호",
     "FHE",
     "Fully Homomorphic Encryption",
     "동형암호(Homomorphic Encryption)",
     "동형암호(HE)"
    ]
   ],
   "explanation": "암호문 상태에서 연산할 수 있는 암호는 동형암호이다. 클라우드에 비밀키나 평문을 넘기지 않고도 통계 분석을 맡길 수 있다. 계산이 느리고 암호문이 커지는 것이 단점이다.",
   "difficulty": 1
  },
  {
   "id": "ep4-u02-c01-q3",
   "conceptId": "ep4-u02-c01",
   "type": "mc",
   "stem": "국내 KpqC 공모전에서 2025년에 최종 선정된 알고리즘 가운데 전자서명용끼리 묶은 것은?",
   "choices": [
    "HAETAE, AIMer",
    "NTRU+, SMAUG-T",
    "HAETAE, NTRU+",
    "SMAUG-T, AIMer"
   ],
   "answer": 0,
   "explanation": "전자서명용은 HAETAE와 AIMer, 키 캡슐화용은 NTRU+와 SMAUG-T이다. 나머지 묶음은 키 캡슐화용이거나 두 용도를 섞은 것이다.",
   "difficulty": 2
  },
  {
   "id": "ep4-u02-c01-q4",
   "conceptId": "ep4-u02-c01",
   "type": "short",
   "stem": "국산 블록암호의 이름을 영문으로 쓰시오. ① RFID 같은 저전력 환경을 위해 만든 64비트 블록암호 ② 덧셈·회전·XOR(ARX) 구조로 소프트웨어에서 빠르게 동작하는 128비트 블록암호",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "HIGHT",
     "HIGHT(HIGh security and light weigHT)",
     "하이트"
    ],
    [
     "LEA",
     "LEA(Lightweight Encryption Algorithm)",
     "Lightweight Encryption Algorithm",
     "레아"
    ]
   ],
   "explanation": "HIGHT는 RFID처럼 저전력·경량화가 필요한 환경을 위해 만든 64비트 블록암호이다. LEA는 128비트 블록에 128·192·256비트 키를 쓰며 ARX 연산만으로 구성해 소프트웨어 구현이 빠르다.",
   "difficulty": 2
  },
  {
   "id": "ep4-u02-c01-q5",
   "conceptId": "ep4-u02-c01",
   "type": "mc",
   "stem": "양자컴퓨터 위협과 양자내성암호 전환에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "쇼어 알고리즘은 RSA와 ECC의 바탕이 되는 수학 문제를 빠르게 푼다",
    "그로버 알고리즘에 대비해 대칭키 암호는 키 길이를 늘린다",
    "양자컴퓨터가 실제로 쓰이기 전에는 암호문을 수집당해도 위험이 없으므로 전환을 미뤄도 된다",
    "기존 암호와 양자내성암호를 함께 쓰는 하이브리드 방식으로 단계적으로 전환할 수 있다"
   ],
   "answer": 2,
   "explanation": "공격자가 지금 암호문을 모아 두었다가 나중에 양자컴퓨터로 풀 수 있으므로(지금 수집, 나중에 해독) 오래 지켜야 할 정보는 미리 전환해야 한다. 쇼어 알고리즘은 공개키 암호를, 그로버 알고리즘은 대칭키의 전수 조사를 위협한다.",
   "difficulty": 1
  }
 ]
}
);
