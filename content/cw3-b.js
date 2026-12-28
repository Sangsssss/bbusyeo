window.BB_CONTENT.push(
{
 "file": "cw3-b",
 "concepts": [
  {
   "id": "cw3-u05-c03",
   "summary": "서브네팅은 호스트부 비트를 빌려 하나의 네트워크를 여러 서브넷으로 나누는 일이다. 서브넷 수, 서브넷당 호스트 수, 네트워크 주소와 브로드캐스트 주소를 구하는 계산 문제가 반복해서 나온다.",
   "body": "## 서브네팅이란\n서브네팅(Subnetting)은 하나의 네트워크를 여러 개의 작은 네트워크(서브넷, Subnet)로 나누는 일이다. 호스트부 앞쪽의 비트 몇 개를 빌려 서브넷 번호로 쓰고, 그만큼 서브넷 마스크의 1을 늘린다. 브로드캐스트가 퍼지는 범위를 줄이고, 부서·층별로 주소를 나누어 관리하며, 주소 낭비를 줄이려고 쓴다.\n\n## 기본 공식\n마스크에서 새로 1로 바꾼(빌린) 비트 수를 n, 남은 호스트 비트 수를 h라 한다.\n\n| 구하는 값 | 공식 |\n|---|---|\n| 만들어지는 서브넷 수 | 2^n |\n| 서브넷 하나의 전체 주소 수(블록 크기) | 2^h (넷째 옥텟에서 나눌 때는 256 - 마스크 넷째 옥텟 값과 같다) |\n| 호스트에 할당할 수 있는 주소 수 | 2^h - 2 |\n\n- 2를 빼는 이유: 호스트 비트가 모두 0인 주소는 서브넷 자체를 가리키는 네트워크 주소이고, 모두 1인 주소는 브로드캐스트 주소라서 호스트에 줄 수 없다.\n- 예전에는 서브넷 비트가 모두 0인 첫 서브넷과 모두 1인 마지막 서브넷을 쓰지 않아 서브넷 수를 2^n - 2로 계산했다. RFC 1878(1995)은 이 관행을 폐기된(obsolete) 것으로 밝혔고, 지금은 2^n개를 모두 쓴다.\n\n## C 클래스 크기(/24)를 나눌 때\n| 프리픽스 | 서브넷 마스크 | 빌린 비트 | 서브넷 수 | 블록 크기 | 호스트 수 |\n|---|---|---|---|---|---|\n| /25 | 255.255.255.128 | 1 | 2 | 128 | 126 |\n| /26 | 255.255.255.192 | 2 | 4 | 64 | 62 |\n| /27 | 255.255.255.224 | 3 | 8 | 32 | 30 |\n| /28 | 255.255.255.240 | 4 | 16 | 16 | 14 |\n| /29 | 255.255.255.248 | 5 | 32 | 8 | 6 |\n| /30 | 255.255.255.252 | 6 | 64 | 4 | 2 |\n\n/30은 호스트 주소가 2개뿐이므로 라우터와 라우터를 잇는 점대점(Point-to-Point) 링크에 흔히 쓴다.\n\n## 네트워크 주소와 브로드캐스트 주소 구하기\n1. 블록 크기 = 256 - 마스크 값 (마스크가 255도 0도 아닌 옥텟 기준)\n2. 네트워크 주소: 그 옥텟 값을 블록 크기의 배수 중 그 값 이하에서 가장 큰 수로 내린다. IP 주소와 마스크를 비트 단위 AND 한 결과와 같다.\n3. 브로드캐스트 주소 = 다음 서브넷의 네트워크 주소 - 1\n4. 호스트 범위 = 네트워크 주소 + 1 ~ 브로드캐스트 주소 - 1\n\n예) 192.168.10.75/27\n- 블록 크기 256 - 224 = 32 → 서브넷은 .0, .32, .64, .96 … 이고 75는 64~95 구간이다.\n- 네트워크 주소 192.168.10.64, 브로드캐스트 주소 192.168.10.95\n- 호스트 범위 192.168.10.65 ~ 192.168.10.94 (30개)\n- 비트로 확인: 75 = 01001011, 224 = 11100000, AND 결과 01000000 = 64\n\n```fig 192.168.10.75/27: 넷째 옥텟의 앞 3비트를 빌려 블록 크기 32인 서브넷 8개로 나누고, 75가 속한 64~95 서브넷의 주소를 구한다\n<svg viewBox=\"0 0 400 290\">\n  <text class=\"t-l t-b\" x=\"6\" y=\"10\">넷째 옥텟을 비트로 보면</text>\n  <text class=\"t-sm t-blue\" x=\"175\" y=\"32\">빌린 3비트</text>\n  <text class=\"t-sm\" x=\"279\" y=\"32\">호스트 5비트</text>\n  <text class=\"t-l t-sm\" x=\"12\" y=\"55\">75</text>\n  <rect class=\"f-blue\" x=\"140\" y=\"44\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm\" x=\"152\" y=\"55\">0</text>\n  <rect class=\"f-blue\" x=\"164\" y=\"44\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm\" x=\"176\" y=\"55\">1</text>\n  <rect class=\"f-blue\" x=\"188\" y=\"44\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm\" x=\"200\" y=\"55\">0</text>\n  <rect class=\"f-paper\" x=\"220\" y=\"44\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm\" x=\"232\" y=\"55\">0</text>\n  <rect class=\"f-paper\" x=\"244\" y=\"44\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm\" x=\"256\" y=\"55\">1</text>\n  <rect class=\"f-paper\" x=\"268\" y=\"44\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm\" x=\"280\" y=\"55\">0</text>\n  <rect class=\"f-paper\" x=\"292\" y=\"44\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm\" x=\"304\" y=\"55\">1</text>\n  <rect class=\"f-paper\" x=\"316\" y=\"44\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm\" x=\"328\" y=\"55\">1</text>\n  <text class=\"t-l t-sm\" x=\"12\" y=\"83\">마스크 224</text>\n  <rect class=\"f-blue\" x=\"140\" y=\"72\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm\" x=\"152\" y=\"83\">1</text>\n  <rect class=\"f-blue\" x=\"164\" y=\"72\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm\" x=\"176\" y=\"83\">1</text>\n  <rect class=\"f-blue\" x=\"188\" y=\"72\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm\" x=\"200\" y=\"83\">1</text>\n  <rect class=\"f-paper\" x=\"220\" y=\"72\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm\" x=\"232\" y=\"83\">0</text>\n  <rect class=\"f-paper\" x=\"244\" y=\"72\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm\" x=\"256\" y=\"83\">0</text>\n  <rect class=\"f-paper\" x=\"268\" y=\"72\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm\" x=\"280\" y=\"83\">0</text>\n  <rect class=\"f-paper\" x=\"292\" y=\"72\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm\" x=\"304\" y=\"83\">0</text>\n  <rect class=\"f-paper\" x=\"316\" y=\"72\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm\" x=\"328\" y=\"83\">0</text>\n  <text class=\"t-l t-sm\" x=\"12\" y=\"111\">AND 결과</text>\n  <rect class=\"f-blue\" x=\"140\" y=\"100\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm t-b\" x=\"152\" y=\"111\">0</text>\n  <rect class=\"f-blue\" x=\"164\" y=\"100\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm t-b\" x=\"176\" y=\"111\">1</text>\n  <rect class=\"f-blue\" x=\"188\" y=\"100\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm t-b\" x=\"200\" y=\"111\">0</text>\n  <rect class=\"f-paper\" x=\"220\" y=\"100\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm t-b\" x=\"232\" y=\"111\">0</text>\n  <rect class=\"f-paper\" x=\"244\" y=\"100\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm t-b\" x=\"256\" y=\"111\">0</text>\n  <rect class=\"f-paper\" x=\"268\" y=\"100\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm t-b\" x=\"280\" y=\"111\">0</text>\n  <rect class=\"f-paper\" x=\"292\" y=\"100\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm t-b\" x=\"304\" y=\"111\">0</text>\n  <rect class=\"f-paper\" x=\"316\" y=\"100\" width=\"24\" height=\"22\"/><text class=\"t-mono t-sm t-b\" x=\"328\" y=\"111\">0</text>\n  <text class=\"t-l t-b\" x=\"350\" y=\"111\">= 64</text>\n  <line class=\"s-pencil w1\" x1=\"12\" y1=\"97\" x2=\"340\" y2=\"97\"/>\n  <line class=\"s-rule\" x1=\"6\" y1=\"130\" x2=\"394\" y2=\"130\"/>\n  <g transform=\"translate(0,8)\">\n  <text class=\"t-l t-b\" x=\"6\" y=\"140\">블록 크기 256 - 224 = 32 → 서브넷 8개</text>\n  <rect class=\"f-soft\" x=\"12\" y=\"170\" width=\"47\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"35.5\" y=\"182\">0</text>\n  <rect class=\"f-soft\" x=\"59\" y=\"170\" width=\"47\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"82.5\" y=\"182\">32</text>\n  <rect class=\"f-mark\" x=\"106\" y=\"170\" width=\"47\" height=\"24\"/><text class=\"t-sm t-b\" x=\"129.5\" y=\"182\">64~95</text>\n  <rect class=\"f-soft\" x=\"153\" y=\"170\" width=\"47\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"176.5\" y=\"182\">96</text>\n  <rect class=\"f-soft\" x=\"200\" y=\"170\" width=\"47\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"223.5\" y=\"182\">128</text>\n  <rect class=\"f-soft\" x=\"247\" y=\"170\" width=\"47\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"270.5\" y=\"182\">160</text>\n  <rect class=\"f-soft\" x=\"294\" y=\"170\" width=\"47\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"317.5\" y=\"182\">192</text>\n  <rect class=\"f-soft\" x=\"341\" y=\"170\" width=\"47\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"364.5\" y=\"182\">224</text>\n  <line class=\"w2\" x1=\"122.2\" y1=\"162\" x2=\"122.2\" y2=\"170\"/>\n  <text class=\"t-sm t-b\" x=\"122.2\" y=\"154\">75</text>\n  <line class=\"s-pencil w1 dash\" x1=\"106\" y1=\"194\" x2=\"40\" y2=\"226\"/>\n  <line class=\"s-pencil w1 dash\" x1=\"153\" y1=\"194\" x2=\"360\" y2=\"226\"/>\n  <rect class=\"f-soft\" x=\"40\" y=\"226\" width=\"70\" height=\"28\"/><text class=\"t-mono t-sm\" x=\"75\" y=\"240\">.64</text>\n  <rect class=\"f-mark\" x=\"110\" y=\"226\" width=\"180\" height=\"28\"/><text class=\"t-mono t-sm\" x=\"200\" y=\"240\">.65 ~ .94</text>\n  <rect class=\"f-soft\" x=\"290\" y=\"226\" width=\"70\" height=\"28\"/><text class=\"t-mono t-sm\" x=\"325\" y=\"240\">.95</text>\n  <text class=\"t-sm\" x=\"75\" y=\"268\">네트워크 주소</text>\n  <text class=\"t-sm\" x=\"200\" y=\"268\">호스트 범위(30개)</text>\n  <text class=\"t-sm\" x=\"325\" y=\"268\">브로드캐스트 주소</text>\n  </g>\n</svg>\n```\n\n```sim subnet\n{\"ip\": [192, 168, 10, 75], \"p\": 27}\n```\n\n예) 172.16.37.10/20 (마스크 255.255.240.0): 세 번째 옥텟의 블록 크기는 256 - 240 = 16이고 37은 32~47 구간이다. 네트워크 주소는 172.16.32.0, 브로드캐스트 주소는 172.16.47.255이다.\n\n## 조건에 맞는 마스크 고르기\n- 서브넷 하나에 호스트 H대가 필요하면 2^h - 2 ≥ H를 만족하는 가장 작은 h를 고른다. 예: 50대 → h = 6 (62개) → /26 (255.255.255.192)\n- 서브넷 S개가 필요하면 2^n ≥ S를 만족하는 가장 작은 n을 고른다. 예: /24를 5개 이상으로 → n = 3 → /27\n- 두 조건이 함께 주어지면 둘 다 만족하는 마스크를 고른다.\n- 두 호스트가 같은 서브넷인지는 각 주소를 마스크와 AND 한 네트워크 주소가 같은지로 판단한다.\n\n> 암기: 호스트 수 = 2^h - 2, 블록 크기 = 256 - 마스크 값, 브로드캐스트 = 다음 네트워크 주소 - 1",
   "keyPoints": [
    "서브네팅은 호스트부 비트를 빌려 하나의 네트워크를 여러 서브넷으로 나누는 것이다.",
    "빌린 비트가 n이면 서브넷 수는 2^n, 남은 호스트 비트가 h이면 할당 가능한 호스트 수는 2^h - 2이다.",
    "블록 크기 = 256 - 마스크 값: /26은 64, /27은 32, /28은 16, /29는 8, /30은 4.",
    "네트워크 주소는 IP 주소와 마스크의 AND 결과이고, 브로드캐스트 주소는 다음 네트워크 주소 - 1이다.",
    "호스트 50대가 필요하면 /26(255.255.255.192), 호스트 2개인 점대점 링크에는 /30(255.255.255.252)을 쓴다."
   ],
   "sources": [
    {
     "title": "KCA 정보통신기능사 출제기준(필기) 2026.1.1~2028.12.31",
     "url": "https://www.cq.or.kr/ac_flecm02_001.do?atchFileId=8ad75932235d47abb00d2b438b45d159&fileSn=3"
    },
    {
     "title": "RFC 1878: Variable Length Subnet Table For IPv4",
     "url": "https://www.rfc-editor.org/rfc/rfc1878"
    }
   ]
  },
  {
   "id": "cw3-u06-c01",
   "summary": "OSI 참조 모델은 통신 기능을 물리 계층부터 응용 계층까지 7개로 나눈 국제 표준 모델이다. 각 계층의 기능, 데이터 단위(PDU), 계층별 대표 장비를 연결하는 문제가 자주 나온다.",
   "body": "## OSI 참조 모델이란\nOSI(Open Systems Interconnection, 개방형 시스템 상호 접속) 참조 모델은 제조사가 다른 시스템끼리도 통신할 수 있도록 통신 기능을 7개 계층으로 나눈 표준 모델이다. ISO가 ISO/IEC 7498-1로, ITU-T가 X.200(1994년판이 현행)으로 정했으며 두 문서의 내용은 같다.\n\n목적과 원리는 다음과 같다.\n- 복잡한 통신 기능을 계층별로 나누어 설계·이해·고장 진단을 쉽게 한다.\n- 계층이 서로 독립적이어서 한 계층의 기술을 바꿔도 다른 계층에 주는 영향이 적다.\n- 서로 다른 시스템 사이의 호환성(상호 접속)을 보장한다.\n- 각 계층은 바로 아래 계층의 서비스를 이용해 바로 위 계층에 서비스를 제공하고, 상대 시스템의 같은 계층과는 그 계층의 프로토콜로 대화한다.\n\n## 7계층의 기능\n| 계층 | 이름 | 주요 기능 | 데이터 단위 |\n|---|---|---|---|\n| 7 | 응용(Application) | 사용자·응용 프로그램이 네트워크에 접근하는 창구. 전자우편, 파일 전송, 웹 같은 서비스 제공 | 데이터(메시지) |\n| 6 | 표현(Presentation) | 데이터 표현 형식의 변환(코드 변환), 암호화·복호화, 압축 | 데이터 |\n| 5 | 세션(Session) | 응용 간 대화(세션)의 설정·유지·해제, 동기점을 이용한 대화 동기화와 데이터 교환 관리 | 데이터 |\n| 4 | 전송(Transport) | 종단 간(End-to-End) 신뢰성 있는 데이터 전송, 오류 복구·흐름 제어, 분할과 재조립 | 세그먼트 |\n| 3 | 네트워크(Network) | 논리 주소(IP 주소) 지정, 경로 선택(라우팅)과 중계 | 패킷 |\n| 2 | 데이터 링크(Data Link) | 인접한 노드 사이의 신뢰성 있는 전송, 프레임 구성, 물리 주소(MAC 주소), 오류 검출, 흐름 제어 | 프레임 |\n| 1 | 물리(Physical) | 전송 매체의 기계적·전기적·기능적·절차적 특성 정의, 비트 전송 | 비트 |\n\n- X.200은 물리 계층을 \"비트 전송을 위한 기계적·전기적·기능적·절차적 수단\"으로, 데이터 링크 계층을 \"물리 계층에서 생긴 오류를 검출하고 경우에 따라 정정하는 계층\"으로 정의한다.\n- 전송 계층의 프로토콜은 양 끝 시스템 사이에서만 동작한다(종단 간). 경로를 찾고 중계하는 일은 네트워크 계층이 맡는다.\n\n## 캡슐화\n송신 측은 7계층에서 1계층으로 내려가며 각 계층의 제어 정보(헤더)를 붙인다. 이를 캡슐화(Encapsulation)라 한다. 데이터 링크 계층은 헤더 외에 오류 검출용 트레일러(FCS)도 붙인다. 수신 측은 1계층에서 7계층으로 올라가며 헤더를 떼어 내는데, 이를 역캡슐화(Decapsulation)라 한다.\n\n```fig 송신 측 캡슐화(4계층부터 표시): 계층을 내려갈 때마다 헤더(H)가 붙고, 데이터 링크 계층은 트레일러(FCS)도 붙인다\n<svg viewBox=\"0 0 384 256\">\n  <text class=\"t-l t-b\" x=\"10\" y=\"22\">7~5 상위 계층</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"10\" y=\"41\">데이터</text>\n  <rect class=\"f-soft\" x=\"250\" y=\"17\" width=\"80\" height=\"28\"/><text x=\"290\" y=\"31\">데이터</text>\n  <text class=\"t-l t-b\" x=\"10\" y=\"72\">4 전송</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"10\" y=\"91\">세그먼트</text>\n  <rect class=\"f-blue\" x=\"210\" y=\"67\" width=\"40\" height=\"28\"/><text x=\"230\" y=\"81\">H4</text>\n  <rect class=\"f-soft\" x=\"250\" y=\"67\" width=\"80\" height=\"28\"/><text x=\"290\" y=\"81\">데이터</text>\n  <text class=\"t-l t-b\" x=\"10\" y=\"122\">3 네트워크</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"10\" y=\"141\">패킷</text>\n  <rect class=\"f-ok\" x=\"170\" y=\"117\" width=\"40\" height=\"28\"/><text x=\"190\" y=\"131\">H3</text>\n  <rect class=\"f-blue\" x=\"210\" y=\"117\" width=\"40\" height=\"28\"/><text x=\"230\" y=\"131\">H4</text>\n  <rect class=\"f-soft\" x=\"250\" y=\"117\" width=\"80\" height=\"28\"/><text x=\"290\" y=\"131\">데이터</text>\n  <text class=\"t-l t-b\" x=\"10\" y=\"172\">2 데이터 링크</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"10\" y=\"191\">프레임</text>\n  <rect class=\"f-mark\" x=\"130\" y=\"167\" width=\"40\" height=\"28\"/><text x=\"150\" y=\"181\">H2</text>\n  <rect class=\"f-ok\" x=\"170\" y=\"167\" width=\"40\" height=\"28\"/><text x=\"190\" y=\"181\">H3</text>\n  <rect class=\"f-blue\" x=\"210\" y=\"167\" width=\"40\" height=\"28\"/><text x=\"230\" y=\"181\">H4</text>\n  <rect class=\"f-soft\" x=\"250\" y=\"167\" width=\"80\" height=\"28\"/><text x=\"290\" y=\"181\">데이터</text>\n  <rect class=\"f-mark\" x=\"330\" y=\"167\" width=\"44\" height=\"28\"/><text x=\"352\" y=\"181\">FCS</text>\n  <text class=\"t-l t-b\" x=\"10\" y=\"222\">1 물리</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"10\" y=\"241\">비트</text>\n  <text class=\"t-mono\" x=\"252\" y=\"231\">0110 1001 1100 0101 …</text>\n</svg>\n```\n\n```sim encap\n{}\n```\n\n## 계층별 대표 장비와 프로토콜\n| 계층 | 장비 | 프로토콜·규격 예 |\n|---|---|---|\n| 7~5 | 게이트웨이 | HTTP, FTP, SMTP, Telnet |\n| 4 | (L4 스위치) | TCP, UDP |\n| 3 | 라우터, L3 스위치 | IP, ICMP |\n| 2 | 브리지, 스위치 | 이더넷 MAC, HDLC, PPP |\n| 1 | 리피터, 허브 | 케이블·커넥터 규격, RS-232C |\n\n장비별 자세한 역할은 LAN 장비 단원에서 다룬다.\n\n> 암기: 아래에서부터 물리-데이터 링크-네트워크-전송-세션-표현-응용(\"물데네전세표응\"). 데이터 단위는 비트 → 프레임 → 패킷 → 세그먼트 순으로 올라간다.",
   "keyPoints": [
    "OSI 참조 모델은 ISO/IEC 7498-1, ITU-T X.200으로 정한 7계층 표준 모델이다.",
    "1 물리(비트), 2 데이터 링크(프레임, MAC 주소), 3 네트워크(패킷, 라우팅), 4 전송(세그먼트, 종단 간 신뢰성).",
    "5 세션은 대화의 설정·유지·해제와 동기화, 6 표현은 코드 변환·암호화·압축, 7 응용은 사용자 서비스를 맡는다.",
    "송신 측은 위에서 아래로 헤더를 붙이고(캡슐화), 수신 측은 아래에서 위로 헤더를 뗀다.",
    "리피터·허브는 1계층, 브리지·스위치는 2계층, 라우터는 3계층 장비이다."
   ],
   "sources": [
    {
     "title": "ITU-T X.200 (07/94) OSI Basic Reference Model",
     "url": "https://www.itu.int/rec/T-REC-X.200-199407-I/en"
    },
    {
     "title": "Wikipedia: OSI model",
     "url": "https://en.wikipedia.org/wiki/OSI_model"
    },
    {
     "title": "KCA 정보통신기능사 출제기준(필기) 2026.1.1~2028.12.31",
     "url": "https://www.cq.or.kr/ac_flecm02_001.do?atchFileId=8ad75932235d47abb00d2b438b45d159&fileSn=3"
    }
   ]
  },
  {
   "id": "cw3-u06-c02",
   "summary": "TCP/IP 모델은 인터넷에서 실제로 쓰는 프로토콜 묶음을 네트워크 접속·인터넷·전송·응용의 4계층으로 나눈 구조이다. 각 계층의 기능과 프로토콜, OSI 7계층과의 대응 관계가 출제된다.",
   "body": "## TCP/IP 모델이란\nTCP/IP는 인터넷에서 실제로 쓰는 프로토콜 묶음(Internet Protocol Suite)이다. 미국 국방부(DoD) 산하 DARPA가 지원한 ARPANET 연구에서 출발해 DoD 모델이라고도 부른다. 인터넷 호스트의 요구 사항을 정한 RFC 1122는 이 구조를 4개 계층으로 설명한다. 국내 교재는 가장 아래 계층을 보통 '네트워크 접속 계층(Network Access, 네트워크 인터페이스 계층)'이라 부르며, RFC 1122의 이름은 '링크 계층(Link Layer)'이다.\n\n## 4계층의 구성과 기능\n| TCP/IP 계층 | 대응하는 OSI 계층 | 기능 | 주요 프로토콜 |\n|---|---|---|---|\n| 응용(Application) | 5 세션, 6 표현, 7 응용 | 사용자에게 서비스 제공 | HTTP, FTP, SMTP, Telnet, DNS, SNMP |\n| 전송(Transport) | 4 전송 | 종단 간 통신, 포트 번호로 응용 프로그램 구분 | TCP, UDP |\n| 인터넷(Internet) | 3 네트워크 | IP 주소 지정, 경로 선택, 패킷 전달 | IP, ICMP, IGMP |\n| 네트워크 접속(Network Access) | 1 물리, 2 데이터 링크 | 같은 링크 안의 장비 사이에 프레임 전송, MAC 주소 사용 | 이더넷, PPP, 무선 LAN |\n\n```fig OSI 7계층과 TCP/IP 4계층의 대응: 응용은 OSI 5~7계층, 네트워크 접속은 OSI 1~2계층에 해당한다\n<svg viewBox=\"0 0 320 216\">\n  <text class=\"t-sm t-b\" x=\"80\" y=\"12\">OSI 7계층</text>\n  <text class=\"t-sm t-b\" x=\"240\" y=\"12\">TCP/IP 4계층</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"26\" width=\"140\" height=\"26\"/><text x=\"80\" y=\"39\">7 응용</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"52\" width=\"140\" height=\"26\"/><text x=\"80\" y=\"65\">6 표현</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"78\" width=\"140\" height=\"26\"/><text x=\"80\" y=\"91\">5 세션</text>\n  <rect class=\"f-blue\" x=\"10\" y=\"104\" width=\"140\" height=\"26\"/><text x=\"80\" y=\"117\">4 전송</text>\n  <rect class=\"f-ok\" x=\"10\" y=\"130\" width=\"140\" height=\"26\"/><text x=\"80\" y=\"143\">3 네트워크</text>\n  <rect class=\"f-mark\" x=\"10\" y=\"156\" width=\"140\" height=\"26\"/><text x=\"80\" y=\"169\">2 데이터 링크</text>\n  <rect class=\"f-mark\" x=\"10\" y=\"182\" width=\"140\" height=\"26\"/><text x=\"80\" y=\"195\">1 물리</text>\n  <rect class=\"f-soft\" x=\"170\" y=\"26\" width=\"140\" height=\"78\"/><text class=\"t-b\" x=\"240\" y=\"65\">응용</text>\n  <rect class=\"f-blue\" x=\"170\" y=\"104\" width=\"140\" height=\"26\"/><text class=\"t-b\" x=\"240\" y=\"117\">전송</text>\n  <rect class=\"f-ok\" x=\"170\" y=\"130\" width=\"140\" height=\"26\"/><text class=\"t-b\" x=\"240\" y=\"143\">인터넷</text>\n  <rect class=\"f-mark\" x=\"170\" y=\"156\" width=\"140\" height=\"52\"/><text class=\"t-b\" x=\"240\" y=\"182\">네트워크 접속</text>\n</svg>\n```\n\n- TCP/IP는 응용 계층을 더 나누지 않는다. 국내 교재는 보통 OSI 5~7계층에 대응시키고, RFC 1122는 OSI 표현 계층과 응용 계층의 기능을 합친 것이라고 설명한다.\n- 인터넷 계층의 IP는 비연결형(Connectionless) 데이터그램 서비스로, 데이터가 도착한다는 보장을 하지 않는다. 손상·중복·순서 바뀜·분실이 생길 수 있으며, 신뢰성이 필요하면 상위 계층(TCP)이 맡는다.\n- ICMP는 IP의 일부로 취급되지만 IP 위에 실려 전달되며, 오류 보고와 진단에 쓰인다.\n- IP 주소를 MAC 주소로 바꾸는 ARP는 인터넷 계층과 네트워크 접속 계층 사이에서 동작한다. 교재에 따라 인터넷 계층으로 분류하기도 하고 링크 계층으로 설명하기도 한다.\n\n## 계층별 데이터 단위와 주소\n| 계층 | 데이터 단위 | 쓰는 주소 |\n|---|---|---|\n| 응용 | 메시지(데이터) | 도메인 이름, URL 등 |\n| 전송 | 세그먼트(TCP), 데이터그램(UDP) | 포트 번호 |\n| 인터넷 | 패킷(IP 데이터그램) | IP 주소 |\n| 네트워크 접속 | 프레임 | MAC 주소 |\n\n송신 측에서는 응용 데이터에 TCP 헤더가 붙어 세그먼트가 되고, IP 헤더가 붙어 패킷이 되며, 이더넷 헤더와 트레일러가 붙어 프레임이 된다.\n\n## OSI 모델과 비교\n| 구분 | OSI 모델 | TCP/IP 모델 |\n|---|---|---|\n| 계층 수 | 7 | 4 |\n| 성격 | 통신 기능을 설명하는 참조 모델 | 인터넷에서 실제로 쓰는 프로토콜 구조 |\n| 표준 문서 | ISO/IEC 7498-1, ITU-T X.200 | IETF의 RFC(RFC 1122 등) |\n| 상위 계층 | 세션·표현·응용으로 구분 | 응용 계층 하나 |\n| 하위 계층 | 물리·데이터 링크로 구분 | 네트워크 접속 계층 하나 |\n\n> 암기: 아래에서부터 \"네트워크 접속 - 인터넷 - 전송 - 응용\". 주소는 MAC(네트워크 접속) → IP(인터넷) → 포트(전송).",
   "keyPoints": [
    "TCP/IP 모델은 네트워크 접속(링크)·인터넷·전송·응용의 4계층이다 (RFC 1122).",
    "네트워크 접속 계층은 OSI 1·2계층, 인터넷 계층은 OSI 3계층, 전송 계층은 OSI 4계층에 대응한다.",
    "인터넷 계층의 IP는 비연결형 데이터그램 서비스이며 전달을 보장하지 않는다. 신뢰성은 TCP가 맡는다.",
    "전송 계층은 포트 번호, 인터넷 계층은 IP 주소, 네트워크 접속 계층은 MAC 주소를 쓴다.",
    "데이터 단위는 메시지 → 세그먼트 → 패킷 → 프레임 순으로 캡슐화된다."
   ],
   "sources": [
    {
     "title": "RFC 1122: Requirements for Internet Hosts - Communication Layers",
     "url": "https://www.rfc-editor.org/rfc/rfc1122"
    },
    {
     "title": "Wikipedia: Internet protocol suite",
     "url": "https://en.wikipedia.org/wiki/Internet_protocol_suite"
    },
    {
     "title": "KCA 정보통신기능사 출제기준(필기) 2026.1.1~2028.12.31",
     "url": "https://www.cq.or.kr/ac_flecm02_001.do?atchFileId=8ad75932235d47abb00d2b438b45d159&fileSn=3"
    }
   ]
  },
  {
   "id": "cw3-u06-c03",
   "summary": "프로토콜은 통신하는 양쪽이 지키는 약속이며 구문·의미·타이밍으로 이루어진다. IP·ICMP·ARP, TCP·UDP, HTTP·DNS·DHCP 같은 계층별 프로토콜의 역할과 잘 알려진 포트 번호가 자주 출제된다.",
   "body": "## 프로토콜이란\n프로토콜(Protocol, 통신 규약)은 통신하는 두 개체가 데이터를 주고받으려고 미리 정해 둔 약속이다. 무엇을, 어떻게, 언제 주고받을지를 정한다.\n\n### 기본 구성 요소\n| 요소 | 정하는 내용 |\n|---|---|\n| 구문(Syntax) | 데이터의 형식, 부호화 방법, 신호 레벨 (예: 헤더 필드의 순서와 길이) |\n| 의미(Semantics) | 각 비트·필드가 뜻하는 것, 제어 정보와 오류 처리 방법 |\n| 타이밍(Timing) | 통신 속도 맞추기와 메시지 순서 (언제, 얼마나 빨리 보낼지) |\n\n프로토콜이 수행하는 기능으로는 주소 지정, 연결 제어(설정·유지·해제), 흐름 제어, 오류 제어, 순서 제어, 캡슐화, 단편화와 재조립, 동기화, 다중화 등이 있다.\n\n## 인터넷 계층(OSI 3계층) 프로토콜\n| 프로토콜 | 역할 |\n|---|---|\n| IP | IP 주소로 목적지를 지정하고 경로를 따라 패킷 전달. 비연결형이며 전달을 보장하지 않는다(최선형, Best Effort). 단편화와 재조립 |\n| ICMP | 오류 보고와 진단 메시지 (목적지 도달 불가, 시간 초과, 에코 요청·응답). ping과 tracert가 사용 |\n| ARP | IP 주소로 MAC 주소를 알아낸다. 같은 네트워크에 브로드캐스트로 묻고 해당 호스트가 응답 |\n| RARP | ARP의 반대. MAC 주소로 IP 주소를 얻는다 |\n| IGMP | 멀티캐스트 그룹의 가입·탈퇴 관리 |\n\n## 전송 계층(OSI 4계층) 프로토콜: TCP와 UDP\n| 구분 | TCP | UDP |\n|---|---|---|\n| 연결 방식 | 연결형. 3-way 핸드셰이크(SYN → SYN+ACK → ACK)로 연결을 맺은 뒤 전송 | 비연결형. 연결 설정 없이 바로 전송 |\n| 신뢰성 | 확인 응답(ACK), 재전송, 순서 정렬, 흐름 제어로 보장 | 보장하지 않음 |\n| 헤더 크기 | 20바이트 이상 | 8바이트 |\n| 속도·부담 | 상대적으로 느리고 부담이 크다 | 빠르고 부담이 작다 |\n| 쓰임 | 웹, 전자우편, 파일 전송, 원격 접속 | DNS 질의, DHCP, SNMP, 실시간 음성·영상 |\n\n## 응용 계층 프로토콜과 포트 번호\n포트 번호는 0~65535이며, IANA는 0~1023을 잘 알려진(Well-Known, 시스템) 포트, 1024~49151을 등록(Registered) 포트, 49152~65535를 동적(Dynamic, 사설) 포트로 나눈다.\n\n| 프로토콜 | 용도 | 포트 | 주로 쓰는 전송 |\n|---|---|---|---|\n| FTP | 파일 전송 | 20(데이터), 21(제어) | TCP |\n| SSH | 암호화된 원격 접속 | 22 | TCP |\n| Telnet | 원격 접속(암호화 없음) | 23 | TCP |\n| SMTP | 전자우편 송신·서버 간 전달 | 25 | TCP |\n| DNS | 도메인 이름과 IP 주소 변환 | 53 | UDP(일반 질의), TCP(영역 전송) |\n| DHCP | IP 주소 등 네트워크 설정 자동 할당 | 67(서버), 68(클라이언트) | UDP |\n| TFTP | 인증 없는 간이 파일 전송 | 69 | UDP |\n| HTTP | 웹 문서 전송 | 80 | TCP |\n| POP3 | 메일 서버에서 메일 내려받기 | 110 | TCP |\n| NTP | 시각 동기화 | 123 | UDP |\n| IMAP | 메일을 서버에 둔 채 열람·관리 | 143 | TCP |\n| SNMP | 네트워크 장비 관리·감시 | 161, 162(트랩) | UDP |\n| HTTPS | TLS로 암호화한 웹 | 443 | TCP |\n\n- 전송 열은 일반적인 사용 기준이다. 예를 들어 최신 HTTP/3는 UDP 기반의 QUIC 위에서 동작한다.\n- DHCP는 클라이언트가 브로드캐스트로 서버를 찾는 Discover → 서버의 Offer → 클라이언트의 Request → 서버의 Ack 순서로 IP 주소, 서브넷 마스크, 기본 게이트웨이, DNS 서버 주소를 받는다.\n\n> 암기: 20·21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS, 67·68 DHCP, 69 TFTP, 80 HTTP, 110 POP3, 143 IMAP, 161 SNMP, 443 HTTPS. UDP를 쓰는 대표 응용은 DNS·DHCP·TFTP·SNMP·NTP.",
   "keyPoints": [
    "프로토콜의 기본 구성 요소는 구문(형식·부호화), 의미(제어 정보·오류 처리), 타이밍(속도·순서)이다.",
    "ARP는 IP 주소를 MAC 주소로, RARP는 MAC 주소를 IP 주소로 바꾼다. ICMP는 오류 보고·진단에 쓰인다.",
    "TCP는 3-way 핸드셰이크로 연결하는 신뢰성 있는 연결형, UDP는 헤더 8바이트의 빠른 비연결형 프로토콜이다.",
    "포트: FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67/68, HTTP 80, POP3 110, IMAP 143, SNMP 161, HTTPS 443.",
    "DHCP는 Discover → Offer → Request → Ack 순서로 IP 주소·서브넷 마스크·게이트웨이·DNS 서버 주소를 자동 할당한다."
   ],
   "sources": [
    {
     "title": "IANA Service Name and Transport Protocol Port Number Registry",
     "url": "https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml"
    },
    {
     "title": "RFC 6335: IANA Procedures for the Management of the Service Name and Transport Protocol Port Number Registry",
     "url": "https://www.rfc-editor.org/rfc/rfc6335"
    },
    {
     "title": "RFC 2131: Dynamic Host Configuration Protocol",
     "url": "https://www.rfc-editor.org/rfc/rfc2131"
    }
   ]
  },
  {
   "id": "cw3-u06-c04",
   "summary": "ping, tracert, ipconfig, nslookup, netstat, arp는 네트워크 상태를 확인하고 장애를 찾을 때 쓰는 기본 명령어이다. 증상이나 목적을 주고 알맞은 명령어를 고르는 문제가 나온다.",
   "body": "## 주요 명령어와 용도 (Windows 기준)\n| 명령어 | 용도 | 자주 쓰는 옵션 |\n|---|---|---|\n| ping | ICMP 에코 요청(Echo Request)을 보내고 에코 응답(Echo Reply)을 받아 상대 호스트까지 IP 수준의 연결이 되는지, 왕복 시간이 얼마인지 확인 | -t 멈출 때까지 계속 보냄, -n 보낼 횟수(기본 4), -l 데이터 크기(기본 32바이트) |\n| tracert | 목적지까지 거치는 라우터(홉)의 경로와 구간별 지연 확인 | -d 라우터 이름을 조회하지 않음, -h 최대 홉 수(기본 30) |\n| ipconfig | 내 컴퓨터의 IP 주소, 서브넷 마스크, 기본 게이트웨이 확인 | /all 전체 정보, /release DHCP 주소 반납, /renew DHCP 주소 갱신, /flushdns DNS 캐시 삭제, /displaydns DNS 캐시 보기 |\n| nslookup | DNS 서버에 질의해 도메인 이름에 해당하는 IP 주소(또는 그 반대)를 확인하고 DNS 문제를 진단 | |\n| netstat | 활성 TCP 연결, 수신 대기 중인 포트, 라우팅 테이블, 프로토콜별 통계 확인 | -a 모든 연결과 대기 포트, -n 주소·포트를 숫자로 표시, -r 라우팅 테이블(route print와 같음), -s 프로토콜별 통계 |\n| arp | ARP 캐시(IP 주소와 MAC 주소의 대응표) 확인·수정 | -a 캐시 보기, -d 항목 삭제, -s 정적 항목 추가 |\n\n- ipconfig를 옵션 없이 실행하면 각 어댑터의 IP 주소, 서브넷 마스크, 기본 게이트웨이를 보여 준다. /all을 붙이면 물리 주소(MAC), DHCP 사용 여부, DHCP 서버, DNS 서버 등 전체 설정이 나온다.\n- 리눅스·유닉스에서는 tracert 대신 traceroute, ipconfig 대신 ifconfig나 ip 명령을 쓴다.\n\n## tracert의 동작 원리\ntracert는 TTL(Time To Live) 값을 1로 한 ICMP 에코 요청부터 보내고, TTL을 1씩 늘려 가며 다시 보낸다. 라우터는 패킷을 넘길 때마다 TTL을 1 줄이고, 0이 되면 출발지로 ICMP 시간 초과(Time Exceeded) 메시지를 돌려준다. 이 응답을 차례로 모으면 목적지까지의 라우터 목록이 나온다. 응답하지 않는 라우터는 별표(*)로 표시된다. 윈도우의 tracert는 ICMP 에코 요청을 쓰고, 유닉스 계열의 traceroute는 기본으로 UDP 패킷을 보낸다.\n\n```fig 라우터 2개를 거치는 예로 본 tracert: TTL이 0이 된 라우터가 차례로 시간 초과 메시지를 돌려주어 경로가 드러난다\n<svg viewBox=\"0 0 400 378\">\n  <line class=\"s-pencil w1 dash\" x1=\"44\" y1=\"38\" x2=\"44\" y2=\"370\"/>\n  <rect class=\"f-mark\" x=\"8\" y=\"8\" width=\"72\" height=\"30\"/>\n  <text class=\"t-b\" x=\"44\" y=\"23\">내 PC</text>\n  <line class=\"s-pencil w1 dash\" x1=\"150\" y1=\"38\" x2=\"150\" y2=\"370\"/>\n  <rect class=\"f-soft\" x=\"114\" y=\"8\" width=\"72\" height=\"30\"/>\n  <text class=\"t-b\" x=\"150\" y=\"23\">라우터 1</text>\n  <line class=\"s-pencil w1 dash\" x1=\"250\" y1=\"38\" x2=\"250\" y2=\"370\"/>\n  <rect class=\"f-soft\" x=\"214\" y=\"8\" width=\"72\" height=\"30\"/>\n  <text class=\"t-b\" x=\"250\" y=\"23\">라우터 2</text>\n  <line class=\"s-pencil w1 dash\" x1=\"352\" y1=\"38\" x2=\"352\" y2=\"370\"/>\n  <rect class=\"f-ok\" x=\"316\" y=\"8\" width=\"72\" height=\"30\"/>\n  <text class=\"t-b\" x=\"352\" y=\"23\">목적지</text>\n  <line class=\"w2\" x1=\"44\" y1=\"74\" x2=\"146\" y2=\"74\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm\" x=\"97\" y=\"63\">TTL 1</text>\n  <circle class=\"f-redk s-none\" cx=\"150\" cy=\"74\" r=\"4\"/>\n  <text class=\"t-l t-sm t-red t-b\" x=\"158\" y=\"76\">TTL 0</text>\n  <line class=\"s-blue dash\" x1=\"150\" y1=\"104\" x2=\"46\" y2=\"104\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect class=\"f-paper s-none\" x=\"48\" y=\"84\" width=\"57\" height=\"16\"/>\n  <text class=\"t-l t-sm t-blue\" x=\"52\" y=\"93\">시간 초과</text>\n  <rect class=\"f-paper s-none\" x=\"204\" y=\"94\" width=\"116\" height=\"17\"/>\n  <text class=\"t-sm\" x=\"262\" y=\"102\">→ 라우터 1을 알아냄</text>\n  <line class=\"s-rule\" x1=\"6\" y1=\"122\" x2=\"394\" y2=\"122\"/>\n  <line class=\"w2\" x1=\"44\" y1=\"156\" x2=\"146\" y2=\"156\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm\" x=\"97\" y=\"145\">TTL 2</text>\n  <line class=\"w2\" x1=\"150\" y1=\"156\" x2=\"246\" y2=\"156\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"145\">TTL 1</text>\n  <circle class=\"f-redk s-none\" cx=\"250\" cy=\"156\" r=\"4\"/>\n  <text class=\"t-l t-sm t-red t-b\" x=\"258\" y=\"158\">TTL 0</text>\n  <line class=\"s-blue dash\" x1=\"250\" y1=\"190\" x2=\"46\" y2=\"190\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect class=\"f-paper s-none\" x=\"48\" y=\"170\" width=\"57\" height=\"16\"/>\n  <text class=\"t-l t-sm t-blue\" x=\"52\" y=\"179\">시간 초과</text>\n  <rect class=\"f-paper s-none\" x=\"268\" y=\"182\" width=\"116\" height=\"17\"/>\n  <text class=\"t-sm\" x=\"326\" y=\"190\">→ 라우터 2를 알아냄</text>\n  <line class=\"s-rule\" x1=\"6\" y1=\"210\" x2=\"394\" y2=\"210\"/>\n  <line class=\"w2\" x1=\"44\" y1=\"244\" x2=\"146\" y2=\"244\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm\" x=\"97\" y=\"233\">TTL 3</text>\n  <line class=\"w2\" x1=\"150\" y1=\"244\" x2=\"246\" y2=\"244\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"233\">TTL 2</text>\n  <line class=\"w2\" x1=\"250\" y1=\"244\" x2=\"348\" y2=\"244\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm\" x=\"301\" y=\"233\">TTL 1</text>\n  <line class=\"s-ok dash\" x1=\"352\" y1=\"280\" x2=\"46\" y2=\"280\" marker-end=\"url(#bb-ar-g)\"/>\n  <rect class=\"f-paper s-none\" x=\"48\" y=\"260\" width=\"57\" height=\"16\"/>\n  <text class=\"t-l t-sm t-ok\" x=\"52\" y=\"269\">에코 응답</text>\n  <rect class=\"f-paper s-rule\" x=\"6\" y=\"302\" width=\"388\" height=\"66\"/>\n  <line class=\"w2\" x1=\"18\" y1=\"322\" x2=\"48\" y2=\"322\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-l t-sm\" x=\"56\" y=\"322\">ICMP 에코 요청 (TTL을 1씩 늘려 보냄)</text>\n  <line class=\"s-blue dash\" x1=\"48\" y1=\"348\" x2=\"18\" y2=\"348\" marker-end=\"url(#bb-ar-b)\"/>\n  <text class=\"t-l t-sm\" x=\"56\" y=\"348\">라우터가 돌려주는 ICMP 시간 초과 메시지</text>\n</svg>\n```\n\n## 증상별로 고르기\n| 알고 싶은 것 | 명령어 |\n|---|---|\n| 상대 호스트와 통신이 되는가 | ping |\n| 어느 구간(라우터)에서 지연·단절이 생기는가 | tracert |\n| 내 PC의 IP 설정, MAC 주소, DHCP 정보 | ipconfig /all |\n| DHCP로 받은 주소를 다시 받기 | ipconfig /release 후 /renew |\n| 도메인 이름이 어떤 IP로 바뀌는가 | nslookup |\n| 어떤 포트가 열려 있고 누구와 연결되어 있는가 | netstat -a, netstat -n |\n| 같은 네트워크 장비의 MAC 주소 | arp -a |\n\n> 암기: 연결 확인 ping, 경로 tracert, 내 설정 ipconfig, 이름 조회 nslookup, 연결·포트 netstat, IP-MAC 표 arp.",
   "keyPoints": [
    "ping은 ICMP 에코 요청·응답으로 상대 호스트와의 연결과 왕복 시간을 확인한다.",
    "tracert는 TTL을 1씩 늘려 보내고 ICMP 시간 초과 응답을 모아 목적지까지의 라우터 경로를 보여 준다.",
    "ipconfig는 IP 주소·서브넷 마스크·기본 게이트웨이를 보여 주며, /all은 MAC 주소·DHCP·DNS 정보까지, /release와 /renew는 DHCP 주소 반납과 갱신이다.",
    "nslookup은 DNS 서버에 질의해 도메인 이름과 IP 주소를 확인한다.",
    "netstat는 활성 연결과 수신 대기 포트(-a), 라우팅 테이블(-r)을 보여 주고, arp -a는 ARP 캐시를 보여 준다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn: tracert",
     "url": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert"
    },
    {
     "title": "Microsoft Learn: ipconfig",
     "url": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig"
    },
    {
     "title": "Microsoft Learn: netstat",
     "url": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netstat"
    }
   ]
  },
  {
   "id": "cw3-u07-c01",
   "summary": "LAN은 건물이나 캠퍼스처럼 좁은 지역 안의 장비를 연결한 고속 네트워크이고, 토폴로지는 그 장비들을 연결하는 모양이다. 버스·스타·링·메시·트리형의 구조와 장단점, 완전 메시의 회선 수 계산이 자주 나온다.",
   "body": "## LAN이란\nLAN(Local Area Network, 근거리 통신망)은 한 건물, 학교, 공장처럼 비교적 좁은 지역 안의 컴퓨터와 장비를 연결한 네트워크이다.\n\n- 전송 거리가 짧아 전송 속도가 빠르고 오류율이 낮다.\n- 한 기관이 직접 소유하고 관리한다.\n- 프린터·파일 같은 자원을 공유하고, 장비를 추가하거나 옮기기 쉽다.\n- 전통적인 LAN은 하나의 전송 매체를 여러 장비가 함께 쓰는 방송형(브로드캐스트) 구조였다.\n\n| 구분 | 범위 | 예 |\n|---|---|---|\n| PAN(개인 영역망) | 한 사람 주변 | 블루투스 |\n| LAN(근거리 통신망) | 건물·캠퍼스 | 사무실 이더넷, 무선 LAN |\n| MAN(도시권 통신망) | 도시 | 도시 단위 광대역 망 |\n| WAN(광역 통신망) | 국가·대륙 | 통신사업자 망, 인터넷 백본 |\n\n## 토폴로지(Topology)\n토폴로지는 네트워크 장비(노드)와 회선(링크)을 연결한 모양이다. 케이블을 실제로 배치한 모양을 물리적 토폴로지, 신호가 흘러가는 방식을 논리적 토폴로지라 한다. 예를 들어 허브를 쓰는 초기 이더넷은 물리적으로는 스타형이지만 모든 장비가 신호를 함께 받으므로 논리적으로는 버스형이다.\n\n| 토폴로지 | 구조 | 장점 | 단점 |\n|---|---|---|---|\n| 버스형(Bus) | 하나의 공통 케이블(버스)에 모든 노드를 연결. 양 끝에 종단 저항(터미네이터)을 달아 신호 반사를 막음 | 구조가 간단하고 케이블이 적게 들며 노드 추가가 쉽다 | 버스 케이블이 끊기면 전체가 멈춘다. 노드가 많으면 충돌이 늘어 성능이 떨어지고 고장 위치를 찾기 어렵다 |\n| 스타형(Star, 성형) | 중앙 장비(허브·스위치)에 각 노드를 1:1로 연결 | 설계·설치가 쉽고 노드 추가·제거가 쉽다. 한 노드의 고장이 다른 노드에 영향을 주지 않고 고장 진단이 쉽다 | 중앙 장비가 고장 나면 전체가 멈춘다(단일 장애점). 케이블이 많이 든다 |\n| 링형(Ring, 환형) | 이웃 노드끼리 고리 모양으로 연결. 데이터가 한 방향으로 돌며 각 노드가 신호를 재전송 | 토큰 방식과 함께 쓰면 충돌이 없고, 부하가 커져도 버스형보다 성능이 좋다 | 한 노드나 링크가 고장 나면 링 전체가 끊긴다(이중 링으로 보완). 노드를 추가·제거할 때 링이 끊긴다 |\n| 메시형(Mesh, 망형) | 모든(또는 여러) 노드가 서로 직접 연결 | 경로가 여러 개라 한 회선이 끊겨도 우회할 수 있어 신뢰성이 높다 | 회선과 포트가 많이 들어 비용이 크고 설치가 복잡하다 |\n| 트리형(Tree, 계층형) | 스타형 네트워크를 계층적으로 연결 | 확장이 쉽고 계층별로 관리할 수 있다 | 상위 장비가 고장 나면 그 아래 노드들이 모두 영향을 받는다 |\n\n```fig LAN 토폴로지: 버스형·스타형·링형·메시형·트리형의 연결 모양\n<svg viewBox=\"0 0 400 396\">\n  <line class=\"s-rule\" x1=\"200\" y1=\"6\" x2=\"200\" y2=\"258\"/>\n  <line class=\"s-rule\" x1=\"6\" y1=\"132\" x2=\"394\" y2=\"132\"/>\n  <line class=\"s-rule\" x1=\"6\" y1=\"264\" x2=\"394\" y2=\"264\"/>\n  <text class=\"t-b\" x=\"100\" y=\"16\">버스형</text>\n  <line class=\"w2\" x1=\"24\" y1=\"70\" x2=\"176\" y2=\"70\"/>\n  <rect class=\"f-ink s-none\" x=\"16\" y=\"63\" width=\"8\" height=\"14\"/><rect class=\"f-ink s-none\" x=\"176\" y=\"63\" width=\"8\" height=\"14\"/>\n  <line x1=\"46\" y1=\"42\" x2=\"46\" y2=\"70\"/>\n  <circle class=\"f-paper\" cx=\"46\" cy=\"42\" r=\"8\"/>\n  <line x1=\"80\" y1=\"98\" x2=\"80\" y2=\"70\"/>\n  <circle class=\"f-paper\" cx=\"80\" cy=\"98\" r=\"8\"/>\n  <line x1=\"120\" y1=\"42\" x2=\"120\" y2=\"70\"/>\n  <circle class=\"f-paper\" cx=\"120\" cy=\"42\" r=\"8\"/>\n  <line x1=\"154\" y1=\"98\" x2=\"154\" y2=\"70\"/>\n  <circle class=\"f-paper\" cx=\"154\" cy=\"98\" r=\"8\"/>\n  <text class=\"t-sm t-pencil\" x=\"100\" y=\"122\">양 끝: 종단 저항</text>\n  <text class=\"t-b\" x=\"300\" y=\"16\">스타형</text>\n  <line x1=\"230\" y1=\"44\" x2=\"300\" y2=\"72\"/>\n  <line x1=\"230\" y1=\"100\" x2=\"300\" y2=\"72\"/>\n  <line x1=\"370\" y1=\"44\" x2=\"300\" y2=\"72\"/>\n  <line x1=\"370\" y1=\"100\" x2=\"300\" y2=\"72\"/>\n  <line x1=\"300\" y1=\"38\" x2=\"300\" y2=\"72\"/>\n  <line x1=\"300\" y1=\"108\" x2=\"300\" y2=\"72\"/>\n  <rect class=\"f-soft\" x=\"260\" y=\"60\" width=\"80\" height=\"24\"/><text class=\"t-sm\" x=\"300\" y=\"72\">허브·스위치</text>\n  <circle class=\"f-paper\" cx=\"230\" cy=\"44\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"230\" cy=\"100\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"370\" cy=\"44\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"370\" cy=\"100\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"300\" cy=\"38\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"300\" cy=\"108\" r=\"8\"/>\n  <text class=\"t-b\" x=\"100\" y=\"148\">링형</text>\n  <line x1=\"108.7\" y1=\"169\" x2=\"123.4\" y2=\"177.5\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"132\" y1=\"192.5\" x2=\"132\" y2=\"209.5\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"123.4\" y1=\"224.5\" x2=\"108.7\" y2=\"233\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"91.3\" y1=\"233\" x2=\"76.6\" y2=\"224.5\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"68\" y1=\"209.5\" x2=\"68\" y2=\"192.5\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"76.6\" y1=\"177.5\" x2=\"91.3\" y2=\"169\" marker-end=\"url(#bb-ar)\"/>\n  <circle class=\"f-paper\" cx=\"100\" cy=\"164\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"132\" cy=\"182.5\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"132\" cy=\"219.5\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"100\" cy=\"238\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"68\" cy=\"219.5\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"68\" cy=\"182.5\" r=\"8\"/>\n  <text class=\"t-sm t-pencil\" x=\"100\" y=\"254\">한 방향으로 돌며 재전송</text>\n  <text class=\"t-b\" x=\"300\" y=\"148\">메시형</text>\n  <line x1=\"300\" y1=\"163\" x2=\"338\" y2=\"190.6\"/>\n  <line x1=\"300\" y1=\"163\" x2=\"323.5\" y2=\"235.4\"/>\n  <line x1=\"300\" y1=\"163\" x2=\"276.5\" y2=\"235.4\"/>\n  <line x1=\"300\" y1=\"163\" x2=\"262\" y2=\"190.6\"/>\n  <line x1=\"338\" y1=\"190.6\" x2=\"323.5\" y2=\"235.4\"/>\n  <line x1=\"338\" y1=\"190.6\" x2=\"276.5\" y2=\"235.4\"/>\n  <line x1=\"338\" y1=\"190.6\" x2=\"262\" y2=\"190.6\"/>\n  <line x1=\"323.5\" y1=\"235.4\" x2=\"276.5\" y2=\"235.4\"/>\n  <line x1=\"323.5\" y1=\"235.4\" x2=\"262\" y2=\"190.6\"/>\n  <line x1=\"276.5\" y1=\"235.4\" x2=\"262\" y2=\"190.6\"/>\n  <circle class=\"f-paper\" cx=\"300\" cy=\"163\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"338\" cy=\"190.6\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"323.5\" cy=\"235.4\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"276.5\" cy=\"235.4\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"262\" cy=\"190.6\" r=\"8\"/>\n  <text class=\"t-sm t-pencil\" x=\"300\" y=\"254\">완전 메시: 노드 5개 → 10회선</text>\n  <text class=\"t-b\" x=\"200\" y=\"280\">트리형</text>\n  <line x1=\"200\" y1=\"304\" x2=\"110\" y2=\"340\"/>\n  <line x1=\"200\" y1=\"304\" x2=\"290\" y2=\"340\"/>\n  <line x1=\"110\" y1=\"340\" x2=\"70\" y2=\"376\"/>\n  <line x1=\"110\" y1=\"340\" x2=\"110\" y2=\"376\"/>\n  <line x1=\"110\" y1=\"340\" x2=\"150\" y2=\"376\"/>\n  <line x1=\"290\" y1=\"340\" x2=\"250\" y2=\"376\"/>\n  <line x1=\"290\" y1=\"340\" x2=\"290\" y2=\"376\"/>\n  <line x1=\"290\" y1=\"340\" x2=\"330\" y2=\"376\"/>\n  <rect class=\"f-soft\" x=\"184\" y=\"296\" width=\"32\" height=\"16\"/>\n  <rect class=\"f-soft\" x=\"94\" y=\"332\" width=\"32\" height=\"16\"/>\n  <rect class=\"f-soft\" x=\"274\" y=\"332\" width=\"32\" height=\"16\"/>\n  <circle class=\"f-paper\" cx=\"70\" cy=\"376\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"110\" cy=\"376\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"150\" cy=\"376\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"250\" cy=\"376\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"290\" cy=\"376\" r=\"8\"/>\n  <circle class=\"f-paper\" cx=\"330\" cy=\"376\" r=\"8\"/>\n  <rect class=\"f-soft\" x=\"8\" y=\"336\" width=\"20\" height=\"12\"/><text class=\"t-l t-sm t-pencil\" x=\"34\" y=\"342\">중앙 장비</text>\n  <circle class=\"f-paper\" cx=\"18\" cy=\"368\" r=\"7\"/><text class=\"t-l t-sm t-pencil\" x=\"34\" y=\"368\">노드</text>\n</svg>\n```\n\n여러 토폴로지를 섞은 것을 하이브리드(Hybrid)형이라 한다.\n\n## 완전 메시형의 회선 수\n노드 n개를 모두 서로 직접 연결하는 완전 메시형(Full Mesh)에 필요한 회선 수는 n(n-1)/2이고, 노드 하나에는 n-1개의 포트가 필요하다.\n\n- 노드 5개: 5 × 4 / 2 = 10회선\n- 노드 10개: 10 × 9 / 2 = 45회선\n\n> 암기: 중앙 장비 고장에 약한 것은 스타, 공통 케이블 고장에 약한 것은 버스, 한 노드 고장이 전체로 번지는 것은 링, 가장 비싸지만 가장 믿을 만한 것은 메시. 완전 메시 회선 수는 n(n-1)/2.",
   "keyPoints": [
    "LAN은 좁은 지역에서 한 기관이 관리하는 네트워크로 전송 속도가 빠르고 오류율이 낮다.",
    "버스형은 공통 케이블 양 끝에 종단 저항을 달며, 버스 케이블이 끊기면 전체가 멈춘다.",
    "스타형은 노드 추가와 고장 진단이 쉽지만 중앙 장비가 단일 장애점이다.",
    "링형은 데이터가 한 방향으로 돌며 한 노드 고장이 전체에 영향을 준다. 트리형은 스타형을 계층적으로 연결한 구조이다.",
    "완전 메시형은 신뢰성이 가장 높지만 비용이 크며, 회선 수는 n(n-1)/2이다."
   ],
   "sources": [
    {
     "title": "Wikipedia: Network topology",
     "url": "https://en.wikipedia.org/wiki/Network_topology"
    },
    {
     "title": "KCA 정보통신기능사 출제기준(필기) 2026.1.1~2028.12.31",
     "url": "https://www.cq.or.kr/ac_flecm02_001.do?atchFileId=8ad75932235d47abb00d2b438b45d159&fileSn=3"
    }
   ]
  },
  {
   "id": "cw3-u07-c02",
   "summary": "LAN 장비는 동작하는 OSI 계층에 따라 리피터·허브(1계층), 브리지·스위치(2계층), 라우터(3계층), 게이트웨이(상위 계층)로 나뉜다. 장비별 역할, 충돌 도메인과 브로드캐스트 도메인, 이더넷 매체 규격 이름이 출제된다.",
   "body": "## LAN 구성 장비\n| 장비 | 동작 계층 | 역할 |\n|---|---|---|\n| 리피터(Repeater) | 1 물리 | 약해진 신호를 재생·증폭해 전송 거리를 늘린다. 주소를 보지 않는다 |\n| 허브(Hub) | 1 물리 | 포트가 여러 개인 리피터. 한 포트로 들어온 신호를 나머지 모든 포트로 그대로 내보낸다 |\n| 브리지(Bridge) | 2 데이터 링크 | 두 네트워크 구간(세그먼트)을 연결한다. 프레임의 목적지 MAC 주소를 보고 넘길지(전달) 막을지(필터링)를 정한다 |\n| 스위치(Switch) | 2 데이터 링크 | 포트가 여러 개인 브리지. MAC 주소 테이블을 보고 목적지 포트로만 프레임을 보낸다 |\n| 라우터(Router) | 3 네트워크 | 서로 다른 네트워크를 연결한다. IP 주소와 라우팅 테이블로 최적 경로를 골라 패킷을 보낸다 |\n| L3 스위치 | 3 네트워크 | 스위치에 라우팅 기능을 더한 장비 |\n| L4 스위치 | 4 전송 | 포트 번호 같은 전송 계층 정보를 보고 여러 서버에 트래픽을 나눈다(부하 분산) |\n| 게이트웨이(Gateway) | 상위 계층(어느 계층에서도 동작 가능) | 프로토콜이 서로 다른 네트워크를 연결하며 프로토콜을 변환한다 |\n\n컴퓨터를 LAN에 연결하는 랜카드(NIC, Network Interface Card)에는 48비트 MAC 주소가 들어 있다.\n\n## 충돌 도메인과 브로드캐스트 도메인\n- 충돌 도메인(Collision Domain): 두 장비가 동시에 보내면 충돌이 일어나는 범위이다.\n- 브로드캐스트 도메인(Broadcast Domain): 브로드캐스트 프레임이 퍼지는 범위이다.\n\n| 장비 | 충돌 도메인 | 브로드캐스트 도메인 |\n|---|---|---|\n| 리피터·허브 | 나누지 못함 (연결된 장비 전체가 하나) | 나누지 못함 |\n| 브리지·스위치 | 포트마다 나눔 | 나누지 못함 (VLAN을 쓰면 나눌 수 있음) |\n| 라우터 | 나눔 | 나눔 |\n\n허브에 연결된 장비들은 하나의 충돌 도메인을 공유하므로 장비가 늘수록 충돌이 많아진다. 스위치는 포트마다 충돌 도메인을 분리해 이 문제를 줄인다.\n\n```fig 연결 예로 센 도메인 수: 스위치는 포트마다 충돌 도메인을 나누고, 허브는 전체가 한 충돌 도메인이며, 브로드캐스트 도메인은 라우터가 나눈다\n<svg viewBox=\"0 0 400 330\">\n  <rect class=\"dash s-ok w2\" x=\"6\" y=\"62\" width=\"186\" height=\"214\" rx=\"8\"/>\n  <rect class=\"dash s-ok w2\" x=\"208\" y=\"62\" width=\"186\" height=\"214\" rx=\"8\"/>\n  <text class=\"t-sm t-ok t-b\" x=\"99\" y=\"290\">브로드캐스트 도메인 1</text>\n  <text class=\"t-sm t-ok t-b\" x=\"301\" y=\"290\">브로드캐스트 도메인 2</text>\n  <rect class=\"f-blue s-none\" x=\"215\" y=\"68\" width=\"172\" height=\"200\" rx=\"8\"/>\n  <rect class=\"f-blue s-none\" x=\"77\" y=\"68\" width=\"44\" height=\"58\" rx=\"8\"/>\n  <rect class=\"f-blue s-none\" x=\"13\" y=\"164\" width=\"52\" height=\"104\" rx=\"8\"/>\n  <rect class=\"f-blue s-none\" x=\"73\" y=\"164\" width=\"52\" height=\"104\" rx=\"8\"/>\n  <rect class=\"f-blue s-none\" x=\"133\" y=\"164\" width=\"52\" height=\"104\" rx=\"8\"/>\n  <line x1=\"99\" y1=\"42\" x2=\"99\" y2=\"128\"/>\n  <line x1=\"301\" y1=\"42\" x2=\"301\" y2=\"128\"/>\n  <line x1=\"39\" y1=\"162\" x2=\"39\" y2=\"226\"/>\n  <rect class=\"f-paper\" x=\"20\" y=\"226\" width=\"38\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"39\" y=\"239\">PC</text>\n  <line x1=\"99\" y1=\"162\" x2=\"99\" y2=\"226\"/>\n  <rect class=\"f-paper\" x=\"80\" y=\"226\" width=\"38\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"99\" y=\"239\">PC</text>\n  <line x1=\"159\" y1=\"162\" x2=\"159\" y2=\"226\"/>\n  <rect class=\"f-paper\" x=\"140\" y=\"226\" width=\"38\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"159\" y=\"239\">PC</text>\n  <line x1=\"241\" y1=\"162\" x2=\"241\" y2=\"226\"/>\n  <rect class=\"f-paper\" x=\"222\" y=\"226\" width=\"38\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"241\" y=\"239\">PC</text>\n  <line x1=\"301\" y1=\"162\" x2=\"301\" y2=\"226\"/>\n  <rect class=\"f-paper\" x=\"282\" y=\"226\" width=\"38\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"301\" y=\"239\">PC</text>\n  <line x1=\"361\" y1=\"162\" x2=\"361\" y2=\"226\"/>\n  <rect class=\"f-paper\" x=\"342\" y=\"226\" width=\"38\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"361\" y=\"239\">PC</text>\n  <rect class=\"f-mark\" x=\"70\" y=\"10\" width=\"260\" height=\"32\"/>\n  <text class=\"t-b\" x=\"200\" y=\"26\">라우터</text>\n  <rect class=\"f-soft\" x=\"14\" y=\"128\" width=\"170\" height=\"34\"/>\n  <text class=\"t-b\" x=\"99\" y=\"145\">스위치</text>\n  <rect class=\"f-soft\" x=\"222\" y=\"128\" width=\"158\" height=\"34\"/>\n  <text class=\"t-b\" x=\"301\" y=\"145\">허브</text>\n  <text class=\"t-b t-blue\" x=\"110\" y=\"96\">①</text>\n  <text class=\"t-b t-blue\" x=\"50\" y=\"194\">②</text>\n  <text class=\"t-b t-blue\" x=\"110\" y=\"194\">③</text>\n  <text class=\"t-b t-blue\" x=\"170\" y=\"194\">④</text>\n  <text class=\"t-b t-blue\" x=\"272\" y=\"96\">⑤</text>\n  <rect class=\"f-blue s-none\" x=\"28\" y=\"308\" width=\"22\" height=\"14\" rx=\"3\"/>\n  <text class=\"t-l t-sm\" x=\"56\" y=\"315\">충돌 도메인 5개(①~⑤)</text>\n  <line class=\"dash s-ok w2\" x1=\"212\" y1=\"315\" x2=\"236\" y2=\"315\"/>\n  <text class=\"t-l t-sm\" x=\"242\" y=\"315\">브로드캐스트 도메인 2개</text>\n</svg>\n```\n\n## LAN 전송 매체\n| 매체 | LAN에서의 쓰임 |\n|---|---|\n| 꼬임선(UTP·STP) | 가장 많이 쓰는 매체. PC와 스위치 사이 배선, RJ-45 커넥터 |\n| 동축 케이블 | 초기 이더넷(10BASE5, 10BASE2)의 버스형 배선 |\n| 광섬유 | 층간·건물 간 백본처럼 길고 빠른 구간. 전자기 간섭을 받지 않는다 |\n| 무선(전파) | 무선 LAN. 배선 없이 이동하며 쓸 수 있다 |\n\n매체 자체의 구조와 특성은 정보통신일반 과목의 전송 매체 단원에서 다룬다.\n\n### 이더넷 매체 규격 이름 읽기\n10BASE-T에서 10은 전송 속도 10 Mbps, BASE는 베이스밴드(기저대역) 전송, T는 꼬임선(Twisted Pair)을 뜻한다. 끝이 숫자이면 대략의 최대 구간 길이(100 m 단위)를 뜻한다.\n\n| 규격 | 속도 | 매체 | 최대 구간 길이 |\n|---|---|---|---|\n| 10BASE5 | 10 Mbps | 굵은 동축 케이블 | 500 m |\n| 10BASE2 | 10 Mbps | 가는 동축 케이블 | 185 m |\n| 10BASE-T | 10 Mbps | 꼬임선 2쌍 | 100 m |\n| 100BASE-TX | 100 Mbps | Cat 5 이상 꼬임선 2쌍 | 100 m |\n| 1000BASE-T | 1 Gbps | Cat 5e 이상 꼬임선 4쌍 모두 사용 | 100 m |\n| 1000BASE-SX | 1 Gbps | 다중 모드 광섬유(단파장) | 220~550 m |\n| 1000BASE-LX | 1 Gbps | 단일 모드 광섬유(장파장) | 5 km |\n\n1000BASE-T 표준(IEEE 802.3ab)은 Cat 5 케이블에서도 동작하도록 만들었지만, 수험서와 실무에서는 Cat 5e 이상을 쓰는 것으로 정리한다.\n\n> 암기: 1계층 리피터·허브, 2계층 브리지·스위치, 3계층 라우터, 프로토콜 변환은 게이트웨이. 충돌 도메인은 스위치가, 브로드캐스트 도메인은 라우터가 나눈다.",
   "keyPoints": [
    "리피터·허브는 1계층, 브리지·스위치는 2계층(MAC 주소), 라우터는 3계층(IP 주소) 장비이다.",
    "게이트웨이는 프로토콜이 서로 다른 네트워크를 연결하며 프로토콜을 변환한다. L4 스위치는 부하 분산에 쓴다.",
    "허브는 충돌 도메인을 나누지 못하고, 스위치는 포트마다 충돌 도메인을 나누며, 라우터는 브로드캐스트 도메인을 나눈다.",
    "10BASE-T는 10 Mbps, 베이스밴드, 꼬임선이라는 뜻이며, 꼬임선 이더넷의 최대 구간 길이는 100 m이다.",
    "10BASE5는 굵은 동축 500 m, 10BASE2는 가는 동축 185 m이다."
   ],
   "sources": [
    {
     "title": "Wikipedia: Network switch",
     "url": "https://en.wikipedia.org/wiki/Network_switch"
    },
    {
     "title": "Wikipedia: Ethernet over twisted pair",
     "url": "https://en.wikipedia.org/wiki/Ethernet_over_twisted_pair"
    },
    {
     "title": "Wikipedia: Gateway (telecommunications)",
     "url": "https://en.wikipedia.org/wiki/Gateway_(telecommunications)"
    }
   ]
  },
  {
   "id": "cw3-u07-c03",
   "summary": "LAN 기술은 여러 장비가 하나의 매체를 나눠 쓰는 매체 접근 제어 방식으로 구분한다. 이더넷의 CSMA/CD, 무선 LAN의 CSMA/CA, 토큰 링·토큰 버스의 토큰 패싱과 IEEE 802 표준 번호가 출제된다.",
   "body": "## 매체 접근 제어(MAC, Medium Access Control)\n여러 장비가 하나의 전송 매체를 함께 쓸 때 누가 언제 보낼지를 정하는 방법이다. 먼저 보내려는 장비끼리 경쟁하는 방식(CSMA/CD, CSMA/CA)과 차례를 정해 주는 토큰 방식이 있다.\n\n### CSMA/CD (Carrier Sense Multiple Access with Collision Detection)\nIEEE 802.3 이더넷의 접근 방식이다.\n1. 보내기 전에 매체에 다른 신호(캐리어)가 있는지 감지한다(Carrier Sense).\n2. 비어 있으면 보내고, 사용 중이면 기다린다.\n3. 보내는 도중 충돌을 감지하면(Collision Detection) 재밍(Jam) 신호를 보내 충돌을 알린다.\n4. 충돌 횟수에 따라 정한 임의의 시간(백오프)만큼 기다린 뒤 다시 보낸다.\n\n```fig CSMA/CD의 동작 흐름: 보내기 전에 감지하고, 보내는 도중 충돌을 감지하면 재밍 신호를 보낸 뒤 백오프만큼 기다려 다시 시도한다\n<svg viewBox=\"0 0 400 424\">\n  <rect class=\"f-soft\" x=\"110\" y=\"8\" width=\"160\" height=\"32\" rx=\"16\"/>\n  <text x=\"190\" y=\"24\">보낼 프레임이 있다</text>\n  <line x1=\"190\" y1=\"40\" x2=\"190\" y2=\"66\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-blue\" x=\"110\" y=\"66\" width=\"160\" height=\"32\"/>\n  <text x=\"190\" y=\"82\">매체의 신호 감지</text>\n  <line x1=\"190\" y1=\"98\" x2=\"190\" y2=\"120\" marker-end=\"url(#bb-ar)\"/>\n  <path class=\"f-paper\" d=\"M190 120 L278 146 L190 172 L102 146 Z\"/>\n  <text x=\"190\" y=\"146\">비어 있는가?</text>\n  <path d=\"M278 146 H340 V127\"/>\n  <rect class=\"f-soft\" x=\"306\" y=\"97\" width=\"68\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"340\" y=\"112\">기다린다</text>\n  <path d=\"M340 97 V82 H270\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm\" x=\"298\" y=\"137\">아니요</text>\n  <line x1=\"190\" y1=\"172\" x2=\"190\" y2=\"200\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-l t-sm\" x=\"198\" y=\"184\">예</text>\n  <rect class=\"f-soft\" x=\"110\" y=\"200\" width=\"160\" height=\"32\"/>\n  <text x=\"190\" y=\"216\">프레임을 보낸다</text>\n  <line x1=\"190\" y1=\"232\" x2=\"190\" y2=\"254\" marker-end=\"url(#bb-ar)\"/>\n  <path class=\"f-paper\" d=\"M190 254 L278 280 L190 306 L102 280 Z\"/>\n  <text x=\"190\" y=\"280\">충돌 감지?</text>\n  <line x1=\"278\" y1=\"280\" x2=\"320\" y2=\"280\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm\" x=\"298\" y=\"270\">아니요</text>\n  <rect class=\"f-ok\" x=\"320\" y=\"264\" width=\"72\" height=\"32\"/>\n  <text class=\"t-sm\" x=\"356\" y=\"280\">전송 완료</text>\n  <line x1=\"190\" y1=\"306\" x2=\"190\" y2=\"332\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-l t-sm t-red\" x=\"198\" y=\"317\">예</text>\n  <rect class=\"f-red\" x=\"110\" y=\"332\" width=\"160\" height=\"32\"/>\n  <text x=\"190\" y=\"348\">재밍 신호를 보낸다</text>\n  <line x1=\"190\" y1=\"364\" x2=\"190\" y2=\"384\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-mark\" x=\"86\" y=\"384\" width=\"208\" height=\"32\"/>\n  <text x=\"190\" y=\"400\">임의의 시간(백오프) 대기</text>\n  <path d=\"M86 400 H36 V82 H110\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-paper s-none\" x=\"12\" y=\"226\" width=\"48\" height=\"40\"/>\n  <text class=\"t-sm\" x=\"36\" y=\"238\">다시</text>\n  <text class=\"t-sm\" x=\"36\" y=\"254\">시도</text>\n</svg>\n```\n\n장비와 트래픽이 많을수록 충돌이 늘어 성능이 떨어진다. 스위치에 전이중(Full Duplex)으로 연결하는 오늘날의 이더넷에서는 충돌이 일어나지 않는다.\n\n### CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance)\nIEEE 802.11 무선 LAN의 접근 방식이다. 무선 장비는 자기가 송신하는 동안 다른 신호를 감지하기 어렵고, 서로의 신호가 들리지 않는 숨은 노드(Hidden Node) 문제가 있어 충돌을 감지하는 대신 미리 피한다.\n1. 채널이 비어 있는지 감지한다.\n2. 다른 장비가 쓰고 있으면 임의의 시간만큼 기다린 뒤 다시 확인한다.\n3. 필요하면 RTS(Request To Send)와 CTS(Clear To Send)를 주고받아 채널을 예약한다. 이 과정이 숨은 노드 문제를 줄인다.\n4. 채널이 비었거나 CTS를 받으면 프레임을 보낸다.\n\n### 토큰 패싱(Token Passing)\n토큰(Token)이라는 제어 프레임을 가진 노드만 데이터를 보낼 수 있다. 토큰이 차례로 돌기 때문에 충돌이 없고, 최대 대기 시간을 예측할 수 있다.\n- 토큰 링(Token Ring, IEEE 802.5): IBM이 개발한 링형 LAN으로 4 Mbps와 16 Mbps가 널리 쓰였다. 배선은 중앙 장치에 별 모양으로 연결한다.\n- 토큰 버스(Token Bus, IEEE 802.4): 물리적으로는 버스(동축 케이블)이지만 노드 순서를 정해 가상의 링으로 토큰을 돌린다. 주로 공장 자동화에 쓰였다.\n\n| 구분 | CSMA/CD | CSMA/CA | 토큰 패싱 |\n|---|---|---|---|\n| 대표 표준 | IEEE 802.3 이더넷 | IEEE 802.11 무선 LAN | IEEE 802.5 토큰 링, 802.4 토큰 버스 |\n| 충돌 처리 | 충돌을 감지한 뒤 재전송 | 충돌을 미리 회피 | 충돌 없음 |\n\n## IEEE 802 표준\nIEEE 802 위원회는 LAN·MAN 표준을 만든다. IEEE 802 표준은 OSI의 물리 계층과 데이터 링크 계층에 해당하며, 데이터 링크 계층을 LLC(논리 링크 제어) 부계층과 MAC(매체 접근 제어) 부계층으로 나눈다.\n\n| 표준 | 내용 |\n|---|---|\n| 802.1 | 상위 계층 LAN 프로토콜: 브리징, 가상 LAN(VLAN, 802.1Q) |\n| 802.2 | LLC(논리 링크 제어) |\n| 802.3 | 이더넷(CSMA/CD) |\n| 802.4 | 토큰 버스 |\n| 802.5 | 토큰 링 |\n| 802.6 | MAN(도시권 통신망) |\n| 802.11 | 무선 LAN(CSMA/CA) |\n| 802.15 | 무선 PAN 등 특수 무선망. 802.15.1은 블루투스 기반, 802.15.4는 저속·저전력 무선 PAN |\n| 802.16 | 광대역 무선 접속(WirelessMAN, 상용 이름 WiMAX) |\n\n802.2, 802.4, 802.5, 802.6, 802.16 작업반은 해산되었거나 활동을 멈췄고 802.1, 802.3, 802.11, 802.15 등이 활동 중이다.\n\n## 이더넷과 무선 LAN 규격\n| 이름 | 속도 | 표준 |\n|---|---|---|\n| 패스트 이더넷 | 100 Mbps | 802.3u (1995) |\n| 기가비트 이더넷 | 1 Gbps | 802.3z (광섬유, 1998), 802.3ab (꼬임선, 1999) |\n\n| 무선 LAN 규격 | 주파수 대역 | 최대 속도·특징 |\n|---|---|---|\n| 802.11b | 2.4 GHz | 11 Mbps |\n| 802.11a | 5 GHz | 54 Mbps, OFDM |\n| 802.11g | 2.4 GHz | 54 Mbps, OFDM, 802.11b와 호환 |\n| 802.11n (Wi-Fi 4) | 2.4 GHz, 5 GHz | 최대 600 Mbps, MIMO 안테나 |\n| 802.11ac (Wi-Fi 5) | 5 GHz | 더 넓은 채널(80·160 MHz), 256-QAM |\n| 802.11ax (Wi-Fi 6, 6E) | 2.4·5 GHz (6E는 6 GHz) | 밀집 환경의 효율 개선 |\n\n> 암기: 유선 이더넷은 CD(감지), 무선 LAN은 CA(회피). 802.3 이더넷, 802.4 토큰 버스, 802.5 토큰 링, 802.11 무선 LAN, 802.15 무선 PAN, 802.16 WiMAX.",
   "keyPoints": [
    "IEEE 802.3 이더넷은 CSMA/CD를 쓴다. 충돌을 감지하면 재밍 신호를 보내고 임의 시간 후 재전송한다.",
    "IEEE 802.11 무선 LAN은 CSMA/CA를 쓰며, RTS/CTS로 숨은 노드 문제를 줄인다.",
    "토큰 패싱은 토큰을 가진 노드만 보내므로 충돌이 없다. 토큰 링은 802.5, 토큰 버스는 802.4이다.",
    "IEEE 802는 데이터 링크 계층을 LLC(802.2)와 MAC 부계층으로 나눈다.",
    "802.11b는 2.4 GHz 11 Mbps, 802.11a는 5 GHz 54 Mbps, 802.11g는 2.4 GHz 54 Mbps이다."
   ],
   "sources": [
    {
     "title": "IEEE 802 LAN/MAN Standards Committee (작업반 목록, 해산 작업반 목록)",
     "url": "https://www.ieee802.org/"
    },
    {
     "title": "Wikipedia: Carrier-sense multiple access with collision avoidance",
     "url": "https://en.wikipedia.org/wiki/Carrier-sense_multiple_access_with_collision_avoidance"
    },
    {
     "title": "Wikipedia: IEEE 802.11",
     "url": "https://en.wikipedia.org/wiki/IEEE_802.11"
    }
   ]
  },
  {
   "id": "cw3-u08-c01",
   "summary": "라우터와 스위치도 CPU·메모리·운영체제·인터페이스를 갖춘 컴퓨터이다. 라우터 메모리(ROM·플래시·NVRAM·RAM)에 저장되는 내용, 콘솔 포트, 스위치의 MAC 주소 테이블 동작과 스위칭 방식이 출제된다.",
   "body": "## 라우터의 구성 요소\n라우터는 CPU, 메모리, 운영체제, 인터페이스를 갖춘 네트워크 전용 컴퓨터이다. 시험에서는 주로 Cisco 라우터를 기준으로 네 가지 메모리를 구분한다.\n\n| 메모리 | 전원이 꺼지면 | 저장 내용 |\n|---|---|---|\n| ROM | 유지 | 전원을 켤 때 하드웨어를 점검하는 POST(Power-On Self Test), 부트스트랩(시동) 프로그램, 정식 IOS를 불러오지 못할 때 쓰는 제한된 백업 IOS |\n| 플래시(Flash) | 유지 | 운영체제(Cisco IOS) 이미지. 부팅할 때 RAM으로 복사되어 실행된다 |\n| NVRAM | 유지 | 시작 설정 파일(startup-config) |\n| RAM(DRAM) | 지워짐 | 실행 중인 IOS, 현재 설정 파일(running-config), 라우팅 테이블, ARP 캐시, 패킷 버퍼 |\n\n관리자가 설정을 바꾸면 RAM의 running-config에 바로 반영된다. 전원이 꺼지면 RAM 내용은 사라지므로, 바뀐 설정은 NVRAM에 startup-config로 저장해 두어야 다시 켰을 때 유지된다.\n\n### 라우터의 부팅 순서\n1. ROM의 프로그램으로 POST를 실행해 하드웨어를 점검하고 부트스트랩 프로그램을 실행한다.\n2. 플래시에서 IOS를 찾아 RAM으로 불러온다. 플래시에 없으면 TFTP 서버에서 찾고, 그래도 없으면 ROM의 축소판 IOS를 쓴다.\n3. NVRAM의 startup-config를 RAM으로 복사해 running-config로 쓴다. 설정 파일이 없으면 TFTP 서버를 찾아보고, 찾지 못하면 기본 설정을 묻는 설정 모드(Setup Mode)로 들어간다.\n\n### 포트와 인터페이스\n- 관리용 포트: 콘솔(Console) 포트는 처음 설정할 때와 명령줄(CLI)로 관리할 때 PC를 직접 연결하는 포트이다. AUX 포트는 원격 관리용으로 콘솔 포트와 비슷하게 쓴다. 관리용 포트는 패킷 전달에 쓰지 않는다.\n- 인터페이스: IP 주소를 설정해 사용자 트래픽을 전달하는 포트이다. LAN 인터페이스는 주로 이더넷, WAN 인터페이스는 시리얼·DSL 등이 쓰인다.\n\n## 스위치의 구성 요소\n스위치도 CPU, 메모리(IOS는 플래시에 저장), 여러 개의 이더넷 포트, 관리용 콘솔 포트를 가진다. 핵심은 MAC 주소와 포트를 짝지어 둔 MAC 주소 테이블로, 빠르게 찾기 위해 CAM(Content-Addressable Memory)에 저장한다.\n\n### MAC 주소 테이블을 이용한 동작\n| 동작 | 내용 |\n|---|---|\n| 학습(Learning) | 들어온 프레임의 출발지 MAC 주소와 들어온 포트를 테이블에 기록한다 |\n| 플러딩(Flooding) | 목적지 MAC 주소가 테이블에 없으면(또는 브로드캐스트이면) 들어온 포트를 뺀 모든 포트로 보낸다 |\n| 전달(Forwarding) | 목적지 MAC 주소가 테이블에 있으면 그 포트로만 보낸다 |\n| 필터링(Filtering) | 목적지가 출발지와 같은 구간(같은 포트 쪽)에 있으면 다른 포트로 보내지 않는다 |\n\n### 스위칭(프레임 전달) 방식\n| 방식 | 동작 | 특징 |\n|---|---|---|\n| 저장 후 전달(Store-and-Forward) | 프레임 전체를 받아 오류를 검사한 뒤 전달 | 오류가 있는 프레임을 버린다. 지연이 가장 크다 |\n| 컷스루(Cut-Through) | 목적지 주소까지만 받고 바로 전달 | 지연이 가장 작지만 오류 검사를 하지 않아 손상된 프레임도 전달한다 |\n| 프래그먼트 프리(Fragment-Free) | 처음 64바이트까지 받고 전달 | 충돌로 생긴 64바이트 미만의 조각은 걸러 낸다. 위 두 방식의 절충 |\n\n> 암기: ROM은 POST·부트스트랩, 플래시는 IOS, NVRAM은 startup-config, RAM은 running-config(전원 끄면 사라짐). 스위치는 학습 → 플러딩 → 전달·필터링.",
   "keyPoints": [
    "ROM에는 POST·부트스트랩 프로그램, 플래시에는 IOS 이미지, NVRAM에는 startup-config가 저장되며 전원이 꺼져도 유지된다.",
    "RAM에는 running-config, 라우팅 테이블, ARP 캐시가 있으며 전원이 꺼지면 지워진다.",
    "콘솔 포트는 초기 설정과 CLI 관리를 위해 PC를 직접 연결하는 관리용 포트이다.",
    "스위치는 출발지 MAC 주소로 테이블을 학습하고, 모르는 목적지는 들어온 포트를 뺀 모든 포트로 플러딩한다.",
    "저장 후 전달은 프레임 전체를 받아 오류를 검사하고, 컷스루는 목적지 주소만 보고 바로 보내며, 프래그먼트 프리는 처음 64바이트를 확인한다."
   ],
   "sources": [
    {
     "title": "Cisco Networking Academy 6.3.1.3 Router Memory (타르투 대학교 강의 자료)",
     "url": "https://courses.cs.ut.ee/all/MTAT.08.003/mat/1int/course/module6/6.3.1.3/6.3.1.3.html"
    },
    {
     "title": "Cisco Networking Academy 6.3.2.3 Router Bootup Process (타르투 대학교 강의 자료)",
     "url": "https://courses.cs.ut.ee/all/MTAT.08.003/mat/1int/course/module6/6.3.2.3/6.3.2.3.html"
    },
    {
     "title": "Wikipedia: Network bridge",
     "url": "https://en.wikipedia.org/wiki/Network_bridge"
    }
   ]
  },
  {
   "id": "cw3-u08-c02",
   "summary": "VLAN은 스위치에서 물리적 위치와 관계없이 LAN을 논리적으로 나누어 브로드캐스트 도메인을 분리하는 기술이다. VLAN의 목적, 액세스 포트와 트렁크 포트의 차이, IEEE 802.1Q 태그, VLAN 간 통신 방법이 출제된다.",
   "body": "## VLAN이란\nVLAN(Virtual LAN, 가상 LAN)은 스위치에 연결된 장비들을 물리적 위치와 관계없이 논리적으로 묶어 별도의 LAN처럼 동작하게 하는 기술이다. 하나의 VLAN은 하나의 브로드캐스트 도메인이다. 어떤 장비가 브로드캐스트 프레임을 보내면 같은 VLAN의 장비만 받고 다른 VLAN의 장비는 받지 않는다. VLAN은 데이터 링크 계층(2계층)의 개념이며, 보통 VLAN 하나에 IP 서브넷 하나를 대응시킨다.\n\n### 목적과 장점\n- 큰 브로드캐스트 도메인을 작게 나누어 불필요한 트래픽을 줄이고 성능을 높인다.\n- 민감한 데이터를 다루는 부서를 다른 부서와 분리해 보안을 높인다.\n- 사용자가 자리를 옮겨도 배선을 바꾸지 않고 설정만으로 소속을 바꿀 수 있어 관리가 쉽고 비용이 줄어든다.\n\n## VLAN 소속을 정하는 방식\n| 방식 | 내용 |\n|---|---|\n| 정적 VLAN(포트 기반) | 스위치 포트마다 VLAN을 지정한다. 장비는 연결한 포트의 VLAN에 속한다. 가장 일반적인 방식이며, 사용자가 다른 포트로 옮기면 관리자가 다시 지정해야 한다 |\n| 동적 VLAN | 연결된 장비의 MAC 주소나 로그인한 사용자 이름 같은 정보를 보고 서버(데이터베이스)가 VLAN을 정한다 |\n| 프로토콜 기반 VLAN | 트래픽의 프로토콜 종류에 따라 VLAN을 나눈다 |\n\n## 액세스 포트와 트렁크 포트\n| 구분 | 액세스 포트(Access Port) | 트렁크 포트(Trunk Port) |\n|---|---|---|\n| 속하는 VLAN | 하나 | 여러 VLAN의 트래픽을 함께 전달 |\n| 주로 연결하는 장비 | PC, 프린터 같은 단말 | 스위치와 스위치, 스위치와 라우터 |\n| VLAN 구분 | 포트 자체로 구분 | 프레임에 VLAN 태그를 붙여 구분 |\n\n### IEEE 802.1Q 태그\n- 트렁크에서 VLAN을 구분하는 표준이다. 이더넷 프레임의 출발지 MAC 주소와 타입(EtherType) 필드 사이에 4바이트(32비트) 태그를 넣는다.\n- 태그 안의 VLAN ID(VID)는 12비트이다. 0과 4095는 예약되어 있어 최대 4,094개의 VLAN을 쓸 수 있다.\n- 태그가 들어가면 프레임이 바뀌므로 FCS를 다시 계산하며, 최대 프레임 크기는 1,518바이트에서 1,522바이트로 늘어난다.\n- Cisco 전용의 ISL 방식도 있었지만 지금은 802.1Q가 가장 널리 쓰인다.\n\n## VLAN 간 통신\nVLAN이 다르면 다른 네트워크(브로드캐스트 도메인)이므로 2계층 스위치만으로는 서로 통신할 수 없다. 다른 VLAN으로 가는 패킷은 라우터나 L3 스위치처럼 라우팅 기능이 있는 장비를 거쳐야 한다.\n\n```fig 스위치 하나를 두 VLAN으로 나누면 브로드캐스트 도메인도 둘로 나뉘고, VLAN 사이의 통신은 라우터나 L3 스위치를 거쳐야 한다\n<svg viewBox=\"0 0 400 296\">\n  <rect class=\"f-soft\" x=\"140\" y=\"8\" width=\"120\" height=\"38\"/>\n  <text class=\"t-b\" x=\"200\" y=\"21\">라우터</text>\n  <text class=\"t-sm\" x=\"200\" y=\"37\">또는 L3 스위치</text>\n  <line class=\"w2\" x1=\"200\" y1=\"46\" x2=\"200\" y2=\"104\"/>\n  <text class=\"t-l t-sm\" x=\"220\" y=\"66\">트렁크 포트</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"220\" y=\"84\">802.1Q 태그로 구분</text>\n  <rect class=\"f-blue dash s-blue\" x=\"40\" y=\"176\" width=\"136\" height=\"74\"/>\n  <rect class=\"f-ok dash s-ok\" x=\"224\" y=\"176\" width=\"136\" height=\"74\"/>\n  <line x1=\"84\" y1=\"136\" x2=\"84\" y2=\"186\"/>\n  <line x1=\"140\" y1=\"136\" x2=\"140\" y2=\"186\"/>\n  <line x1=\"260\" y1=\"136\" x2=\"260\" y2=\"186\"/>\n  <line x1=\"316\" y1=\"136\" x2=\"316\" y2=\"186\"/>\n  <text class=\"t-r t-sm t-pencil\" x=\"78\" y=\"160\">액세스 포트</text>\n  <rect class=\"f-soft\" x=\"30\" y=\"104\" width=\"340\" height=\"32\"/>\n  <text class=\"t-b\" x=\"200\" y=\"120\">스위치(2계층)</text>\n  <rect class=\"f-paper\" x=\"62\" y=\"186\" width=\"44\" height=\"26\"/><text class=\"t-sm\" x=\"84\" y=\"199\">PC</text>\n  <rect class=\"f-paper\" x=\"118\" y=\"186\" width=\"44\" height=\"26\"/><text class=\"t-sm\" x=\"140\" y=\"199\">PC</text>\n  <rect class=\"f-paper\" x=\"238\" y=\"186\" width=\"44\" height=\"26\"/><text class=\"t-sm\" x=\"260\" y=\"199\">PC</text>\n  <rect class=\"f-paper\" x=\"294\" y=\"186\" width=\"44\" height=\"26\"/><text class=\"t-sm\" x=\"316\" y=\"199\">PC</text>\n  <text class=\"t-sm t-b t-blue\" x=\"108\" y=\"226\">VLAN 10</text>\n  <text class=\"t-sm t-blue\" x=\"108\" y=\"241\">브로드캐스트 도메인</text>\n  <text class=\"t-sm t-b t-ok\" x=\"292\" y=\"226\">VLAN 20</text>\n  <text class=\"t-sm t-ok\" x=\"292\" y=\"241\">브로드캐스트 도메인</text>\n  <line class=\"s-red dash w1\" x1=\"164\" y1=\"199\" x2=\"236\" y2=\"199\"/>\n  <rect class=\"f-paper s-none\" x=\"192\" y=\"190\" width=\"16\" height=\"18\"/>\n  <text class=\"t-b t-red\" x=\"200\" y=\"199\">×</text>\n  <line class=\"s-blue w2\" x1=\"150\" y1=\"184\" x2=\"150\" y2=\"139\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue w2\" x1=\"190\" y1=\"102\" x2=\"190\" y2=\"49\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue w2\" x1=\"210\" y1=\"48\" x2=\"210\" y2=\"101\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue w2\" x1=\"250\" y1=\"138\" x2=\"250\" y2=\"183\" marker-end=\"url(#bb-ar-b)\"/>\n  <text class=\"t-sm t-red\" x=\"200\" y=\"268\">× 다른 VLAN끼리는 2계층 스위치만으로 통신할 수 없다</text>\n  <text class=\"t-sm t-blue\" x=\"200\" y=\"286\">→ 다른 VLAN으로 가는 패킷은 라우터나 L3 스위치를 거친다</text>\n</svg>\n```\n\n## 구성 예 (Cisco 스위치)\n```\nSwitch(config)# vlan 10\nSwitch(config-vlan)# name SALES\nSwitch(config-vlan)# exit\nSwitch(config)# interface fastEthernet 0/1\nSwitch(config-if)# switchport mode access\nSwitch(config-if)# switchport access vlan 10\nSwitch(config-if)# exit\nSwitch(config)# interface fastEthernet 0/24\nSwitch(config-if)# switchport mode trunk\n```\nvlan 명령으로 VLAN을 만들고 이름을 붙인 뒤, 단말을 연결할 포트는 액세스 모드로 바꿔 VLAN 10에 넣고, 다른 스위치와 연결할 포트는 트렁크 모드로 설정한다.\n\n> 암기: VLAN 1개 = 브로드캐스트 도메인 1개. 단말은 액세스, 스위치 간은 트렁크, 트렁크 태그는 802.1Q(4바이트, VID 12비트). VLAN 사이는 라우터나 L3 스위치.",
   "keyPoints": [
    "VLAN은 스위치에서 LAN을 논리적으로 나눈 것으로, VLAN 하나가 하나의 브로드캐스트 도메인이다.",
    "VLAN은 브로드캐스트 트래픽 감소, 보안 강화, 관리 편의를 위해 쓴다.",
    "액세스 포트는 하나의 VLAN에 속해 단말을 연결하고, 트렁크 포트는 여러 VLAN의 트래픽을 태그로 구분해 함께 전달한다.",
    "IEEE 802.1Q 태그는 4바이트이며 그 안의 VLAN ID는 12비트로 최대 4,094개 VLAN을 구분한다.",
    "서로 다른 VLAN 사이의 통신에는 라우터나 L3 스위치가 필요하다."
   ],
   "sources": [
    {
     "title": "Wikipedia: IEEE 802.1Q",
     "url": "https://en.wikipedia.org/wiki/IEEE_802.1Q"
    },
    {
     "title": "Cisco Networking Academy 3.1.1.1 VLAN Definitions (타르투 대학교 강의 자료)",
     "url": "https://courses.cs.ut.ee/all/MTAT.08.003/mat/2mrs/course/module3/3.1.1.1/3.1.1.1.html"
    },
    {
     "title": "Cisco Networking Academy 3.2.1.3 Assigning Ports to VLANs (타르투 대학교 강의 자료)",
     "url": "https://courses.cs.ut.ee/all/MTAT.08.003/mat/2mrs/course/module3/3.2.1.3/3.2.1.3.html"
    }
   ]
  },
  {
   "id": "cw3-u08-c03",
   "summary": "라우팅은 패킷을 목적지 네트워크까지 보낼 경로를 정하는 일이고, 라우터는 라우팅 테이블을 보고 다음 홉을 고른다. 라우팅 테이블의 구성, 가장 긴 프리픽스 일치, 기본 경로, 정적 라우팅의 장단점과 설정이 출제된다.",
   "body": "## 라우팅이란\n라우팅(Routing)은 패킷을 목적지 네트워크까지 보낼 경로를 정하고 그 경로로 전달하는 과정이다. 라우터는 패킷의 목적지 IP 주소를 라우팅 테이블과 비교해 다음으로 보낼 라우터(다음 홉)와 내보낼 인터페이스를 정한다.\n\n## 라우팅 테이블\n| 항목 | 의미 |\n|---|---|\n| 목적지 네트워크 | 목적지 네트워크 주소와 서브넷 마스크(프리픽스 길이) |\n| 다음 홉(Next Hop, 게이트웨이) | 패킷을 넘겨줄 다음 라우터의 주소 |\n| 출구 인터페이스 | 패킷을 내보낼 라우터의 포트 |\n| 메트릭(Metric) | 경로의 비용. 같은 목적지로 가는 경로가 여럿이면 메트릭이 작은 경로를 쓴다 |\n\n라우터가 경로를 알게 되는 방법은 세 가지이다.\n- 직접 연결(Connected): 인터페이스에 IP 주소와 서브넷 마스크를 설정하면 그 네트워크가 자동으로 등록된다.\n- 정적 라우팅(Static): 관리자가 직접 입력한다.\n- 동적 라우팅(Dynamic): 라우팅 프로토콜로 다른 라우터에게서 배운다.\n\n### 가장 긴 프리픽스 일치 (Longest Prefix Match)\n목적지 주소에 맞는 경로가 여러 개면 프리픽스가 가장 긴, 즉 가장 구체적인 경로를 고른다. 예를 들어 10.0.0.0/8, 10.1.0.0/16, 10.1.1.0/24가 모두 있을 때 목적지 10.1.1.77은 10.1.1.0/24 경로를 쓴다.\n\n```fig 목적지 10.1.1.77은 세 경로와 모두 일치하지만 프리픽스가 가장 긴 10.1.1.0/24 경로가 선택된다\n<svg viewBox=\"0 0 400 232\">\n  <text class=\"t-l t-b\" x=\"10\" y=\"24\">목적지</text>\n  <rect class=\"f-blue\" x=\"118\" y=\"10\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-b\" x=\"142\" y=\"24\">10</text>\n  <rect class=\"f-blue\" x=\"166\" y=\"10\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-b\" x=\"190\" y=\"24\">1</text>\n  <rect class=\"f-blue\" x=\"214\" y=\"10\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-b\" x=\"238\" y=\"24\">1</text>\n  <rect class=\"f-blue\" x=\"262\" y=\"10\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-b\" x=\"286\" y=\"24\">77</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"10\" y=\"60\">라우팅 테이블의 경로</text>\n  <text class=\"t-l t-mono t-sm\" x=\"10\" y=\"92\">10.0.0.0/8</text>\n  <rect class=\"f-ok\" x=\"118\" y=\"78\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-b\" x=\"142\" y=\"92\">10</text>\n  <rect class=\"f-paper\" x=\"166\" y=\"78\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-pencil\" x=\"190\" y=\"92\">0</text>\n  <rect class=\"f-paper\" x=\"214\" y=\"78\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-pencil\" x=\"238\" y=\"92\">0</text>\n  <rect class=\"f-paper\" x=\"262\" y=\"78\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-pencil\" x=\"286\" y=\"92\">0</text>\n  <text class=\"t-sm\" x=\"352\" y=\"92\">8비트 일치</text>\n  <text class=\"t-l t-mono t-sm\" x=\"10\" y=\"136\">10.1.0.0/16</text>\n  <rect class=\"f-ok\" x=\"118\" y=\"122\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-b\" x=\"142\" y=\"136\">10</text>\n  <rect class=\"f-ok\" x=\"166\" y=\"122\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-b\" x=\"190\" y=\"136\">1</text>\n  <rect class=\"f-paper\" x=\"214\" y=\"122\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-pencil\" x=\"238\" y=\"136\">0</text>\n  <rect class=\"f-paper\" x=\"262\" y=\"122\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-pencil\" x=\"286\" y=\"136\">0</text>\n  <text class=\"t-sm\" x=\"352\" y=\"136\">16비트 일치</text>\n  <rect class=\"f-mark s-none\" x=\"4\" y=\"160\" width=\"392\" height=\"40\" rx=\"4\"/>\n  <text class=\"t-l t-mono t-sm t-b\" x=\"10\" y=\"180\">10.1.1.0/24</text>\n  <rect class=\"f-ok\" x=\"118\" y=\"166\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-b\" x=\"142\" y=\"180\">10</text>\n  <rect class=\"f-ok\" x=\"166\" y=\"166\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-b\" x=\"190\" y=\"180\">1</text>\n  <rect class=\"f-ok\" x=\"214\" y=\"166\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-b\" x=\"238\" y=\"180\">1</text>\n  <rect class=\"f-paper\" x=\"262\" y=\"166\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-pencil\" x=\"286\" y=\"180\">0</text>\n  <text class=\"t-sm t-b\" x=\"352\" y=\"172\">24비트 일치</text>\n  <text class=\"t-sm t-b\" x=\"352\" y=\"189\">→ 선택</text>\n  <rect class=\"f-ok w1\" x=\"10\" y=\"212\" width=\"20\" height=\"12\"/>\n  <text class=\"t-l t-sm\" x=\"36\" y=\"218\">프리픽스(비교하는 부분)</text>\n  <rect class=\"f-paper w1\" x=\"200\" y=\"212\" width=\"20\" height=\"12\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"226\" y=\"218\">비교하지 않는 부분</text>\n</svg>\n```\n\n### 기본 경로 (Default Route)\n목적지가 0.0.0.0이고 마스크도 0.0.0.0(0.0.0.0/0)인 경로이다. 프리픽스 길이가 0이라 모든 주소와 일치하므로, 더 구체적인 경로가 없을 때 마지막으로 쓰는 경로(Gateway of Last Resort)가 된다. 인터넷 서비스 제공자로 나가는 경계 라우터나, 바깥으로 이어지는 이웃 라우터가 하나뿐인 스텁(Stub) 라우터에 주로 설정한다.\n\n## 정적 라우팅 (Static Routing)\n관리자가 목적지 네트워크와 다음 홉(또는 출구 인터페이스)을 직접 입력하는 방식이다.\n\n| 장점 | 단점 |\n|---|---|\n| 경로 정보를 네트워크에 광고하지 않아 보안에 유리하다 | 처음 설정과 유지 관리에 시간이 많이 든다 |\n| 경로 계산·교환이 없어 대역폭과 CPU를 적게 쓴다 | 망 구성이 바뀌거나 장애가 생겨도 자동으로 바뀌지 않아 관리자가 직접 고쳐야 한다 |\n| 데이터가 지나가는 경로를 정확히 알 수 있다 | 대규모 망으로 갈수록 관리가 어렵고 설정 실수가 생기기 쉽다 |\n\n정적 라우팅은 바깥으로 나가는 경로가 하나뿐인 소규모 망에 알맞다. 실제 망에서는 정적 경로와 동적 라우팅을 함께 쓰는 경우가 많다. Cisco 라우터에서 정적 경로의 관리 거리(AD, Administrative Distance)는 1이어서, 같은 목적지를 동적 라우팅으로 배운 경로보다 우선한다.\n\n### 설정 예 (Cisco 라우터)\n```\nRouter(config)# ip route 192.168.20.0 255.255.255.0 10.1.1.2\nRouter(config)# ip route 0.0.0.0 0.0.0.0 10.1.1.2\n```\n형식은 ip route 목적지-네트워크 서브넷-마스크 다음-홉-주소(또는 출구 인터페이스)이다. 첫 줄은 192.168.20.0/24로 가는 패킷을 10.1.1.2로 보내라는 정적 경로이고, 둘째 줄은 기본 경로이다.\n\n> 암기: 맞는 경로가 여럿이면 가장 긴 프리픽스. 기본 경로는 0.0.0.0/0. 정적 라우팅은 안전하고 가볍지만 장애에 스스로 대처하지 못한다.",
   "keyPoints": [
    "라우팅 테이블에는 목적지 네트워크(주소·마스크), 다음 홉, 출구 인터페이스, 메트릭이 들어 있다.",
    "목적지와 일치하는 경로가 여러 개면 프리픽스가 가장 긴 경로를 쓴다(Longest Prefix Match).",
    "기본 경로는 0.0.0.0/0이며, 일치하는 다른 경로가 없을 때 쓰인다. 스텁 라우터와 경계 라우터에 주로 설정한다.",
    "정적 라우팅은 대역폭·CPU 부담이 없고 보안에 유리하지만, 망이 바뀌면 관리자가 직접 고쳐야 한다.",
    "Cisco 정적 경로 형식: ip route 목적지 네트워크 마스크 다음 홉. 정적 경로의 관리 거리는 1이다."
   ],
   "sources": [
    {
     "title": "Cisco Networking Academy 6.1.1.2 Why Use Static Routing? (타르투 대학교 강의 자료)",
     "url": "https://courses.cs.ut.ee/all/MTAT.08.003/mat/2mrs/course/module6/6.1.1.2/6.1.1.2.html"
    },
    {
     "title": "Cisco Networking Academy 6.2.2.1 Default Static Route (타르투 대학교 강의 자료)",
     "url": "https://courses.cs.ut.ee/all/MTAT.08.003/mat/2mrs/course/module6/6.2.2.1/6.2.2.1.html"
    },
    {
     "title": "RFC 1812: Requirements for IP Version 4 Routers",
     "url": "https://www.rfc-editor.org/rfc/rfc1812"
    }
   ]
  },
  {
   "id": "cw3-u08-c04",
   "summary": "동적 라우팅은 라우터끼리 라우팅 프로토콜로 경로 정보를 주고받아 라우팅 테이블을 자동으로 만들고 고치는 방식이다. 거리 벡터와 링크 상태 방식의 차이, RIP·OSPF·BGP의 특징과 IGP·EGP 구분이 출제된다.",
   "body": "## 동적 라우팅이란\n동적 라우팅(Dynamic Routing)은 라우터들이 라우팅 프로토콜로 경로 정보를 주고받아 라우팅 테이블을 자동으로 만들고 갱신하는 방식이다.\n- 장애나 구성 변경이 생기면 라우터가 스스로 새 경로(우회 경로)를 찾는다.\n- 관리자가 모든 경로를 입력할 필요가 없어 대규모 망에 알맞다.\n- 경로 정보를 주고받고 계산하느라 대역폭, CPU, 메모리를 쓴다.\n\n## 적용 범위에 따른 분류\n자율 시스템(AS, Autonomous System)은 한 기관이 하나의 정책으로 관리하는 네트워크와 라우터의 묶음이다.\n- IGP(Interior Gateway Protocol, 내부 라우팅 프로토콜): 하나의 AS 안에서 쓴다. RIP, OSPF, IS-IS, EIGRP 등\n- EGP(Exterior Gateway Protocol, 외부 라우팅 프로토콜): AS와 AS 사이에서 쓴다. BGP\n\n## 알고리즘에 따른 분류\n| 구분 | 거리 벡터(Distance Vector) | 링크 상태(Link State) |\n|---|---|---|\n| 주고받는 정보 | 자기 라우팅 테이블(목적지까지의 거리와 방향) | 자기와 연결된 링크의 상태 정보 |\n| 보내는 대상 | 이웃 라우터 | 같은 영역의 모든 라우터(플러딩) |\n| 갱신 시점 | 주기적으로 | 링크 상태가 바뀔 때 |\n| 경로 계산 | 벨만-포드(Bellman-Ford) 알고리즘 | 각 라우터가 전체 망 지도(링크 상태 데이터베이스)를 만들고 다익스트라(Dijkstra) 알고리즘으로 최단 경로 트리 계산 |\n| 특징 | 구조가 단순하지만 수렴이 느리고, 잘못된 정보가 돌며 거리가 무한히 커지는 문제(Count to Infinity)가 생길 수 있다 | 수렴이 빠르고 큰 망에 알맞지만 메모리와 CPU를 많이 쓴다 |\n| 대표 프로토콜 | RIP | OSPF, IS-IS |\n\n거리 벡터 방식은 이웃이 알려 준 정보를 그대로 믿고 전하므로 '소문에 의한 라우팅'이라고도 부른다. RIP는 무한 거리 문제를 막기 위해 스플릿 호라이즌(Split Horizon), 경로 포이즈닝(Route Poisoning), 홀드다운(Holddown) 같은 방법을 쓴다.\n\n## 주요 라우팅 프로토콜\n| 프로토콜 | 분류 | 특징 |\n|---|---|---|\n| RIP | IGP, 거리 벡터 | 메트릭은 홉 수. 최대 15홉까지 쓰고 16은 도달 불가(무한대)를 뜻한다. 30초마다 라우팅 정보를 보낸다. UDP 520번 포트. 소규모 망용 |\n| OSPF | IGP, 링크 상태 | 메트릭은 비용(cost). 다익스트라 알고리즘으로 최단 경로 계산. 망을 영역(Area)으로 나누어 관리하며 모든 영역은 백본 영역(Area 0)에 연결한다. IP 프로토콜 번호 89. 중·대규모 망용 |\n| EIGRP | IGP, 고급 거리 벡터 | Cisco가 만든 프로토콜로, 2016년에 RFC 7868(정보 문서)로 공개되었다 |\n| BGP | EGP, 경로 벡터(Path Vector) | AS 사이에서 경로 정보를 교환하는 인터넷의 핵심 프로토콜. TCP 179번 포트 |\n\n> 암기: RIP = 거리 벡터·홉 수·최대 15홉·30초. OSPF = 링크 상태·다익스트라·Area 0. BGP = AS 사이(EGP)·TCP 179.",
   "keyPoints": [
    "동적 라우팅은 라우터끼리 경로 정보를 교환해 장애가 생기면 자동으로 우회 경로를 찾는다.",
    "IGP는 AS 내부(RIP, OSPF, EIGRP), EGP는 AS 사이(BGP)에서 쓴다.",
    "거리 벡터는 이웃에게 라우팅 테이블을 주기적으로 보내고 벨만-포드 알고리즘을 쓴다. 링크 상태는 링크 정보를 플러딩하고 다익스트라 알고리즘으로 계산한다.",
    "RIP는 홉 수를 메트릭으로 쓰며 최대 15홉(16은 도달 불가), 30초마다 갱신한다.",
    "OSPF는 링크 상태 방식으로 영역을 나누며 백본은 Area 0이다. BGP는 경로 벡터 방식의 EGP로 TCP 179번을 쓴다."
   ],
   "sources": [
    {
     "title": "RFC 2453: RIP Version 2",
     "url": "https://www.rfc-editor.org/rfc/rfc2453"
    },
    {
     "title": "RFC 2328: OSPF Version 2",
     "url": "https://www.rfc-editor.org/rfc/rfc2328"
    },
    {
     "title": "RFC 4271: A Border Gateway Protocol 4 (BGP-4)",
     "url": "https://www.rfc-editor.org/rfc/rfc4271"
    }
   ]
  },
  {
   "id": "cw3-u08-c05",
   "summary": "네트워크 보안은 기밀성·무결성·가용성(CIA)을 지키는 일이다. 보안 3요소와 위협의 관계, 방화벽·IDS·IPS·VPN 같은 보안 장비의 역할 구분, 대칭키·공개키 암호 같은 보안 기술이 출제된다.",
   "body": "## 네트워크 보안의 이해: 정보 보안 3요소(CIA)\n| 요소 | 뜻 | 위협 예 | 대책 예 |\n|---|---|---|---|\n| 기밀성(Confidentiality) | 인가되지 않은 사람이나 프로세스에 정보가 공개되지 않게 한다 | 도청(스니핑) | 암호화, 접근 통제 |\n| 무결성(Integrity) | 정보가 인가 없이 또는 몰래 바뀌지 않게 하고 정확성·완전성을 유지한다 | 변조 | 해시, 전자서명 |\n| 가용성(Availability) | 인가된 사용자가 필요할 때 정보와 서비스를 쓸 수 있게 한다 | 서비스 거부(DoS, DDoS) 공격 | 이중화, 백업 |\n\n이 밖에 인증(Authentication), 부인 방지(Non-repudiation, 보낸 사실을 나중에 부인하지 못하게 함) 등도 보안 목표로 꼽는다.\n\n## 네트워크 보안 장비\n| 장비 | 역할 |\n|---|---|\n| 방화벽(Firewall) | 신뢰하는 내부망과 신뢰하지 않는 외부망 사이에서 설정한 보안 규칙(IP 주소, 포트, 프로토콜 등)에 따라 트래픽을 허용하거나 차단한다 |\n| IDS(침입 탐지 시스템) | 네트워크 트래픽이나 시스템을 감시해 침입으로 의심되는 행위를 탐지하고 관리자에게 경보를 보낸다 |\n| IPS(침입 방지 시스템) | 트래픽이 지나가는 경로에 인라인(In-line)으로 설치되어, 침입을 탐지하면 패킷을 버리거나 연결을 끊어 실시간으로 막는다 |\n| VPN(가상 사설망) | 인터넷 같은 공중망 위에 암호화와 터널링으로 사설망처럼 쓸 수 있는 통로를 만든다 |\n| NAC(네트워크 접근 제어) | 단말이 네트워크에 접속하려 할 때 사용자 인증과 보안 상태(백신 설치 등)를 확인해 접근을 통제한다 |\n\n### 방화벽의 종류와 한계\n- 패킷 필터링: 패킷의 IP 주소·포트 번호 등을 접근 제어 목록(ACL)과 비교해 통과 여부를 정한다.\n- 상태 검사(Stateful Inspection): 연결 상태를 추적해 정상적인 연결에 속한 패킷인지 판단한다.\n- 애플리케이션 게이트웨이: 응용 계층의 내용까지 검사한다.\n- 방화벽은 망과 망 사이의 출입을 통제할 뿐, 내부망 안에서 일어나는 공격은 막거나 알리지 못한다. 그래서 IDS·IPS와 함께 쓴다.\n\n### IDS의 분류\n- 설치 위치: 네트워크 기반 IDS(NIDS)는 네트워크 트래픽을, 호스트 기반 IDS(HIDS)는 서버 같은 개별 시스템을 감시한다.\n- 탐지 방식: 오용 탐지(시그니처 기반)는 알려진 공격 패턴과 비교하고, 이상 탐지(Anomaly 기반)는 평소와 다른 비정상 행위를 찾는다.\n\n### DMZ\n웹·메일 서버처럼 외부에 공개해야 하는 서버를 내부망과 분리해 두는 구역이다. 외부 사용자는 DMZ의 서버까지만 접근할 수 있어 내부망을 한 번 더 보호한다.\n\n## 네트워크 보안 기술\n| 기술 | 내용 |\n|---|---|\n| 대칭키(비밀키) 암호 | 암호화와 복호화에 같은 키를 쓴다. 처리가 빠르지만 양쪽이 비밀키를 안전하게 나눠 갖기 어렵다. 예: DES, AES |\n| 공개키(비대칭키) 암호 | 공개키와 개인키를 한 쌍으로 쓴다. 공개키는 누구에게 알려도 되고 개인키만 비밀로 지킨다. 키를 나누기 쉬워 대칭키를 교환하는 데 자주 쓴다. 예: RSA |\n| 전자서명 | 보내는 사람이 개인키로 서명하고, 받는 사람은 공개키로 검증한다. 무결성·인증·부인 방지를 제공한다 |\n| IPsec | 네트워크 계층(3계층)에서 IP 패킷을 보호한다. AH는 무결성과 출처 인증을, ESP는 여기에 기밀성(암호화)까지 제공한다. VPN에 많이 쓴다 |\n| SSL/TLS, SSH | TLS는 전송 계층 위에서 통신을 암호화하며(HTTPS 등), SSH는 원격 접속을 암호화한다 |\n\n> 암기: DoS는 가용성, 도청은 기밀성, 변조는 무결성을 해친다. IDS는 탐지·경보, IPS는 인라인 차단. 같은 키는 대칭키, 키 한 쌍은 공개키.",
   "keyPoints": [
    "정보 보안 3요소는 기밀성(허가 없는 공개 방지), 무결성(허가 없는 변경 방지), 가용성(필요할 때 사용 가능)이다.",
    "DoS·DDoS 공격은 가용성을, 도청은 기밀성을, 변조는 무결성을 해친다.",
    "방화벽은 규칙에 따라 망 사이의 트래픽을 허용·차단하지만 내부 공격은 막지 못한다.",
    "IDS는 침입을 탐지해 경보를 보내고, IPS는 인라인으로 설치되어 침입을 실시간으로 차단한다.",
    "VPN은 공중망 위에 암호화 터널을 만든다. 대칭키는 같은 키(빠름, 키 분배 어려움), 공개키는 공개키·개인키 쌍을 쓴다."
   ],
   "sources": [
    {
     "title": "Wikipedia: Intrusion detection system",
     "url": "https://en.wikipedia.org/wiki/Intrusion_detection_system"
    },
    {
     "title": "Wikipedia: Information security",
     "url": "https://en.wikipedia.org/wiki/Information_security"
    },
    {
     "title": "Wikipedia: IPsec",
     "url": "https://en.wikipedia.org/wiki/IPsec"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "cw3-u05-c03-q1",
   "conceptId": "cw3-u05-c03",
   "type": "mc",
   "stem": "192.168.1.0/24 네트워크를 서브넷 마스크 255.255.255.224로 나누었을 때, 서브넷 하나에서 호스트에 할당할 수 있는 IP 주소의 수는?",
   "choices": [
    "32개",
    "30개",
    "14개",
    "62개"
   ],
   "answer": 1,
   "explanation": "255.255.255.224는 /27이므로 호스트 비트가 5개 남는다. 서브넷 하나의 주소는 2^5 = 32개이고, 네트워크 주소와 브로드캐스트 주소를 빼면 30개를 호스트에 줄 수 있다. 32개는 두 주소를 빼지 않은 값이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u05-c03-q2",
   "conceptId": "cw3-u05-c03",
   "type": "mc",
   "stem": "IP 주소가 192.168.10.75/27인 호스트가 속한 서브넷의 네트워크 주소는?",
   "choices": [
    "192.168.10.0",
    "192.168.10.72",
    "192.168.10.64",
    "192.168.10.96"
   ],
   "answer": 2,
   "explanation": "/27의 블록 크기는 256 - 224 = 32이므로 서브넷은 .0, .32, .64, .96으로 시작한다. 75는 64~95 구간에 있으므로 네트워크 주소는 192.168.10.64이다. 192.168.10.96은 다음 서브넷의 네트워크 주소이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u05-c03-q3",
   "conceptId": "cw3-u05-c03",
   "type": "mc",
   "stem": "IP 주소 172.16.5.130, 서브넷 마스크 255.255.255.192인 호스트가 속한 서브넷의 브로드캐스트 주소는?",
   "choices": [
    "172.16.5.191",
    "172.16.5.127",
    "172.16.5.255",
    "172.16.5.192"
   ],
   "answer": 0,
   "explanation": "마스크 192의 블록 크기는 64이므로 130은 128~191 구간에 속한다. 네트워크 주소는 172.16.5.128이고, 브로드캐스트 주소는 다음 서브넷 주소(172.16.5.192)에서 1을 뺀 172.16.5.191이다. 172.16.5.127은 앞 서브넷의 브로드캐스트 주소이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u05-c03-q4",
   "conceptId": "cw3-u05-c03",
   "type": "mc",
   "stem": "한 서브넷에 호스트 50대를 연결해야 한다. 주소 낭비를 가장 적게 하는 서브넷 마스크는?",
   "choices": [
    "255.255.255.128",
    "255.255.255.224",
    "255.255.255.240",
    "255.255.255.192"
   ],
   "answer": 3,
   "explanation": "2^h - 2 ≥ 50을 만족하는 가장 작은 h는 6(62개)이므로 /26, 즉 255.255.255.192이다. 255.255.255.224(/27)는 30개, 255.255.255.240(/28)은 14개라 부족하고, 255.255.255.128(/25)은 126개로 낭비가 크다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u05-c03-q5",
   "conceptId": "cw3-u05-c03",
   "type": "mc",
   "stem": "IP 주소 192.168.1.200/29가 속한 서브넷에서 호스트에 할당할 수 있는 주소 범위는?",
   "choices": [
    "192.168.1.200 ~ 192.168.1.207",
    "192.168.1.201 ~ 192.168.1.206",
    "192.168.1.193 ~ 192.168.1.198",
    "192.168.1.201 ~ 192.168.1.207"
   ],
   "answer": 1,
   "explanation": "/29의 블록 크기는 8이고 200은 8의 배수이므로 네트워크 주소는 192.168.1.200, 브로드캐스트 주소는 192.168.1.207이다. 이 둘을 뺀 192.168.1.201 ~ 192.168.1.206(6개)이 호스트 범위이다. 200~207 전체를 고르면 네트워크·브로드캐스트 주소까지 포함하게 된다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u05-c03-q6",
   "conceptId": "cw3-u05-c03",
   "type": "mc",
   "stem": "192.168.100.0/24 네트워크를 6개 이상의 서브넷으로 나누고, 각 서브넷에는 호스트를 25대 이상 연결하려 한다. 두 조건을 모두 만족하는 서브넷 마스크는?",
   "choices": [
    "255.255.255.192",
    "255.255.255.240",
    "255.255.255.224",
    "255.255.255.248"
   ],
   "answer": 2,
   "explanation": "/27(255.255.255.224)은 3비트를 빌려 서브넷 8개를 만들고, 서브넷마다 호스트 30개를 쓸 수 있어 두 조건을 모두 만족한다. /26(255.255.255.192)은 서브넷이 4개뿐이고, /28(255.255.255.240)은 호스트가 14개, /29(255.255.255.248)는 6개라 부족하다.",
   "difficulty": 3
  },
  {
   "id": "cw3-u06-c01-q1",
   "conceptId": "cw3-u06-c01",
   "type": "mc",
   "stem": "OSI 7계층 중 논리 주소(IP 주소)를 이용해 목적지까지의 경로를 선택(라우팅)하고 패킷을 중계하는 계층은?",
   "choices": [
    "데이터 링크 계층",
    "네트워크 계층",
    "전송 계층",
    "세션 계층"
   ],
   "answer": 1,
   "explanation": "경로 선택과 중계는 3계층인 네트워크 계층의 기능이며 데이터 단위는 패킷이다. 데이터 링크 계층은 인접 노드 간 프레임 전송, 전송 계층은 종단 간 신뢰성, 세션 계층은 대화 관리를 맡는다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u06-c01-q2",
   "conceptId": "cw3-u06-c01",
   "type": "mc",
   "stem": "OSI 7계층 중 물리 주소(MAC 주소)를 사용하고, 데이터를 프레임 단위로 구성해 인접한 노드 사이에서 오류 검출과 흐름 제어를 하는 계층은?",
   "choices": [
    "물리 계층",
    "네트워크 계층",
    "데이터 링크 계층",
    "표현 계층"
   ],
   "answer": 2,
   "explanation": "데이터 링크 계층(2계층)은 프레임을 만들고 MAC 주소로 인접 노드 사이의 전송을 담당하며, 물리 계층에서 생긴 오류를 검출한다. 물리 계층은 비트 전송과 전기적·기계적 특성을, 네트워크 계층은 IP 주소와 라우팅을 다룬다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u06-c01-q3",
   "conceptId": "cw3-u06-c01",
   "type": "mc",
   "stem": "서로 다른 시스템 사이에서 데이터 표현 형식을 변환하고, 암호화와 압축을 담당하는 OSI 계층은?",
   "choices": [
    "응용 계층",
    "세션 계층",
    "전송 계층",
    "표현 계층"
   ],
   "answer": 3,
   "explanation": "표현 계층(6계층)은 데이터의 표현 형식(코드)을 변환해 시스템 간 차이를 없애고 암호화·압축을 맡는다. 응용 계층은 사용자 서비스, 세션 계층은 대화의 설정·유지·해제를 담당한다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u06-c01-q4",
   "conceptId": "cw3-u06-c01",
   "type": "mc",
   "stem": "응용 프로그램 사이의 대화(세션)를 설정·유지·해제하고, 동기점을 두어 대화를 동기화하는 OSI 계층은?",
   "choices": [
    "세션 계층",
    "전송 계층",
    "표현 계층",
    "네트워크 계층"
   ],
   "answer": 0,
   "explanation": "세션 계층(5계층)은 통신하는 두 응용 사이의 대화를 열고 유지하고 닫으며, 동기점을 이용해 대화를 동기화한다. 전송 계층은 종단 간 신뢰성 있는 전송, 표현 계층은 형식 변환·암호화·압축을 맡는다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u06-c01-q5",
   "conceptId": "cw3-u06-c01",
   "type": "mc",
   "stem": "OSI 계층과 그 계층의 데이터 단위(PDU)의 연결로 옳지 않은 것은?",
   "choices": [
    "물리 계층 - 비트",
    "데이터 링크 계층 - 프레임",
    "네트워크 계층 - 세그먼트",
    "전송 계층 - 세그먼트"
   ],
   "answer": 2,
   "explanation": "네트워크 계층의 데이터 단위는 패킷이다. 세그먼트는 전송 계층의 데이터 단위이며, 물리 계층은 비트, 데이터 링크 계층은 프레임을 다룬다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u06-c01-q6",
   "conceptId": "cw3-u06-c01",
   "type": "mc",
   "stem": "OSI 참조 모델에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "각 계층이 독립적이어서 한 계층을 바꿔도 다른 계층에 주는 영향이 적다.",
    "송신 측은 상위 계층에서 하위 계층으로 내려가며 각 계층의 헤더를 붙인다.",
    "ISO/IEC 7498-1과 ITU-T X.200으로 표준화되어 있다.",
    "종단 간(End-to-End) 신뢰성 있는 전송은 물리 계층이 담당한다."
   ],
   "answer": 3,
   "explanation": "종단 간 신뢰성 있는 전송은 4계층인 전송 계층의 기능이다. 물리 계층은 비트 전송을 위한 기계적·전기적·기능적·절차적 특성을 정한다. 계층의 독립성, 송신 측의 캡슐화, ISO/ITU-T 표준이라는 설명은 맞다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u06-c02-q1",
   "conceptId": "cw3-u06-c02",
   "type": "mc",
   "stem": "TCP/IP 모델의 계층을 아래(하위)에서 위(상위) 순서로 바르게 나열한 것은?",
   "choices": [
    "네트워크 접속 - 인터넷 - 전송 - 응용",
    "인터넷 - 네트워크 접속 - 전송 - 응용",
    "네트워크 접속 - 전송 - 인터넷 - 응용",
    "물리 - 인터넷 - 전송 - 응용"
   ],
   "answer": 0,
   "explanation": "TCP/IP 모델은 아래에서부터 네트워크 접속(링크) 계층, 인터넷 계층, 전송 계층, 응용 계층의 4계층이다. 물리 계층은 OSI 모델의 1계층 이름이며 TCP/IP에서는 네트워크 접속 계층에 포함된다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u06-c02-q2",
   "conceptId": "cw3-u06-c02",
   "type": "mc",
   "stem": "TCP/IP 계층과 OSI 계층의 대응으로 옳지 않은 것은?",
   "choices": [
    "전송 계층 - OSI 전송 계층",
    "인터넷 계층 - OSI 네트워크 계층",
    "네트워크 접속 계층 - OSI 물리·데이터 링크 계층",
    "인터넷 계층 - OSI 데이터 링크 계층"
   ],
   "answer": 3,
   "explanation": "TCP/IP의 인터넷 계층은 OSI 3계층인 네트워크 계층에 대응한다. OSI의 물리·데이터 링크 계층에 대응하는 것은 네트워크 접속 계층이고, 전송 계층은 OSI 4계층에 대응한다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u06-c02-q3",
   "conceptId": "cw3-u06-c02",
   "type": "mc",
   "stem": "다음 중 TCP/IP 인터넷 계층에 속하는 프로토콜은?",
   "choices": [
    "TCP",
    "UDP",
    "ICMP",
    "HTTP"
   ],
   "answer": 2,
   "explanation": "ICMP는 IP와 함께 인터넷 계층에서 동작하며 오류 보고와 진단에 쓰인다. TCP와 UDP는 전송 계층, HTTP는 응용 계층 프로토콜이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u06-c02-q4",
   "conceptId": "cw3-u06-c02",
   "type": "mc",
   "stem": "TCP/IP 전송 계층에서 한 호스트 안의 여러 응용 프로그램(프로세스)을 구분하는 데 쓰는 것은?",
   "choices": [
    "MAC 주소",
    "포트 번호",
    "IP 주소",
    "도메인 이름"
   ],
   "answer": 1,
   "explanation": "전송 계층(TCP, UDP)은 포트 번호로 웹, 메일 같은 응용 프로그램을 구분한다. IP 주소는 인터넷 계층에서 호스트를, MAC 주소는 네트워크 접속 계층에서 장비의 인터페이스를 식별한다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u06-c02-q5",
   "conceptId": "cw3-u06-c02",
   "type": "mc",
   "stem": "TCP/IP 모델에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "IP는 연결형 서비스로 데이터가 목적지에 도착하는 것을 보장한다.",
    "TCP/IP 응용 계층은 OSI 표현 계층과 응용 계층의 기능을 함께 맡는다.",
    "TCP는 연결형 서비스이고 UDP는 비연결형 서비스이다.",
    "인터넷 계층은 IP 주소를 이용해 패킷의 전달 경로를 정한다."
   ],
   "answer": 0,
   "explanation": "IP는 비연결형 데이터그램 서비스로 전달을 보장하지 않으며, 신뢰성이 필요하면 상위 계층인 TCP가 맡는다. TCP/IP는 응용 계층을 나누지 않고 OSI의 표현·응용 기능을 함께 처리한다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u06-c02-q6",
   "conceptId": "cw3-u06-c02",
   "type": "mc",
   "stem": "송신 측에서 응용 데이터가 TCP/IP 계층을 내려가며 캡슐화될 때 데이터 단위가 바뀌는 순서로 옳은 것은?",
   "choices": [
    "메시지 → 패킷 → 세그먼트 → 프레임",
    "메시지 → 프레임 → 패킷 → 세그먼트",
    "메시지 → 세그먼트 → 프레임 → 패킷",
    "메시지 → 세그먼트 → 패킷 → 프레임"
   ],
   "answer": 3,
   "explanation": "응용 데이터(메시지)에 전송 계층의 TCP 헤더가 붙어 세그먼트가 되고, 인터넷 계층의 IP 헤더가 붙어 패킷이 되며, 네트워크 접속 계층에서 헤더와 트레일러가 붙어 프레임이 된다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u06-c03-q1",
   "conceptId": "cw3-u06-c03",
   "type": "mc",
   "stem": "프로토콜의 기본 구성 요소 중 데이터의 형식, 부호화 방법, 신호 레벨 등을 규정하는 것은?",
   "choices": [
    "구문(Syntax)",
    "의미(Semantics)",
    "타이밍(Timing)",
    "흐름 제어(Flow Control)"
   ],
   "answer": 0,
   "explanation": "구문은 데이터의 형식·부호화·신호 레벨처럼 \"어떤 모양으로\" 보낼지를 정한다. 의미는 각 필드의 뜻과 제어·오류 처리를, 타이밍은 속도 맞추기와 순서를 정한다. 흐름 제어는 프로토콜의 기능이지 기본 구성 요소가 아니다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u06-c03-q2",
   "conceptId": "cw3-u06-c03",
   "type": "mc",
   "stem": "같은 네트워크에 있는 상대의 IP 주소는 알지만 MAC 주소를 모를 때, 브로드캐스트로 질의해 MAC 주소를 알아내는 프로토콜은?",
   "choices": [
    "RARP",
    "ARP",
    "ICMP",
    "DHCP"
   ],
   "answer": 1,
   "explanation": "ARP는 IP 주소에 대응하는 MAC 주소를 브로드캐스트로 물어 알아낸다. RARP는 반대로 MAC 주소로 IP 주소를 얻고, ICMP는 오류 보고·진단, DHCP는 IP 주소 자동 할당에 쓰인다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u06-c03-q3",
   "conceptId": "cw3-u06-c03",
   "type": "mc",
   "stem": "TCP와 UDP에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "TCP는 3-way 핸드셰이크로 연결을 설정한 뒤 데이터를 보낸다.",
    "UDP는 재전송과 순서 제어로 데이터 전달의 신뢰성을 보장한다.",
    "UDP 헤더는 8바이트로 TCP 헤더보다 작다.",
    "DNS의 일반 질의에는 주로 UDP가 쓰인다."
   ],
   "answer": 1,
   "explanation": "재전송·순서 정렬·흐름 제어로 신뢰성을 보장하는 것은 TCP이다. UDP는 비연결형이며 신뢰성을 보장하지 않는 대신 빠르고 부담이 작다. UDP 헤더 8바이트, DNS 일반 질의의 UDP 사용은 맞는 설명이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u06-c03-q4",
   "conceptId": "cw3-u06-c03",
   "type": "mc",
   "stem": "응용 프로토콜과 잘 알려진 포트 번호의 연결로 옳지 않은 것은?",
   "choices": [
    "HTTP - 80",
    "SMTP - 25",
    "DNS - 53",
    "Telnet - 22"
   ],
   "answer": 3,
   "explanation": "Telnet은 23번 포트를 쓰며, 22번은 암호화된 원격 접속인 SSH의 포트이다. HTTP 80, SMTP 25, DNS 53은 맞는 연결이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u06-c03-q5",
   "conceptId": "cw3-u06-c03",
   "type": "mc",
   "stem": "네트워크에 접속한 호스트에 IP 주소, 서브넷 마스크, 기본 게이트웨이, DNS 서버 주소를 자동으로 할당하는 프로토콜은?",
   "choices": [
    "DNS",
    "SNMP",
    "DHCP",
    "ARP"
   ],
   "answer": 2,
   "explanation": "DHCP는 Discover → Offer → Request → Ack 과정을 거쳐 IP 주소와 관련 설정을 자동으로 나눠 준다. DNS는 이름과 IP 주소 변환, SNMP는 장비 관리, ARP는 IP 주소로 MAC 주소를 찾는 프로토콜이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u06-c03-q6",
   "conceptId": "cw3-u06-c03",
   "type": "mc",
   "stem": "다음 응용 프로토콜 중 전송 계층에서 주로 UDP를 사용하는 것은?",
   "choices": [
    "FTP",
    "TFTP",
    "SMTP",
    "Telnet"
   ],
   "answer": 1,
   "explanation": "TFTP(69번 포트)는 인증 없이 간단히 파일을 주고받는 프로토콜로 UDP를 쓴다. FTP(20·21), SMTP(25), Telnet(23)은 신뢰성이 필요해 TCP를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u06-c04-q1",
   "conceptId": "cw3-u06-c04",
   "type": "mc",
   "stem": "목적지 호스트까지 패킷이 거쳐 가는 라우터의 경로와 구간별 지연 시간을 확인하는 Windows 명령어는?",
   "choices": [
    "ping",
    "nslookup",
    "tracert",
    "arp"
   ],
   "answer": 2,
   "explanation": "tracert는 TTL을 1씩 늘린 ICMP 에코 요청을 보내 각 라우터의 시간 초과 응답을 모아 경로를 보여 준다. ping은 연결 여부와 왕복 시간만 확인하고, nslookup은 DNS 조회, arp는 ARP 캐시 확인에 쓴다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u06-c04-q2",
   "conceptId": "cw3-u06-c04",
   "type": "mc",
   "stem": "Windows에서 네트워크 어댑터의 물리 주소(MAC), DHCP 사용 여부, DNS 서버 주소 등 전체 TCP/IP 설정을 확인하는 명령은?",
   "choices": [
    "ipconfig /all",
    "ipconfig /release",
    "netstat -r",
    "arp -d"
   ],
   "answer": 0,
   "explanation": "ipconfig /all은 모든 어댑터의 전체 TCP/IP 구성을 보여 준다. ipconfig /release는 DHCP로 받은 주소를 반납하고, netstat -r은 라우팅 테이블을 보여 주며, arp -d는 ARP 캐시 항목을 지운다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u06-c04-q3",
   "conceptId": "cw3-u06-c04",
   "type": "mc",
   "stem": "웹 사이트의 도메인 이름이 어떤 IP 주소로 변환되는지 DNS 서버에 직접 질의해 확인하는 명령어는?",
   "choices": [
    "netstat",
    "nslookup",
    "tracert",
    "ipconfig"
   ],
   "answer": 1,
   "explanation": "nslookup은 DNS 서버에 질의해 도메인 이름과 IP 주소의 대응을 확인하고 DNS 문제를 진단한다. netstat는 연결·포트 상태, tracert는 경로, ipconfig는 내 컴퓨터의 IP 설정을 확인한다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u06-c04-q4",
   "conceptId": "cw3-u06-c04",
   "type": "mc",
   "stem": "내 컴퓨터에서 현재 연결된 TCP 연결과 수신 대기 중인 포트 목록을 확인하려 할 때 알맞은 명령은?",
   "choices": [
    "ping -t",
    "ipconfig /renew",
    "tracert -d",
    "netstat -a"
   ],
   "answer": 3,
   "explanation": "netstat -a는 모든 활성 TCP 연결과 수신 대기 중인 TCP·UDP 포트를 보여 준다. ping -t는 중지할 때까지 에코 요청을 계속 보내고, ipconfig /renew는 DHCP 주소를 갱신하며, tracert -d는 이름 조회 없이 경로를 추적한다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u06-c04-q5",
   "conceptId": "cw3-u06-c04",
   "type": "mc",
   "stem": "네트워크 명령어에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "arp -a는 ARP 캐시에 저장된 IP 주소와 MAC 주소의 대응을 보여 준다.",
    "ipconfig /release는 DHCP로 받은 IP 주소를 반납한다.",
    "nslookup은 목적지까지 거치는 라우터의 목록을 보여 준다.",
    "ping은 ICMP 에코 요청을 보내고 에코 응답을 받아 연결 상태를 확인한다."
   ],
   "answer": 2,
   "explanation": "목적지까지 거치는 라우터 목록을 보여 주는 것은 tracert이다. nslookup은 DNS 서버에 도메인 이름을 질의하는 명령어이다. arp -a, ipconfig /release, ping에 대한 설명은 맞다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u07-c01-q1",
   "conceptId": "cw3-u07-c01",
   "type": "mc",
   "stem": "중앙의 허브나 스위치에 모든 노드를 1:1로 연결하는 토폴로지로, 노드 하나가 고장 나도 다른 노드는 영향을 받지 않지만 중앙 장비가 고장 나면 전체가 멈추는 것은?",
   "choices": [
    "버스형",
    "링형",
    "메시형",
    "스타형"
   ],
   "answer": 3,
   "explanation": "스타형은 중앙 장비에 각 노드를 따로 연결하므로 노드 추가와 고장 진단이 쉽지만, 중앙 장비가 단일 장애점이 된다. 버스형은 공통 케이블, 링형은 고리 모양, 메시형은 노드끼리 직접 연결하는 구조이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u07-c01-q2",
   "conceptId": "cw3-u07-c01",
   "type": "mc",
   "stem": "노드 8개를 완전 메시형(Full Mesh)으로 연결하려면 필요한 회선 수는?",
   "choices": [
    "8회선",
    "16회선",
    "28회선",
    "56회선"
   ],
   "answer": 2,
   "explanation": "완전 메시형의 회선 수는 n(n-1)/2이므로 8 × 7 / 2 = 28회선이다. 56회선은 2로 나누지 않아 회선 하나를 두 번 센 값이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u07-c01-q3",
   "conceptId": "cw3-u07-c01",
   "type": "mc",
   "stem": "모든 노드가 하나의 공통 케이블에 연결되고, 케이블 양 끝에 신호 반사를 막는 종단 저항(터미네이터)을 다는 토폴로지는?",
   "choices": [
    "버스형",
    "스타형",
    "트리형",
    "링형"
   ],
   "answer": 0,
   "explanation": "버스형은 하나의 공통 케이블(버스)을 모든 노드가 공유하며, 양 끝의 종단 저항이 신호 반사를 막는다. 버스 케이블이 끊기면 전체 통신이 멈춘다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u07-c01-q4",
   "conceptId": "cw3-u07-c01",
   "type": "mc",
   "stem": "이웃 노드끼리 고리 모양으로 연결되어 데이터가 한 방향으로 돌고, 한 노드가 고장 나면 전체 통신에 영향을 주는 토폴로지는?",
   "choices": [
    "메시형",
    "링형",
    "스타형",
    "트리형"
   ],
   "answer": 1,
   "explanation": "링형은 각 노드가 받은 신호를 다음 노드로 재전송하며 데이터가 한 방향으로 돈다. 한 노드나 링크가 끊기면 링 전체가 끊기므로 이중 링으로 보완한다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u07-c01-q5",
   "conceptId": "cw3-u07-c01",
   "type": "mc",
   "stem": "LAN의 특징으로 옳지 않은 것은?",
   "choices": [
    "한 건물이나 캠퍼스처럼 비교적 좁은 지역을 연결한다.",
    "한 기관이 직접 소유하고 관리한다.",
    "전송 거리가 짧아 전송 속도가 빠르고 오류율이 낮다.",
    "WAN보다 넓은 지역을 연결하므로 오류율이 높고 속도가 느리다."
   ],
   "answer": 3,
   "explanation": "LAN은 좁은 지역을 연결하므로 WAN보다 전송 속도가 빠르고 오류율이 낮다. 국가·대륙처럼 넓은 지역을 연결하는 것은 WAN이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u07-c01-q6",
   "conceptId": "cw3-u07-c01",
   "type": "mc",
   "stem": "네트워크 토폴로지에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "버스형은 노드 추가가 쉽지만 버스 케이블이 끊기면 전체가 통신할 수 없다.",
    "링형은 중앙 제어 장비에 모든 노드를 1:1로 연결하므로 노드 추가가 가장 쉽다.",
    "트리형은 스타형을 계층적으로 연결한 구조로 상위 장비가 고장 나면 그 아래 노드가 영향을 받는다.",
    "메시형은 경로가 여러 개여서 신뢰성이 높지만 회선과 포트가 많이 들어 비용이 크다."
   ],
   "answer": 1,
   "explanation": "중앙 장비에 모든 노드를 1:1로 연결하는 것은 스타형이다. 링형은 이웃 노드끼리 고리 모양으로 연결하며, 노드를 추가하거나 제거할 때 링이 끊기는 단점이 있다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u07-c02-q1",
   "conceptId": "cw3-u07-c02",
   "type": "mc",
   "stem": "서로 다른 네트워크를 연결하고, IP 주소와 라우팅 테이블을 이용해 패킷의 최적 경로를 결정하는 OSI 3계층 장비는?",
   "choices": [
    "허브",
    "브리지",
    "라우터",
    "리피터"
   ],
   "answer": 2,
   "explanation": "라우터는 네트워크 계층(3계층) 장비로 IP 주소를 보고 경로를 선택하며 브로드캐스트 도메인을 나눈다. 허브와 리피터는 1계층, 브리지는 2계층 장비이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u07-c02-q2",
   "conceptId": "cw3-u07-c02",
   "type": "mc",
   "stem": "프레임의 목적지 MAC 주소를 보고 해당 포트로만 프레임을 보내는 OSI 2계층 장비는?",
   "choices": [
    "스위치",
    "리피터",
    "허브",
    "게이트웨이"
   ],
   "answer": 0,
   "explanation": "스위치는 포트가 여러 개인 브리지로, MAC 주소 테이블을 보고 목적지 포트로만 프레임을 보낸다. 리피터와 허브는 주소를 보지 않는 1계층 장비이고, 게이트웨이는 프로토콜 변환 장비이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u07-c02-q3",
   "conceptId": "cw3-u07-c02",
   "type": "mc",
   "stem": "스위치에 대한 설명으로 옳은 것은? (VLAN은 설정하지 않았다.)",
   "choices": [
    "IP 주소를 보고 서로 다른 네트워크 사이의 경로를 선택한다.",
    "포트마다 충돌 도메인을 나누지만, 모든 포트가 하나의 브로드캐스트 도메인에 속한다.",
    "한 포트로 들어온 신호를 나머지 모든 포트로 그대로 내보내는 1계층 장비이다.",
    "프로토콜이 서로 다른 네트워크를 연결하기 위해 프로토콜을 변환한다."
   ],
   "answer": 1,
   "explanation": "스위치는 포트마다 충돌 도메인을 분리하지만 브로드캐스트는 모든 포트로 전달하므로, VLAN을 쓰지 않으면 하나의 브로드캐스트 도메인이다. IP 기반 경로 선택은 라우터, 모든 포트로 신호를 내보내는 것은 허브, 프로토콜 변환은 게이트웨이의 역할이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u07-c02-q4",
   "conceptId": "cw3-u07-c02",
   "type": "mc",
   "stem": "이더넷 규격 이름 10BASE-T의 의미로 옳은 것은?",
   "choices": [
    "10 Mbps, 브로드밴드 전송, 꼬임선",
    "10 Mbps, 베이스밴드 전송, 최대 길이 10 m",
    "10 Mbps, 베이스밴드 전송, 꼬임선",
    "10 Gbps, 베이스밴드 전송, 광섬유"
   ],
   "answer": 2,
   "explanation": "10은 전송 속도 10 Mbps, BASE는 베이스밴드(기저대역) 전송, T는 꼬임선(Twisted Pair)을 뜻한다. 끝이 숫자인 10BASE5, 10BASE2에서는 그 숫자가 대략의 최대 구간 길이를 나타낸다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u07-c02-q5",
   "conceptId": "cw3-u07-c02",
   "type": "mc",
   "stem": "프로토콜 구조가 서로 다른 두 네트워크를 연결하기 위해 프로토콜을 변환해 주는 장비는?",
   "choices": [
    "브리지",
    "리피터",
    "허브",
    "게이트웨이"
   ],
   "answer": 3,
   "explanation": "게이트웨이는 서로 다른 프로토콜을 쓰는 네트워크 사이에서 프로토콜을 변환하며 상위 계층에서도 동작한다. 브리지·리피터·허브는 같은 방식의 LAN 구간을 연결하거나 신호를 늘릴 뿐 프로토콜을 변환하지 않는다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u07-c02-q6",
   "conceptId": "cw3-u07-c02",
   "type": "mc",
   "stem": "1000BASE-T 이더넷에서 꼬임선 케이블 한 구간의 최대 길이는?",
   "choices": [
    "100 m",
    "185 m",
    "500 m",
    "5 km"
   ],
   "answer": 0,
   "explanation": "10BASE-T, 100BASE-TX, 1000BASE-T 같은 꼬임선 이더넷의 최대 구간 길이는 100 m이다. 185 m는 10BASE2(가는 동축), 500 m는 10BASE5(굵은 동축), 5 km는 단일 모드 광섬유를 쓰는 1000BASE-LX의 길이이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u07-c03-q1",
   "conceptId": "cw3-u07-c03",
   "type": "mc",
   "stem": "IEEE 802.3 이더넷에서 사용하는 매체 접근 제어 방식으로, 전송 중 충돌을 감지하면 재밍 신호를 보내고 임의의 시간이 지난 뒤 재전송하는 방식은?",
   "choices": [
    "CSMA/CA",
    "CSMA/CD",
    "토큰 패싱",
    "TDMA"
   ],
   "answer": 1,
   "explanation": "CSMA/CD는 보내기 전에 매체를 감지하고, 충돌을 감지(Collision Detection)하면 재밍 신호를 보낸 뒤 백오프 시간 후 재전송한다. CSMA/CA는 무선 LAN에서 충돌을 미리 피하는 방식이고, 토큰 패싱은 토큰을 가진 노드만 보내는 방식이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u07-c03-q2",
   "conceptId": "cw3-u07-c03",
   "type": "mc",
   "stem": "무선 LAN(IEEE 802.11)의 매체 접근 방식인 CSMA/CA에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "무선 장비는 자기가 송신하는 동안 다른 신호를 감지하기 어려워 충돌을 미리 피하는 방식을 쓴다.",
    "서로의 신호가 들리지 않는 숨은 노드 문제가 있다.",
    "토큰을 가진 장비만 전송하므로 충돌이 전혀 생기지 않는다.",
    "RTS/CTS를 주고받아 채널을 예약하면 숨은 노드 문제를 줄일 수 있다."
   ],
   "answer": 2,
   "explanation": "무선 LAN은 토큰 방식을 쓰지 않으며 여러 장비가 채널을 두고 경쟁하므로 충돌이 생길 수 있다. 송신 중 감지가 어렵고 숨은 노드 문제가 있어 충돌을 미리 피하는 CSMA/CA를 쓰고, RTS/CTS로 숨은 노드 문제를 줄인다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u07-c03-q3",
   "conceptId": "cw3-u07-c03",
   "type": "mc",
   "stem": "IEEE 802 표준 번호와 내용의 연결로 옳지 않은 것은?",
   "choices": [
    "802.3 - 이더넷(CSMA/CD)",
    "802.5 - 토큰 링",
    "802.11 - 무선 LAN",
    "802.4 - 블루투스"
   ],
   "answer": 3,
   "explanation": "802.4는 토큰 버스 표준이다. 블루투스를 바탕으로 한 무선 PAN 표준은 802.15.1이다. 802.3 이더넷, 802.5 토큰 링, 802.11 무선 LAN은 맞는 연결이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u07-c03-q4",
   "conceptId": "cw3-u07-c03",
   "type": "mc",
   "stem": "토큰이라는 제어 프레임을 가진 노드만 데이터를 보낼 수 있어 충돌이 일어나지 않는 매체 접근 방식은?",
   "choices": [
    "토큰 패싱",
    "CSMA/CD",
    "CSMA/CA",
    "브로드캐스트"
   ],
   "answer": 0,
   "explanation": "토큰 패싱은 토큰이 노드 사이를 차례로 돌며 토큰을 가진 노드만 전송하므로 충돌이 없고 대기 시간을 예측할 수 있다. 토큰 링(802.5)과 토큰 버스(802.4)가 이 방식을 쓴다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u07-c03-q5",
   "conceptId": "cw3-u07-c03",
   "type": "mc",
   "stem": "5 GHz 대역을 사용하고 OFDM 방식으로 최대 54 Mbps를 지원하는 무선 LAN 규격은?",
   "choices": [
    "IEEE 802.11b",
    "IEEE 802.11a",
    "IEEE 802.11g",
    "IEEE 802.11n"
   ],
   "answer": 1,
   "explanation": "802.11a는 5 GHz 대역에서 OFDM으로 최대 54 Mbps를 낸다. 802.11b는 2.4 GHz 11 Mbps, 802.11g는 2.4 GHz 54 Mbps, 802.11n은 2.4·5 GHz에서 MIMO로 최대 600 Mbps이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u08-c01-q1",
   "conceptId": "cw3-u08-c01",
   "type": "mc",
   "stem": "라우터를 처음 설정할 때 PC를 직접 연결해 명령줄(CLI)로 설정·관리하는 데 쓰는 관리용 포트는?",
   "choices": [
    "콘솔(Console) 포트",
    "이더넷 LAN 인터페이스",
    "시리얼 WAN 인터페이스",
    "USB 저장 장치 포트"
   ],
   "answer": 0,
   "explanation": "콘솔 포트는 초기 설정과 CLI 관리를 위해 PC를 직접 연결하는 관리용 포트이며 패킷 전달에는 쓰지 않는다. 이더넷·시리얼 인터페이스는 IP 주소를 설정해 사용자 트래픽을 전달하는 포트이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u08-c01-q2",
   "conceptId": "cw3-u08-c01",
   "type": "mc",
   "stem": "스위치가 수신한 프레임의 출발지 MAC 주소와 그 프레임이 들어온 포트를 MAC 주소 테이블에 기록하는 동작은?",
   "choices": [
    "플러딩(Flooding)",
    "필터링(Filtering)",
    "전달(Forwarding)",
    "학습(Learning)"
   ],
   "answer": 3,
   "explanation": "학습은 출발지 MAC 주소와 들어온 포트를 짝지어 테이블에 기록하는 동작이다. 플러딩은 목적지를 모를 때 모든 포트로 보내는 것, 전달은 아는 목적지 포트로만 보내는 것, 필터링은 같은 구간의 프레임을 다른 포트로 보내지 않는 것이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u08-c01-q3",
   "conceptId": "cw3-u08-c01",
   "type": "mc",
   "stem": "스위치가 받은 프레임의 목적지 MAC 주소가 MAC 주소 테이블에 없을 때의 처리로 옳은 것은?",
   "choices": [
    "프레임이 들어온 포트를 제외한 모든 포트로 보낸다.",
    "프레임을 즉시 버린다.",
    "프레임이 들어온 포트로 되돌려 보낸다.",
    "라우터에게 목적지 MAC 주소를 물어본 뒤 보낸다."
   ],
   "answer": 0,
   "explanation": "목적지 MAC 주소를 모르면 스위치는 들어온 포트를 뺀 모든 포트로 프레임을 내보낸다(플러딩). 목적지 장비가 응답하면 그 출발지 주소를 학습해 이후에는 해당 포트로만 보낸다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u08-c01-q4",
   "conceptId": "cw3-u08-c01",
   "type": "mc",
   "stem": "프레임 전체를 수신해 오류를 검사한 뒤 전달하므로 오류 프레임은 걸러 내지만 지연 시간이 가장 긴 스위칭 방식은?",
   "choices": [
    "컷스루(Cut-Through)",
    "프래그먼트 프리(Fragment-Free)",
    "저장 후 전달(Store-and-Forward)",
    "플러딩(Flooding)"
   ],
   "answer": 2,
   "explanation": "저장 후 전달 방식은 프레임 전체를 받아 오류를 확인한 뒤 보내므로 손상된 프레임을 버리지만 지연이 크다. 컷스루는 목적지 주소만 읽고 바로 보내 지연이 가장 작고, 프래그먼트 프리는 처음 64바이트까지 확인하는 절충 방식이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u08-c01-q5",
   "conceptId": "cw3-u08-c01",
   "type": "mc",
   "stem": "Cisco 라우터의 메모리와 저장 내용의 연결로 옳지 않은 것은?",
   "choices": [
    "ROM - POST 프로그램과 부트스트랩 프로그램",
    "플래시 - 운영체제(IOS) 이미지",
    "NVRAM - 시작 설정 파일(startup-config)",
    "RAM - 전원이 꺼져도 유지되는 시작 설정 파일"
   ],
   "answer": 3,
   "explanation": "RAM에는 현재 실행 중인 설정(running-config), 라우팅 테이블, ARP 캐시 등이 있으며 전원이 꺼지면 내용이 지워진다. 전원이 꺼져도 유지되는 시작 설정 파일은 NVRAM에 저장된다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u08-c02-q1",
   "conceptId": "cw3-u08-c02",
   "type": "mc",
   "stem": "VLAN에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "VLAN이 다르더라도 같은 스위치에 연결되어 있으면 라우터 없이 서로 통신할 수 있다.",
    "하나의 VLAN은 하나의 브로드캐스트 도메인이다.",
    "물리적 위치와 관계없이 장비를 논리적으로 묶을 수 있다.",
    "브로드캐스트 트래픽을 줄이고 부서별로 트래픽을 분리해 보안을 높인다."
   ],
   "answer": 0,
   "explanation": "VLAN이 다르면 서로 다른 네트워크이므로 같은 스위치에 연결되어 있어도 2계층 스위칭만으로는 통신할 수 없고 라우터나 L3 스위치를 거쳐야 한다. 나머지는 VLAN의 정의와 장점에 맞는 설명이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u08-c02-q2",
   "conceptId": "cw3-u08-c02",
   "type": "mc",
   "stem": "스위치와 스위치 사이를 연결해 여러 VLAN의 프레임을 하나의 링크로 함께 전달하는 포트는?",
   "choices": [
    "액세스 포트",
    "트렁크 포트",
    "콘솔 포트",
    "AUX 포트"
   ],
   "answer": 1,
   "explanation": "트렁크 포트는 여러 VLAN의 트래픽을 태그로 구분해 하나의 링크로 전달하며, 스위치 간이나 스위치와 라우터 사이에 쓴다. 액세스 포트는 하나의 VLAN에만 속해 PC 같은 단말을 연결한다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u08-c02-q3",
   "conceptId": "cw3-u08-c02",
   "type": "mc",
   "stem": "트렁크 링크에서 이더넷 프레임에 태그를 넣어 VLAN을 구분하는 IEEE 표준은?",
   "choices": [
    "IEEE 802.3",
    "IEEE 802.11",
    "IEEE 802.5",
    "IEEE 802.1Q"
   ],
   "answer": 3,
   "explanation": "IEEE 802.1Q는 출발지 MAC 주소와 타입 필드 사이에 4바이트 VLAN 태그를 넣는 표준이다. 802.3은 이더넷, 802.11은 무선 LAN, 802.5는 토큰 링 표준이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u08-c02-q4",
   "conceptId": "cw3-u08-c02",
   "type": "mc",
   "stem": "IEEE 802.1Q 태그에서 VLAN을 식별하는 VLAN ID(VID) 필드의 길이는?",
   "choices": [
    "8비트",
    "10비트",
    "12비트",
    "16비트"
   ],
   "answer": 2,
   "explanation": "VID는 12비트로 0~4095를 나타낼 수 있으며, 0과 4095를 예약값으로 빼면 최대 4,094개의 VLAN을 쓸 수 있다. 태그 전체의 길이는 4바이트(32비트)이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u08-c02-q5",
   "conceptId": "cw3-u08-c02",
   "type": "mc",
   "stem": "서로 다른 VLAN에 속한 PC끼리 통신하게 하려고 할 때 필요한 장비는?",
   "choices": [
    "라우터 또는 L3 스위치",
    "허브",
    "리피터",
    "추가 L2 스위치"
   ],
   "answer": 0,
   "explanation": "VLAN마다 브로드캐스트 도메인(네트워크)이 다르므로 VLAN 사이의 패킷은 라우팅 기능이 있는 라우터나 L3 스위치를 거쳐야 한다. 허브와 리피터는 1계층 장비이고, L2 스위치를 더해도 VLAN 간 라우팅은 되지 않는다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u08-c03-q1",
   "conceptId": "cw3-u08-c03",
   "type": "mc",
   "stem": "라우터의 라우팅 테이블을 구성하는 항목이 아닌 것은?",
   "choices": [
    "목적지 네트워크 주소와 서브넷 마스크",
    "다음 홉(Next Hop) 주소",
    "출구 인터페이스",
    "패킷을 보낸 출발지 호스트의 MAC 주소"
   ],
   "answer": 3,
   "explanation": "라우팅 테이블은 목적지 네트워크(주소·마스크), 다음 홉, 출구 인터페이스, 메트릭으로 경로를 나타낸다. 출발지 호스트의 MAC 주소는 경로 결정에 쓰는 정보가 아니다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u08-c03-q2",
   "conceptId": "cw3-u08-c03",
   "type": "mc",
   "stem": "정적 라우팅의 특징으로 옳지 않은 것은?",
   "choices": [
    "관리자가 목적지 네트워크와 다음 홉을 직접 입력한다.",
    "네트워크에 장애가 생기면 라우터가 경로 정보를 교환해 우회 경로를 자동으로 계산한다.",
    "경로 정보를 광고하지 않아 보안에 유리하다.",
    "바깥으로 나가는 경로가 하나뿐인 소규모 망에 알맞다."
   ],
   "answer": 1,
   "explanation": "정적 경로는 관리자가 바꾸기 전까지 그대로 유지되므로 장애가 생겨도 스스로 우회 경로를 찾지 못한다. 경로 정보를 교환해 자동으로 경로를 바꾸는 것은 동적 라우팅의 특징이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u08-c03-q3",
   "conceptId": "cw3-u08-c03",
   "type": "mc",
   "stem": "라우팅 테이블에서 일치하는 다른 경로가 없을 때 사용되는 기본 경로(Default Route)의 목적지 표기로 옳은 것은?",
   "choices": [
    "0.0.0.0/0",
    "255.255.255.255/32",
    "127.0.0.1/8",
    "192.168.0.0/16"
   ],
   "answer": 0,
   "explanation": "기본 경로는 목적지와 마스크가 모두 0.0.0.0인 0.0.0.0/0으로, 프리픽스 길이가 0이라 모든 주소와 일치한다. 그래서 더 구체적인 경로가 없을 때 마지막으로 쓰인다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u08-c03-q4",
   "conceptId": "cw3-u08-c03",
   "type": "mc",
   "stem": "라우터의 라우팅 테이블이 다음과 같을 때, 목적지 주소가 10.1.1.77인 패킷을 보낼 다음 홉은?",
   "code": "목적지 네트워크    다음 홉\n10.0.0.0/8         192.168.1.1\n10.1.0.0/16        192.168.1.2\n10.1.1.0/24        192.168.1.3\n0.0.0.0/0          192.168.1.4",
   "choices": [
    "192.168.1.1",
    "192.168.1.2",
    "192.168.1.3",
    "192.168.1.4"
   ],
   "answer": 2,
   "explanation": "10.1.1.77은 10.0.0.0/8, 10.1.0.0/16, 10.1.1.0/24, 0.0.0.0/0에 모두 일치하지만, 라우터는 프리픽스가 가장 긴 경로(Longest Prefix Match)를 고른다. 따라서 10.1.1.0/24의 다음 홉인 192.168.1.3으로 보낸다.",
   "difficulty": 3
  },
  {
   "id": "cw3-u08-c03-q5",
   "conceptId": "cw3-u08-c03",
   "type": "mc",
   "stem": "Cisco 라우터에서 192.168.20.0/24 네트워크로 가는 패킷을 다음 홉 10.1.1.2로 보내도록 정적 경로를 설정하는 명령으로 옳은 것은?",
   "choices": [
    "ip route 192.168.20.0 255.255.255.0 10.1.1.2",
    "ip route 10.1.1.2 255.255.255.0 192.168.20.0",
    "ip route 192.168.20.0 0.0.0.255 10.1.1.2",
    "ip route 0.0.0.0 0.0.0.0 192.168.20.0"
   ],
   "answer": 0,
   "explanation": "형식은 ip route 목적지-네트워크 서브넷-마스크 다음-홉이다. 목적지와 다음 홉의 순서를 바꾸거나 마스크 자리에 0.0.0.255를 쓰면 틀린다. 0.0.0.0 0.0.0.0은 기본 경로를 설정하는 형식이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u08-c04-q1",
   "conceptId": "cw3-u08-c04",
   "type": "mc",
   "stem": "RIP에서 사용할 수 있는 최대 홉 수는? (이보다 1 큰 값은 도달 불가를 뜻한다.)",
   "choices": [
    "15",
    "16",
    "30",
    "255"
   ],
   "answer": 0,
   "explanation": "RIP의 메트릭은 홉 수이며 1~15까지 쓰고, 16은 무한대(도달 불가)를 뜻한다. 30은 RIP가 라우팅 정보를 보내는 주기(초)이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u08-c04-q2",
   "conceptId": "cw3-u08-c04",
   "type": "mc",
   "stem": "링크 상태 방식의 IGP로, 다익스트라 알고리즘으로 최단 경로를 계산하고 망을 영역(Area)으로 나누어 관리하는 라우팅 프로토콜은?",
   "choices": [
    "RIP",
    "BGP",
    "EIGRP",
    "OSPF"
   ],
   "answer": 3,
   "explanation": "OSPF는 링크 상태 정보를 플러딩해 각 라우터가 망 지도를 만들고 다익스트라 알고리즘으로 경로를 계산하며, 백본 영역(Area 0)을 중심으로 영역을 나눈다. RIP는 거리 벡터, BGP는 AS 사이의 경로 벡터 프로토콜이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u08-c04-q3",
   "conceptId": "cw3-u08-c04",
   "type": "mc",
   "stem": "서로 다른 자율 시스템(AS) 사이에서 경로 정보를 교환하는 데 쓰는 외부 라우팅 프로토콜(EGP)은?",
   "choices": [
    "OSPF",
    "BGP",
    "RIP",
    "IS-IS"
   ],
   "answer": 1,
   "explanation": "BGP는 AS 사이에서 쓰는 경로 벡터 방식의 EGP로 TCP 179번 포트를 쓴다. OSPF, RIP, IS-IS는 하나의 AS 안에서 쓰는 IGP이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u08-c04-q4",
   "conceptId": "cw3-u08-c04",
   "type": "mc",
   "stem": "거리 벡터(Distance Vector) 라우팅 방식에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "이웃 라우터와 자기 라우팅 테이블 정보를 주기적으로 주고받는다.",
    "벨만-포드 알고리즘으로 경로를 계산한다.",
    "각 라우터가 전체 망의 링크 상태 데이터베이스를 만들어 다익스트라 알고리즘으로 최단 경로를 계산한다.",
    "잘못된 경로 정보가 돌며 거리가 계속 커지는 무한 거리 문제가 생길 수 있다."
   ],
   "answer": 2,
   "explanation": "전체 망의 링크 상태 데이터베이스를 만들고 다익스트라 알고리즘으로 계산하는 것은 링크 상태 방식(OSPF 등)이다. 거리 벡터 방식은 이웃이 알려 준 테이블 정보로 벨만-포드 알고리즘을 써서 경로를 정한다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u08-c04-q5",
   "conceptId": "cw3-u08-c04",
   "type": "mc",
   "stem": "동적 라우팅의 특징으로 옳은 것은?",
   "choices": [
    "라우팅 정보를 교환하지 않으므로 대역폭과 CPU를 전혀 쓰지 않는다.",
    "관리자가 모든 목적지 네트워크의 경로를 직접 입력해야 한다.",
    "바깥으로 나가는 경로가 하나뿐인 스텁 네트워크에서만 쓸 수 있다.",
    "네트워크에 장애가 생기면 라우터가 경로 정보를 교환해 우회 경로를 자동으로 찾는다."
   ],
   "answer": 3,
   "explanation": "동적 라우팅은 라우팅 프로토콜로 경로 정보를 주고받아 망의 변화에 자동으로 대응한다. 대신 정보 교환과 계산에 대역폭·CPU·메모리를 쓴다. 경로를 직접 입력하는 것과 스텁 네트워크에 알맞은 것은 정적 라우팅의 특징이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u08-c05-q1",
   "conceptId": "cw3-u08-c05",
   "type": "mc",
   "stem": "대량의 요청을 보내 서버가 정상 사용자에게 서비스를 제공하지 못하게 만드는 DDoS 공격이 직접 위협하는 정보 보안 요소는?",
   "choices": [
    "기밀성",
    "가용성",
    "무결성",
    "부인 방지"
   ],
   "answer": 1,
   "explanation": "가용성은 인가된 사용자가 필요할 때 서비스를 쓸 수 있는 성질이며, DoS·DDoS 공격은 이를 해친다. 기밀성은 도청, 무결성은 변조로 위협받는다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u08-c05-q2",
   "conceptId": "cw3-u08-c05",
   "type": "mc",
   "stem": "트래픽이 지나가는 경로에 인라인(In-line)으로 설치되어, 침입을 탐지하면 해당 패킷을 버리거나 연결을 끊어 실시간으로 막는 보안 장비는?",
   "choices": [
    "IPS(침입 방지 시스템)",
    "IDS(침입 탐지 시스템)",
    "VPN(가상 사설망)",
    "NAC(네트워크 접근 제어)"
   ],
   "answer": 0,
   "explanation": "IPS는 인라인으로 설치되어 탐지한 공격을 능동적으로 차단한다. IDS는 침입을 탐지해 경보를 보내는 데 중점을 두고, VPN은 암호화 터널, NAC는 접속 단말의 인증과 보안 상태 확인을 맡는다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u08-c05-q3",
   "conceptId": "cw3-u08-c05",
   "type": "mc",
   "stem": "인터넷 같은 공중망 위에 암호화와 터널링 기술로 전용선처럼 안전한 통로를 만들어 본사와 지사를 연결하는 기술은?",
   "choices": [
    "DMZ",
    "NAC",
    "VPN",
    "IDS"
   ],
   "answer": 2,
   "explanation": "VPN(가상 사설망)은 공중망 위에 암호화 터널을 만들어 사설망처럼 쓰게 하며, IPsec이나 SSL/TLS 등을 쓴다. DMZ는 공개 서버를 두는 분리 구역, NAC는 단말 접근 통제, IDS는 침입 탐지 장비이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u08-c05-q4",
   "conceptId": "cw3-u08-c05",
   "type": "mc",
   "stem": "방화벽(Firewall)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "내부망과 외부망 사이에서 보안 규칙에 따라 트래픽을 허용하거나 차단한다.",
    "패킷 필터링 방식은 IP 주소와 포트 번호 등을 접근 제어 목록과 비교한다.",
    "상태 검사 방식은 연결 상태를 추적해 정상 연결에 속한 패킷인지 판단한다.",
    "방화벽만 설치하면 내부망 안에서 일어나는 공격까지 모두 탐지하고 막을 수 있다."
   ],
   "answer": 3,
   "explanation": "방화벽은 망과 망 사이의 출입을 통제할 뿐 내부망 안에서 일어나는 공격은 막거나 알리지 못하므로 IDS·IPS 같은 장비와 함께 쓴다. 나머지는 방화벽의 기능과 종류에 대한 맞는 설명이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u08-c05-q5",
   "conceptId": "cw3-u08-c05",
   "type": "mc",
   "stem": "암호화와 복호화에 같은 키를 사용하며 처리 속도가 빠르지만, 통신하는 양쪽이 키를 안전하게 나눠 갖기 어려운 암호 방식은?",
   "choices": [
    "공개키(비대칭키) 암호",
    "대칭키(비밀키) 암호",
    "해시 함수",
    "전자서명"
   ],
   "answer": 1,
   "explanation": "대칭키 암호(DES, AES 등)는 하나의 비밀키로 암호화와 복호화를 모두 하므로 빠르지만 키 분배가 어렵다. 공개키 암호(RSA 등)는 공개키·개인키 쌍을 써서 키 분배가 쉽고, 해시 함수와 전자서명은 무결성 확인과 서명에 쓴다.",
   "difficulty": 1
  }
 ]
}
);
