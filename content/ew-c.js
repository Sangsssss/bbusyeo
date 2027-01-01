window.BB_CONTENT.push(
{
 "file": "ew-c",
 "concepts": [
  {
   "id": "ew2-u03-c03",
   "summary": "포트 스캐닝은 대상 시스템에 여러 종류의 패킷을 보내고 돌아오는 응답으로 어떤 포트가 열려 있는지 알아내는 기법이다. 스캔별로 열린 포트와 닫힌 포트의 응답이 어떻게 다른지가 가장 자주 나온다.",
   "body": "## 포트 스캐닝이란\n\n포트 스캐닝(Port Scanning)은 대상의 포트에 패킷을 보내 보고 **응답의 차이**로 열린 포트와 동작 중인 서비스를 알아내는 정보 수집 단계의 행위이다. 관리자는 불필요한 서비스를 찾는 점검에 쓰고, 공격자는 침투할 곳을 고르는 데 쓴다.\n\n판단의 바탕은 TCP의 기본 동작이다.\n\n- 열린 포트는 SYN을 받으면 **SYN+ACK**로 답한다.\n- 닫힌 포트는 RST가 아닌 TCP 패킷을 받으면 **RST**로 답한다.\n- SYN·ACK·RST가 모두 꺼진 이상한 패킷이 오면, 열린 포트는 조용히 버리고 닫힌 포트는 RST로 답한다.\n\n## 스캔별 응답 비교\n\n| 스캔 | 보내는 패킷 | 열린 포트 | 닫힌 포트 |\n|---|---|---|---|\n| TCP Connect | SYN 후 연결을 끝까지 맺음 | SYN+ACK (연결 완료) | RST+ACK |\n| SYN (반개방, Half-open) | SYN만 | SYN+ACK를 받으면 RST를 보내 중단 | RST+ACK |\n| FIN | FIN | 응답 없음 | RST |\n| NULL | 플래그 모두 0 | 응답 없음 | RST |\n| Xmas | FIN+PSH+URG | 응답 없음 | RST |\n| ACK | ACK | RST | RST |\n| UDP | UDP 패킷 | 응답 없음 또는 UDP 응답 | ICMP Port Unreachable (타입 3, 코드 3) |\n\n- **ACK 스캔**은 열린 포트를 찾지 못한다. 열렸든 닫혔든 RST가 오기 때문이다. RST가 오면 패킷이 도달한 것이고 응답이 없으면 방화벽이 걸러낸 것이므로, **방화벽의 필터링 여부**를 알아내는 데 쓴다.\n- **FIN·NULL·Xmas·UDP 스캔**에서 응답이 없으면 열린 것인지 방화벽이 버린 것인지 구분되지 않는다.\n- Windows처럼 포트 상태와 관계없이 RST를 보내는 시스템에서는 FIN·NULL·Xmas 스캔 결과가 모두 닫힌 것으로 나온다.\n- SYN 스캔에서 아무 응답이 없으면 방화벽 등이 **필터링(filtered)** 한 것으로 본다.\n\n## 스텔스 스캔\n\n**스텔스 스캔(Stealth Scan)** 은 3-way 핸드셰이크를 완료하지 않아 대상 시스템의 접속 로그에 잘 남지 않는 스캔이다. SYN 스캔과 FIN·NULL·Xmas 스캔이 해당한다. 반대로 TCP Connect 스캔은 연결을 실제로 맺으므로 서비스 로그에 남기 쉽다. 다만 로그에 안 남는다는 뜻일 뿐, 네트워크를 지켜보는 IDS에는 탐지될 수 있다.\n\n## 스캔 다음에 이어지는 정보 수집\n\n- **배너 수집(Banner Grabbing)**: 서비스에 접속했을 때 보여 주는 안내 문구에서 프로그램 이름과 버전을 알아낸다.\n- **취약점 스캐닝(Vulnerability Scanning)**: 알아낸 서비스와 버전을 알려진 취약점 목록과 대조한다.\n\n## 응답 읽기 예\n\n한 점검 PC가 세 포트에 SYN을 보냈다. 80번은 SYN+ACK, 23번은 RST+ACK, 445번은 재시도에도 응답이 없었다. 80번은 열림, 23번은 닫힘, 445번은 방화벽이 걸러낸 것으로 판단한다.\n\n## 탐지와 대응\n\n| 구분 | 내용 |\n|---|---|\n| 탐지 징후 | 한 출발지가 **짧은 시간에 많은 포트**로 접속 시도, 같은 포트로 여러 호스트에 접속 시도, RST 응답 급증 |\n| 비정상 플래그 | 플래그가 하나도 없음, FIN+PSH+URG, SYN+FIN 조합 |\n| 대응 | 불필요한 서비스 중지와 포트 정리, 방화벽 기본 차단, IDS·IPS 임계치 규칙, 배너에서 버전 정보 제거 |\n\n> 암기 팁: SYN이 들어간 스캔은 '열리면 SYN+ACK', FIN·NULL·Xmas는 '열리면 침묵, 닫히면 RST', UDP는 '닫히면 ICMP'.",
   "keyPoints": [
    "SYN 스캔은 열린 포트에서 SYN+ACK, 닫힌 포트에서 RST+ACK를 받으며, 연결을 완료하지 않아 반개방 스캔이라고 한다.",
    "FIN·NULL·Xmas 스캔은 열린 포트에서 응답이 없고 닫힌 포트에서 RST가 온다.",
    "Xmas 스캔은 FIN, PSH, URG 플래그를 켜고, NULL 스캔은 모든 플래그를 끈다.",
    "UDP 스캔에서 닫힌 포트는 ICMP Port Unreachable(타입 3, 코드 3)로 응답한다.",
    "ACK 스캔은 포트의 열림 여부가 아니라 방화벽의 필터링 여부를 알아내는 데 쓴다.",
    "스캔은 한 출발지가 짧은 시간에 많은 포트로 접속을 시도하는 모습으로 탐지한다."
   ],
   "sources": [
    {
     "title": "Nmap Reference Guide - Port Scanning Techniques",
     "url": "https://nmap.org/book/man-port-scanning-techniques.html"
    },
    {
     "title": "RFC 9293 Transmission Control Protocol (TCP)",
     "url": "https://www.rfc-editor.org/rfc/rfc9293.txt"
    }
   ]
  },
  {
   "id": "ew2-u03-c04",
   "summary": "스푸핑은 출발지 주소나 응답을 위조해 다른 대상으로 위장하는 공격이다. ARP·IP·DNS·이메일·웹 스푸핑이 각각 무엇을 속이는지, 어떤 징후가 남는지, 대응 기술이 무엇인지를 짝지을 수 있어야 한다.",
   "body": "## 한눈에 비교\n\n| 종류 | 속이는 정보 | 악용하는 약점 | 대표 대응 |\n|---|---|---|---|\n| ARP 스푸핑 | IP 주소에 대응하는 MAC 주소 | ARP에 인증이 없고, 받은 응답을 캐시에 저장함 | 정적 ARP, DAI |\n| IP 스푸핑 | 패킷의 출발지 IP 주소 | IP가 출발지를 검증하지 않음 | 입출구 필터링, uRPF |\n| DNS 스푸핑 | 도메인 이름에 대응하는 IP 주소 | 먼저 도착한, 조건이 맞는 응답을 믿음 | DNSSEC, 질의 ID·출발지 포트 무작위화 |\n| 이메일 스푸핑 | 보낸 사람 주소 | SMTP가 발신자를 검증하지 않음 | SPF·DKIM·DMARC |\n| 웹 스푸핑 | 웹사이트의 모습과 주소 | 사용자가 주소를 확인하지 않음 | 주소·인증서 확인, HTTPS |\n\n## ARP 스푸핑\n\n같은 LAN에서 위조한 ARP 응답을 보내 피해자의 **ARP 캐시**에 '게이트웨이 IP = 공격자 MAC'이 저장되게 한다. 그러면 외부로 나가는 패킷이 공격자를 거치므로 도청과 변조가 가능하다. ARP는 라우터를 넘지 않으므로 같은 네트워크 안에서만 성립한다.\n\n피해 PC의 ARP 표 예:\n\n```\n인터넷 주소     물리적 주소          유형\n192.0.2.1     00-00-5e-00-53-66   동적   (게이트웨이)\n192.0.2.20    00-00-5e-00-53-20   동적\n192.0.2.66    00-00-5e-00-53-66   동적\n```\n\n서로 다른 IP인 게이트웨이와 192.0.2.66이 **같은 MAC 주소**를 갖는다. 192.0.2.66이 게이트웨이로 위장한 것으로 의심한다. 요청이 없었는데 ARP 응답이 계속 들어오는 것도 징후이다.\n\n대응은 다음과 같다.\n\n- 게이트웨이처럼 중요한 주소를 **정적(static) ARP 항목**으로 등록한다.\n- 스위치에서 **DAI(Dynamic ARP Inspection, 동적 ARP 검사)** 를 켠다. DHCP 스누핑이 만든 IP-MAC 대응표와 ARP 패킷을 비교해 맞지 않으면 버린다.\n- IP-MAC 대응의 변화를 감시하고, 통신 내용을 암호화한다.\n\n## IP 스푸핑\n\n출발지 IP를 위조한다. 비밀번호 없이 IP 주소만 보고 접속을 허용하는 **신뢰 관계**(rlogin·rsh의 hosts.equiv, .rhosts)를 악용하거나, DoS 공격에서 출발지를 숨기는 데 쓴다.\n\n| 대응 | 내용 |\n|---|---|\n| 입구 필터링(Ingress) | 외부에서 들어오는 패킷의 출발지가 **내부망 주소**이면 차단 |\n| 출구 필터링(Egress) | 내부에서 나가는 패킷의 출발지가 **내부망 주소가 아니면** 차단 |\n| uRPF (Unicast Reverse Path Forwarding) | 라우팅 표로 **출발지 주소**를 거꾸로 확인. 엄격(strict) 모드는 그 출발지로 가는 최적 경로의 인터페이스로 들어온 패킷만 통과시킴 |\n| 신뢰 관계 제거 | IP 기반 인증 대신 SSH 같은 암호 인증 사용 |\n\n가는 길과 오는 길이 다른 비대칭 경로에서는 엄격 모드가 정상 패킷을 버릴 수 있어, 경로가 있는지만 보는 느슨한(loose) 모드를 쓴다.\n\n## DNS 스푸핑과 캐시 포이즈닝\n\n- **DNS 스푸핑**: 사용자의 DNS 질의에 정상 서버보다 먼저 위조 응답을 보내 가짜 사이트로 유도한다.\n- **DNS 캐시 포이즈닝(Cache Poisoning)**: DNS 서버(리졸버)의 **캐시**에 위조 정보를 저장시킨다. 그 서버를 쓰는 모든 사용자가 유효 시간(TTL) 동안 피해를 본다.\n\n대응은 질의 ID와 출발지 포트를 예측할 수 없게 무작위로 만들고, 재귀 질의를 내부 사용자에게만 허용하며, 응답에 서명해 위조를 검출하는 **DNSSEC**을 적용하는 것이다.\n\n## 이메일·웹 스푸핑\n\n- 이메일 스푸핑은 보낸 사람 주소를 위조한다. 메일 헤더의 Received 경로를 확인하고, 수신 서버에서 SPF·DKIM·DMARC로 검증한다.\n- 웹 스푸핑은 실제와 비슷한 가짜 사이트로 입력 정보를 빼낸다. 주소창의 도메인과 인증서를 확인한다.\n\n> 암기 팁: 입구는 '안쪽 주소로 들어오면 가짜', 출구는 '바깥 주소로 나가면 가짜'.",
   "keyPoints": [
    "ARP 스푸핑은 ARP 표에서 서로 다른 IP 주소가 같은 MAC 주소를 갖는 모습으로 의심할 수 있다.",
    "ARP 스푸핑 대응은 정적 ARP 등록과, DHCP 스누핑 정보로 ARP 패킷을 검증하는 DAI이다.",
    "입구 필터링은 내부 주소를 출발지로 달고 들어오는 패킷을, 출구 필터링은 내부 주소가 아닌 출발지로 나가는 패킷을 막는다.",
    "uRPF는 라우팅 표로 출발지 주소를 역방향으로 확인해 위조 패킷을 버린다.",
    "DNS 캐시 포이즈닝은 리졸버의 캐시를 오염시키므로 그 서버를 쓰는 모든 사용자가 영향을 받는다."
   ],
   "sources": [
    {
     "title": "RFC 3704 Ingress Filtering for Multihomed Networks (BCP 84)",
     "url": "https://www.rfc-editor.org/rfc/rfc3704.txt"
    },
    {
     "title": "RFC 5452 Measures for Making DNS More Resilient against Forged Answers",
     "url": "https://www.rfc-editor.org/rfc/rfc5452.txt"
    },
    {
     "title": "Juniper - Understanding and Using Dynamic ARP Inspection (DAI)",
     "url": "https://www.juniper.net/documentation/us/en/software/junos/security-services/topics/topic-map/understanding-and-using-dai.html"
    }
   ]
  },
  {
   "id": "ew2-u03-c05",
   "summary": "스니핑은 네트워크를 지나는 패킷을 엿보는 수동적 공격이고, 세션 하이재킹은 이미 인증된 연결을 가로채는 공격이다. 스위치 환경에서 스니핑이 가능해지는 기법, 스니퍼 탐지 방법, ACK 폭주가 생기는 이유가 핵심이다.",
   "body": "## 스니핑과 무차별 모드\n\n랜카드(NIC)는 평소에 목적지 MAC 주소가 자신이거나 브로드캐스트·멀티캐스트인 프레임만 받아들인다. **무차별 모드(Promiscuous Mode)** 로 바꾸면 목적지와 관계없이 도착한 모든 프레임을 받아들인다. 스니핑은 이 모드를 이용한다.\n\n| 환경 | 프레임 전달 | 스니핑 |\n|---|---|---|\n| 허브 | 받은 프레임을 모든 포트로 보냄 | 무차별 모드만으로 가능 |\n| 스위치 | MAC 주소 표를 보고 해당 포트로만 보냄 | 프레임이 오지 않으므로 아래 기법이 필요 |\n\n## 스위치 환경에서 쓰이는 기법\n\n| 기법 | 원리 | 대응 |\n|---|---|---|\n| 스위치 재밍 (MAC Flooding) | 출발지 MAC이 제각각인 프레임을 많이 보내 **MAC 주소 표를 가득 채움**. 표에 없는 목적지의 프레임은 모든 포트로 나가므로 허브처럼 동작 | 포트 보안(Port Security)으로 포트당 MAC 수 제한 |\n| ARP 리다이렉트 | 위조한 ARP 응답으로 자신의 MAC이 **게이트웨이의 MAC**인 것처럼 알림 | 정적 ARP, DAI |\n| ICMP 리다이렉트 | 더 좋은 경로를 알려 주는 **ICMP 타입 5** 메시지를 위조해 경로를 자신으로 바꿈 | 호스트가 ICMP 리다이렉트를 받아들이지 않게 설정 |\n| 포트 미러링 (SPAN) | 한 포트의 트래픽을 다른 포트로 복사하는 정상 관리 기능을 악용 | 스위치 관리 권한 통제 |\n\n## 스니퍼 탐지\n\n스니퍼는 듣기만 해서 찾기 어렵다. 무차별 모드에서만 나타나는 반응이나 부수 행동을 이용한다.\n\n| 방법 | 판단 기준 |\n|---|---|\n| ping 이용 | 의심 호스트의 IP와 **존재하지 않는 MAC 주소**로 ping을 보낸다. 정상이면 랜카드가 버리는데, 응답이 오면 무차별 모드이다 |\n| ARP 이용 | 브로드캐스트가 아닌 주소로 위조 ARP 요청을 보내 응답이 오는지 본다 |\n| DNS 이용 | 스니퍼가 수집한 IP의 이름을 알아내려고 하는 **역방향 DNS 조회**(Inverse DNS lookup)를 감시한다 |\n| 유인(Decoy) 이용 | 가짜 계정으로 평문 로그인을 흘려 두고, 그 계정으로 접속하는 자를 찾는다 |\n| ARP watch | IP-MAC 대응을 저장해 두고 바뀌면 알린다 |\n\n가장 확실한 예방은 엿봐도 내용을 알 수 없게 하는 **암호화**이다. Telnet·FTP·HTTP 대신 SSH·SFTP·HTTPS를 쓴다.\n\n## TCP 세션 하이재킹\n\n서버는 로그인할 때 한 번 인증하고, 그 뒤에는 IP·포트와 **순서번호(Sequence Number)** 가 맞으면 같은 사용자로 본다. 공격자가 순서번호를 알아내 중간에 자신의 데이터를 끼워 넣으면 인증을 거치지 않고 세션을 차지한다.\n\n이때 서버와 정상 클라이언트가 알고 있는 순서번호가 어긋난다. 이를 **비동기화 상태(Desynchronized State)** 라고 한다. TCP는 받을 범위를 벗어난 세그먼트가 오면 현재 기대하는 번호를 담은 ACK를 되돌려 보낸다. 양쪽이 서로의 번호를 받아들이지 못하고 ACK를 계속 주고받는 현상이 **ACK 폭주(ACK Storm)** 이다.\n\n| 구분 | 내용 |\n|---|---|\n| 탐지 징후 | 비동기화 상태, ACK 패킷 급증, 패킷 유실·재전송 증가, 예상하지 못한 접속 재설정(RST) |\n| 대응 | SSH·TLS·IPSec으로 통신 암호화, 중요 작업 전 재인증, ARP 스푸핑 대책과 포트 보안 |\n\n웹에서는 로그인 상태를 나타내는 **세션 쿠키**를 훔치는 방식이 쓰인다. 전 구간 HTTPS와 로그인 시 세션 ID 재발급으로 막는다.\n\n## 헷갈리는 것 구분\n\n- 스니핑은 엿보기만 하는 **수동적** 공격, 하이재킹은 연결에 끼어드는 **능동적** 공격이다.\n- 스위치 재밍은 **스위치의 MAC 주소 표**를, ARP 스푸핑은 **호스트의 ARP 캐시**를 노린다.\n\n> 암기 팁: 스니퍼 탐지는 'ping·ARP·DNS·유인·ARP watch' 다섯 가지.",
   "keyPoints": [
    "무차별 모드는 목적지 MAC 주소와 관계없이 도착한 모든 프레임을 받아들이는 랜카드 상태이다.",
    "스위치 재밍(MAC Flooding)은 MAC 주소 표를 가득 채워 스위치를 허브처럼 동작하게 만들며, 포트 보안으로 막는다.",
    "존재하지 않는 MAC 주소로 보낸 ping에 응답하는 호스트는 무차별 모드로 의심한다.",
    "역방향 DNS 조회를 많이 하는 호스트는 스니퍼로 의심할 수 있다.",
    "TCP 세션 하이재킹에서는 순서번호가 어긋나는 비동기화 상태가 되어 ACK 폭주가 나타날 수 있다.",
    "스니핑과 세션 하이재킹의 근본 대응은 SSH·TLS 같은 통신 암호화이다."
   ],
   "sources": [
    {
     "title": "Sniffing FAQ (Robert Graham) - 스니퍼 탐지 방법",
     "url": "https://cs.baylor.edu/~donahoo/tools/sniffer/sniffingFAQ.htm"
    },
    {
     "title": "RFC 9293 Transmission Control Protocol (TCP)",
     "url": "https://www.rfc-editor.org/rfc/rfc9293.txt"
    },
    {
     "title": "Wikipedia - MAC flooding",
     "url": "https://en.wikipedia.org/wiki/MAC_flooding"
    }
   ]
  },
  {
   "id": "ew2-u04-c01",
   "summary": "SSL/TLS는 TCP 위에서 응용 데이터를 암호화하고 서버를 인증하는 프로토콜이다. 하위 프로토콜의 역할, 핸드셰이크 순서, 암호 스위트 읽기, TLS 1.2와 1.3의 차이, 알려진 취약점이 두루 출제된다.",
   "body": "## SSL/TLS가 하는 일\n\nSSL(Secure Sockets Layer)을 표준화한 것이 TLS(Transport Layer Security)이다. 전송 계층(TCP)과 응용 계층 사이에서 **기밀성, 무결성, 상대 인증**을 제공한다. HTTPS는 HTTP를 TLS 위에서 주고받는 것이며 기본 포트는 443이다. SSL 2.0·3.0과 TLS 1.0·1.1은 사용이 금지되거나 폐기되어 지금은 TLS 1.2와 1.3을 쓴다.\n\n## 하위 프로토콜\n\n| 프로토콜 | 역할 |\n|---|---|\n| Handshake | 버전과 암호 스위트 협상, 인증서로 상대 인증, 키 교환 |\n| Change Cipher Spec | 이제부터 협상한 암호를 적용한다고 알림 |\n| Alert | 오류와 종료를 상대에게 알림 (경고·치명 수준) |\n| Record | 데이터를 나누고 **암호화·무결성 처리**를 해서 TCP로 넘김. 위의 세 프로토콜과 응용 데이터를 모두 실어 나름 |\n\n## TLS 1.2 핸드셰이크\n\n1. ClientHello: 지원 버전, 암호 스위트 목록, 클라이언트 난수\n2. ServerHello: 선택한 암호 스위트, 서버 난수\n3. Certificate, (필요하면) ServerKeyExchange·CertificateRequest, ServerHelloDone\n4. ClientKeyExchange: 사전 마스터 비밀(Pre-Master Secret)을 만들 재료를 보냄\n5. 클라이언트의 ChangeCipherSpec, Finished\n6. 서버의 ChangeCipherSpec, Finished → 이후 응용 데이터를 암호화해 전송\n\n키는 **사전 마스터 비밀 + 클라이언트 난수 + 서버 난수 → 마스터 비밀(48바이트) → 실제 암호화·인증 키** 순서로 만든다.\n\n## 암호 스위트 읽기\n\n```\nTLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256\n    키교환 인증     대칭암호·키길이·모드 해시\n```\n\n키 교환은 ECDHE, 서버 인증(서명)은 RSA, 데이터 암호화는 128비트 키의 AES-GCM, 키 생성에 쓰는 해시는 SHA-256이다. TLS 1.3의 이름은 `TLS_AES_128_GCM_SHA256`처럼 **대칭암호와 해시만** 적는다.\n\n## TLS 1.2와 1.3의 차이\n\n| 항목 | TLS 1.2 | TLS 1.3 |\n|---|---|---|\n| 첫 연결의 왕복 | 2번(2-RTT) | 1번(1-RTT), 재접속은 0-RTT 가능 |\n| 키 교환 | RSA 키 교환, DHE, ECDHE 등 | 고정 RSA·고정 DH **제거**, 인증서 기반 연결은 모두 전방향 안전성 제공 |\n| 대칭 암호 | CBC, RC4 등도 정의됨 | **AEAD**(GCM, CCM, ChaCha20-Poly1305)만 |\n| 핸드셰이크 암호화 | 인증서가 평문으로 보임 | ServerHello 다음 메시지부터 암호화 |\n\n0-RTT 데이터는 재전송 공격에 약하고 전방향 안전성이 없다.\n\n## 전방향 안전성(PFS)\n\n전방향 안전성(Perfect Forward Secrecy)은 **서버의 개인키가 나중에 유출되어도 과거에 저장된 통신을 풀 수 없는** 성질이다. 연결마다 임시(Ephemeral) 키를 만드는 **DHE·ECDHE**가 제공한다. RSA 키 교환은 사전 마스터 비밀을 서버 공개키로 암호화해 보내므로 개인키가 유출되면 과거 통신도 풀린다.\n\n## 알려진 취약점\n\n| 이름 | 원인 | 대응 |\n|---|---|---|\n| Heartbleed | OpenSSL의 **하트비트 확장** 구현에서 길이 검사를 빠뜨려 메모리 내용이 유출됨 (1.0.1~1.0.1f) | 1.0.1g 이상으로 갱신, 개인키·인증서 재발급 |\n| POODLE | **SSL 3.0**의 CBC 패딩 검증 약점 | SSL 3.0 사용 중지 |\n| DROWN | 같은 키를 쓰는 서버가 **SSL 2.0**을 지원하면 TLS 통신까지 복호화될 수 있음 | SSL 2.0 사용 중지 |\n| FREAK | 약한 수출용 **RSA** 키로 낮추게 함 | 수출용(EXPORT) 암호 제거 |\n| Logjam | 약한 수출용 **DHE** 키로 낮추게 함 | 수출용 암호 제거, 2048비트 이상 DH |\n\n## HSTS\n\nHSTS(HTTP Strict Transport Security)는 서버가 응답 헤더로 '이 사이트는 정해진 기간 동안 HTTPS로만 접속하라'고 브라우저에 알리는 기능이다. 공격자가 HTTPS를 HTTP로 낮추는 것을 막는다. 브라우저가 헤더를 받기 전인 **첫 접속**은 보호하지 못한다.\n\n```\nStrict-Transport-Security: max-age=31536000; includeSubDomains\n```\n\n> 암기 팁: POODLE은 SSL 3.0, DROWN은 SSL 2.0, Heartbleed는 프로토콜이 아니라 OpenSSL 구현의 결함.",
   "keyPoints": [
    "Handshake는 협상·인증·키 교환, Record는 데이터의 암호화와 무결성 처리, Alert는 오류 통지를 맡는다.",
    "TLS 1.2의 마스터 비밀은 사전 마스터 비밀과 클라이언트 난수, 서버 난수로 만든다.",
    "TLS 1.3은 고정 RSA 키 교환을 없애고 AEAD 암호만 쓰며, 첫 연결을 1-RTT로 맺는다.",
    "전방향 안전성은 개인키가 유출되어도 과거 통신을 지키는 성질이며 DHE·ECDHE가 제공한다.",
    "Heartbleed는 OpenSSL 하트비트 구현 결함, POODLE은 SSL 3.0, DROWN은 SSL 2.0의 약점이다.",
    "HSTS는 브라우저가 HTTPS로만 접속하게 하는 응답 헤더이며 첫 접속은 보호하지 못한다."
   ],
   "sources": [
    {
     "title": "RFC 9846 The Transport Layer Security (TLS) Protocol Version 1.3 (2026.7, RFC 8446 대체)",
     "url": "https://www.rfc-editor.org/rfc/rfc9846.txt"
    },
    {
     "title": "RFC 5246 The TLS Protocol Version 1.2",
     "url": "https://www.rfc-editor.org/rfc/rfc5246.txt"
    },
    {
     "title": "RFC 6797 HTTP Strict Transport Security (HSTS)",
     "url": "https://www.rfc-editor.org/rfc/rfc6797.txt"
    }
   ]
  },
  {
   "id": "ew2-u04-c02",
   "summary": "IPSec은 네트워크 계층에서 IP 패킷을 인증하고 암호화하는 프로토콜 모음이다. AH와 ESP의 보호 범위, 전송·터널 모드의 헤더 배치, SA·SPD의 역할, VPN 종류 비교가 핵심이다.",
   "body": "## VPN과 IPSec\n\nVPN(가상 사설망)은 공중망 위에 가상의 전용 통로(터널)를 만드는 기술이다. **IPSec**(IP Security)은 네트워크 계층(3계층)에서 IP 패킷 단위로 보호하므로 응용 프로그램을 고치지 않아도 된다.\n\n## AH와 ESP\n\n| 구분 | AH (Authentication Header) | ESP (Encapsulating Security Payload) |\n|---|---|---|\n| IP 프로토콜 번호 | 51 | 50 |\n| 기밀성(암호화) | **제공하지 않음** | 제공 |\n| 무결성·출처 인증 | 제공 | 제공(선택) |\n| 재전송 방지 | 제공(선택) | 제공(선택) |\n| 바깥 IP 헤더 보호 | **포함** (TTL처럼 전송 중 바뀌는 필드는 제외) | 포함하지 않음 |\n\nAH는 출발지 IP 주소까지 인증하므로 **NAT가 주소를 바꾸면 검증에 실패**한다. ESP가 NAT를 지날 때는 UDP 4500번으로 감싸는 NAT-T(NAT Traversal)를 쓴다.\n\n## 전송 모드와 터널 모드\n\n```\n전송 AH : [원래 IP][AH][TCP][데이터]\n터널 AH : [새 IP][AH][원래 IP][TCP][데이터]\n전송 ESP: [원래 IP][ESP][TCP][데이터][ESP 트레일러][ESP 인증]\n터널 ESP: [새 IP][ESP][원래 IP][TCP][데이터][ESP 트레일러][ESP 인증]\n```\n\n| 모드 | 보호 대상 | 주로 쓰는 구간 |\n|---|---|---|\n| 전송(Transport) | IP 페이로드(TCP·UDP와 데이터) | 호스트 ↔ 호스트 |\n| 터널(Tunnel) | 원래 IP 패킷 **전체** | 보안 게이트웨이 ↔ 게이트웨이 |\n\n- ESP의 암호화 범위는 ESP 헤더 다음부터 **ESP 트레일러까지**이고, 인증 범위는 **ESP 헤더부터 트레일러까지**이다.\n- 터널 모드 ESP에서는 원래 IP 헤더까지 암호화되므로 실제 통신하는 두 호스트의 주소가 숨겨진다.\n\n```fig AH는 바깥 IP 헤더까지 인증하고, ESP는 ESP 헤더 다음부터 트레일러까지 암호화한다\n<svg viewBox=\"0 0 400 432\">\n  <text x=\"8\" y=\"14\" class=\"t-l t-b\">전송 모드 AH</text>\n  <rect x=\"52\" y=\"28\" width=\"50\" height=\"38\" class=\"f-paper\"/>\n  <text x=\"77\" y=\"40\" class=\"t-sm\">원래</text>\n  <text x=\"77\" y=\"55\" class=\"t-sm\">IP</text>\n  <rect x=\"102\" y=\"28\" width=\"42\" height=\"38\" class=\"f-mark\"/>\n  <text x=\"123\" y=\"47\" class=\"t-sm\">AH</text>\n  <rect x=\"144\" y=\"28\" width=\"40\" height=\"38\" class=\"f-soft\"/>\n  <text x=\"164\" y=\"47\" class=\"t-sm\">TCP</text>\n  <rect x=\"184\" y=\"28\" width=\"80\" height=\"38\" class=\"f-soft\"/>\n  <text x=\"224\" y=\"47\" class=\"t-sm\">데이터</text>\n  <polyline points=\"52,74 52,80 127,80\" class=\"s-ok\"/>\n  <polyline points=\"189,80 264,80 264,74\" class=\"s-ok\"/>\n  <text x=\"158\" y=\"80\" class=\"t-sm t-b t-ok\">인증 범위</text>\n  <text x=\"8\" y=\"106\" class=\"t-l t-b\">터널 모드 AH</text>\n  <rect x=\"8\" y=\"120\" width=\"44\" height=\"38\" class=\"f-paper\"/>\n  <text x=\"30\" y=\"139\" class=\"t-sm\">새 IP</text>\n  <rect x=\"52\" y=\"120\" width=\"42\" height=\"38\" class=\"f-mark\"/>\n  <text x=\"73\" y=\"139\" class=\"t-sm\">AH</text>\n  <rect x=\"94\" y=\"120\" width=\"50\" height=\"38\" class=\"f-soft\"/>\n  <text x=\"119\" y=\"132\" class=\"t-sm\">원래</text>\n  <text x=\"119\" y=\"147\" class=\"t-sm\">IP</text>\n  <rect x=\"144\" y=\"120\" width=\"40\" height=\"38\" class=\"f-soft\"/>\n  <text x=\"164\" y=\"139\" class=\"t-sm\">TCP</text>\n  <rect x=\"184\" y=\"120\" width=\"80\" height=\"38\" class=\"f-soft\"/>\n  <text x=\"224\" y=\"139\" class=\"t-sm\">데이터</text>\n  <polyline points=\"8,166 8,172 105,172\" class=\"s-ok\"/>\n  <polyline points=\"167,172 264,172 264,166\" class=\"s-ok\"/>\n  <text x=\"136\" y=\"172\" class=\"t-sm t-b t-ok\">인증 범위</text>\n  <text x=\"8\" y=\"198\" class=\"t-l t-b\">전송 모드 ESP</text>\n  <rect x=\"52\" y=\"212\" width=\"50\" height=\"38\" class=\"f-paper\"/>\n  <text x=\"77\" y=\"224\" class=\"t-sm\">원래</text>\n  <text x=\"77\" y=\"239\" class=\"t-sm\">IP</text>\n  <rect x=\"102\" y=\"212\" width=\"42\" height=\"38\" class=\"f-mark\"/>\n  <text x=\"123\" y=\"231\" class=\"t-sm\">ESP</text>\n  <rect x=\"144\" y=\"212\" width=\"40\" height=\"38\" class=\"f-blue\"/>\n  <text x=\"164\" y=\"231\" class=\"t-sm\">TCP</text>\n  <rect x=\"184\" y=\"212\" width=\"80\" height=\"38\" class=\"f-blue\"/>\n  <text x=\"224\" y=\"231\" class=\"t-sm\">데이터</text>\n  <rect x=\"264\" y=\"212\" width=\"68\" height=\"38\" class=\"f-blue\"/>\n  <text x=\"298\" y=\"224\" class=\"t-sm\">ESP</text>\n  <text x=\"298\" y=\"239\" class=\"t-sm\">트레일러</text>\n  <rect x=\"332\" y=\"212\" width=\"60\" height=\"38\" class=\"f-paper\"/>\n  <text x=\"362\" y=\"224\" class=\"t-sm\">ESP</text>\n  <text x=\"362\" y=\"239\" class=\"t-sm\">인증</text>\n  <polyline points=\"144,258 144,264 201,264\" class=\"s-blue\"/>\n  <polyline points=\"275,264 332,264 332,258\" class=\"s-blue\"/>\n  <text x=\"238\" y=\"264\" class=\"t-sm t-b t-blue\">암호화 범위</text>\n  <polyline points=\"102,278 102,284 186,284\" class=\"s-ok\"/>\n  <polyline points=\"248,284 332,284 332,278\" class=\"s-ok\"/>\n  <text x=\"217\" y=\"284\" class=\"t-sm t-b t-ok\">인증 범위</text>\n  <text x=\"8\" y=\"310\" class=\"t-l t-b\">터널 모드 ESP</text>\n  <rect x=\"8\" y=\"324\" width=\"44\" height=\"38\" class=\"f-paper\"/>\n  <text x=\"30\" y=\"343\" class=\"t-sm\">새 IP</text>\n  <rect x=\"52\" y=\"324\" width=\"42\" height=\"38\" class=\"f-mark\"/>\n  <text x=\"73\" y=\"343\" class=\"t-sm\">ESP</text>\n  <rect x=\"94\" y=\"324\" width=\"50\" height=\"38\" class=\"f-blue\"/>\n  <text x=\"119\" y=\"336\" class=\"t-sm\">원래</text>\n  <text x=\"119\" y=\"351\" class=\"t-sm\">IP</text>\n  <rect x=\"144\" y=\"324\" width=\"40\" height=\"38\" class=\"f-blue\"/>\n  <text x=\"164\" y=\"343\" class=\"t-sm\">TCP</text>\n  <rect x=\"184\" y=\"324\" width=\"80\" height=\"38\" class=\"f-blue\"/>\n  <text x=\"224\" y=\"343\" class=\"t-sm\">데이터</text>\n  <rect x=\"264\" y=\"324\" width=\"68\" height=\"38\" class=\"f-blue\"/>\n  <text x=\"298\" y=\"336\" class=\"t-sm\">ESP</text>\n  <text x=\"298\" y=\"351\" class=\"t-sm\">트레일러</text>\n  <rect x=\"332\" y=\"324\" width=\"60\" height=\"38\" class=\"f-paper\"/>\n  <text x=\"362\" y=\"336\" class=\"t-sm\">ESP</text>\n  <text x=\"362\" y=\"351\" class=\"t-sm\">인증</text>\n  <polyline points=\"94,370 94,376 176,376\" class=\"s-blue\"/>\n  <polyline points=\"250,376 332,376 332,370\" class=\"s-blue\"/>\n  <text x=\"213\" y=\"376\" class=\"t-sm t-b t-blue\">암호화 범위</text>\n  <polyline points=\"52,390 52,396 161,396\" class=\"s-ok\"/>\n  <polyline points=\"223,396 332,396 332,390\" class=\"s-ok\"/>\n  <text x=\"192\" y=\"396\" class=\"t-sm t-b t-ok\">인증 범위</text>\n  <text x=\"8\" y=\"418\" class=\"t-l t-sm t-pencil\">AH 인증에서 TTL처럼 전송 중 바뀌는 필드는 제외한다</text>\n</svg>\n```\n\n## SA와 정책\n\n| 용어 | 뜻 |\n|---|---|\n| SA (Security Association) | 알고리즘·키·수명 등 보호 방법의 합의. **단방향**이므로 양방향 통신에는 두 개가 필요 |\n| SPI (Security Parameters Index) | AH·ESP 헤더에 들어가는 32비트 값. 수신 측이 어떤 SA를 쓸지 찾는 번호 |\n| SAD (SA Database) | 만들어진 SA의 키·알고리즘·순서번호 등을 저장 |\n| SPD (Security Policy Database) | 어떤 트래픽을 **보호(PROTECT)·통과(BYPASS)·폐기(DISCARD)** 할지 정한 정책 |\n\n## IKE: 키와 SA 협상\n\nIKE(Internet Key Exchange)는 UDP **500번**을 쓰고 디피-헬만으로 키를 만든다.\n\n- IKEv1: 1단계에서 IKE 자체를 보호할 SA를 만들고(메인 모드 또는 어그레시브 모드), 2단계 **퀵 모드**에서 IPSec SA를 만든다. 메인 모드는 신원 정보를 암호화하고, 어그레시브 모드는 메시지가 적은 대신 보호가 약하다.\n- IKEv2: IKE_SA_INIT과 IKE_AUTH 두 교환(메시지 4개)으로 IKE SA와 첫 IPSec SA를 함께 만든다.\n\n## 재전송 방지\n\n송신 측이 패킷마다 **순서번호**를 1씩 올리고, 수신 측은 **슬라이딩 윈도우**로 중복을 걸러낸다. 윈도우 크기가 64이고 지금까지 받은 가장 큰 번호가 200이면 창은 137~200이다. 136 이하는 버리고, 137~200은 처음 온 번호만 받으며, 201 이상은 인증에 성공하면 창을 옮긴다.\n\n## VPN 종류 비교\n\n| 종류 | 계층 | 특징 |\n|---|---|---|\n| PPTP | 2계층 | TCP 1723으로 제어, GRE로 PPP 프레임 전달. 보안이 약해 권장하지 않음 |\n| L2TP | 2계층 | UDP 1701. **자체 암호화가 없어** IPSec과 함께 씀(L2TP/IPSec) |\n| IPSec VPN | 3계층 | 본사-지사처럼 네트워크끼리 연결에 적합. 전용 프로그램이나 장비 필요 |\n| SSL VPN | 전송 계층 위 | TLS(TCP 443) 사용. 웹 브라우저로 접속할 수 있어 재택·이동 근무에 적합 |\n| MPLS VPN | 2~3계층 사이의 레이블 | 통신사가 레이블로 고객망을 분리. **암호화는 기본으로 제공하지 않음** |\n\n> 암기 팁: AH는 '인증만, 바깥 헤더까지', ESP는 '암호화까지, 바깥 헤더는 빼고'.",
   "keyPoints": [
    "AH는 무결성과 출처 인증을 제공하지만 암호화하지 않으며, ESP는 암호화를 제공한다.",
    "AH의 인증 범위는 바깥 IP 헤더(변하는 필드 제외)를 포함하므로 NAT와 함께 쓰기 어렵다.",
    "터널 모드는 원래 IP 패킷 전체를 감싸고 새 IP 헤더를 붙이며, 주로 게이트웨이 사이에 쓴다.",
    "SA는 단방향이고, 수신 측은 SPI로 SA를 찾으며, SPD는 트래픽을 보호·통과·폐기할지 정한다.",
    "IKE는 UDP 500번을 쓰고, NAT를 지날 때는 UDP 4500번을 쓴다.",
    "L2TP는 자체 암호화가 없어 IPSec과 함께 쓰고, MPLS VPN도 기본으로 암호화하지 않는다."
   ],
   "sources": [
    {
     "title": "RFC 4301 Security Architecture for the Internet Protocol",
     "url": "https://www.rfc-editor.org/rfc/rfc4301.txt"
    },
    {
     "title": "RFC 4303 IP Encapsulating Security Payload (ESP)",
     "url": "https://www.rfc-editor.org/rfc/rfc4303.txt"
    },
    {
     "title": "NIST SP 800-77 Rev.1 Guide to IPsec VPNs",
     "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-77r1.pdf"
    }
   ]
  },
  {
   "id": "ew2-u04-c03",
   "summary": "방화벽은 어디에 어떤 형태로 놓느냐와 규칙을 어떤 순서로 쓰느냐에 따라 효과가 달라진다. 스크린드 서브넷까지의 구축 형태 비교와, 라우터 ACL·iptables 규칙을 위에서부터 읽는 문제가 자주 나온다.",
   "body": "## 구축 형태\n\n**배스천 호스트(Bastion Host)** 는 외부에 노출되는 지점에 두고 보안을 특별히 강화한 시스템이다. 불필요한 서비스와 계정을 없애고 접근 기록을 남긴다.\n\n| 형태 | 구성 | 장점 | 단점 |\n|---|---|---|---|\n| 스크리닝 라우터 | 라우터의 ACL로 패킷 필터링 | 빠르고 저렴함 | 응용 계층 내용을 검사하지 못함 |\n| 듀얼홈드 게이트웨이 | 랜카드 **두 개**를 가진 배스천 호스트가 내·외부 사이에 위치. IP 포워딩을 꺼서 직접 통신을 막음 | 응용 계층 통제, 구조가 단순함 | 배스천 호스트가 뚫리면 내부가 노출됨 |\n| 스크린드 호스트 | 스크리닝 라우터 + 내부망의 배스천 호스트 | 네트워크·응용 계층 2단계 방어 | 라우터 설정이 바뀌면 내부로 바로 들어올 수 있음 |\n| 스크린드 서브넷 | 라우터(또는 방화벽) **두 대** 사이에 DMZ를 두고 배스천 호스트를 배치 | 여러 단계를 통과해야 해서 **가장 안전함** | 비용이 크고 관리가 복잡함 |\n\n**DMZ**(비무장지대)는 웹·메일처럼 외부에 공개하는 서버를 내부망과 떼어 놓는 중간 구역이다. DMZ 서버가 침해되어도 내부망으로 가려면 방화벽을 한 번 더 지나야 한다. 내부 DB 서버는 DMZ에 두지 않는다.\n\n```fig 스크린드 서브넷은 라우터(또는 방화벽) 두 대 사이에 DMZ를 두어 내부망을 한 번 더 막는다\n<svg viewBox=\"0 0 400 386\">\n  <rect x=\"130\" y=\"8\" width=\"140\" height=\"32\" class=\"f-paper\"/>\n  <text x=\"200\" y=\"24\" class=\"t-b\">외부</text>\n  <line x1=\"200\" y1=\"40\" x2=\"200\" y2=\"62\"/>\n  <rect x=\"110\" y=\"62\" width=\"180\" height=\"34\" class=\"f-mark\"/>\n  <text x=\"200\" y=\"79\">라우터 (또는 방화벽)</text>\n  <line x1=\"200\" y1=\"96\" x2=\"200\" y2=\"118\"/>\n  <rect x=\"8\" y=\"118\" width=\"384\" height=\"108\" class=\"f-blue\"/>\n  <text x=\"20\" y=\"134\" class=\"t-l t-b\">DMZ</text>\n  <text x=\"380\" y=\"134\" class=\"t-r t-sm\">외부에 공개하는 서버를 두는 곳</text>\n  <line x1=\"200\" y1=\"118\" x2=\"200\" y2=\"148\"/>\n  <line x1=\"74\" y1=\"148\" x2=\"326\" y2=\"148\"/>\n  <line x1=\"74\" y1=\"148\" x2=\"74\" y2=\"166\"/>\n  <rect x=\"19\" y=\"166\" width=\"110\" height=\"36\" class=\"f-paper\"/>\n  <text x=\"74\" y=\"184\">웹 서버</text>\n  <line x1=\"200\" y1=\"148\" x2=\"200\" y2=\"166\"/>\n  <rect x=\"145\" y=\"166\" width=\"110\" height=\"36\" class=\"f-paper\"/>\n  <text x=\"200\" y=\"184\" class=\"t-b\">배스천 호스트</text>\n  <line x1=\"326\" y1=\"148\" x2=\"326\" y2=\"166\"/>\n  <rect x=\"271\" y=\"166\" width=\"110\" height=\"36\" class=\"f-paper\"/>\n  <text x=\"326\" y=\"184\">메일 서버</text>\n  <line x1=\"200\" y1=\"226\" x2=\"200\" y2=\"248\"/>\n  <rect x=\"110\" y=\"248\" width=\"180\" height=\"34\" class=\"f-mark\"/>\n  <text x=\"200\" y=\"265\">라우터 (또는 방화벽)</text>\n  <line x1=\"200\" y1=\"282\" x2=\"200\" y2=\"304\"/>\n  <rect x=\"8\" y=\"304\" width=\"384\" height=\"76\" class=\"f-soft\"/>\n  <text x=\"20\" y=\"320\" class=\"t-l t-b\">내부망</text>\n  <rect x=\"145\" y=\"332\" width=\"110\" height=\"36\" class=\"f-paper\"/>\n  <text x=\"200\" y=\"350\">내부 DB 서버</text>\n</svg>\n```\n\n## 정책의 기본 원칙\n\n- **기본 차단(Default Deny)**: 필요한 것만 허용하고 나머지는 모두 막는다.\n- **위에서부터 차례로** 비교해 처음 일치한 규칙을 적용하고 멈춘다. 그래서 좁고 구체적인 규칙을 위에, 넓은 규칙을 아래에 둔다.\n\n## 라우터 ACL\n\n| 구분 | 번호 | 검사 항목 | 권장 위치 |\n|---|---|---|---|\n| 표준(Standard) | 1~99, 1300~1999 | **출발지 IP만** | 목적지 가까이 |\n| 확장(Extended) | 100~199, 2000~2699 | 출발지·목적지 IP, 프로토콜, 포트 | 출발지 가까이 |\n\n```\naccess-list 110 deny   tcp any host 192.0.2.10 eq 23\naccess-list 110 permit tcp any 192.0.2.0 0.0.0.255 eq 80\n```\n\n첫 줄은 192.0.2.10으로 가는 텔넷을 막고, 둘째 줄은 192.0.2.0/24로 가는 웹을 허용한다. 0.0.0.255는 와일드카드 마스크로, 0인 비트만 일치하는지 본다. 목록 끝에는 보이지 않는 **암묵적 전체 거부(implicit deny)** 가 있어 나머지는 모두 막힌다.\n\n## iptables\n\n| 체인 (filter 테이블) | 대상 패킷 |\n|---|---|\n| INPUT | 이 서버가 목적지인 패킷 |\n| OUTPUT | 이 서버가 만들어 내보내는 패킷 |\n| FORWARD | 이 서버를 **거쳐 가는** 패킷 |\n\n| 표기 | 뜻 |\n|---|---|\n| `-P INPUT DROP` | 체인의 기본 정책을 차단으로 정함 |\n| `-A` / `-I` | 체인 **끝에 추가** / 번호 위치(생략하면 맨 앞)에 삽입 |\n| `-s`, `-d`, `-p`, `--dport` | 출발지, 목적지, 프로토콜, 목적지 포트 |\n| `-j ACCEPT` / `DROP` / `REJECT` | 허용 / 응답 없이 버림 / 거부 응답을 보내고 버림 |\n| `-j LOG` | 기록만 하고 **다음 규칙으로 계속** 진행 |\n\n```\niptables -P INPUT DROP\niptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT\niptables -A INPUT -p tcp -s 192.0.2.0/24 --dport 22 -j ACCEPT\niptables -A INPUT -p tcp --dport 443 -j ACCEPT\n```\n\n둘째 줄은 이미 맺어진 연결과 그에 딸린 패킷을 허용한다. SSH(22)는 192.0.2.0/24에서만, HTTPS(443)는 어디서나 새로 접속할 수 있고 나머지는 기본 정책으로 버려진다.\n\n## 상태 추적\n\n| 상태 | 뜻 |\n|---|---|\n| NEW | 새 연결을 시작하는 패킷 |\n| ESTABLISHED | 양방향으로 패킷이 오간 연결에 속함 |\n| RELATED | 기존 연결과 관련된 새 연결 (FTP 데이터 연결, ICMP 오류) |\n| INVALID | 알려진 어떤 연결에도 속하지 않음 |\n\n> 암기 팁: 스크리닝 라우터 하나면 '스크린드 호스트', 둘 사이에 DMZ가 있으면 '스크린드 서브넷'.",
   "keyPoints": [
    "스크린드 서브넷은 두 라우터(방화벽) 사이에 DMZ를 두는 형태로 가장 안전하지만 비용과 관리 부담이 크다.",
    "듀얼홈드 게이트웨이는 랜카드 두 개를 가진 배스천 호스트로 내부와 외부의 직접 통신을 막는다.",
    "표준 ACL은 출발지 IP만, 확장 ACL은 출발지·목적지 IP와 프로토콜, 포트를 검사한다.",
    "방화벽 규칙은 위에서부터 비교해 처음 일치한 규칙을 적용하며, ACL 끝에는 암묵적 전체 거부가 있다.",
    "iptables의 INPUT은 서버로 들어오는, OUTPUT은 서버가 내보내는, FORWARD는 거쳐 가는 패킷을 다룬다.",
    "DROP은 응답 없이 버리고, REJECT는 거부 응답을 보내며, LOG는 기록만 하고 다음 규칙으로 넘어간다."
   ],
   "sources": [
    {
     "title": "iptables(8) 매뉴얼 (netfilter)",
     "url": "https://man7.org/linux/man-pages/man8/iptables.8.html"
    },
    {
     "title": "iptables-extensions(8) 매뉴얼 - conntrack, LOG, REJECT",
     "url": "https://man7.org/linux/man-pages/man8/iptables-extensions.8.html"
    },
    {
     "title": "NIST SP 800-41 Rev.1 Guidelines on Firewalls and Firewall Policy",
     "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf"
    }
   ]
  },
  {
   "id": "ew2-u04-c04",
   "summary": "IDS·IPS는 탐지 방식과 배치 위치에 따라 놓치는 것과 막을 수 있는 것이 달라진다. 오탐과 미탐의 구분, 미러링·인라인 배치의 차이, Snort 규칙의 헤더와 옵션 읽기가 핵심이다.",
   "body": "## 오탐과 미탐\n\n| 실제 \\ 판정 | 공격이라고 판정 | 정상이라고 판정 |\n|---|---|---|\n| 공격 | 정탐 (True Positive) | **미탐 (False Negative)** |\n| 정상 | **오탐 (False Positive)** | 정상 판정 (True Negative) |\n\n- **오탐(FP)**: 정상을 공격으로 잘못 알림. 많으면 관리자가 경보를 무시하게 된다.\n- **미탐(FN)**: 실제 공격을 놓침. 공격이 들어온 사실 자체를 모르므로 더 위험할 수 있다.\n- 오용 탐지(시그니처)는 오탐이 적은 대신 **새로운 공격을 미탐**하기 쉽고, 이상 탐지는 새로운 공격을 잡을 수 있는 대신 **오탐**이 많다.\n- 기준을 느슨하게 하면 미탐이, 엄격하게 하면 오탐이 늘어난다. 둘을 함께 없앨 수는 없다.\n\n## 배치 방식\n\n| 방식 | 연결 | 특징 |\n|---|---|---|\n| 미러링(Passive) | 스위치의 미러링(SPAN) 포트나 네트워크 탭(TAP)에서 **복사본**을 받음 | 장애가 나도 통신에 영향이 없음. 원본은 이미 지나가므로 직접 차단하기 어려움. 주로 NIDS |\n| 인라인(Inline) | 모든 트래픽이 장비를 **통과**함 | 즉시 차단 가능. 장비의 장애·지연이 통신에 바로 영향. 주로 IPS |\n\n암호화된 트래픽은 복호화하지 않으면 네트워크 장비에서 내용을 검사할 수 없다.\n\n## 허니팟\n\n**허니팟(Honeypot)** 은 일부러 취약해 보이게 만들어 공격자를 유인하고 그 행동을 관찰하는 시스템이다. 정상 사용자가 접속할 이유가 없으므로 들어온 접근은 모두 의심할 수 있다. 여러 허니팟으로 네트워크를 꾸민 것을 허니넷(Honeynet)이라고 한다. 실제 업무망과 분리해 두어야 한다.\n\n## Snort 규칙의 구조\n\nSnort는 공개 소프트웨어 NIDS·IPS이다. 아래 설명은 Snort 2.9 문법 기준이다. 규칙은 **헤더**와 괄호 안의 **옵션**으로 나뉜다.\n\n```\nalert tcp $EXTERNAL_NET any -> $HOME_NET 23 (msg:\"텔넷 접속 시도 반복\"; flags:S; threshold:type both, track by_src, count 10, seconds 60; sid:1000101; rev:1;)\n```\n\n헤더는 **동작 · 프로토콜 · 출발지 IP · 출발지 포트 · 방향 · 목적지 IP · 목적지 포트** 순서이다.\n\n| 헤더 요소 | 값 |\n|---|---|\n| 동작 | alert(경보+기록), log(기록), pass(무시), 인라인에서는 drop(차단+기록), reject(차단+기록+거부 응답), sdrop(차단만) |\n| 프로토콜 | tcp, udp, icmp, ip |\n| 방향 | `->` 왼쪽에서 오른쪽, `<>` 양방향. `<-`는 없음 |\n| 부정 | `!192.0.2.0/24` 는 그 대역이 아닌 주소 |\n\n| 옵션 | 뜻 |\n|---|---|\n| msg | 경보에 표시할 문구 |\n| content | 페이로드에서 찾을 문자열. `\\|90 90\\|` 처럼 세로줄 안은 16진수. 기본은 **대소문자 구분** |\n| nocase | 앞의 content를 대소문자 구분 없이 찾음 |\n| offset | 페이로드 처음에서 **건너뛸** 바이트 수 |\n| depth | 찾기 시작한 곳에서 **몇 바이트까지** 볼지 |\n| flags | TCP 플래그 (S=SYN, A=ACK, F=FIN, R=RST, P=PSH, U=URG) |\n| sid / rev | 규칙 번호 / 수정 번호. 직접 만든 규칙은 sid **1,000,000 이상** |\n\n예를 들어 `content:\"cgi-bin\"; offset:4; depth:20;` 은 처음 4바이트를 건너뛰고 그다음 20바이트 안에서 cgi-bin을 찾는다.\n\n## threshold: 경보 횟수 조절\n\n| type | 동작 (count c, seconds s) |\n|---|---|\n| limit | s초 동안 처음 c번까지만 경보 |\n| threshold | c번 일치할 **때마다** 경보 |\n| both | s초 동안 c번 이상이면 **한 번만** 경보 |\n\n60초 안에 같은 출발지에서 25번 일치했을 때 count가 10이면 limit은 10번, threshold는 10번째와 20번째의 2번, both는 1번 경보한다. track by_src는 출발지별로, by_dst는 목적지별로 센다. 공식 문서는 threshold 대신 detection_filter와 event_filter를 쓰도록 안내한다.\n\n> 암기 팁: offset은 '어디서부터', depth는 '얼마나'.",
   "keyPoints": [
    "오탐(FP)은 정상을 공격으로 판정한 것, 미탐(FN)은 공격을 정상으로 판정한 것이다.",
    "미러링 방식은 복사본을 보므로 통신에 영향이 없고, 인라인 방식은 통과 트래픽을 즉시 차단할 수 있다.",
    "Snort 헤더는 동작, 프로토콜, 출발지 IP·포트, 방향, 목적지 IP·포트 순서이다.",
    "offset은 찾기 시작할 위치, depth는 찾을 범위, nocase는 대소문자 무시를 뜻한다.",
    "threshold의 type은 limit(처음 c번까지), threshold(c번마다), both(기간당 한 번)이다.",
    "사용자가 만든 Snort 규칙의 sid는 1,000,000 이상을 쓴다."
   ],
   "sources": [
    {
     "title": "SNORT Users Manual 2.9.16 - 3.2 Rules Headers",
     "url": "http://manual-snort-org.s3-website-us-east-1.amazonaws.com/node29.html"
    },
    {
     "title": "SNORT Users Manual 2.9.16 - 3.8 Rule Thresholds",
     "url": "http://manual-snort-org.s3-website-us-east-1.amazonaws.com/node35.html"
    },
    {
     "title": "NIST SP 800-94 Guide to Intrusion Detection and Prevention Systems",
     "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf"
    }
   ]
  },
  {
   "id": "ew2-u04-c06",
   "summary": "클라우드와 원격 근무가 늘면서 경계 방화벽 중심의 보안이 SDN·SASE·제로 트러스트로 옮겨 가고 있다. 이름이 비슷한 용어가 많으므로 각 기술이 무엇을 통합하거나 분리하는지를 기준으로 구분한다.",
   "body": "## 네트워크를 소프트웨어로 다루는 기술\n\n| 기술 | 핵심 |\n|---|---|\n| SDN (Software-Defined Networking) | 경로를 정하는 **제어 평면(Control Plane)** 과 패킷을 보내는 **데이터 평면(Data Plane)** 을 분리하고, 중앙 **컨트롤러**가 전체를 제어 |\n| NFV (Network Functions Virtualization) | 방화벽·로드밸런서 같은 네트워크 **기능**을 전용 장비 대신 범용 서버의 가상머신·컨테이너로 실행 |\n| SD-WAN | SDN 개념을 **지사 간 광역망**에 적용. 인터넷·전용회선 등 여러 회선을 묶어 소프트웨어로 제어 |\n\n**OpenFlow**는 SDN 컨트롤러와 스위치가 주고받는 대표적인 표준 프로토콜이다. 컨트롤러가 내려보낸 플로 테이블(Flow Table)에 따라 스위치가 패킷을 처리한다. SDN은 정책을 한곳에서 바꿀 수 있지만 **컨트롤러가 단일 장애점이자 주요 공격 대상**이 되므로 이중화와 접근 통제, 통신 암호화가 필요하다.\n\n## 제로 트러스트와 ZTNA\n\n**제로 트러스트(Zero Trust)** 는 '내부망이니 믿는다'는 가정을 버리고 **아무것도 기본으로 신뢰하지 않는** 보안 원칙이다.\n\n- 네트워크 위치와 관계없이 모든 통신을 보호한다.\n- 자원마다, **세션 단위**로 접근을 허용하고 최소 권한만 준다.\n- 사용자 신원, 기기 상태, 행동 등을 보고 동적으로 판단하고 계속 감시한다.\n\nNIST는 접근을 결정하는 정책 결정 지점(PDP)과 결정을 집행하는 정책 집행 지점(PEP)으로 구조를 설명한다.\n\n| 비교 | 기존 원격접속 VPN | ZTNA (Zero Trust Network Access) |\n|---|---|---|\n| 접근 단위 | 접속하면 **네트워크**에 들어옴 | 허용된 **애플리케이션**에만 연결 |\n| 신뢰 판단 | 주로 접속 시점의 인증 | 신원·기기 상태를 접근마다 확인 |\n| 침해 시 영향 | 내부에서 옆으로 번지기 쉬움 | 다른 자원이 보이지 않아 확산이 제한됨 |\n\n**마이크로 세그멘테이션(Micro-segmentation)** 은 내부망을 워크로드 단위로 잘게 나누고 구역 사이의 통신을 통제해 **횡적 이동(Lateral Movement)** 을 막는 기법이다.\n\n## SASE\n\n**SASE**(Secure Access Service Edge)는 광역망 기능(**SD-WAN**)과 네트워크 보안 기능을 하나의 **클라우드 서비스**로 묶어 사용자 가까운 지점에서 제공하는 구조이다. 2019년 가트너가 이름 붙였다. 보안 기능만 묶은 부분은 SSE(Security Service Edge)라고 한다.\n\n| 보안 구성 요소 | 역할 |\n|---|---|\n| SWG (Secure Web Gateway) | 사용자의 **웹 접속**을 검사해 악성·금지 사이트 차단 |\n| CASB (Cloud Access Security Broker) | 사용자와 **클라우드 서비스(SaaS)** 사이에서 사용 현황 파악, 정책 적용, 유출 방지 |\n| ZTNA | 내부 애플리케이션에 대한 접근 통제 |\n| FWaaS (Firewall as a Service) | 방화벽을 클라우드 서비스로 제공 |\n\n## 탐지·대응 솔루션 구분\n\n| 솔루션 | 범위 |\n|---|---|\n| EDR | PC·서버 같은 **엔드포인트**의 행위를 기록하고 탐지·대응 |\n| NDR | **네트워크** 트래픽을 분석해 탐지·대응 |\n| XDR | 엔드포인트·네트워크·메일·클라우드 등 **여러 영역의 정보를 통합**해 탐지·대응 |\n| SOAR | 대응 절차를 플레이북으로 만들어 **자동화**하고 여러 보안 도구를 연동 |\n| UTM | 방화벽·IPS·VPN·백신 등을 **장비 한 대**에 통합 |\n| NGFW | 방화벽에 **애플리케이션 식별**, 사용자 식별, IPS 기능을 더함 |\n\n## 클라우드 네트워크\n\n**VPC**(Virtual Private Cloud)는 클라우드 안에 논리적으로 격리해 만든 가상 네트워크이다. 외부에서 직접 접근할 필요가 없는 DB는 프라이빗 서브넷에 둔다. 아래는 AWS 기준이다.\n\n| 비교 | 보안 그룹(Security Group) | 네트워크 ACL |\n|---|---|---|\n| 적용 대상 | 인스턴스 등 자원 | 서브넷 |\n| 상태 추적 | **상태 저장(Stateful)**: 허용된 요청의 응답은 자동 허용 | **상태 비저장(Stateless)**: 응답도 따로 허용해야 함 |\n| 규칙 | 허용 규칙만 | 허용·거부 규칙, 번호 순서대로 평가 |\n\n> 암기 팁: SASE = SD-WAN + 보안(SWG·CASB·ZTNA·FWaaS). XDR은 '넓게 탐지', SOAR는 '자동으로 대응'.",
   "keyPoints": [
    "SDN은 제어 평면과 데이터 평면을 분리하고 중앙 컨트롤러가 제어하며, OpenFlow가 대표적인 프로토콜이다.",
    "NFV는 네트워크 기능을 전용 장비에서 떼어 범용 서버의 가상 환경에서 실행하는 기술이다.",
    "SASE는 SD-WAN과 SWG·CASB·ZTNA·FWaaS 같은 보안 기능을 클라우드 서비스로 통합한 구조이다.",
    "ZTNA는 네트워크 전체가 아니라 허용된 애플리케이션에만 접근하게 하며 신원과 기기 상태를 확인한다.",
    "XDR은 여러 영역의 정보를 통합해 탐지·대응하고, SOAR는 플레이북으로 대응을 자동화한다.",
    "AWS의 보안 그룹은 상태 저장 방식에 허용 규칙만, 네트워크 ACL은 상태 비저장 방식에 허용·거부 규칙을 쓴다."
   ],
   "sources": [
    {
     "title": "NIST SP 800-207 Zero Trust Architecture",
     "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf"
    },
    {
     "title": "Wikipedia - Secure access service edge",
     "url": "https://en.wikipedia.org/wiki/Secure_access_service_edge"
    },
    {
     "title": "Amazon VPC 사용 설명서 - Security groups",
     "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html"
    }
   ]
  },
  {
   "id": "ew2-u04-c07",
   "summary": "패킷 캡처와 로그에서 정상 통신과 공격을 가려내는 방법을 다룬다. tcpdump 출력의 플래그 읽기, 캡처 필터와 표시 필터의 차이, 공격별 특징, 역추적 기법의 분류가 중심이다.",
   "body": "## tcpdump 출력 읽기\n\ntcpdump는 명령줄에서 패킷을 캡처하는 도구이다. TCP 줄은 `출발지 > 목적지: Flags [플래그], ...` 모양이다.\n\n| 표시 | 뜻 | 표시 | 뜻 |\n|---|---|---|---|\n| `[S]` | SYN | `[F.]` | FIN + ACK |\n| `[S.]` | SYN + ACK | `[R]` | RST |\n| `[.]` | ACK | `[P.]` | PSH + ACK (데이터) |\n\n점(.)이 ACK라는 점이 중요하다. 자주 쓰는 옵션은 `-i`(인터페이스), `-n`(이름 변환 안 함), `-c`(개수), `-w`(파일로 저장), `-r`(파일 읽기)이다.\n\n## 캡처 필터와 표시 필터\n\nWireshark는 화면으로 패킷을 분석하는 도구이며 두 가지 필터를 쓴다.\n\n| 구분 | 캡처 필터 | 표시 필터 |\n|---|---|---|\n| 시점 | 저장할 패킷을 **캡처할 때** 고름 | 캡처한 것 중 **화면에 보일** 것을 고름 |\n| 문법 | tcpdump와 같은 문법 | Wireshark 고유 문법 |\n| 특정 호스트 | `host 192.0.2.10` | `ip.addr == 192.0.2.10` |\n| 출발지 지정 | `src host 192.0.2.10` | `ip.src == 192.0.2.10` |\n| 포트 | `tcp port 80` | `tcp.port == 80` |\n| SYN만 켜진 패킷 | `tcp[tcpflags] & (tcp-syn\\|tcp-ack) == tcp-syn` | `tcp.flags.syn == 1 && tcp.flags.ack == 0` |\n\n`ip.addr`와 `tcp.port`는 출발지나 목적지 중 하나만 맞아도 표시한다.\n\n## 정상과 공격의 모습\n\n정상 연결은 3-way 핸드셰이크가 완성된다.\n\n```\n192.0.2.50.50112 > 192.0.2.10.80: Flags [S], seq 1000\n192.0.2.10.80 > 192.0.2.50.50112: Flags [S.], seq 7000, ack 1001\n192.0.2.50.50112 > 192.0.2.10.80: Flags [.], ack 1\n```\n\n셋째 줄의 `ack 1`은 tcpdump가 핸드셰이크 뒤부터 번호를 **상대값**으로 줄여 보여 주기 때문이다. 실제 값은 7001이다.\n\n| 상황 | 캡처에서 보이는 특징 |\n|---|---|\n| SYN Flooding | **한 포트**로 [S]가 대량으로 오고, 출발지가 제각각이며, 마지막 [.]가 없음. 서버에는 SYN_RECV 상태가 쌓임 |\n| 포트 스캔 | **한 출발지**가 목적지 **포트를 바꿔 가며** [S]를 보내고 [R.] 응답이 많음 |\n| ARP 스푸핑 | 요청 없이 ARP 응답이 반복되고, 한 IP에 서로 다른 MAC이 나타남 (Wireshark가 중복 IP 경고 표시) |\n| 비밀번호 대입 | 한 출발지가 22번·3389번 같은 포트로 짧은 연결을 반복 |\n\n## 방화벽·IDS 로그 읽기\n\n```\n10:15:02 FW-DROP IN=eth0 SRC=203.0.113.7 DST=192.0.2.10 PROTO=TCP SPT=51515 DPT=3389 SYN\n```\n\niptables의 LOG 형식이다. 203.0.113.7(출발지 포트 51515)이 192.0.2.10의 3389번(원격 데스크톱)으로 새 연결을 시도했고 막혔다. SPT는 출발지 포트, DPT는 목적지 포트이며 'FW-DROP'은 관리자가 붙인 머리말이다. 여러 장비의 로그를 맞춰 보려면 **시각이 동기화(NTP)** 되어 있어야 한다.\n\n## 역추적\n\n역추적(Traceback)은 공격의 실제 출발지를 찾는 기술이다.\n\n| 분류 | 대상 | 방법 |\n|---|---|---|\n| TCP 연결 역추적 | 여러 시스템을 **경유해** 들어온 공격자 | 호스트 기반(경유한 시스템마다 모듈 설치), 네트워크 기반(패킷을 볼 수 있는 지점에 설치) |\n| IP 패킷 역추적 | **출발지 IP를 위조**한 공격자 | 패킷 마킹, 로깅, ICMP 역추적 |\n\n| IP 패킷 역추적 기법 | 원리 |\n|---|---|\n| 패킷 마킹 (Packet Marking) | 라우터가 **IP 헤더에 경로 정보를 표시**하고 피해자가 모아서 경로를 복원. 확률적으로 표시하는 방식이 PPM |\n| 로깅 (Logging) | 라우터가 지나간 패킷의 정보(해시 등)를 **저장**해 두고 나중에 조회. 저장 공간 부담 |\n| ICMP 역추적 (iTrace) | 라우터가 낮은 확률로 경로 정보를 담은 **별도의 ICMP 메시지**를 목적지로 보냄 |\n\n> 암기 팁: 포트가 하나면 SYN Flooding, 포트가 계속 바뀌면 스캔.",
   "keyPoints": [
    "tcpdump의 [S]는 SYN, [S.]는 SYN+ACK, [.]는 ACK, [R]은 RST를 뜻한다.",
    "캡처 필터는 저장할 패킷을, 표시 필터는 화면에 보일 패킷을 고르며 문법이 서로 다르다.",
    "한 포트에 SYN만 몰리고 ACK가 없으면 SYN Flooding, 한 출발지가 포트를 바꿔 가며 SYN을 보내면 포트 스캔이다.",
    "iptables 로그의 SPT는 출발지 포트, DPT는 목적지 포트이다.",
    "TCP 연결 역추적은 여러 시스템을 경유한 공격자를, IP 패킷 역추적은 출발지 IP를 위조한 공격자를 찾는다.",
    "IP 패킷 역추적에는 패킷 마킹, 로깅, ICMP 역추적이 있다."
   ],
   "sources": [
    {
     "title": "tcpdump(1) 매뉴얼",
     "url": "https://www.tcpdump.org/manpages/tcpdump.1.html"
    },
    {
     "title": "Wireshark User's Guide - Building Display Filter Expressions",
     "url": "https://www.wireshark.org/docs/wsug_html_chunked/ChWorkBuildDisplayFilterSection.html"
    },
    {
     "title": "Wikipedia - IP traceback",
     "url": "https://en.wikipedia.org/wiki/IP_traceback"
    }
   ]
  },
  {
   "id": "ew2-u04-c08",
   "summary": "악성코드 분석은 실행하지 않고 파일을 살피는 정적 분석과, 격리된 환경에서 실행해 행위를 보는 동적 분석으로 나뉜다. 도구 이름과 쓰임을 짝짓는 문제와 분석 환경의 안전 원칙이 중심이다.",
   "body": "## 정적 분석과 동적 분석\n\n| 구분 | 정적 분석 (Static) | 동적 분석 (Dynamic) |\n|---|---|---|\n| 방법 | **실행하지 않고** 파일의 구조와 코드를 살핌 | 격리 환경에서 **실행하며** 행위를 관찰 |\n| 보는 것 | 해시, 문자열, PE 구조, 패킹 여부, 디스어셈블한 코드 | 프로세스, 레지스트리, 파일, 네트워크 통신의 변화 |\n| 장점 | 감염 위험이 작고 코드 전체를 볼 수 있음 | 패킹·난독화되어 있어도 실제 행위를 알 수 있음 |\n| 한계 | 패킹·난독화되면 분석이 어려움 | 실행되지 않은 기능은 보이지 않고, 가상 환경을 알아채면 행위를 숨길 수 있음 |\n\n보통 해시 조회와 문자열 확인 같은 **기초 분석**부터 시작해, 행위를 관찰하고, 필요하면 디스어셈블러와 디버거로 **상세 분석**을 한다.\n\n## 정적 분석에서 보는 것\n\n- **해시(Hash)**: 파일의 지문이다. SHA-256 값을 이미 알려진 악성코드 목록과 비교한다. 한 바이트만 바뀌어도 값이 달라지므로 변종은 해시로 찾기 어렵다.\n- **문자열(Strings)**: 파일 안의 URL, IP, 파일 경로, 레지스트리 키, 명령어가 단서가 된다.\n- **PE 구조**: PE(Portable Executable)는 Windows 실행 파일 형식이다. 파일은 `MZ`로 시작하고, 그 안의 PE 헤더에는 `PE` 서명이 있다. **임포트(Import) 정보**로 어떤 DLL과 함수를 쓰는지 알 수 있다.\n- **패킹(Packing) 확인**: 패킹은 실행 파일을 압축하거나 암호화해 두고 실행할 때 메모리에서 푸는 기술이다. 읽을 수 있는 문자열과 임포트 함수가 아주 적고, 데이터의 무작위성(엔트로피)이 높고, UPX0·UPX1 같은 섹션 이름이 보이면 의심한다.\n\n## 도구 구분\n\n| 도구 | 분류 | 쓰임 |\n|---|---|---|\n| PEiD | 정적 | 패커·컴파일러 종류를 시그니처로 식별 (개발이 끝난 오래된 도구) |\n| Strings | 정적 | 파일 속 문자열 추출 |\n| IDA, Ghidra | 정적 | **디스어셈블러·디컴파일러**. 기계어를 어셈블리나 C와 비슷한 코드로 바꿈. Ghidra는 미국 NSA가 공개한 무료 도구 |\n| OllyDbg, x64dbg | 동적 | **디버거**. 실행을 멈추고 한 명령씩 따라가며 레지스터와 메모리를 확인. OllyDbg는 32비트용, x64dbg는 32·64비트 지원 |\n| Process Monitor | 동적 | **파일·레지스트리·프로세스** 활동을 실시간으로 기록 |\n| Process Explorer | 동적 | 실행 중인 프로세스의 관계, 열린 핸들과 DLL 확인 |\n| Autoruns | 동적 | 부팅·로그인 때 **자동 실행되는 항목** 확인 |\n| Wireshark | 동적 | 외부 서버와 주고받는 통신 확인 |\n| VirusTotal | 조회 | 여러 백신 엔진의 검사 결과를 모아 보여 주는 웹 서비스 |\n| YARA | 탐지 | 문자열·바이트 **패턴과 조건으로 규칙**을 만들어 악성코드를 찾고 분류 |\n\nYARA 규칙은 찾을 패턴을 적는 `strings`와 판정 조건을 적는 `condition`으로 이루어진다.\n\n```\nrule sample_rule\n{\n    strings:\n        $a = \"evil.example\"\n        $b = { 4D 5A 90 00 }\n    condition:\n        $a and $b\n}\n```\n\n이 규칙은 글자 evil.example과 16진수 바이트열이 **모두** 들어 있는 파일을 찾는다.\n\n## 샌드박스와 격리 원칙\n\n**샌드박스(Sandbox)** 는 격리된 환경에서 의심 파일을 자동으로 실행하고 행위를 보고서로 만들어 준다.\n\n- 업무망과 분리된 가상머신에서 분석하고, 시작 전에 **스냅샷**을 만들어 끝나면 되돌린다.\n- 외부 통신을 막거나 가짜 응답을 주는 환경으로 바꾸고, 공유 폴더와 클립보드 공유를 끈다.\n- 표본은 암호를 건 압축 파일로 보관한다.\n- VirusTotal에 **올린 파일은 다른 이용자에게 공유될 수 있다**. 내부 정보가 들었을 수 있는 파일은 올리지 말고 해시값만 조회한다.\n\n> 암기 팁: IDA·Ghidra는 '읽기', OllyDbg·x64dbg는 '따라가며 실행', Process Monitor는 '행위 기록'.",
   "keyPoints": [
    "정적 분석은 실행하지 않고 구조와 코드를 살피며, 동적 분석은 격리 환경에서 실행해 행위를 관찰한다.",
    "패킹된 파일은 문자열과 임포트 함수가 적고 엔트로피가 높으며, 정적 분석을 어렵게 한다.",
    "IDA와 Ghidra는 디스어셈블러·디컴파일러, OllyDbg와 x64dbg는 디버거이다.",
    "Process Monitor는 파일·레지스트리·프로세스 활동을, Autoruns는 자동 실행 항목을 보여 준다.",
    "YARA는 문자열과 바이트 패턴, 조건으로 규칙을 만들어 악성코드를 찾고 분류한다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn - Sysinternals Process Monitor",
     "url": "https://learn.microsoft.com/en-us/sysinternals/downloads/procmon"
    },
    {
     "title": "YARA 문서 - Writing YARA rules",
     "url": "https://yara.readthedocs.io/en/stable/writingrules.html"
    },
    {
     "title": "VirusTotal 문서 - How it works",
     "url": "https://docs.virustotal.com/docs/how-it-works"
    }
   ]
  },
  {
   "id": "ew3-u01-c01",
   "summary": "FTP는 명령용 제어 연결과 파일용 데이터 연결을 따로 쓰는 오래된 파일 전송 프로토콜이다. 능동·수동 모드에서 누가 어디로 연결하는지와, vsftpd 설정으로 접근을 제한하는 방법이 자주 나온다.",
   "body": "## 두 개의 연결\n\nFTP(File Transfer Protocol)는 TCP를 쓰며 연결을 두 개 만든다.\n\n| 연결 | 서버 포트 | 쓰임 |\n|---|---|---|\n| 제어 연결 | **21** | 로그인, 명령과 응답. 세션 동안 유지 |\n| 데이터 연결 | 능동 모드 **20**, 수동 모드 1024 이상 임의 포트 | 파일 내용, 디렉터리 목록. 전송할 때마다 새로 맺음 |\n\n계정, 비밀번호, 파일이 모두 **평문**으로 전송되어 스니핑에 취약하다.\n\n## 능동 모드와 수동 모드\n\n| 구분 | 능동 (Active) | 수동 (Passive) |\n|---|---|---|\n| 명령 | 클라이언트가 `PORT`로 **자신의** IP와 포트를 알림 | 클라이언트가 `PASV`를 보내면 **서버가** IP와 포트를 알려 줌 |\n| 데이터 연결 방향 | **서버(20) → 클라이언트** | **클라이언트 → 서버(임의 포트)** |\n| 방화벽 문제 | 밖에서 안으로 들어오는 연결이라 **클라이언트 쪽** 방화벽에 막히기 쉬움 | **서버 쪽** 방화벽에서 넓은 포트 범위를 열어야 함 → 수동 포트 범위를 좁게 지정 |\n\n포트는 두 숫자로 나누어 전달하며 **첫째 × 256 + 둘째**로 계산한다.\n\n```\n227 Entering Passive Mode (192,0,2,10,195,80)\n→ 주소 192.0.2.10, 포트 195 × 256 + 80 = 50000\n```\n\n## 위험한 구성\n\n- **익명 FTP(Anonymous FTP)**: anonymous 계정으로 누구나 접속한다. 꼭 필요하지 않으면 끄고, 쓰더라도 업로드와 쓰기를 막는다.\n- **TFTP(Trivial FTP)**: **UDP 69번**을 쓰는 단순한 프로토콜이다. **로그인 인증이 없어** 장비 설정 파일이 유출될 수 있다. 필요 없으면 중지하고, 쓰면 접근 IP와 전용 디렉터리로 제한한다.\n- **바운스 공격(Bounce Attack)**: PORT 명령에 클라이언트가 아닌 **제3의 호스트** 주소를 넣어 FTP 서버가 대신 그곳에 연결하게 하는 공격이다. 공격자의 위치를 숨기고 포트 스캔 등에 악용된다. 데이터 연결을 제어 연결의 클라이언트 주소로만 허용하고, 1024 미만 포트로는 연결하지 않게 해서 막는다.\n\n## 접근 제한 설정\n\n**/etc/ftpusers** 파일에는 FTP 로그인을 **금지할** 계정을 한 줄에 하나씩 적는다. 이름과 달리 허용 목록이 아니다. root 같은 관리자 계정을 넣는다.\n\n다음은 vsftpd 설정(vsftpd.conf)이다.\n\n| 설정 | 뜻 |\n|---|---|\n| `anonymous_enable=NO` | 익명 접속 금지 |\n| `local_enable=YES` | 시스템 계정의 로그인 허용 |\n| `write_enable=YES` | 업로드·삭제 등 쓰기 명령 허용 |\n| `chroot_local_user=YES` | 로그인한 사용자를 **홈 디렉터리 안에 가둠** |\n| `userlist_enable=YES` | user_list 파일을 사용 |\n| `userlist_deny=NO` | 목록에 **있는 사용자만** 허용 (YES면 목록의 사용자를 거부, 기본값) |\n| `pasv_min_port`, `pasv_max_port` | 수동 모드 포트 범위 |\n| `max_login_fails` | 로그인 실패 허용 횟수 |\n\n**chroot**는 지정한 디렉터리를 최상위(/)처럼 보이게 해서 상위 디렉터리로 나가지 못하게 하는 기능이다.\n\n## SFTP와 FTPS\n\n| 구분 | SFTP | FTPS |\n|---|---|---|\n| 바탕 | **SSH** 위에서 동작하는 별개의 프로토콜 | FTP에 **TLS**를 적용 |\n| 포트 | 22번 하나 | 명시적 방식은 21번에서 `AUTH TLS`로 시작, 암시적 방식은 990 |\n| 연결 수 | 하나 | 제어·데이터 연결 분리는 그대로 |\n\n## 로그\n\n파일 전송 기록은 흔히 **xferlog**에 남는다. 한 줄에 시각, 전송 시간, 원격 호스트, 파일 크기, 파일 이름, 전송 형식(a·b), 처리 표시, 방향(**i**=업로드, **o**=다운로드, d=삭제), 접근 방식(**a**=익명, **r**=인증 사용자), 계정 등이 순서대로 적힌다.\n\n> 암기 팁: 능동은 '서버가 능동적으로 연결', 수동은 '서버가 기다림'.",
   "keyPoints": [
    "FTP는 제어 연결에 21번, 능동 모드 데이터 연결에 20번 포트를 쓴다.",
    "능동 모드는 서버가 클라이언트로, 수동 모드는 클라이언트가 서버의 임의 포트로 데이터 연결을 맺는다.",
    "PORT·PASV의 포트 번호는 첫째 숫자 × 256 + 둘째 숫자로 계산한다.",
    "TFTP는 UDP 69번을 쓰며 로그인 인증이 없다.",
    "ftpusers 파일에는 FTP 접속을 금지할 계정을 적는다.",
    "SFTP는 SSH(22번) 위에서 동작하고, FTPS는 FTP에 TLS를 적용한 것이다."
   ],
   "sources": [
    {
     "title": "RFC 959 File Transfer Protocol (FTP)",
     "url": "https://www.rfc-editor.org/rfc/rfc959.txt"
    },
    {
     "title": "RFC 2577 FTP Security Considerations",
     "url": "https://www.rfc-editor.org/rfc/rfc2577.txt"
    },
    {
     "title": "vsftpd.conf 매뉴얼",
     "url": "http://vsftpd.beasts.org/vsftpd_conf.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "ew2-u03-c03-q1",
   "conceptId": "ew2-u03-c03",
   "type": "mc",
   "stem": "TCP SYN 스캔(반개방 스캔)에서 대상 포트가 열려 있을 때 주고받는 패킷의 순서로 옳은 것은?",
   "choices": [
    "SYN 전송 → SYN+ACK 수신 → ACK 전송",
    "SYN 전송 → RST+ACK 수신 → 종료",
    "SYN 전송 → SYN+ACK 수신 → RST 전송",
    "SYN 전송 → 응답 없음 → FIN 전송"
   ],
   "answer": 2,
   "explanation": "SYN 스캔은 열린 포트가 SYN+ACK로 답하면 열린 것을 확인하고 RST로 연결을 중단한다. 마지막에 ACK를 보내 연결을 완성하는 것은 TCP Connect 스캔이다. RST+ACK가 돌아오면 닫힌 포트이다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u03-c03-q2",
   "conceptId": "ew2-u03-c03",
   "type": "mc",
   "stem": "RFC의 TCP 동작을 그대로 따르는 시스템에 FIN 스캔을 했을 때의 설명으로 옳은 것은?",
   "choices": [
    "열린 포트는 응답하지 않고, 닫힌 포트는 RST를 보낸다",
    "열린 포트는 RST를 보내고, 닫힌 포트는 응답하지 않는다",
    "열린 포트는 SYN+ACK를 보내고, 닫힌 포트는 RST를 보낸다",
    "열린 포트는 FIN+ACK를 보내고, 닫힌 포트는 ICMP 오류를 보낸다"
   ],
   "answer": 0,
   "explanation": "SYN·ACK·RST가 꺼진 패킷을 받으면 열린 포트는 그냥 버리고 닫힌 포트는 RST로 답한다. NULL 스캔과 Xmas 스캔도 같은 원리이다. SYN+ACK로 열림을 확인하는 것은 SYN을 보내는 스캔이고, ICMP 오류로 닫힘을 확인하는 것은 UDP 스캔이다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u03-c03-q3",
   "conceptId": "ew2-u03-c03",
   "type": "mc",
   "stem": "UDP 스캔에서 대상 포트가 닫혀 있다고 판단할 수 있는 응답은?",
   "choices": [
    "RST와 ACK가 켜진 TCP 세그먼트",
    "ICMP Echo Reply 메시지",
    "SYN과 ACK가 켜진 TCP 세그먼트",
    "ICMP Port Unreachable 메시지"
   ],
   "answer": 3,
   "explanation": "닫힌 UDP 포트에 패킷이 도착하면 대상은 ICMP 목적지 도달 불가 메시지 중 Port Unreachable(타입 3, 코드 3)을 보낸다. UDP에는 RST나 SYN 같은 플래그가 없다. Echo Reply는 ping에 대한 응답으로, 호스트가 살아 있는지만 알려 준다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u03-c03-q4",
   "conceptId": "ew2-u03-c03",
   "type": "mc",
   "stem": "ACK 플래그만 켠 패킷을 보내는 스캔으로 알아내려는 것으로 가장 적절한 것은?",
   "choices": [
    "그 포트에서 동작하는 서비스의 이름과 버전",
    "방화벽이 그 포트로 가는 패킷을 걸러내는지 여부",
    "그 포트가 열려 있는지 닫혀 있는지의 구분",
    "대상 시스템이 쓰는 UDP 서비스의 종류"
   ],
   "answer": 1,
   "explanation": "ACK 패킷에는 열린 포트와 닫힌 포트가 모두 RST로 답하므로 열림 여부를 구분할 수 없다. 대신 RST가 오면 패킷이 도달한 것이고 응답이 없으면 중간에서 걸러진 것이므로 방화벽의 필터링 여부를 알 수 있다. 서비스 이름과 버전은 배너 수집 등으로 알아낸다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u03-c03-q5",
   "conceptId": "ew2-u03-c03",
   "type": "mc",
   "stem": "다음은 내부 서버 192.0.2.10 앞단에서 수집한 패킷의 요약이다. 이 결과에 대한 해석으로 옳지 않은 것은?",
   "code": "10:00:01.01  203.0.113.7:40001 > 192.0.2.10:21   [SYN]\n10:00:01.01  192.0.2.10:21 > 203.0.113.7:40001   [RST, ACK]\n10:00:01.02  203.0.113.7:40001 > 192.0.2.10:22   [SYN]\n10:00:01.02  192.0.2.10:22 > 203.0.113.7:40001   [SYN, ACK]\n10:00:01.03  203.0.113.7:40001 > 192.0.2.10:22   [RST]\n10:00:01.03  203.0.113.7:40001 > 192.0.2.10:445  [SYN]\n10:00:02.10  203.0.113.7:40001 > 192.0.2.10:445  [SYN]",
   "choices": [
    "22번 포트의 연결은 3-way 핸드셰이크가 완료되지 않았다",
    "21번 포트는 열려 있고 22번 포트는 닫혀 있다",
    "445번 포트로 가는 패킷은 방화벽이 걸러냈을 가능성이 있다",
    "한 출발지가 여러 포트를 차례로 두드리는 SYN 스캔으로 볼 수 있다"
   ],
   "answer": 1,
   "explanation": "SYN에 RST+ACK로 답한 21번은 닫힌 포트이고, SYN+ACK로 답한 22번이 열린 포트이므로 둘을 반대로 말한 설명이 틀렸다. 22번은 출발지가 ACK 대신 RST를 보내 연결이 완료되지 않았다. 445번은 재전송에도 응답이 없어 중간에서 걸러진 것으로 본다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u03-c03-q6",
   "conceptId": "ew2-u03-c03",
   "type": "short",
   "stem": "Xmas 스캔은 세 개의 TCP 플래그를 함께 켠 패킷을 보낸다. FIN, PSH와 함께 켜는 나머지 한 플래그의 영문 약어를 쓰시오.",
   "answers": [
    [
     "URG",
     "URG 플래그",
     "urgent",
     "긴급"
    ]
   ],
   "explanation": "Xmas 스캔은 FIN, PSH, URG를 켠다. 여러 플래그가 크리스마스트리 전구처럼 켜졌다는 데서 이름이 왔다. 플래그를 모두 끄면 NULL 스캔이다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u03-c04-q1",
   "conceptId": "ew2-u03-c04",
   "type": "mc",
   "stem": "사내 PC(192.0.2.10)의 ARP 표가 다음과 같다. 게이트웨이는 192.0.2.1이다. 가장 의심되는 상황은?",
   "code": "인터넷 주소     물리적 주소          유형\n192.0.2.1     00-00-5e-00-53-77   동적\n192.0.2.30    00-00-5e-00-53-30   동적\n192.0.2.77    00-00-5e-00-53-77   동적",
   "choices": [
    "192.0.2.30이 일으킨 스위치 재밍(MAC Flooding)",
    "192.0.2.1이 일으킨 DNS 캐시 포이즈닝",
    "192.0.2.10이 일으킨 IP 스푸핑",
    "192.0.2.77이 게이트웨이로 위장한 ARP 스푸핑"
   ],
   "answer": 3,
   "explanation": "게이트웨이와 192.0.2.77이 같은 MAC 주소를 가진다. 이 PC가 게이트웨이로 보내는 프레임은 192.0.2.77로 가므로 ARP 스푸핑을 의심한다. 스위치 재밍은 스위치의 MAC 주소 표를 가득 채우는 공격이고, DNS 캐시 포이즈닝은 도메인과 IP의 대응을 속이므로 ARP 표에 나타나지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u03-c04-q2",
   "conceptId": "ew2-u03-c04",
   "type": "mc",
   "stem": "외부와 연결된 경계 라우터에서 출구 필터링(Egress Filtering)으로 차단해야 하는 패킷은?",
   "choices": [
    "내부에서 외부로 나가는데 출발지 IP가 내부망 대역이 아닌 패킷",
    "외부에서 내부로 들어오는데 출발지 IP가 내부망 대역인 패킷",
    "내부에서 외부로 나가는데 목적지 IP가 외부 주소인 패킷",
    "외부에서 내부로 들어오는데 목적지 IP가 내부 서버인 패킷"
   ],
   "answer": 0,
   "explanation": "출구 필터링은 나가는 패킷의 출발지를 본다. 내부 주소가 아닌 출발지를 달고 나가면 내부 호스트가 주소를 위조한 것이다. 출발지가 내부 주소인 패킷이 밖에서 들어오는 경우를 막는 것은 입구 필터링이다. 나머지 두 경우는 정상 통신의 모습이다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u03-c04-q3",
   "conceptId": "ew2-u03-c04",
   "type": "mc",
   "stem": "라우터가 패킷의 출발지 주소를 라우팅 표에서 찾아, 그 주소로 가는 최적 경로의 인터페이스로 들어온 패킷만 통과시키는 기능은?",
   "choices": [
    "uRPF 느슨한(loose) 모드",
    "동적 ARP 검사(DAI)",
    "uRPF 엄격(strict) 모드",
    "포트 미러링"
   ],
   "answer": 2,
   "explanation": "출발지로 돌아가는 최적 경로의 인터페이스와 실제로 들어온 인터페이스가 같은지까지 보는 것은 uRPF 엄격 모드이다. 느슨한 모드는 출발지로 가는 경로가 라우팅 표에 있는지만 본다. DAI는 ARP 패킷을 검사하고, 포트 미러링은 트래픽을 복사하는 기능이다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u03-c04-q4",
   "conceptId": "ew2-u03-c04",
   "type": "mc",
   "stem": "DNS 캐시 포이즈닝에 대한 대응으로 적절하지 않은 것은?",
   "choices": [
    "재귀 질의를 내부 사용자에게만 허용한다",
    "DNSSEC을 적용해 응답의 서명을 검증한다",
    "질의 ID를 예측할 수 없게 무작위로 만든다",
    "질의의 출발지 포트를 53번으로 고정한다"
   ],
   "answer": 3,
   "explanation": "출발지 포트를 고정하면 위조 응답이 맞혀야 할 값이 줄어 오히려 위험하다. 출발지 포트도 질의마다 무작위로 바꿔야 한다. 재귀 질의 제한, DNSSEC 검증, 질의 ID 무작위화는 모두 위조 응답이 캐시에 들어가는 것을 어렵게 한다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u03-c04-q5",
   "conceptId": "ew2-u03-c04",
   "type": "mc",
   "stem": "IP 주소만 보고 비밀번호 없이 접속을 허용하는 서버 간 신뢰 관계를 악용하는 공격과, 그 근본 대응을 옳게 짝지은 것은?",
   "choices": [
    "ARP 스푸핑 - ARP 캐시의 유지 시간을 늘려 갱신을 줄인다",
    "DNS 스푸핑 - hosts.equiv 파일에 신뢰할 서버를 더 등록한다",
    "IP 스푸핑 - IP 기반 신뢰를 없애고 SSH 같은 암호 기반 인증을 쓴다",
    "이메일 스푸핑 - 발신 서버의 SMTP 포트를 다른 번호로 바꾼다"
   ],
   "answer": 2,
   "explanation": "hosts.equiv나 .rhosts처럼 출발지 IP를 믿는 구조는 출발지를 위조하는 IP 스푸핑에 취약하다. 주소가 아니라 키나 비밀번호로 인증하는 SSH로 바꾸는 것이 근본 대응이다. 신뢰 서버를 더 등록하면 위험이 커지고, 포트 번호나 캐시 시간을 바꾸는 것은 위장을 막지 못한다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u03-c04-q6",
   "conceptId": "ew2-u03-c04",
   "type": "short",
   "stem": "스위치의 동적 ARP 검사(DAI)는 어떤 기능이 만들어 둔 IP-MAC 대응표(바인딩 데이터베이스)와 ARP 패킷을 비교한다. 이 대응표를 만드는 스위치 기능의 이름을 쓰시오.",
   "answers": [
    [
     "DHCP 스누핑",
     "DHCP snooping",
     "DHCP 스누핑 기능",
     "디에이치씨피 스누핑",
     "DHCP 스누핑(DHCP snooping)"
    ]
   ],
   "explanation": "DHCP 스누핑은 DHCP로 주소를 나눠 준 기록을 바탕으로 IP-MAC 대응표를 만든다. DAI는 이 표와 맞지 않는 ARP 패킷을 버려 ARP 스푸핑을 막는다.",
   "difficulty": 3
  },
  {
   "id": "ew2-u03-c05-q1",
   "conceptId": "ew2-u03-c05",
   "type": "mc",
   "stem": "출발지 MAC 주소가 서로 다른 프레임을 대량으로 보내 스위치가 허브처럼 동작하게 만드는 공격은?",
   "choices": [
    "ICMP 리다이렉트(ICMP Redirect)",
    "스위치 재밍(MAC Flooding)",
    "포트 미러링(Port Mirroring)",
    "ARP 리다이렉트(ARP Redirect)"
   ],
   "answer": 1,
   "explanation": "스위치의 MAC 주소 표가 가득 차면 표에 없는 목적지의 프레임이 모든 포트로 나가므로 스니핑이 가능해진다. ICMP 리다이렉트는 경로 안내 메시지를, ARP 리다이렉트는 게이트웨이의 MAC 주소를 위조한다. 포트 미러링은 트래픽을 복사하는 관리 기능이다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u03-c05-q2",
   "conceptId": "ew2-u03-c05",
   "type": "mc",
   "stem": "의심되는 호스트의 IP 주소는 그대로 두고 목적지 MAC 주소만 네트워크에 없는 값으로 바꾼 ping을 보냈더니 응답이 돌아왔다. 판단으로 가장 적절한 것은?",
   "choices": [
    "그 호스트의 랜카드가 무차별 모드로 동작하고 있다",
    "그 호스트의 방화벽이 ICMP를 모두 차단하고 있다",
    "그 호스트의 ARP 캐시가 정적 항목으로 고정되어 있다",
    "그 호스트가 연결된 스위치 포트에 포트 보안이 적용되어 있다"
   ],
   "answer": 0,
   "explanation": "정상 상태의 랜카드는 자신의 MAC 주소가 아닌 프레임을 버리므로 ping에 응답할 수 없다. 응답했다면 목적지와 관계없이 프레임을 받아들이는 무차별 모드, 곧 스니퍼를 의심한다. ICMP를 차단했다면 응답이 오지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u03-c05-q3",
   "conceptId": "ew2-u03-c05",
   "type": "mc",
   "stem": "네트워크 관리자가 존재하지 않는 여러 IP 주소로 ping을 보낸 뒤 DNS 서버의 기록을 살폈다. 이 방법으로 스니퍼를 찾는 근거로 옳은 것은?",
   "choices": [
    "많은 스니퍼가 수집한 IP 주소의 이름을 알아내려고 역방향 조회를 한다",
    "스니퍼는 동작하는 동안 자신의 DNS 캐시를 주기적으로 삭제한다",
    "무차별 모드의 랜카드는 모든 DNS 질의에 대신 응답한다",
    "스니퍼는 DNS 서버의 영역 정보를 통째로 전송받아야 동작한다"
   ],
   "answer": 0,
   "explanation": "존재하지 않는 주소는 정상 사용자가 조회할 이유가 없다. 그 주소의 역방향 DNS 조회가 발생했다면 지나가는 패킷을 엿본 스니퍼가 이름을 알아내려 한 것으로 볼 수 있다. 랜카드의 모드와 DNS 응답은 관련이 없다.",
   "difficulty": 3
  },
  {
   "id": "ew2-u03-c05-q4",
   "conceptId": "ew2-u03-c05",
   "type": "mc",
   "stem": "TCP 세션 하이재킹 과정에서 ACK 폭주(ACK Storm)가 생기는 직접적인 이유는?",
   "choices": [
    "서버의 연결 대기열이 SYN 패킷으로 가득 차기 때문이다",
    "양쪽이 기대하는 순서번호가 어긋나 ACK를 되풀이하기 때문이다",
    "공격자가 브로드캐스트 주소로 ICMP 요청을 보내기 때문이다",
    "스위치의 MAC 주소 표가 넘쳐 프레임이 모든 포트로 나가기 때문이다"
   ],
   "answer": 1,
   "explanation": "세션에 공격자의 데이터가 끼어들면 정상 클라이언트와 서버의 순서번호가 맞지 않는 비동기화 상태가 된다. TCP는 범위를 벗어난 세그먼트에 현재 기대하는 번호를 담은 ACK로 답하므로 이 교환이 반복된다. 대기열이 차는 것은 SYN Flooding, 브로드캐스트 ICMP는 스머프 공격이다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u03-c05-q5",
   "conceptId": "ew2-u03-c05",
   "type": "mc",
   "stem": "스니핑과 세션 하이재킹의 피해를 줄이는 대책으로 가장 효과가 작은 것은?",
   "choices": [
    "스위치 포트마다 학습할 수 있는 MAC 주소 수를 제한한다",
    "원격 접속과 파일 전송을 SSH 기반 서비스로 바꾼다",
    "Telnet의 포트 번호를 기본값과 다르게 바꾼다",
    "중요한 작업을 하기 전에 사용자를 다시 인증한다"
   ],
   "answer": 2,
   "explanation": "Telnet은 포트 번호를 바꿔도 내용이 평문으로 흐르므로 엿보거나 가로채는 것을 막지 못한다. 포트 보안은 스위치 재밍을 막고, SSH는 내용을 암호화하며, 재인증은 가로챈 세션으로 할 수 있는 일을 제한한다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u03-c05-q6",
   "conceptId": "ew2-u03-c05",
   "type": "short",
   "stem": "랜카드가 목적지 MAC 주소와 관계없이 도착하는 모든 프레임을 받아들이는 동작 모드의 이름을 쓰시오.",
   "answers": [
    [
     "무차별 모드",
     "무차별",
     "promiscuous mode",
     "promiscuous",
     "프러미스큐어스 모드",
     "프로미스큐어스 모드",
     "프로미스큐어스",
     "프러미스큐어스",
     "무차별 모드(promiscuous mode)",
     "promisc",
     "promisc mode",
     "프로미스 모드"
    ]
   ],
   "explanation": "무차별 모드(Promiscuous Mode)에서는 자신에게 온 것이 아닌 프레임도 버리지 않고 운영체제로 넘긴다. 패킷 분석 도구와 스니퍼가 이 모드를 사용한다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u04-c01-q1",
   "conceptId": "ew2-u04-c01",
   "type": "mc",
   "stem": "TLS의 하위 프로토콜 가운데, 상위 프로토콜에서 받은 데이터를 나누고 암호화와 무결성 처리를 해서 TCP로 넘기는 것은?",
   "choices": [
    "Handshake 프로토콜",
    "Alert 프로토콜",
    "Change Cipher Spec 프로토콜",
    "Record 프로토콜"
   ],
   "answer": 3,
   "explanation": "Record 프로토콜은 응용 데이터뿐 아니라 다른 하위 프로토콜의 메시지도 실어 나르며 암호화와 무결성 처리를 맡는다. Handshake는 협상·인증·키 교환을, Alert는 오류와 종료 통지를, Change Cipher Spec은 협상한 암호를 적용한다는 신호를 담당한다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u04-c01-q2",
   "conceptId": "ew2-u04-c01",
   "type": "mc",
   "stem": "암호 스위트 TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256에 대한 설명으로 옳은 것은?",
   "choices": [
    "사전 마스터 비밀을 서버의 RSA 공개키로 암호화해 보낸다",
    "데이터 암호화에는 CBC 모드의 AES를 쓴다",
    "서버 인증에는 RSA 서명을, 키 교환에는 ECDHE를 쓴다",
    "SHA256은 데이터를 암호화하는 대칭키 알고리즘이다"
   ],
   "answer": 2,
   "explanation": "WITH 앞은 키 교환과 인증, 뒤는 대칭 암호와 해시를 나타낸다. 키 교환은 ECDHE, 인증은 RSA이므로 사전 마스터 비밀을 RSA로 암호화해 보내는 방식이 아니다. 대칭 암호는 GCM 모드의 128비트 AES이고, SHA256은 해시 함수이다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c01-q3",
   "conceptId": "ew2-u04-c01",
   "type": "mc",
   "stem": "TLS 1.3이 TLS 1.2와 달라진 점으로 옳지 않은 것은?",
   "choices": [
    "고정 RSA 키 교환을 기본 방식으로 채택했다",
    "대칭 암호를 AEAD 방식만 쓰도록 정리했다",
    "ServerHello 다음의 핸드셰이크 메시지를 암호화한다",
    "처음 맺는 연결의 핸드셰이크 왕복 횟수를 줄였다"
   ],
   "answer": 0,
   "explanation": "TLS 1.3은 전방향 안전성이 없는 고정 RSA와 고정 DH 키 교환을 없앴다. 대칭 암호는 GCM, CCM, ChaCha20-Poly1305 같은 AEAD만 남았고, 인증서를 포함해 ServerHello 다음 메시지가 암호화되며, 첫 연결은 1-RTT로 줄었다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c01-q4",
   "conceptId": "ew2-u04-c01",
   "type": "mc",
   "stem": "공격자가 암호화된 통신을 모두 저장해 두었다가 1년 뒤 서버의 개인키를 손에 넣었다. 그래도 과거의 통신 내용을 풀 수 없게 하려면 어떤 키 교환 방식을 썼어야 하는가?",
   "choices": [
    "RSA 키 교환",
    "고정(static) DH",
    "고정(static) ECDH",
    "ECDHE"
   ],
   "answer": 3,
   "explanation": "전방향 안전성을 얻으려면 연결마다 새로 만들고 버리는 임시 키를 써야 한다. 끝의 E(Ephemeral)가 임시 키를 뜻한다. RSA 키 교환이나 고정 DH·ECDH는 오래 쓰는 개인키에 의존하므로 그 키가 유출되면 과거 통신도 풀린다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c01-q5",
   "conceptId": "ew2-u04-c01",
   "type": "mc",
   "stem": "SSL/TLS 관련 취약점과 그 원인을 옳게 연결한 것은?",
   "choices": [
    "POODLE - TLS 1.3의 0-RTT 데이터를 재전송할 수 있는 약점",
    "Heartbleed - OpenSSL 하트비트 구현의 길이 검사 누락",
    "DROWN - 수출용으로 길이를 줄인 DHE 키를 쓰게 하는 약점",
    "Logjam - SSL 2.0을 지원하는 서버의 RSA 처리 약점"
   ],
   "answer": 1,
   "explanation": "Heartbleed는 프로토콜 설계가 아니라 OpenSSL 구현의 결함으로, 요청한 길이만큼 메모리 내용이 새어 나갔다. POODLE은 SSL 3.0의 CBC 패딩 약점이고, DROWN은 SSL 2.0을 지원하는 서버의 약점이며, 수출용 DHE 키로 낮추는 것은 Logjam이다.",
   "difficulty": 3
  },
  {
   "id": "ew2-u04-c01-q6",
   "conceptId": "ew2-u04-c01",
   "type": "short",
   "stem": "웹 서버의 응답에 다음 헤더가 있다. 브라우저가 정해진 기간 동안 HTTPS로만 접속하게 하는 이 보안 기능의 영문 약어를 쓰시오.",
   "code": "Strict-Transport-Security: max-age=31536000; includeSubDomains",
   "answers": [
    [
     "HSTS",
     "HTTP Strict Transport Security",
     "에이치에스티에스"
    ]
   ],
   "explanation": "HSTS(HTTP Strict Transport Security)이다. max-age는 이 정책을 기억할 시간(초)이고, includeSubDomains는 하위 도메인에도 적용하라는 뜻이다. HTTPS를 HTTP로 낮추는 공격을 막는다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c02-q1",
   "conceptId": "ew2-u04-c02",
   "type": "mc",
   "stem": "IPSec의 AH와 ESP를 비교한 설명으로 옳은 것은?",
   "choices": [
    "ESP의 인증 범위에는 맨 바깥쪽 IP 헤더가 포함된다",
    "AH는 패킷의 무결성과 출처를 인증하지만 내용을 암호화하지 않는다",
    "AH는 기밀성을, ESP는 출처 인증만을 제공한다",
    "AH와 ESP는 모두 TCP 위에서 동작하는 응용 계층 프로토콜이다"
   ],
   "answer": 1,
   "explanation": "AH에는 암호화 기능이 없고 무결성, 출처 인증, 재전송 방지를 제공한다. ESP는 암호화를 제공하며 인증 범위는 ESP 헤더부터 트레일러까지라 바깥 IP 헤더는 빠진다. 둘 다 IP 바로 위에 놓이는 네트워크 계층 보안 프로토콜이다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u04-c02-q2",
   "conceptId": "ew2-u04-c02",
   "type": "mc",
   "stem": "본사와 지사의 보안 게이트웨이 사이에서 ESP 터널 모드를 쓸 때, 공중망에서 패킷을 엿본 사람이 볼 수 있는 것은?",
   "choices": [
    "실제 통신하는 두 PC의 IP 주소",
    "TCP 헤더의 목적지 포트 번호",
    "응용 프로그램이 보낸 데이터의 앞부분",
    "두 보안 게이트웨이의 IP 주소"
   ],
   "answer": 3,
   "explanation": "터널 모드는 원래 IP 패킷 전체를 암호화하고 게이트웨이 주소를 담은 새 IP 헤더를 붙인다. 따라서 밖에서는 두 게이트웨이의 주소만 보인다. 원래 IP 헤더에 있는 PC의 주소, TCP 포트, 데이터는 모두 암호화된 부분에 들어 있다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c02-q3",
   "conceptId": "ew2-u04-c02",
   "type": "mc",
   "stem": "AH를 적용한 패킷이 NAT 장비를 지나면 수신 측에서 검증에 실패한다. 그 이유로 옳은 것은?",
   "choices": [
    "AH가 인증하는 IP 헤더의 주소를 NAT가 바꾸기 때문이다",
    "AH가 IP 헤더를 암호화하므로 NAT 장비가 주소를 읽지 못하기 때문이다",
    "NAT가 AH 헤더의 SPI 값을 장비의 포트 번호로 바꾸기 때문이다",
    "AH는 터널 모드를 지원하지 않아 새 IP 헤더를 붙일 수 없기 때문이다"
   ],
   "answer": 0,
   "explanation": "AH는 전송 중 변하지 않아야 하는 IP 헤더 필드를 인증값 계산에 넣으며, 출발지와 목적지 주소가 여기에 포함된다. NAT가 주소를 바꾸면 수신 측이 계산한 값과 달라진다. AH는 암호화를 하지 않으며 전송 모드와 터널 모드를 모두 지원한다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c02-q4",
   "conceptId": "ew2-u04-c02",
   "type": "mc",
   "stem": "IPSec 수신 측의 재전송 방지 윈도우 크기가 64이고, 지금까지 받은 가장 큰 순서번호가 500이다. 다음 중 윈도우를 벗어나 폐기되는 패킷의 순서번호는? (모두 처음 도착한 번호로 가정한다)",
   "choices": [
    "437",
    "470",
    "436",
    "501"
   ],
   "answer": 2,
   "explanation": "윈도우는 가장 큰 번호를 포함해 64개이므로 500-64+1=437부터 500까지이다. 436은 창의 왼쪽 끝보다 작아 폐기된다. 437과 470은 창 안이고, 501은 창보다 큰 새 번호이므로 인증에 성공하면 창이 오른쪽으로 이동한다.",
   "difficulty": 3
  },
  {
   "id": "ew2-u04-c02-q5",
   "conceptId": "ew2-u04-c02",
   "type": "mc",
   "stem": "VPN 기술에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "SSL VPN은 웹 브라우저로 접속할 수 있어 이동 근무자에게 편리하다",
    "IPSec VPN은 네트워크 계층에서 동작해 응용 프로그램을 고치지 않아도 된다",
    "MPLS VPN은 레이블로 고객의 트래픽을 나누며 암호화를 기본으로 제공하지 않는다",
    "L2TP는 자체 암호화 기능이 강력해 IPSec과 함께 쓰지 않는다"
   ],
   "answer": 3,
   "explanation": "L2TP는 터널을 만드는 2계층 프로토콜일 뿐 자체 암호화가 없어 보통 IPSec과 함께 쓴다. SSL VPN은 TLS를 이용해 브라우저로 접속할 수 있고, IPSec은 IP 계층에서 처리하므로 응용 프로그램과 무관하며, MPLS VPN은 통신사 망에서 레이블로 분리하는 방식이다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c02-q6",
   "conceptId": "ew2-u04-c02",
   "type": "short",
   "stem": "IKE에 대한 설명의 빈칸 ①, ②에 들어갈 포트 번호를 쓰시오. IKE는 기본으로 UDP ( ① )번 포트를 쓰고, 통신 경로에 NAT가 있으면 UDP ( ② )번 포트로 바꾸어 통신한다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "500",
     "500번",
     "UDP 500"
    ],
    [
     "4500",
     "4500번",
     "UDP 4500"
    ]
   ],
   "explanation": "IKE는 UDP 500번을 쓴다. 경로에 NAT가 있으면 UDP 4500번으로 옮기고, ESP 패킷도 UDP 4500번으로 감싸서 보낸다. 이를 NAT-T(NAT Traversal)라고 한다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c03-q1",
   "conceptId": "ew2-u04-c03",
   "type": "mc",
   "stem": "다음 설명에 해당하는 방화벽 구축 형태는?",
   "code": "- 두 대의 스크리닝 라우터 사이에 별도의 중간 네트워크를 둔다.\n- 외부에 공개하는 서버와 배스천 호스트를 그 중간 네트워크에 배치한다.\n- 여러 단계를 거쳐야 내부망에 닿으므로 안전하지만 비용과 관리 부담이 크다.",
   "choices": [
    "스크린드 호스트",
    "듀얼홈드 게이트웨이",
    "스크린드 서브넷",
    "스크리닝 라우터"
   ],
   "answer": 2,
   "explanation": "두 라우터 사이의 중간 네트워크(DMZ)에 배스천 호스트를 두는 것은 스크린드 서브넷이다. 스크린드 호스트는 라우터 한 대와 내부망의 배스천 호스트로 이루어져 DMZ가 없다. 듀얼홈드 게이트웨이는 랜카드가 두 개인 배스천 호스트 하나로 망을 나눈다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u04-c03-q2",
   "conceptId": "ew2-u04-c03",
   "type": "mc",
   "stem": "듀얼홈드 게이트웨이를 방화벽으로 쓸 때 반드시 갖추어야 할 조건은?",
   "choices": [
    "두 랜카드에 같은 네트워크 대역의 IP 주소를 할당한다",
    "두 랜카드 사이의 IP 포워딩을 끈다",
    "외부망 쪽 라우터를 두 대 이상 두어 DMZ를 만든다",
    "내부망의 DB 서버를 배스천 호스트에 함께 설치한다"
   ],
   "answer": 1,
   "explanation": "듀얼홈드 게이트웨이는 내부와 외부가 배스천 호스트의 프록시를 거쳐서만 통신하게 하는 구조이다. IP 포워딩이 켜져 있으면 패킷이 검사 없이 지나가므로 방화벽 구실을 못 한다. 배스천 호스트에는 꼭 필요한 기능만 남겨야 하므로 DB를 함께 두면 안 된다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c03-q3",
   "conceptId": "ew2-u04-c03",
   "type": "mc",
   "stem": "라우터 인터페이스에 다음 ACL만 적용했다. 외부 호스트가 192.0.2.10의 DNS 서비스(UDP 53)로 보낸 패킷의 처리 결과와 이유로 옳은 것은?",
   "code": "access-list 110 deny   tcp any host 192.0.2.10 eq 23\naccess-list 110 permit tcp any 192.0.2.0 0.0.0.255 eq 80",
   "choices": [
    "일치하는 줄이 없어 목록 끝의 암묵적 거부로 차단된다",
    "일치하는 줄이 없으므로 기본 정책에 따라 허용된다",
    "첫째 줄의 목적지 주소가 같으므로 첫째 줄로 차단된다",
    "둘째 줄의 목적지 대역에 속하므로 둘째 줄로 허용된다"
   ],
   "answer": 0,
   "explanation": "두 줄 모두 TCP만 대상으로 하므로 UDP 패킷은 어느 줄과도 일치하지 않는다. ACL 끝에는 표시되지 않는 전체 거부가 있어 차단된다. 확장 ACL은 프로토콜과 포트까지 모두 맞아야 일치한 것으로 보므로 주소만 같아서는 적용되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c03-q4",
   "conceptId": "ew2-u04-c03",
   "type": "mc",
   "stem": "서버에 다음 규칙을 차례로 입력했다. 새로 맺는 연결에 대한 설명으로 옳은 것은?",
   "code": "iptables -P INPUT DROP\niptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT\niptables -A INPUT -p tcp -s 192.0.2.0/24 --dport 22 -j ACCEPT\niptables -A INPUT -p tcp --dport 22 -j DROP\niptables -A INPUT -p tcp -s 203.0.113.7 --dport 22 -j ACCEPT\niptables -A INPUT -p tcp --dport 443 -j ACCEPT",
   "choices": [
    "203.0.113.7에서 오는 SSH 접속은 차단된다",
    "203.0.113.7에서 오는 SSH 접속은 허용된다",
    "203.0.113.7에서 오는 HTTPS 접속은 차단된다",
    "192.0.2.50에서 오는 SSH 접속은 차단된다"
   ],
   "answer": 0,
   "explanation": "규칙은 위에서부터 비교한다. 203.0.113.7의 SSH 접속은 출발지를 가리지 않는 22번 DROP 규칙에 먼저 걸리므로 그 아래의 허용 규칙까지 가지 못한다. 443번은 출발지와 관계없이 허용되고, 192.0.2.50은 192.0.2.0/24에 속해 SSH가 허용된다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c03-q5",
   "conceptId": "ew2-u04-c03",
   "type": "mc",
   "stem": "iptables에서 접속을 막으면서 그 기록도 남기려고 한다. 같은 조건의 규칙 두 개를 넣는 순서와 이유로 옳은 것은?",
   "choices": [
    "DROP 규칙을 LOG 규칙보다 위에 둔다. 먼저 버린 패킷만 골라서 기록해야 하기 때문이다",
    "LOG 규칙을 DROP 규칙보다 위에 둔다. LOG는 기록 후 다음 규칙으로 가기 때문이다",
    "LOG 규칙만 넣으면 된다. LOG는 기록한 뒤 패킷을 버리기 때문이다",
    "두 규칙의 순서는 상관없다. 일치하는 모든 규칙이 실행되기 때문이다"
   ],
   "answer": 1,
   "explanation": "LOG는 처리를 끝내지 않는 타깃이라 기록 후 다음 규칙으로 넘어간다. 반면 DROP은 그 자리에서 처리를 끝내므로 DROP이 위에 있으면 아래의 LOG까지 가지 못한다. LOG만 두면 기록될 뿐 차단 여부는 이후 규칙이나 기본 정책이 정한다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c03-q6",
   "conceptId": "ew2-u04-c03",
   "type": "short",
   "stem": "리눅스 서버를 내부망과 외부망 사이의 방화벽으로 쓴다. 이 서버 자신이 목적지가 아니라 서버를 거쳐 가는 패킷을 허용하거나 차단하려면 iptables filter 테이블의 어느 체인에 규칙을 넣어야 하는지 체인 이름을 쓰시오.",
   "answers": [
    [
     "FORWARD",
     "FORWARD 체인",
     "포워드",
     "포워드 체인"
    ]
   ],
   "explanation": "FORWARD 체인은 서버를 거쳐 다른 곳으로 가는 패킷을 다룬다. INPUT은 서버 자신이 목적지인 패킷, OUTPUT은 서버가 만들어 내보내는 패킷을 다룬다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u04-c04-q1",
   "conceptId": "ew2-u04-c04",
   "type": "mc",
   "stem": "한 회사의 IDS가 한 달 동안 아무 경보도 내지 않았는데, 사고 조사 결과 그 기간에 새로운 수법의 침입이 세 차례 있었던 것으로 밝혀졌다. 이 상황을 나타내는 용어와 관련이 깊은 탐지 방식을 옳게 짝지은 것은?",
   "choices": [
    "오탐(False Positive) - 시그니처에 의존하는 오용 탐지",
    "미탐(False Negative) - 정상 행위를 학습하는 이상 탐지",
    "미탐(False Negative) - 시그니처에 의존하는 오용 탐지",
    "오탐(False Positive) - 정상 행위를 학습하는 이상 탐지"
   ],
   "answer": 2,
   "explanation": "실제 공격을 놓친 것은 미탐이다. 오용 탐지는 알려진 공격의 패턴과 비교하므로 패턴이 없는 새로운 공격을 놓치기 쉽다. 오탐은 정상 행위를 공격으로 잘못 알리는 것이며 이상 탐지에서 많이 생긴다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c04-q2",
   "conceptId": "ew2-u04-c04",
   "type": "mc",
   "stem": "네트워크 트래픽의 복사본을 받아 검사하는 미러링 방식과 비교할 때, 인라인 방식의 특징으로 옳은 것은?",
   "choices": [
    "장비에 장애가 생겨도 통신에 영향이 없지만 직접 차단하기는 어렵다",
    "스위치의 SPAN 포트만 있으면 기존 회선을 바꾸지 않고 설치할 수 있다",
    "암호화된 트래픽의 내용도 복호화 과정 없이 검사할 수 있다",
    "악성 패킷을 즉시 버릴 수 있지만 장비 장애가 통신에 영향을 준다"
   ],
   "answer": 3,
   "explanation": "인라인 방식은 모든 트래픽이 장비를 통과하므로 즉시 차단할 수 있는 대신 장애나 지연이 통신에 바로 나타난다. 장애 영향이 없고 SPAN 포트로 간단히 설치하는 것은 미러링 방식의 특징이다. 암호화된 내용은 어느 방식이든 복호화하지 않으면 볼 수 없다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u04-c04-q3",
   "conceptId": "ew2-u04-c04",
   "type": "mc",
   "stem": "다음 Snort 규칙에 대한 설명으로 옳은 것은?",
   "code": "alert tcp !192.0.2.0/24 any -> 192.0.2.0/24 21 (msg:\"FTP root login\"; content:\"USER root\"; nocase; sid:1000201; rev:1;)",
   "choices": [
    "192.0.2.0/24 안의 호스트끼리 21번 포트로 주고받는 패킷만 검사한다",
    "조건에 맞는 패킷을 차단하고 출발지에 RST를 보낸다",
    "외부에서 192.0.2.0/24의 21번 포트로 오는 TCP 패킷을 검사한다",
    "페이로드에 대문자 USER와 소문자 root가 정확히 있을 때만 일치한다"
   ],
   "answer": 2,
   "explanation": "출발지의 느낌표(!)는 부정을 뜻하므로 192.0.2.0/24 밖에서 들어오는 패킷이 대상이다. 동작이 alert이므로 경보와 기록만 하며, 차단하고 거부 응답을 보내는 동작은 reject이다. nocase가 있으므로 대소문자를 구분하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c04-q4",
   "conceptId": "ew2-u04-c04",
   "type": "mc",
   "stem": "Snort 규칙의 옵션 content:\"LOGIN\"; offset:4; depth:20; 이 뜻하는 것은?",
   "choices": [
    "페이로드의 처음 4바이트를 건너뛰고 그다음 20바이트 안에서 LOGIN을 찾는다",
    "페이로드의 처음 20바이트를 건너뛰고 그다음 4바이트 안에서 LOGIN을 찾는다",
    "페이로드의 끝에서부터 20바이트 안에 LOGIN이 네 번 이상 나오는지 센다",
    "IP 헤더의 시작에서 4바이트 뒤부터 20바이트 안에서 LOGIN을 찾는다"
   ],
   "answer": 0,
   "explanation": "offset은 페이로드의 처음에서 건너뛸 바이트 수이고, depth는 그 지점부터 살펴볼 바이트 수이다. 두 값을 바꿔 읽지 않도록 한다. 검사 대상은 IP 헤더가 아니라 페이로드이며, 나온 횟수를 세는 옵션도 아니다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c04-q5",
   "conceptId": "ew2-u04-c04",
   "type": "mc",
   "stem": "다음 옵션이 있는 Snort 규칙에, 같은 출발지에서 온 패킷이 30초 동안 25번 일치했다. 발생하는 경보의 횟수는? (이 30초는 하나의 60초 구간 안에 있다)",
   "code": "threshold: type threshold, track by_src, count 10, seconds 60;",
   "choices": [
    "1번",
    "10번",
    "25번",
    "2번"
   ],
   "answer": 3,
   "explanation": "type threshold는 count만큼 일치할 때마다 경보하므로 10번째와 20번째에 경보가 나고, 남은 5번은 10번을 채우지 못한다. type both라면 한 구간에 1번, type limit이라면 처음 10번까지 경보한다.",
   "difficulty": 3
  },
  {
   "id": "ew2-u04-c04-q6",
   "conceptId": "ew2-u04-c04",
   "type": "short",
   "stem": "일부러 취약해 보이게 만들어 공격자를 유인하고, 그 행동을 관찰해 공격 수법을 분석하는 시스템의 이름을 쓰시오.",
   "answers": [
    [
     "허니팟",
     "honeypot",
     "honey pot",
     "허니포트",
     "허니 팟",
     "허니팟(honeypot)"
    ]
   ],
   "explanation": "허니팟(Honeypot)이다. 정상 사용자가 접속할 이유가 없는 시스템이므로 들어온 접근은 모두 의심할 수 있다. 여러 허니팟으로 네트워크를 꾸미면 허니넷이라고 한다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u04-c06-q1",
   "conceptId": "ew2-u04-c06",
   "type": "mc",
   "stem": "SDN(Software-Defined Networking)에 대한 설명으로 옳은 것은?",
   "choices": [
    "방화벽 같은 네트워크 기능을 범용 서버의 가상머신에서 실행하는 것을 가리킨다",
    "제어 평면과 데이터 평면을 분리하고 중앙에서 제어한다",
    "장비마다 제어 기능을 따로 두므로 컨트롤러 장애의 영향을 받지 않는다",
    "SWG와 CASB 같은 보안 기능을 광역망과 묶어 클라우드로 제공한다"
   ],
   "answer": 1,
   "explanation": "SDN의 핵심은 제어 평면과 데이터 평면의 분리와 중앙 컨트롤러이다. 네트워크 기능을 가상머신에서 실행하는 것은 NFV이고, 광역망과 보안 기능을 묶어 클라우드로 제공하는 것은 SASE이다. SDN은 제어가 컨트롤러에 모이므로 컨트롤러가 단일 장애점이 될 수 있다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u04-c06-q2",
   "conceptId": "ew2-u04-c06",
   "type": "mc",
   "stem": "직원들이 회사 승인 없이 여러 클라우드 저장 서비스에 업무 파일을 올리고 있다. 사용자와 클라우드 서비스 사이에서 사용 현황을 파악하고 정책을 적용하려고 할 때 가장 적합한 기술은?",
   "choices": [
    "NFV",
    "CASB",
    "NDR",
    "FWaaS"
   ],
   "answer": 1,
   "explanation": "CASB는 사용자와 클라우드 서비스 사이에 놓여 어떤 서비스를 쓰는지 보여 주고 접근 통제와 유출 방지 정책을 적용한다. NFV는 네트워크 기능을 가상화하는 기술이고, NDR은 네트워크 트래픽을 분석해 위협을 탐지하며, FWaaS는 방화벽을 클라우드 서비스로 제공하는 것이다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c06-q3",
   "conceptId": "ew2-u04-c06",
   "type": "mc",
   "stem": "기존 원격접속 VPN과 비교한 ZTNA의 특징으로 옳은 것은?",
   "choices": [
    "한 번 인증하면 내부망의 모든 자원을 신뢰받은 상태로 쓸 수 있다",
    "사내에서 접속한 기기는 검증을 생략하고 접근을 허용한다",
    "접속한 기기의 보안 상태는 접근 판단에 반영하지 않는다",
    "사용자는 내부망 전체가 아니라 허용된 애플리케이션에만 연결된다"
   ],
   "answer": 3,
   "explanation": "ZTNA는 제로 트러스트 원칙에 따라 애플리케이션 단위로 접근을 허용하고, 위치와 관계없이 신원과 기기 상태를 확인한다. 한 번 인증한 뒤 내부망 전체를 신뢰하거나 사내 기기라고 검증을 생략하는 것은 제로 트러스트가 버리려는 가정이다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u04-c06-q4",
   "conceptId": "ew2-u04-c06",
   "type": "mc",
   "stem": "AWS의 보안 그룹에서 인바운드로 TCP 443만 허용하고 아웃바운드 규칙은 모두 지웠다. 외부 사용자의 HTTPS 요청에 대한 서버의 응답은 어떻게 처리되는가?",
   "choices": [
    "보안 그룹은 상태를 저장하므로 허용된 요청의 응답은 나갈 수 있다",
    "아웃바운드 규칙이 없으므로 응답 패킷은 모두 차단된다",
    "보안 그룹은 상태를 저장하지 않으므로 응답용 포트를 따로 열어야 한다",
    "인바운드에 명시적 거부 규칙이 없으므로 모든 포트의 요청과 응답이 허용된다"
   ],
   "answer": 0,
   "explanation": "보안 그룹은 상태 저장 방식이라 허용된 인바운드 요청의 응답은 아웃바운드 규칙과 관계없이 나간다. 응답을 따로 허용해야 하는 것은 상태 비저장 방식인 네트워크 ACL이다. 보안 그룹은 허용 규칙만 쓰며, 허용하지 않은 포트는 막힌다.",
   "difficulty": 3
  },
  {
   "id": "ew2-u04-c06-q5",
   "conceptId": "ew2-u04-c06",
   "type": "mc",
   "stem": "다음 설명에 해당하는 보안 솔루션은?",
   "code": "- 경보가 발생하면 미리 정한 플레이북에 따라 대응 절차를 자동으로 실행한다.\n- 여러 보안 도구를 연동해 IP 차단, 계정 잠금, 담당자 통보 같은 반복 작업을 줄인다.",
   "choices": [
    "UTM",
    "NGFW",
    "SOAR",
    "EDR"
   ],
   "answer": 2,
   "explanation": "플레이북과 자동화, 여러 보안 도구의 연동은 SOAR의 특징이다. UTM은 여러 보안 기능을 장비 한 대에 통합한 것이고, NGFW는 애플리케이션 식별과 IPS 기능을 더한 방화벽이며, EDR은 엔드포인트의 행위를 기록해 탐지·대응한다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c06-q6",
   "conceptId": "ew2-u04-c06",
   "type": "short",
   "stem": "SDN 컨트롤러와 스위치 사이에서 플로 테이블을 전달하는 데 쓰이는 대표적인 표준 프로토콜의 이름을 쓰시오.",
   "answers": [
    [
     "OpenFlow",
     "오픈플로",
     "오픈플로우",
     "Open Flow",
     "오픈 플로우",
     "OpenFlow 프로토콜"
    ]
   ],
   "explanation": "OpenFlow는 컨트롤러가 스위치의 플로 테이블을 추가·수정하게 하는 표준 프로토콜이다. 스위치는 이 표에 따라 패킷을 전달하거나 버린다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c07-q1",
   "conceptId": "ew2-u04-c07",
   "type": "mc",
   "stem": "웹 서버(192.0.2.10) 앞에서 다음과 같은 패킷이 초당 수만 개씩 이어졌다. 가장 의심되는 상황은?",
   "code": "198.51.100.14.1201 > 192.0.2.10.80: Flags [S], seq 11, win 512\n203.0.113.88.4410 > 192.0.2.10.80: Flags [S], seq 52, win 512\n192.0.2.10.80 > 198.51.100.14.1201: Flags [S.], seq 900, ack 12\n198.51.100.201.3077 > 192.0.2.10.80: Flags [S], seq 77, win 512\n192.0.2.10.80 > 203.0.113.88.4410: Flags [S.], seq 901, ack 53\n203.0.113.5.2956 > 192.0.2.10.80: Flags [S], seq 31, win 512",
   "choices": [
    "TCP 포트 스캔",
    "ARP 스푸핑",
    "TCP 세션 하이재킹",
    "SYN Flooding"
   ],
   "answer": 3,
   "explanation": "여러 출발지가 같은 80번 포트로 SYN만 보내고, 서버의 SYN+ACK에 대한 마지막 ACK가 없다. 연결 대기열을 채우는 SYN Flooding의 모습이다. 포트 스캔이라면 목적지 포트가 계속 바뀌고, 세션 하이재킹은 이미 맺어진 연결에서 일어난다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u04-c07-q2",
   "conceptId": "ew2-u04-c07",
   "type": "mc",
   "stem": "Wireshark의 표시 필터로, 192.0.2.10이 출발지이든 목적지이든 관계없이 그 호스트의 TCP 443번 통신만 보려고 한다. 옳은 것은?",
   "choices": [
    "host 192.0.2.10 and tcp port 443",
    "ip.src == 192.0.2.10 && tcp.port == 443",
    "ip.addr == 192.0.2.10 && tcp.port == 443",
    "ip.addr == 192.0.2.10 || tcp.port == 443"
   ],
   "answer": 2,
   "explanation": "ip.addr는 출발지나 목적지 중 하나가 맞으면 일치하고, 두 조건을 모두 만족해야 하므로 &&로 묶는다. host와 port를 쓰는 것은 캡처 필터의 문법이다. ip.src는 출발지인 경우만 보여 주고, ||는 둘 중 하나만 맞아도 보여 주므로 범위가 넓어진다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c07-q3",
   "conceptId": "ew2-u04-c07",
   "type": "mc",
   "stem": "다음 방화벽 로그에 대한 해석으로 가장 적절한 것은?",
   "code": "02:11:07 FW-DROP IN=eth0 SRC=203.0.113.7 DST=192.0.2.10 PROTO=TCP SPT=40112 DPT=21 SYN\n02:11:07 FW-DROP IN=eth0 SRC=203.0.113.7 DST=192.0.2.10 PROTO=TCP SPT=40112 DPT=22 SYN\n02:11:07 FW-DROP IN=eth0 SRC=203.0.113.7 DST=192.0.2.10 PROTO=TCP SPT=40112 DPT=23 SYN\n02:11:08 FW-DROP IN=eth0 SRC=203.0.113.7 DST=192.0.2.10 PROTO=TCP SPT=40112 DPT=25 SYN\n02:11:08 FW-DROP IN=eth0 SRC=203.0.113.7 DST=192.0.2.10 PROTO=TCP SPT=40112 DPT=80 SYN",
   "choices": [
    "192.0.2.10이 203.0.113.7의 40112번 포트로 접속을 시도했다",
    "203.0.113.7이 192.0.2.10에 포트 스캔을 했다",
    "여러 출발지가 192.0.2.10의 한 포트로 SYN Flooding을 했다",
    "203.0.113.7이 이미 맺은 여러 연결을 RST 패킷으로 끊었다"
   ],
   "answer": 1,
   "explanation": "한 출발지(SRC)가 1초 남짓한 동안 목적지 포트(DPT)만 바꿔 가며 SYN을 보냈으므로 포트 스캔이다. SPT는 출발지 포트이므로 40112번은 접속 대상이 아니다. SYN Flooding이라면 보통 한 포트에 대량의 SYN이 몰린다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c07-q4",
   "conceptId": "ew2-u04-c07",
   "type": "mc",
   "stem": "다음에서 설명하는 역추적 기법은?",
   "code": "- 라우터가 지나가는 패킷의 IP 헤더에 자신의 정보를 확률적으로 표시한다.\n- 피해 시스템은 충분한 수의 패킷을 모아 공격 경로를 복원한다.",
   "choices": [
    "패킷 마킹(PPM)",
    "ICMP 역추적(iTrace)",
    "로깅 기반 역추적",
    "호스트 기반 TCP 연결 역추적"
   ],
   "answer": 0,
   "explanation": "패킷의 IP 헤더에 경로 정보를 직접 표시하는 것은 패킷 마킹이며, 확률적으로 표시하는 방식을 PPM이라고 한다. iTrace는 별도의 ICMP 메시지를 보내고, 로깅은 라우터에 패킷 정보를 저장한다. TCP 연결 역추적은 경유한 시스템을 따라 연결을 거슬러 올라간다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c07-q5",
   "conceptId": "ew2-u04-c07",
   "type": "mc",
   "stem": "출발지 IP를 위조하지 않고 여러 시스템에 차례로 로그인해 경유한 공격자를 찾는 데 알맞은 역추적 분류와 그 설명으로 옳은 것은?",
   "choices": [
    "TCP 연결 역추적 - 경유한 시스템들의 연결 사슬을 거슬러 올라간다",
    "IP 패킷 역추적 - 라우터가 저장한 패킷 해시로 위조된 주소를 찾는다",
    "TCP 연결 역추적 - 라우터가 IP 헤더에 표시한 경로 정보를 모은다",
    "IP 패킷 역추적 - 경유한 시스템마다 모듈을 설치해 접속 기록을 잇는다"
   ],
   "answer": 0,
   "explanation": "여러 시스템을 경유해 로그인한 공격은 각 연결이 정상 TCP 연결이므로 연결의 사슬을 따라가는 TCP 연결 역추적이 알맞다. 호스트 기반과 네트워크 기반으로 나뉜다. 패킷 해시를 저장하거나 IP 헤더에 경로를 표시하는 것은 출발지 IP를 위조한 공격에 쓰는 IP 패킷 역추적 기법이다.",
   "difficulty": 3
  },
  {
   "id": "ew2-u04-c07-q6",
   "conceptId": "ew2-u04-c07",
   "type": "short",
   "stem": "다음 tcpdump 출력에서 켜져 있는 두 TCP 플래그의 영문 약어를 쓰시오. Flags의 S가 뜻하는 것은 ( ① ), 점(.)이 뜻하는 것은 ( ② )이다.",
   "code": "192.0.2.10.80 > 192.0.2.50.50112: Flags [S.], seq 7000, ack 1001",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "SYN",
     "SYN 플래그"
    ],
    [
     "ACK",
     "ACK 플래그"
    ]
   ],
   "explanation": "tcpdump는 SYN을 S, ACK를 점(.)으로 표시한다. 따라서 [S.]는 SYN+ACK로, 3-way 핸드셰이크의 두 번째 패킷이다. FIN은 F, RST는 R, PSH는 P로 표시한다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u04-c08-q1",
   "conceptId": "ew2-u04-c08",
   "type": "mc",
   "stem": "악성코드의 정적 분석과 동적 분석에 대한 설명으로 옳은 것은?",
   "choices": [
    "정적 분석은 악성코드를 실행해 레지스트리와 파일의 변화를 기록한다",
    "동적 분석은 패킹된 악성코드라도 실제 행위를 관찰할 수 있다",
    "동적 분석은 실행하지 않은 기능까지 포함해 코드 전체를 빠짐없이 보여 준다",
    "정적 분석은 패킹과 난독화의 영향을 받지 않아 항상 먼저 끝낼 수 있다"
   ],
   "answer": 1,
   "explanation": "패킹된 파일도 실행되면 메모리에서 풀려 동작하므로 동적 분석으로 행위를 볼 수 있다. 실행하며 변화를 기록하는 것은 동적 분석이다. 동적 분석은 그때 실행된 기능만 보여 주고, 정적 분석은 패킹과 난독화가 있으면 어려워진다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u04-c08-q2",
   "conceptId": "ew2-u04-c08",
   "type": "mc",
   "stem": "의심스러운 실행 파일을 살폈더니 다음과 같았다. 가장 적절한 판단은?",
   "code": "- 읽을 수 있는 문자열이 거의 없다.\n- 임포트 함수가 몇 개뿐이다.\n- 섹션 이름이 UPX0, UPX1이고 데이터의 엔트로피가 높다.",
   "choices": [
    "문자열이 없으므로 아무 기능도 없는 손상된 파일로 보고 분석을 끝낸다",
    "임포트 함수가 적으므로 외부와 통신하지 않는 안전한 파일이다",
    "패킹된 파일이므로 원래 코드를 풀어낸 뒤 상세 분석을 해야 한다",
    "엔트로피가 높으므로 소스 코드가 그대로 들어 있는 텍스트 파일이다"
   ],
   "answer": 2,
   "explanation": "문자열과 임포트가 적고 엔트로피가 높으며 UPX라는 섹션 이름이 보이는 것은 패킹의 전형적인 징후이다. 패킹은 원래 코드를 압축해 숨기므로 겉으로 보이는 정보만으로 기능이 없거나 안전하다고 판단할 수 없다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c08-q3",
   "conceptId": "ew2-u04-c08",
   "type": "mc",
   "stem": "격리된 가상머신에서 악성코드를 실행하면서, 어떤 파일을 만들고 어떤 레지스트리 키를 바꾸는지 실시간으로 기록하려고 한다. 가장 알맞은 도구는?",
   "choices": [
    "PEiD",
    "Ghidra",
    "VirusTotal",
    "Process Monitor"
   ],
   "answer": 3,
   "explanation": "Process Monitor는 Windows에서 파일 시스템, 레지스트리, 프로세스 활동을 실시간으로 기록한다. PEiD는 패커를 식별하는 정적 도구이고, Ghidra는 코드를 디스어셈블·디컴파일하며, VirusTotal은 여러 백신 엔진의 결과를 모아 보여 주는 서비스이다.",
   "difficulty": 1
  },
  {
   "id": "ew2-u04-c08-q4",
   "conceptId": "ew2-u04-c08",
   "type": "mc",
   "stem": "악성코드 분석을 안전하게 하기 위한 조치로 옳지 않은 것은?",
   "choices": [
    "분석을 시작하기 전에 가상머신의 스냅샷을 만들어 둔다",
    "분석용 가상머신을 업무망과 분리하고 공유 폴더를 끈다",
    "기밀이 든 의심 문서를 바로 VirusTotal에 올린다",
    "표본을 암호를 건 압축 파일로 만들어 따로 보관한다"
   ],
   "answer": 2,
   "explanation": "VirusTotal에 올린 파일은 다른 이용자에게 공유될 수 있으므로 내부 정보가 든 파일을 올리면 유출로 이어진다. 이런 파일은 해시값만 조회한다. 스냅샷, 망 분리, 암호 압축 보관은 감염 확산과 실수로 인한 실행을 막는 기본 조치이다.",
   "difficulty": 2
  },
  {
   "id": "ew2-u04-c08-q5",
   "conceptId": "ew2-u04-c08",
   "type": "short",
   "stem": "다음과 같이 strings와 condition으로 규칙을 작성해 악성코드를 찾고 분류하는 도구의 이름을 쓰시오.",
   "code": "rule demo_rule\n{\n    strings:\n        $a = \"bad.example\"\n    condition:\n        $a\n}",
   "answers": [
    [
     "YARA",
     "야라"
    ]
   ],
   "explanation": "YARA는 문자열이나 바이트 패턴을 strings에 적고, 일치로 판정할 조건을 condition에 적는다. 해시와 달리 공통된 패턴을 찾으므로 일부가 바뀐 변종도 찾아낼 수 있다.",
   "difficulty": 1
  },
  {
   "id": "ew3-u01-c01-q1",
   "conceptId": "ew3-u01-c01",
   "type": "mc",
   "stem": "FTP 능동(Active) 모드에서 데이터 연결이 맺어지는 방향으로 옳은 것은?",
   "choices": [
    "서버의 20번 포트에서 클라이언트가 알려 준 포트로 연결한다",
    "클라이언트의 임의 포트에서 서버가 알려 준 포트로 연결한다",
    "서버의 21번 포트에서 클라이언트의 20번 포트로 연결한다",
    "클라이언트의 20번 포트에서 서버의 21번 포트로 연결한다"
   ],
   "answer": 0,
   "explanation": "능동 모드에서는 클라이언트가 PORT 명령으로 자신의 IP와 포트를 알리고, 서버가 20번 포트에서 그곳으로 연결한다. 서버가 알려 준 포트로 클라이언트가 연결하는 것은 수동 모드이다. 21번은 제어 연결에 쓰는 서버 포트이다.",
   "difficulty": 1
  },
  {
   "id": "ew3-u01-c01-q2",
   "conceptId": "ew3-u01-c01",
   "type": "mc",
   "stem": "FTP 클라이언트가 PASV 명령을 보냈더니 서버가 다음과 같이 응답했다. 클라이언트가 데이터 연결을 맺을 서버의 포트 번호는?",
   "code": "227 Entering Passive Mode (192,0,2,10,156,64)",
   "choices": [
    "39936",
    "16540",
    "15664",
    "40000"
   ],
   "answer": 3,
   "explanation": "앞의 네 숫자는 IP 주소 192.0.2.10이고, 뒤의 두 숫자가 포트이다. 156 × 256 + 64 = 39936 + 64 = 40000이다. 39936은 마지막 숫자 64를 더하지 않은 값이고, 16540은 두 숫자의 순서를 바꾸어 계산한 값이다.",
   "difficulty": 2
  },
  {
   "id": "ew3-u01-c01-q3",
   "conceptId": "ew3-u01-c01",
   "type": "mc",
   "stem": "vsftpd에 다음과 같이 설정하고 /etc/vsftpd.user_list 파일에는 kim과 lee만 적었다. 두 계정과 디렉터리 권한에는 문제가 없다고 할 때, 옳은 설명은?",
   "code": "anonymous_enable=NO\nlocal_enable=YES\nwrite_enable=YES\nchroot_local_user=YES\nuserlist_enable=YES\nuserlist_deny=NO\nuserlist_file=/etc/vsftpd.user_list",
   "choices": [
    "kim과 lee의 로그인은 거부되고, 나머지 시스템 계정은 로그인할 수 있다",
    "kim과 lee만 로그인할 수 있고, 로그인하면 홈 디렉터리 밖으로 나가지 못한다",
    "anonymous 계정으로 접속할 수 있지만 파일을 올릴 수는 없다",
    "kim은 로그인한 뒤 내려받기만 할 수 있고 파일을 올릴 수는 없다"
   ],
   "answer": 1,
   "explanation": "userlist_deny=NO이면 user_list는 허용 목록이 되어 적힌 사용자만 로그인할 수 있다. 값이 YES(기본값)라면 반대로 적힌 사용자가 거부된다. chroot_local_user=YES로 홈 디렉터리에 갇히고, write_enable=YES이므로 업로드도 가능하며, 익명 접속은 꺼져 있다.",
   "difficulty": 3
  },
  {
   "id": "ew3-u01-c01-q4",
   "conceptId": "ew3-u01-c01",
   "type": "mc",
   "stem": "PORT 명령에 접속한 클라이언트가 아닌 다른 호스트의 주소를 넣어, FTP 서버가 대신 그 호스트로 연결하게 만드는 공격과 그 대응을 옳게 짝지은 것은?",
   "choices": [
    "바운스 공격 - 익명 계정의 비밀번호를 길고 복잡하게 바꾼다",
    "바운스 공격 - 데이터 연결을 접속한 클라이언트로만 허용한다",
    "스니핑 - 데이터 연결에 쓰는 포트를 20번으로 고정한다",
    "무차별 대입 공격 - PASV 명령을 꺼서 PORT 명령만 쓰게 한다"
   ],
   "answer": 1,
   "explanation": "FTP 서버를 중간에 세워 제3의 호스트로 연결하게 하는 것은 바운스 공격이다. 데이터 연결을 명령을 보낸 클라이언트 주소로만 허용하거나 PORT 명령을 제한해 막는다. 익명 계정은 비밀번호로 통제되지 않으며, 포트를 고정하거나 PORT만 쓰게 하는 것은 대응이 되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ew3-u01-c01-q5",
   "conceptId": "ew3-u01-c01",
   "type": "mc",
   "stem": "파일 전송 서비스의 보안에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "TFTP는 UDP 69번 포트를 쓰며 사용자 인증 기능이 없다",
    "FTPS는 FTP의 제어 연결과 데이터 연결에 TLS를 적용한 방식이다",
    "FTP는 계정과 비밀번호를 암호화하지 않고 전송한다",
    "/etc/ftpusers 파일에는 FTP 접속을 허용할 계정만 골라 적는다"
   ],
   "answer": 3,
   "explanation": "ftpusers는 이름과 달리 FTP 접속을 금지할 계정을 적는 파일이며, root 같은 관리자 계정을 넣는다. TFTP는 UDP 69번을 쓰고 로그인 절차가 없다. FTPS는 TLS로, SFTP는 SSH로 보호하며, 일반 FTP는 모든 내용을 평문으로 보낸다.",
   "difficulty": 2
  },
  {
   "id": "ew3-u01-c01-q6",
   "conceptId": "ew3-u01-c01",
   "type": "short",
   "stem": "SSH 위에서 동작하며 22번 포트 하나로 명령과 파일을 모두 암호화해 전송하는 파일 전송 프로토콜의 영문 약어를 쓰시오.",
   "answers": [
    [
     "SFTP",
     "SSH File Transfer Protocol",
     "SSH FTP",
     "에스에프티피"
    ]
   ],
   "explanation": "SFTP(SSH File Transfer Protocol)이다. 이름이 비슷한 FTPS는 기존 FTP에 TLS를 적용한 것으로, 제어 연결과 데이터 연결이 나뉘는 구조가 그대로이다.",
   "difficulty": 1
  }
 ]
}
);
