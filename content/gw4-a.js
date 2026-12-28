window.BB_CONTENT.push(
{
 "file": "gw4-a",
 "concepts": [
  {
   "id": "gw4-u01-c01",
   "summary": "네트워크를 구성하는 장비(허브·스위치·라우터·게이트웨이)가 어느 계층에서 무엇을 기준으로 동작하는지, 그리고 토폴로지·LAN/WAN·매체 접근 방식(CSMA/CD, CSMA/CA)을 정리한다. 장비 이름과 역할을 짝짓는 문제, 망형 회선 수 계산, CSMA/CD와 CSMA/CA 구별이 자주 나온다.",
   "body": "## 네트워크 장비\n\n네트워크 장비는 \"어떤 정보를 보고 데이터를 어디로 보낼지 결정하는가\"로 구별한다. 하위 계층 장비일수록 단순하고, 상위 계층 장비일수록 더 많은 정보를 보고 판단한다.\n\n| 장비 | 동작 계층 | 판단 기준과 역할 |\n|---|---|---|\n| 허브(Hub) | 1계층(물리) | 받은 신호를 들어온 포트를 뺀 모든 포트로 그대로 반복 전송한다. 연결된 장치 전체가 하나의 충돌 영역을 공유하고 반이중(half duplex)으로만 동작한다 |\n| L2 스위치 | 2계층(데이터링크) | 프레임의 MAC 주소를 보고 목적지 포트로만 전달한다. 포트마다 충돌 영역이 나뉜다 |\n| L3 스위치 | 3계층(네트워크) | 목적지 IP 주소를 보고 전달(라우팅)하는 일을 하드웨어로 빠르게 처리한다. VLAN 간 라우팅에 많이 쓴다 |\n| L4 스위치 | 4계층(전송) | IP에 더해 TCP/UDP 포트 번호까지 보고 트래픽을 분류한다. 여러 서버로 요청을 나누는 부하 분산(로드 밸런싱)에 쓴다 |\n| L7 스위치 | 7계층(응용) | URL, 쿠키 같은 애플리케이션 계층 내용까지 보고 분산·필터링한다 |\n| 라우터(Router) | 3계층(네트워크) | 서로 다른 네트워크를 연결한다. 패킷 헤더의 목적지 IP 주소와 라우팅 테이블로 다음 경로를 결정한다 |\n| 게이트웨이(Gateway) | 모든 계층 가능 | 서로 다른 프로토콜을 쓰는 네트워크를 연결하며 프로토콜 변환을 한다 |\n\n```fig 장비가 동작하는 계층과 판단에 쓰는 정보: 상위 계층 장비일수록 더 많은 정보를 보고 판단한다\n<svg viewBox=\"0 0 400 244\">\n  <rect class=\"f-soft\" x=\"8\" y=\"10\" width=\"120\" height=\"40\"/><text class=\"t-sm\" x=\"68\" y=\"30\">7계층(응용)</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"50\" width=\"120\" height=\"24\"/><text class=\"t-sm t-pencil\" x=\"68\" y=\"62\">5~6계층</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"74\" width=\"120\" height=\"40\"/><text class=\"t-sm\" x=\"68\" y=\"94\">4계층(전송)</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"114\" width=\"120\" height=\"40\"/><text class=\"t-sm\" x=\"68\" y=\"134\">3계층(네트워크)</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"154\" width=\"120\" height=\"40\"/><text class=\"t-sm\" x=\"68\" y=\"174\">2계층(데이터링크)</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"194\" width=\"120\" height=\"40\"/><text class=\"t-sm\" x=\"68\" y=\"214\">1계층(물리)</text>\n  <rect x=\"128\" y=\"10\" width=\"172\" height=\"40\"/><text class=\"t-sm t-b\" x=\"214\" y=\"22\">L7 스위치</text><text class=\"t-sm t-pencil\" x=\"214\" y=\"39\">URL, 쿠키</text>\n  <rect x=\"128\" y=\"50\" width=\"172\" height=\"24\"/>\n  <rect x=\"128\" y=\"74\" width=\"172\" height=\"40\"/><text class=\"t-sm t-b\" x=\"214\" y=\"86\">L4 스위치</text><text class=\"t-sm t-pencil\" x=\"214\" y=\"103\">IP + TCP/UDP 포트 번호</text>\n  <rect x=\"128\" y=\"114\" width=\"172\" height=\"40\"/><text class=\"t-sm t-b\" x=\"214\" y=\"126\">라우터, L3 스위치</text><text class=\"t-sm t-pencil\" x=\"214\" y=\"143\">목적지 IP 주소</text>\n  <rect x=\"128\" y=\"154\" width=\"172\" height=\"40\"/><text class=\"t-sm t-b\" x=\"214\" y=\"166\">L2 스위치</text><text class=\"t-sm t-pencil\" x=\"214\" y=\"183\">MAC 주소</text>\n  <rect x=\"128\" y=\"194\" width=\"172\" height=\"40\"/><text class=\"t-sm t-b\" x=\"214\" y=\"206\">허브</text><text class=\"t-sm t-pencil\" x=\"214\" y=\"223\">신호를 그대로 반복</text>\n  <rect class=\"f-blue\" x=\"312\" y=\"10\" width=\"80\" height=\"224\"/>\n  <text class=\"t-sm t-b\" x=\"352\" y=\"104\">게이트웨이</text>\n  <text class=\"t-sm t-pencil\" x=\"352\" y=\"124\">모든 계층</text><text class=\"t-sm t-pencil\" x=\"352\" y=\"140\">가능</text>\n</svg>\n```\n\n**백본(backbone)** 은 여러 LAN이나 하위 네트워크를 서로 이어 주는 중심(코어) 네트워크이고, 보통 연결된 네트워크보다 용량이 크다. 백본 스위치는 이 중심부에서 하위 스위치들의 트래픽을 모아 처리하는 고성능 스위치다.\n\n## 네트워크 토폴로지(Topology)\n\n| 형태 | 구조 | 장점 | 단점 |\n|---|---|---|---|\n| 성형(Star) | 중앙 장비(허브·스위치)에 모든 단말을 1:1로 연결 | 단말 추가가 쉽다 | 중앙 장비가 고장 나면 전체가 멈춘다 |\n| 버스형(Bus) | 하나의 공유 케이블에 모든 노드 연결, 양 끝에 터미네이터 | 설치 비용이 낮다 | 공유 케이블이 고장 나면 전체에 영향 |\n| 링형(Ring) | 이웃 노드끼리 원형으로 연결, 데이터가 노드를 거쳐 돈다 | 중앙 제어 장치가 필요 없다 | 가장 느린 구간이 전체 성능을 제한하고, 한 곳의 장애가 전체에 영향을 줄 수 있다 |\n| 트리형(Tree) | 성형을 계층적으로 연결 | 계층적으로 확장하기 쉽다 | 상위 노드가 끊기면 그 아래 전체가 고립된다 |\n| 망형(Mesh) | 노드끼리 서로 직접 연결 | 경로가 여러 개라 신뢰성이 높다 | 회선이 많아 구축 비용이 크다 |\n\n노드 n개를 완전 망형으로 연결하면 필요한 회선 수는 **n(n-1)/2**, 노드 하나에 필요한 포트 수는 **n-1** 이다. 예: 노드 5개 → 회선 10개, 노드당 포트 4개.\n\n## LAN과 WAN\n\n- **LAN(Local Area Network)**: 건물·캠퍼스처럼 좁은 지역을 연결하는 고속 네트워크. 유선은 이더넷(IEEE 802.3), 무선은 무선 LAN(IEEE 802.11)이 대표적이다.\n- **WAN(Wide Area Network)**: 도시·국가 간처럼 넓은 지역을 연결하는 네트워크로, 통신 사업자의 회선을 이용한다. 그 중간 규모(도시 단위)를 MAN이라 한다.\n\n## 매체 접근 제어: CSMA/CD와 CSMA/CA\n\n여러 장치가 하나의 전송 매체를 함께 쓸 때 충돌을 다루는 방법이다. 둘 다 전송 전에 매체가 비어 있는지 먼저 확인(Carrier Sense)한다.\n\n| 구분 | CSMA/CD | CSMA/CA |\n|---|---|---|\n| 사용처 | 유선 이더넷(IEEE 802.3) | 무선 LAN(IEEE 802.11) |\n| 핵심 | 충돌 감지(Collision Detection) | 충돌 회피(Collision Avoidance) |\n| 동작 | 전송 중 충돌을 감지하면 잼(jam) 신호를 보내고, 임의 시간 대기(백오프) 후 재전송 | 매체가 사용 중이면 임의 시간 대기 후 전송하고, 수신 측 ACK로 성공을 확인. 필요하면 RTS/CTS로 매체를 미리 예약 |\n\n무선 장치는 자기 송신 신호가 너무 강해 송신 중에 다른 신호를 들을 수 없고, 서로의 신호가 닿지 않는 숨은 노드(hidden node) 문제도 있어 충돌 감지 대신 회피 방식을 쓴다. 스위치로 연결된 전이중(full duplex) 이더넷에서는 충돌이 생기지 않아 CSMA/CD가 실제로 필요 없고, 반이중 연결과의 호환을 위해 남아 있다.\n\n> 암기: 유선은 Detection(D), 무선은 Avoidance(A). 허브는 1계층 반복, 스위치는 MAC, 라우터는 IP, L4는 포트, L7은 URL.",
   "keyPoints": [
    "허브는 1계층에서 신호를 모든 포트로 반복하고, L2 스위치는 MAC 주소, 라우터·L3 스위치는 IP 주소를 보고 전달한다.",
    "L4 스위치는 TCP/UDP 포트 번호, L7 스위치는 URL·쿠키 같은 응용 계층 정보까지 보고 부하 분산한다.",
    "게이트웨이는 서로 다른 프로토콜을 쓰는 네트워크를 프로토콜 변환으로 연결한다.",
    "노드 n개 완전 망형: 회선 n(n-1)/2개, 노드당 포트 n-1개. 성형은 중앙 장비 고장 시 전체가 멈춘다.",
    "CSMA/CD는 유선 이더넷(IEEE 802.3)의 충돌 감지, CSMA/CA는 무선 LAN(IEEE 802.11)의 충돌 회피 방식이다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Multilayer switch (L3/L4/L4-7 스위치)",
     "url": "https://en.wikipedia.org/wiki/Multilayer_switch"
    },
    {
     "title": "Wikipedia - Network topology",
     "url": "https://en.wikipedia.org/wiki/Network_topology"
    },
    {
     "title": "Wikipedia - Carrier-sense multiple access with collision avoidance",
     "url": "https://en.wikipedia.org/wiki/Carrier-sense_multiple_access_with_collision_avoidance"
    }
   ]
  },
  {
   "id": "gw4-u01-c02",
   "summary": "SDN·NFV·SDDC 같은 소프트웨어 기반 네트워크 기술과 IoT 통신(MQTT, Zigbee, NFC, BLE, UWB), 애드혹·메시 네트워크, 5G 네트워크 슬라이싱, 피코넷을 정리한다. 필기에서는 설명을 주고 해당 용어를 고르는 문제로 주로 나온다.",
   "body": "## 소프트웨어로 정의하는 네트워크\n\n| 용어 | 핵심 내용 |\n|---|---|\n| SDN(Software Defined Networking) | 네트워크 장비의 **제어 평면**(경로 결정)과 **데이터 평면**(패킷 전달)을 분리하고, 중앙 컨트롤러가 소프트웨어로 네트워크 전체를 프로그래밍·관리한다. 컨트롤러와 장비 사이 프로토콜로 OpenFlow가 대표적이다 |\n| NFV(Network Functions Virtualization) | 방화벽, 라우터, 부하 분산기, 침입 탐지 같은 네트워크 기능을 전용 하드웨어 대신 **범용 서버 위의 소프트웨어(가상화)** 로 실행한다. 2012년 통신 사업자들의 제안으로 ETSI에서 표준화가 시작되었다 |\n| SDDC(Software Defined Data Center) | 컴퓨팅·네트워크·스토리지·보안 등 데이터센터의 **모든 자원을 가상화**해 서비스로 제공하고 소프트웨어로 자동 관리한다. 컴퓨팅 가상화, SDN, SDS(소프트웨어 정의 스토리지), 관리·자동화 소프트웨어로 구성된다 |\n\nSDN과 NFV는 서로 보완 관계지만 독립적인 기술이다. NFV는 SDN 없이도 구축할 수 있다.\n\n## 무선 네트워크 구성 방식\n\n- **애드혹 네트워크(Ad-hoc Network)**: 라우터나 AP(액세스 포인트), 기지국 같은 고정 기반 시설 없이 노드끼리 스스로 구성하는 분산형 무선 네트워크다. 각 노드가 다른 노드의 데이터를 중계(라우터 역할)하고, 노드가 자유롭게 움직여 토폴로지가 계속 바뀐다. 군사 작전, 재난 현장처럼 기반 시설이 없는 곳에 쓴다. 이동 단말 중심이면 MANET, 차량 간 통신이면 VANET이라 한다.\n- **메시 네트워크(Mesh Network)**: 무선 노드(메시 라우터)를 그물처럼 연결해 데이터를 짧은 구간(hop)으로 나누어 여러 번 중계한다. 한 노드가 고장 나도 다른 경로로 우회하는 자가 치유(self-healing)가 가능해 대규모 디바이스 연결에 유리하다. 애드혹보다 위치가 고정적이고 게이트웨이를 두는 경우가 많다.\n- **WSN(Wireless Sensor Network, 무선 센서 네트워크)**: 넓은 지역에 흩어진 센서 노드가 온도·습도 같은 물리 환경을 측정하고 그 데이터를 무선으로 중앙(기지국, 싱크)에 모은다. 노드가 배터리로 동작하므로 에너지가 가장 큰 제약이다.\n\n## IoT 통신\n\n- **IoT(Internet of Things, 사물인터넷)**: 사물에 센서와 통신 기능을 넣어 인터넷으로 연결하는 것.\n- **M2M(Machine to Machine)**: 기기와 기기가 사람의 직접 개입 없이 데이터를 주고받는 통신. IoT의 한 부분으로 본다.\n- **MQTT**: IoT용 경량 메시지 프로토콜. **발행/구독(publish/subscribe)** 방식으로, 클라이언트가 토픽에 메시지를 발행하면 **브로커**가 구독자에게 전달한다. 보통 TCP/IP 위에서 동작하며, 저대역폭·저성능 장치를 위해 설계되었다. 1999년 IBM의 앤디 스탠퍼드-클라크와 Arcom의 알렌 니퍼가 처음 만들었고, OASIS 표준이자 ISO/IEC 20922다. QoS는 0(최대 한 번), 1(최소 한 번), 2(정확히 한 번) 세 단계다.\n\n## 근거리 무선 기술\n\n| 기술 | 특징 |\n|---|---|\n| Zigbee | IEEE 802.15.4 기반의 저전력·저속(최대 250kbps) 통신. 메시 네트워크를 구성해 홈 자동화·센서에 쓴다 |\n| NFC | 13.56MHz 대역, 약 10cm 이내(보통 4cm 이하)의 초근거리 통신. RFID 기술에 기반하며 결제·출입·교통카드에 쓴다 |\n| BLE(Bluetooth Low Energy) | 블루투스 4.0에 포함된 저전력 블루투스. 비콘, 웨어러블, 헬스케어 기기에 쓴다 |\n| UWB(Ultra-Wideband) | 500MHz 이상의 매우 넓은 대역에 아주 낮은 전력의 짧은 펄스를 보내는 근거리 통신. 정밀한 위치 측정(실내 측위)에 강하다 |\n\n**피코넷(Piconet)**: 블루투스 장치들이 만드는 소규모 애드혹 네트워크다. 클래식 블루투스에서는 마스터 1대가 활성 슬레이브를 **최대 7대**까지 연결해, 한 피코넷에서 동시에 활성 상태인 장치는 최대 8대다. 활성이 아닌 대기(park) 상태의 슬레이브는 따로 최대 255대까지 둘 수 있다. 수험서에서는 피코넷을 \"여러 개의 독립된 통신 장치가 블루투스나 UWB 기술로 구성하는 소규모 무선 네트워크\"로 설명하기도 한다.\n\n## 5G와 네트워크 슬라이싱\n\nITU의 IMT-2020(5G)은 세 가지 서비스 영역을 정의한다.\n\n| 영역 | 의미 | 예 |\n|---|---|---|\n| eMBB | 초고속 대용량 모바일 광대역 | 고화질 스트리밍 |\n| URLLC | 초고신뢰·초저지연 통신 | 공장 자동화, 원격 의료, 교통 시스템 |\n| mMTC | 대규모 사물 통신(저전력 기기 대량 연결) | 센서, 계량기 |\n\n**네트워크 슬라이싱(Network Slicing)** 은 하나의 물리 네트워크 인프라 위에 서로 독립된 **여러 개의 가상 논리 네트워크(슬라이스)** 를 만들어, 속도·지연·연결 수 같은 서비스별 요구에 맞춰 운용하는 기술이다. SDN과 NFV가 이를 가능하게 하며 5G의 핵심 기술로 꼽힌다.\n\n> 구별 팁: 제어와 전달 분리는 SDN, 장비 기능의 소프트웨어화는 NFV, 데이터센터 전체 가상화는 SDDC, 물리망을 서비스별 가상망으로 쪼개면 네트워크 슬라이싱.",
   "keyPoints": [
    "SDN은 제어 평면과 데이터 평면을 분리해 중앙 컨트롤러가 소프트웨어로 네트워크를 제어한다(OpenFlow).",
    "NFV는 방화벽·라우터 같은 네트워크 기능을 범용 서버의 가상화 소프트웨어로 실행하며, SDN 없이도 구축할 수 있다.",
    "애드혹 네트워크는 AP·기지국 같은 기반 시설 없이 이동 노드가 스스로 구성하고 각 노드가 중계한다.",
    "MQTT는 브로커를 거치는 발행/구독 방식의 경량 IoT 프로토콜로, 보통 TCP/IP 위에서 동작한다.",
    "Zigbee는 IEEE 802.15.4 저전력 메시, NFC는 13.56MHz 10cm 이내, BLE는 블루투스 4.0 저전력, UWB는 초광대역 저전력 정밀 측위다.",
    "네트워크 슬라이싱은 하나의 물리 네트워크를 서비스별 독립 가상 네트워크로 나누는 5G 핵심 기술이다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Software-defined networking / Network function virtualization",
     "url": "https://en.wikipedia.org/wiki/Network_function_virtualization"
    },
    {
     "title": "Wikipedia - MQTT",
     "url": "https://en.wikipedia.org/wiki/MQTT"
    },
    {
     "title": "Wikipedia - Network slicing",
     "url": "https://en.wikipedia.org/wiki/Network_slicing"
    }
   ]
  },
  {
   "id": "gw4-u01-c03",
   "summary": "인공지능·머신러닝·딥러닝, 블록체인, 디지털 트윈, 매시업, SOA, 마이크로서비스, SaaS, 가상·증강·혼합 현실, 그레이웨어 등 소프트웨어 개발 트렌드 용어를 정리한다. 설명을 읽고 용어를 고르는 문제가 대부분이므로 각 용어의 핵심 단어를 구별해 기억한다.",
   "body": "## 인공지능·머신러닝·딥러닝\n\n포함 관계는 **인공지능(AI) ⊃ 머신러닝(ML) ⊃ 딥러닝(DL)** 이다.\n\n- **머신러닝(Machine Learning)**: 명시적으로 규칙을 프로그래밍하지 않아도 데이터에서 패턴을 학습해 새 데이터에 적용하는 기술.\n- **딥러닝(Deep Learning)**: 여러 층의 인공신경망으로 데이터의 특징을 단계적(계층적)으로 학습하는 머신러닝의 한 분야.\n\n| 학습 방식 | 데이터 | 대표 작업 |\n|---|---|---|\n| 지도 학습(Supervised) | 정답(레이블)이 붙은 데이터 | 분류(스팸 판별), 회귀(값 예측) |\n| 비지도 학습(Unsupervised) | 정답이 없는 데이터 | 군집화(비슷한 것끼리 묶기) |\n| 강화 학습(Reinforcement) | 환경과 상호작용하며 받는 보상 | 보상을 최대화하는 행동 학습(게임, 로봇 제어) |\n\n## 블록체인(Blockchain)\n\n거래 기록을 담은 **블록**을 암호학적 **해시**로 줄줄이 연결한 **분산 원장**이다.\n\n- 각 블록은 이전 블록의 해시값, 타임스탬프, 거래 데이터를 담는다. 과거 블록을 바꾸려면 그 뒤의 블록을 모두 바꿔야 하므로 위변조가 어렵다.\n- 중앙 서버 없이 P2P 네트워크의 각 노드가 원장 사본을 가진다.\n- 새 블록의 승인은 합의 방식으로 정한다. 대표적으로 작업 증명(PoW, 비트코인)과 지분 증명(PoS)이 있다.\n- 퍼블릭 블록체인은 누구나 참여할 수 있고, 프라이빗 블록체인은 허가받은 참여자만 참여한다(허가형).\n- 스마트 계약: 조건이 충족되면 중개자 없이 자동으로 실행되는 계약.\n\n## 디지털 트윈과 매시업\n\n- **디지털 트윈(Digital Twin)**: 실제 사물·시스템·공정을 가상 공간에 똑같이 만든 모델로, 센서 등에서 받은 실제 데이터로 계속 동기화된다. 모니터링, 시뮬레이션, 고장 예측에 쓴다. NASA의 우주 임무 시뮬레이션에서 개념이 발전했다.\n- **매시업(Mashup)**: 둘 이상의 출처에서 가져온 콘텐츠·기능(주로 공개 API)을 조합해 하나의 새로운 서비스를 만드는 웹 애플리케이션. 예: 지도 API 위에 도서관 지점 주소와 사진을 합친 서비스.\n\n## 아키텍처: SOA와 마이크로서비스\n\n| 구분 | SOA(Service Oriented Architecture) | 마이크로서비스(MSA) |\n|---|---|---|\n| 개념 | 기능을 네트워크로 호출할 수 있는 독립 **서비스** 단위로 나누고, 서비스를 조합·재사용해 시스템을 만든다 | 하나의 애플리케이션을 작고 느슨하게 결합된 서비스들로 나누어 **각각 독립적으로 개발·배포·확장**한다 |\n| 특징 | 느슨한 결합, 재사용성, 추상화(내부 숨김), 발견 가능성, 조합성 | 서비스 간 HTTP/REST 같은 가벼운 통신, 기능별 독립 확장 |\n| 주요 기술 | 웹 서비스(SOAP, WSDL) 등 | REST API, 컨테이너 등 |\n\n모놀리식(monolithic) 구조는 모든 기능이 하나의 덩어리라서 한 기능만 부하가 커도 전체를 함께 늘려야 한다. 마이크로서비스는 해당 서비스만 늘릴 수 있는 대신, 분산 시스템 관리와 서비스 간 통신이 복잡해진다.\n\n**서비스형 소프트웨어(SaaS, Software as a Service)**: 소프트웨어를 직접 설치하지 않고 인터넷(웹 브라우저)으로 접속해 서비스처럼 빌려 쓰는 방식이다. 클라우드 서비스 모델(IaaS·PaaS·SaaS)의 비교는 서버·클라우드 개념에서 다룬다.\n\n## 가상·증강·혼합 현실\n\n- **가상현실(VR)**: 사용자가 보는 환경 전체를 컴퓨터가 만든 가상 환경으로 대체한다.\n- **증강현실(AR)**: 실제 환경 위에 컴퓨터가 만든 가상 정보(3D 그래픽 등)를 실시간으로 겹쳐 보여 준다.\n- **혼합현실(MR)**: 현실과 가상을 결합해 가상 객체를 실제 물체처럼 다루고 상호작용한다. 밀그램(Milgram)의 현실-가상 연속체 개념에서 나왔으며, AR과 MR의 경계는 문헌마다 조금씩 다르다.\n\n## 그레이웨어(Grayware)\n\n바이러스나 트로이 목마 같은 악성코드로 분류되지는 않지만, 성가시거나 원치 않거나 사용자에게 알리지 않은 동작을 하는 프로그램을 말한다. 제공자는 유용한 프로그램이라고 주장할 수 있어도 사용자에게는 해로울 수 있다. 광고를 띄우는 **애드웨어**, 사용자 정보를 수집하는 **트랙웨어**가 대표적이다.\n\n> 구별 팁: 쌍둥이(실물의 가상 복제)는 디지털 트윈, 여러 API 섞기는 매시업, 해시로 이은 분산 장부는 블록체인, 악성은 아니지만 회색지대면 그레이웨어.",
   "keyPoints": [
    "인공지능 ⊃ 머신러닝 ⊃ 딥러닝. 지도 학습은 정답 레이블, 비지도 학습은 군집화, 강화 학습은 보상 최대화다.",
    "블록체인은 이전 블록의 해시를 담은 블록을 연결한 P2P 분산 원장으로, 합의 방식(PoW, PoS)으로 블록을 승인한다.",
    "디지털 트윈은 실물을 가상 공간에 복제하고 실제 데이터로 동기화해 모니터링·시뮬레이션·예측에 쓴다.",
    "매시업은 여러 출처의 콘텐츠·API를 조합해 새로운 서비스를 만드는 웹 애플리케이션이다.",
    "마이크로서비스는 애플리케이션을 독립적으로 배포·확장 가능한 작은 서비스로 나누고, SOA는 재사용 가능한 서비스의 조합으로 시스템을 구성한다.",
    "그레이웨어는 악성코드로 분류되지 않지만 원치 않는 동작을 하는 프로그램으로, 애드웨어·트랙웨어가 대표적이다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Blockchain",
     "url": "https://en.wikipedia.org/wiki/Blockchain"
    },
    {
     "title": "Wikipedia - Digital twin",
     "url": "https://en.wikipedia.org/wiki/Digital_twin"
    },
    {
     "title": "Trend Micro - Potentially risky software (grayware)",
     "url": "https://trendmicro.com/vinfo/au/security/definition/grayware"
    }
   ]
  },
  {
   "id": "gw4-u01-c04",
   "summary": "SW개발보안의 정의와 국내 제도(행정안전부 지침, 활동 주체별 역할), 보안의 3요소(기밀성·무결성·가용성), 자산·위협·취약점·위험 용어를 정리한다. 3요소와 위험 용어는 상황을 주고 고르게 하는 문제로 자주 나온다.",
   "body": "## SW개발보안이란\n\n**SW개발보안**은 소프트웨어 개발 과정에서 개발자의 실수나 논리적 오류 때문에 생길 수 있는 보안 취약점·보안약점을 최소화하여, 해킹 같은 사이버 위협에 대응할 수 있는 안전한 소프트웨어를 만드는 일련의 보안 활동이다.\n\n- 넓은 의미: 소프트웨어 개발 생명주기(SDLC)의 각 단계(분석·설계·구현·테스트·유지보수)에서 하는 보안 활동 전체.\n- 좁은 의미: 구현 단계에서 소스코드의 보안약점을 없애는 **시큐어코딩(Secure Coding)**.\n- **보안약점**: 소프트웨어의 결함·오류 등으로 해킹 같은 공격을 일으킬 가능성이 있는 잠재적인 보안 취약점.\n\n방화벽 같은 보안 장비만으로는 응용 프로그램 자체의 취약점을 노리는 공격을 완벽히 막을 수 없기 때문에 개발 단계에서 미리 약점을 없애는 것이 중요하다.\n\n## 국내 제도\n\n국내에서는 2009~2011년 전자정부 사업을 대상으로 SW보안약점 진단 시범사업을 거쳐 **2012년 SW개발보안 제도가 도입**되었고 단계적으로 의무화되었다. 근거는 행정안전부 고시인 「행정기관 및 공공기관 정보시스템 구축·운영 지침」이다. 2021년 KISA 「소프트웨어 개발보안 가이드」 기준 요약은 다음과 같다.\n\n- 대상: 정보시스템 감리대상 사업(감리대상이 아닌 사업도 자체 적용 권고)\n- 범위: 신규 개발은 설계 산출물과 소스코드 전체, 유지보수는 변경된 부분\n- 진단 기준: 설계단계 보안설계 기준 20개 항목, 구현단계 보안약점 제거 기준 49개 항목\n\n### 활동 주체별 역할\n\n| 주체 | 역할 |\n|---|---|\n| 행정안전부 | SW개발보안 관련 법·제도 개선, 가이드 배포, 보안약점 진단원 자격 부여 |\n| 한국인터넷진흥원(KISA) | SW개발보안 정책·기술 지원, 가이드 개발, 교육과정·자격제도 운영 |\n| 발주기관 | 개발보안 계획 수립, 제안요청서에 'SW개발보안 적용' 명시, 역량 있는 사업자 선정, 준수 여부 점검 |\n| 사업자(개발자) | 가이드를 참고한 교육 후 개발 투입, 자체 보안약점 진단·제거, 시정 요구 이행 |\n| 감리법인 | 설계 산출물의 보안 반영 확인, 보안약점 제거 여부 진단과 조치 결과 확인 |\n\n## 보안의 3요소\n\nKISA 가이드는 소프트웨어 보안의 목표를 정보 자원의 **기밀성·무결성·가용성** 유지라고 설명한다.\n\n| 요소 | 의미 | 깨지는 예 | 대표 대책 |\n|---|---|---|---|\n| 기밀성(Confidentiality) | 인가된 사용자만 정보에 접근·열람할 수 있다 | 개인정보 유출, 도청 | 암호화, 접근통제 |\n| 무결성(Integrity) | 인가되지 않은 방법으로 정보가 수정·파괴되지 않는다 | 전송 중 금액·계좌번호 변조 | 해시, 전자서명 |\n| 가용성(Availability) | 인가된 사용자가 필요할 때 정보·서비스를 쓸 수 있다 | 서비스 거부(DoS) 공격으로 접속 불가 | 이중화, 백업 |\n\n이 밖에 상대가 진짜인지 확인하는 **인증(Authentication)**, 보내거나 받은 사실을 나중에 부인하지 못하게 하는 **부인 방지(Non-repudiation)** 를 함께 꼽기도 한다.\n\n## 자산·위협·취약점·위험\n\n| 용어 | 의미 | 예 |\n|---|---|---|\n| 자산(Asset) | 조직이 보호해야 할 가치 있는 대상 | 고객 DB, 서버, 소스코드, 서비스 |\n| 위협(Threat) | 무단 접근·파괴·노출·변조·서비스 거부 등으로 자산에 피해를 줄 수 있는 사건이나 행위 | 해커의 공격, 악성코드, 내부자 유출, 화재 |\n| 취약점(Vulnerability) | 위협이 이용할 수 있는 시스템·보안 절차·구현상의 약점 | 패치하지 않은 SW, 입력값 검증 누락, 약한 비밀번호 |\n| 위험(Risk) | 위협이 취약점을 이용해 자산에 피해를 줄 가능성과 그 피해의 크기 | \"검증 누락으로 SQL 삽입이 성공해 고객 DB가 유출될 가능성\" |\n\n위험은 발생 가능성(likelihood)과 영향(impact)의 함수로 본다. 위협이 있어도 이용할 취약점이 없거나 보호할 자산의 가치가 낮으면 위험은 작다.\n\n> 암기: 기밀성은 \"보지 못하게\", 무결성은 \"바꾸지 못하게\", 가용성은 \"쓸 수 있게\". 취약점은 약점(구멍), 위협은 그 구멍을 노리는 것, 위험은 피해 가능성.",
   "keyPoints": [
    "SW개발보안은 개발 과정의 실수·논리 오류로 생기는 보안약점을 최소화하는 SDLC 전체의 보안 활동이고, 좁게는 구현 단계의 시큐어코딩이다.",
    "행정안전부는 법·제도 개선과 진단원 자격 부여, KISA는 가이드 개발과 교육·자격제도 운영, 감리법인은 보안약점 제거 여부를 진단한다.",
    "기밀성은 인가된 사용자만 열람, 무결성은 무단 수정·파괴 방지, 가용성은 필요할 때 사용 가능함을 뜻한다.",
    "취약점은 위협이 이용할 수 있는 약점, 위협은 자산에 피해를 줄 수 있는 사건·행위, 위험은 피해 발생 가능성과 영향의 크기다.",
    "2021년 KISA 가이드 기준 진단 기준은 설계단계 20개, 구현단계 49개 항목이다."
   ],
   "sources": [
    {
     "title": "KISA·행정안전부 - 소프트웨어 개발보안 가이드(2021.12)",
     "url": "https://www.kisa.or.kr/2060204/form?postSeq=5"
    },
    {
     "title": "NIST CSRC Glossary - vulnerability / threat / risk",
     "url": "https://csrc.nist.gov/glossary/term/vulnerability"
    }
   ]
  },
  {
   "id": "gw4-u01-c05",
   "summary": "클라우드 컴퓨팅의 특징·서비스 모델(IaaS·PaaS·SaaS)·배포 모델(사설·커뮤니티·공용·하이브리드)과, 이를 받치는 가상화(하이퍼바이저)·컨테이너(도커), 그리고 그리드·엣지·양자 컴퓨팅을 정리한다. 서비스 모델별로 사용자가 무엇을 관리하는지가 가장 자주 나온다.",
   "body": "## 클라우드 컴퓨팅\n\n미국 NIST(SP 800-145)는 클라우드 컴퓨팅을 네트워크·서버·스토리지·애플리케이션 같은 컴퓨팅 자원의 공유 풀에 필요할 때 네트워크로 접근하여, 최소한의 관리로 빠르게 할당받고 반납하는 모델로 정의한다. 5가지 필수 특징은 다음과 같다.\n\n- **주문형 셀프서비스**: 사용자가 제공자와 사람 대 사람으로 협의하지 않고 필요한 자원을 스스로 할당받는다.\n- **광범위한 네트워크 접근**: 휴대폰·노트북 등 다양한 단말에서 표준 방식으로 네트워크를 통해 접근한다.\n- **자원 풀링**: 제공자의 자원을 여러 사용자가 함께 쓰는 멀티테넌트 방식으로, 수요에 따라 동적으로 배정한다.\n- **신속한 탄력성**: 수요에 맞춰 자원을 빠르게 늘리고 줄인다.\n- **측정 서비스**: 사용량을 측정·보고하며 보통 쓴 만큼 요금을 낸다.\n\n### 서비스 모델\n\n| 모델 | 제공받는 것 | 사용자가 제어하는 범위 |\n|---|---|---|\n| IaaS(Infrastructure as a Service) | 서버·스토리지·네트워크 같은 기반 자원 | 운영체제, 스토리지, 배포한 애플리케이션 (하부 물리 인프라는 제공자 관리) |\n| PaaS(Platform as a Service) | 애플리케이션을 개발·배포·실행할 플랫폼(언어, 라이브러리, 도구) | 자신이 배포한 애플리케이션과 실행 환경 설정 (운영체제·서버는 제어하지 않음) |\n| SaaS(Software as a Service) | 완성된 애플리케이션(예: 웹 메일) | 사용자별 일부 설정 정도만 가능 |\n\n아래로 갈수록(IaaS → PaaS → SaaS) 제공자가 관리하는 범위가 넓어지고 사용자가 관리할 것은 줄어든다.\n\n### 배포 모델\n\n| 모델 | 설명 |\n|---|---|\n| 사설(Private) 클라우드 | 한 조직이 전용으로 쓰는 클라우드 |\n| 커뮤니티(Community) 클라우드 | 보안 요구·정책 등 관심사가 같은 특정 집단이 함께 쓰는 클라우드 |\n| 공용(Public) 클라우드 | 일반 대중에게 개방된 클라우드로, 제공자의 시설에 있다 |\n| 하이브리드(Hybrid) 클라우드 | 둘 이상의 클라우드를 묶어 데이터·애플리케이션을 옮길 수 있게 한 형태. 예: 평소 사설에서 운영하다 부하가 몰리면 공용으로 넘기는 클라우드 버스팅 |\n\n## 가상화와 하이퍼바이저\n\n**하이퍼바이저(Hypervisor, VMM)** 는 하나의 물리 서버에서 여러 가상 머신(VM)을 만들고 실행하는 소프트웨어다.\n\n- **Type 1(네이티브, 베어메탈)**: 하드웨어 위에서 직접 동작하며 게스트 OS를 관리한다. 예: Xen, VMware ESXi, Hyper-V.\n- **Type 2(호스티드)**: 일반 운영체제 위에서 하나의 프로그램처럼 동작한다. 예: VirtualBox, VMware Workstation.\n\n## 컨테이너와 도커\n\n**컨테이너**는 애플리케이션과 실행에 필요한 파일을 묶어 격리된 프로세스로 실행하는 기술이다. VM은 각자 자기 운영체제(커널)를 통째로 부팅하지만, 컨테이너는 **호스트 OS의 커널을 공유**하므로 가볍고 빨리 시작된다. 대신 VM은 하드웨어 수준에서 분리되어 격리가 더 강하다.\n\n```fig VM은 저마다 게스트 OS를 통째로 싣지만, 컨테이너는 호스트 OS의 커널을 공유한다 (노란 칸은 앱이 쓰는 운영체제)\n<svg viewBox=\"0 0 400 272\">\n  <text class=\"t-b\" x=\"67\" y=\"16\">VM (Type 1)</text>\n  <text class=\"t-b\" x=\"200\" y=\"16\">VM (Type 2)</text>\n  <text class=\"t-b\" x=\"333\" y=\"16\">컨테이너</text>\n  <rect class=\"f-soft\" x=\"6\" y=\"196\" width=\"122\" height=\"32\"/>\n  <text class=\"t-sm\" x=\"67\" y=\"212\">하드웨어</text>\n  <rect x=\"6\" y=\"164\" width=\"122\" height=\"32\"/>\n  <text class=\"t-sm\" x=\"67\" y=\"180\">하이퍼바이저</text>\n  <rect x=\"6\" y=\"67\" width=\"58\" height=\"92\"/>\n  <text class=\"t-sm t-pencil\" x=\"35\" y=\"77\">VM</text>\n  <rect class=\"f-blue\" x=\"10\" y=\"87\" width=\"50\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"35\" y=\"99\">앱</text>\n  <rect class=\"f-mark\" x=\"10\" y=\"115\" width=\"50\" height=\"40\"/>\n  <text class=\"t-sm\" x=\"35\" y=\"127\">게스트</text>\n  <text class=\"t-sm\" x=\"35\" y=\"142\">OS</text>\n  <rect x=\"70\" y=\"67\" width=\"58\" height=\"92\"/>\n  <text class=\"t-sm t-pencil\" x=\"99\" y=\"77\">VM</text>\n  <rect class=\"f-blue\" x=\"74\" y=\"87\" width=\"50\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"99\" y=\"99\">앱</text>\n  <rect class=\"f-mark\" x=\"74\" y=\"115\" width=\"50\" height=\"40\"/>\n  <text class=\"t-sm\" x=\"99\" y=\"127\">게스트</text>\n  <text class=\"t-sm\" x=\"99\" y=\"142\">OS</text>\n  <rect class=\"f-soft\" x=\"139\" y=\"196\" width=\"122\" height=\"32\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"212\">하드웨어</text>\n  <rect x=\"139\" y=\"164\" width=\"122\" height=\"32\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"180\">호스트 OS</text>\n  <rect x=\"139\" y=\"132\" width=\"122\" height=\"32\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"148\">하이퍼바이저</text>\n  <rect x=\"139\" y=\"35\" width=\"58\" height=\"92\"/>\n  <text class=\"t-sm t-pencil\" x=\"168\" y=\"45\">VM</text>\n  <rect class=\"f-blue\" x=\"143\" y=\"55\" width=\"50\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"168\" y=\"67\">앱</text>\n  <rect class=\"f-mark\" x=\"143\" y=\"83\" width=\"50\" height=\"40\"/>\n  <text class=\"t-sm\" x=\"168\" y=\"95\">게스트</text>\n  <text class=\"t-sm\" x=\"168\" y=\"110\">OS</text>\n  <rect x=\"203\" y=\"35\" width=\"58\" height=\"92\"/>\n  <text class=\"t-sm t-pencil\" x=\"232\" y=\"45\">VM</text>\n  <rect class=\"f-blue\" x=\"207\" y=\"55\" width=\"50\" height=\"24\"/>\n  <text class=\"t-sm\" x=\"232\" y=\"67\">앱</text>\n  <rect class=\"f-mark\" x=\"207\" y=\"83\" width=\"50\" height=\"40\"/>\n  <text class=\"t-sm\" x=\"232\" y=\"95\">게스트</text>\n  <text class=\"t-sm\" x=\"232\" y=\"110\">OS</text>\n  <rect class=\"f-soft\" x=\"272\" y=\"196\" width=\"122\" height=\"32\"/>\n  <text class=\"t-sm\" x=\"333\" y=\"212\">하드웨어</text>\n  <rect class=\"f-mark\" x=\"272\" y=\"164\" width=\"122\" height=\"32\"/>\n  <text class=\"t-sm t-b\" x=\"333\" y=\"180\">호스트 OS 커널</text>\n  <rect x=\"272\" y=\"83\" width=\"58\" height=\"76\"/>\n  <text class=\"t-sm t-pencil\" x=\"301\" y=\"95\">컨테이너</text>\n  <rect class=\"f-blue\" x=\"276\" y=\"107\" width=\"50\" height=\"48\"/>\n  <text class=\"t-sm\" x=\"301\" y=\"122\">앱 +</text>\n  <text class=\"t-sm\" x=\"301\" y=\"139\">파일</text>\n  <rect x=\"336\" y=\"83\" width=\"58\" height=\"76\"/>\n  <text class=\"t-sm t-pencil\" x=\"365\" y=\"95\">컨테이너</text>\n  <rect class=\"f-blue\" x=\"340\" y=\"107\" width=\"50\" height=\"48\"/>\n  <text class=\"t-sm\" x=\"365\" y=\"122\">앱 +</text>\n  <text class=\"t-sm\" x=\"365\" y=\"139\">파일</text>\n  <text class=\"t-sm t-pencil\" x=\"67\" y=\"244\">하드웨어 위에서</text>\n  <text class=\"t-sm t-pencil\" x=\"67\" y=\"260\">직접 동작</text>\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"244\">일반 OS 위에서</text>\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"260\">프로그램처럼 동작</text>\n  <text class=\"t-sm t-pencil\" x=\"333\" y=\"244\">커널 하나를</text>\n  <text class=\"t-sm t-pencil\" x=\"333\" y=\"260\">함께 쓴다</text>\n</svg>\n```\n\n- **도커(Docker)**: 대표적인 컨테이너 플랫폼. **이미지**는 읽기 전용 실행 패키지이고, **컨테이너**는 이미지를 실행한 인스턴스다. 이미지는 **Dockerfile**이라는 명세로 만들고, Docker Hub 같은 **레지스트리**에 올려 공유한다.\n- **쿠버네티스(Kubernetes)**: 컨테이너화된 워크로드와 서비스의 배포·확장·관리를 자동화하는 오픈소스 플랫폼(컨테이너 오케스트레이션). 구글이 2014년에 공개했다.\n\n## 그리드·엣지·양자 컴퓨팅\n\n- **그리드 컴퓨팅(Grid Computing)**: 지리적으로 흩어지고 서로 다른 기관에 속한 이기종 컴퓨터를 네트워크로 느슨하게 묶어, 하나의 가상 슈퍼컴퓨터처럼 대규모 작업을 처리한다. 한곳에 모인 같은 종류의 컴퓨터를 강하게 묶는 클러스터와 대비된다.\n- **엣지 컴퓨팅(Edge Computing)**: 데이터를 먼 중앙 데이터센터로 보내지 않고, 데이터가 생성되는 단말·현장 가까이(네트워크 가장자리)에서 처리해 지연 시간과 대역폭 사용을 줄인다. 대량의 데이터를 만드는 IoT와 함께 쓰이며, 포그 컴퓨팅과 비슷한 뜻으로 쓰이기도 한다.\n- **양자 컴퓨팅(Quantum Computing)**: 0과 1을 동시에 가질 수 있는(중첩) **큐비트**와 얽힘·간섭 같은 양자역학 현상으로 계산한다. 쇼어(Shor) 알고리즘은 큰 수의 소인수분해를 빠르게 풀 수 있어, 대규모 양자 컴퓨터가 나오면 RSA 같은 공개키 암호가 위협받는다. 이에 대비한 것이 양자 내성 암호(PQC)다.\n\n> 암기: IaaS는 OS부터 내가, PaaS는 앱만 내가, SaaS는 그냥 쓰기만. 컨테이너는 커널 공유, VM은 OS 통째.",
   "keyPoints": [
    "NIST의 클라우드 5대 특징: 주문형 셀프서비스, 광범위한 네트워크 접근, 자원 풀링, 신속한 탄력성, 측정 서비스.",
    "IaaS는 사용자가 OS·스토리지·애플리케이션을 제어하고, PaaS는 배포한 애플리케이션만, SaaS는 완성된 애플리케이션을 사용만 한다.",
    "하이브리드 클라우드는 둘 이상의 클라우드(사설·커뮤니티·공용)를 묶어 데이터·애플리케이션 이동이 가능하게 한 형태다.",
    "Type 1 하이퍼바이저는 하드웨어 위에서 직접, Type 2는 호스트 OS 위에서 동작한다.",
    "컨테이너는 호스트 OS 커널을 공유해 VM보다 가볍고, 도커 이미지는 Dockerfile로 만들며 쿠버네티스가 컨테이너를 오케스트레이션한다.",
    "그리드는 분산된 이기종 컴퓨터를 묶은 가상 슈퍼컴퓨터, 엣지는 데이터 발생지 가까이에서 처리, 양자 컴퓨팅은 큐비트의 중첩·얽힘을 이용한다."
   ],
   "sources": [
    {
     "title": "NIST SP 800-145 The NIST Definition of Cloud Computing",
     "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf"
    },
    {
     "title": "Docker Docs - Docker overview",
     "url": "https://docs.docker.com/get-started/docker-overview/"
    },
    {
     "title": "Kubernetes Docs - Overview",
     "url": "https://kubernetes.io/docs/concepts/overview/"
    }
   ]
  },
  {
   "id": "gw4-u01-c06",
   "summary": "서버를 안전하고 끊김 없이 운영하기 위한 Secure OS(참조 모니터·보안 커널), 스토리지 연결 방식(DAS·NAS·SAN), RAID 레벨, 고가용성(HA) 구성 방식을 정리한다. RAID 레벨별 방식·용량 계산과 DAS/NAS/SAN 구별이 자주 나온다.",
   "body": "## Secure OS(보안 운영체제)\n\n**Secure OS**는 운영체제 커널에 보안 기능을 통합해, 해킹 등으로부터 시스템 자원을 보호하도록 만든 운영체제다. 핵심 개념 세 가지의 관계는 \"참조 모니터는 개념, 보안 커널은 그 구현, TCB는 보안 커널을 포함한 보호 메커니즘 전체\"다.\n\n| 용어 | 의미 |\n|---|---|\n| 참조 모니터(Reference Monitor) | 주체(사용자·프로세스)가 객체(파일·장치 등)에 접근할 때마다 그 접근이 허가된 것인지 확인하는 **추상적 개념** |\n| 보안 커널(Security Kernel) | 참조 모니터 개념을 실제로 구현한 하드웨어·펌웨어·소프트웨어 요소 |\n| TCB(Trusted Computing Base) | 보안 정책 시행을 책임지는 하드웨어·펌웨어·소프트웨어 보호 메커니즘 전체 |\n\n참조 모니터가 갖춰야 할 요건:\n\n- **항상 호출(완전한 중재)**: 모든 접근이 예외 없이 검사를 거치며 우회 경로가 없어야 한다.\n- **변조 방지(격리)**: 검사 메커니즘 자체가 수정되거나 꺼지지 않아야 한다.\n- **검증 가능**: 분석·시험으로 올바름을 확인할 수 있을 만큼 작아야 한다.\n\nSecure OS가 갖추는 대표 보안 기능은 미국 TCSEC 같은 신뢰 시스템 평가 기준의 요구에서 나온 것들이다.\n\n- **식별 및 인증**: 사용자를 구별하고 본인인지 확인한다.\n- **임의적 접근통제(DAC)**: 소유자가 사용자별로 접근 권한을 준다.\n- **강제적 접근통제(MAC)**: 보안 등급(레이블)에 따라 시스템이 강제로 접근을 통제한다.\n- **객체 재사용 보호**: 이전 사용자가 쓰던 메모리·디스크 영역을 다른 사용자에게 다시 줄 때 남은 정보가 노출되지 않게 한다.\n- **감사(Audit)**: 보안 관련 행위를 기록해 사람 단위로 추적할 수 있게 한다.\n- **신뢰 경로(Trusted Path)**: 로그인처럼 중요한 작업 때 사용자와 TCB가 위조되지 않은 경로로 직접 통신하게 한다.\n\n일반 운영체제 보안 관리로는 불필요한 서비스·계정 제거, 최소 권한 부여, 보안 패치 적용, 로그 점검 등을 한다.\n\n## 스토리지 연결 방식\n\n| 방식 | 연결 | 접근 단위 | 특징 |\n|---|---|---|---|\n| DAS(Direct Attached Storage) | 서버에 직접 연결(SATA, SAS 등) | 블록 | 네트워크 장비가 없어 단순하지만, 연결된 서버에서만 쓸 수 있어 공유가 어렵다 |\n| NAS(Network Attached Storage) | 일반 LAN(TCP/IP, 이더넷) | **파일** | 저장장치와 파일 시스템을 함께 제공하는 파일 서버. NFS, SMB 같은 파일 공유 프로토콜로 여러 클라이언트가 공유 |\n| SAN(Storage Area Network) | 전용 저장 네트워크(파이버 채널, iSCSI 등) | **블록** | 서버에는 로컬 디스크처럼 보이고 파일 시스템은 서버 쪽이 관리. 고성능이지만 전용 네트워크가 필요해 비용이 크다 |\n\n## RAID\n\n여러 디스크를 묶어 성능(스트라이핑)이나 신뢰성(미러링·패리티)을 높이는 기술이다. 아래 용량은 같은 크기 디스크 n개 기준이다.\n\n| 레벨 | 방식 | 최소 디스크 | 견디는 고장 수 | 사용 가능 용량 |\n|---|---|---|---|---|\n| RAID 0 | 스트라이핑(분산 저장), 중복 없음 | 2 | 0 | n개 전부 |\n| RAID 1 | 미러링(같은 데이터를 복제) | 2 | n-1 | 1개 분량 |\n| RAID 2 | 비트 단위 스트라이핑 + 해밍 코드 | 3 | 1 | - (현재 거의 쓰지 않음) |\n| RAID 3 | 바이트 단위 스트라이핑 + 전용 패리티 디스크 | 3 | 1 | n-1 |\n| RAID 4 | 블록 단위 스트라이핑 + 전용 패리티 디스크 | 3 | 1 | n-1 |\n| RAID 5 | 블록 단위 스트라이핑 + **패리티 분산** 저장 | 3 | 1 | n-1 |\n| RAID 6 | 블록 단위 스트라이핑 + **이중 패리티 분산** | 4 | 2 | n-2 |\n| RAID 10 | 미러링한 쌍들을 다시 스트라이핑(1+0) | 4 | 쌍마다 1 | n/2 |\n\n예: 2TB 디스크 4개로 RAID 5를 만들면 (4-1)×2 = 6TB, RAID 6이면 (4-2)×2 = 4TB를 쓸 수 있다. RAID 4는 패리티가 한 디스크에 몰려 병목이 생기고, RAID 5는 패리티를 모든 디스크에 나눠 이를 해소한다.\n\n```fig RAID 레벨별로 데이터와 패리티가 디스크에 놓이는 모습\n<svg viewBox=\"0 0 400 480\">\n  <text class=\"t-b\" x=\"100\" y=\"14\">RAID 0</text>\n  <text class=\"t-sm t-pencil\" x=\"100\" y=\"32\">스트라이핑, 중복 없음</text>\n  <rect x=\"56\" y=\"44\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"77\" y=\"55\">1</text>\n  <rect x=\"56\" y=\"66\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"77\" y=\"77\">3</text>\n  <rect x=\"56\" y=\"88\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"77\" y=\"99\">5</text>\n  <rect x=\"102\" y=\"44\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"123\" y=\"55\">2</text>\n  <rect x=\"102\" y=\"66\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"123\" y=\"77\">4</text>\n  <rect x=\"102\" y=\"88\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"123\" y=\"99\">6</text>\n  <text class=\"t-b\" x=\"300\" y=\"14\">RAID 1</text>\n  <text class=\"t-sm t-pencil\" x=\"300\" y=\"32\">미러링, 같은 데이터 복제</text>\n  <rect x=\"256\" y=\"44\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"277\" y=\"55\">1</text>\n  <rect x=\"256\" y=\"66\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"277\" y=\"77\">2</text>\n  <rect x=\"256\" y=\"88\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"277\" y=\"99\">3</text>\n  <rect x=\"302\" y=\"44\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"323\" y=\"55\">1</text>\n  <rect x=\"302\" y=\"66\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"323\" y=\"77\">2</text>\n  <rect x=\"302\" y=\"88\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"323\" y=\"99\">3</text>\n  <text class=\"t-b\" x=\"100\" y=\"140\">RAID 4</text>\n  <text class=\"t-sm t-pencil\" x=\"100\" y=\"158\">패리티가 한 디스크에 몰림</text>\n  <rect x=\"10\" y=\"170\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"31\" y=\"181\">1</text>\n  <rect x=\"10\" y=\"192\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"31\" y=\"203\">4</text>\n  <rect x=\"10\" y=\"214\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"31\" y=\"225\">7</text>\n  <rect x=\"10\" y=\"236\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"31\" y=\"247\">10</text>\n  <rect x=\"56\" y=\"170\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"77\" y=\"181\">2</text>\n  <rect x=\"56\" y=\"192\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"77\" y=\"203\">5</text>\n  <rect x=\"56\" y=\"214\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"77\" y=\"225\">8</text>\n  <rect x=\"56\" y=\"236\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"77\" y=\"247\">11</text>\n  <rect x=\"102\" y=\"170\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"123\" y=\"181\">3</text>\n  <rect x=\"102\" y=\"192\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"123\" y=\"203\">6</text>\n  <rect x=\"102\" y=\"214\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"123\" y=\"225\">9</text>\n  <rect x=\"102\" y=\"236\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"123\" y=\"247\">12</text>\n  <rect class=\"f-mark\" x=\"148\" y=\"170\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"169\" y=\"181\">P</text>\n  <rect class=\"f-mark\" x=\"148\" y=\"192\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"169\" y=\"203\">P</text>\n  <rect class=\"f-mark\" x=\"148\" y=\"214\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"169\" y=\"225\">P</text>\n  <rect class=\"f-mark\" x=\"148\" y=\"236\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"169\" y=\"247\">P</text>\n  <text class=\"t-b\" x=\"300\" y=\"140\">RAID 5</text>\n  <text class=\"t-sm t-pencil\" x=\"300\" y=\"158\">패리티를 모든 디스크에 분산</text>\n  <rect x=\"210\" y=\"170\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"231\" y=\"181\">1</text>\n  <rect x=\"210\" y=\"192\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"231\" y=\"203\">4</text>\n  <rect x=\"210\" y=\"214\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"231\" y=\"225\">7</text>\n  <rect class=\"f-mark\" x=\"210\" y=\"236\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"231\" y=\"247\">P</text>\n  <rect x=\"256\" y=\"170\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"277\" y=\"181\">2</text>\n  <rect x=\"256\" y=\"192\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"277\" y=\"203\">5</text>\n  <rect class=\"f-mark\" x=\"256\" y=\"214\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"277\" y=\"225\">P</text>\n  <rect x=\"256\" y=\"236\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"277\" y=\"247\">10</text>\n  <rect x=\"302\" y=\"170\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"323\" y=\"181\">3</text>\n  <rect class=\"f-mark\" x=\"302\" y=\"192\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"323\" y=\"203\">P</text>\n  <rect x=\"302\" y=\"214\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"323\" y=\"225\">8</text>\n  <rect x=\"302\" y=\"236\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"323\" y=\"247\">11</text>\n  <rect class=\"f-mark\" x=\"348\" y=\"170\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"369\" y=\"181\">P</text>\n  <rect x=\"348\" y=\"192\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"369\" y=\"203\">6</text>\n  <rect x=\"348\" y=\"214\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"369\" y=\"225\">9</text>\n  <rect x=\"348\" y=\"236\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"369\" y=\"247\">12</text>\n  <text class=\"t-b\" x=\"100\" y=\"288\">RAID 6</text>\n  <text class=\"t-sm t-pencil\" x=\"100\" y=\"306\">이중 패리티(P, Q) 분산</text>\n  <rect x=\"10\" y=\"318\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"31\" y=\"329\">1</text>\n  <rect x=\"10\" y=\"340\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"31\" y=\"351\">3</text>\n  <rect class=\"f-mark\" x=\"10\" y=\"362\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"31\" y=\"373\">P</text>\n  <rect class=\"f-mark\" x=\"10\" y=\"384\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"31\" y=\"395\">Q</text>\n  <rect x=\"56\" y=\"318\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"77\" y=\"329\">2</text>\n  <rect class=\"f-mark\" x=\"56\" y=\"340\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"77\" y=\"351\">P</text>\n  <rect class=\"f-mark\" x=\"56\" y=\"362\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"77\" y=\"373\">Q</text>\n  <rect x=\"56\" y=\"384\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"77\" y=\"395\">7</text>\n  <rect class=\"f-mark\" x=\"102\" y=\"318\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"123\" y=\"329\">P</text>\n  <rect class=\"f-mark\" x=\"102\" y=\"340\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"123\" y=\"351\">Q</text>\n  <rect x=\"102\" y=\"362\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"123\" y=\"373\">5</text>\n  <rect x=\"102\" y=\"384\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"123\" y=\"395\">8</text>\n  <rect class=\"f-mark\" x=\"148\" y=\"318\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"169\" y=\"329\">Q</text>\n  <rect x=\"148\" y=\"340\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"169\" y=\"351\">4</text>\n  <rect x=\"148\" y=\"362\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"169\" y=\"373\">6</text>\n  <rect class=\"f-mark\" x=\"148\" y=\"384\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"169\" y=\"395\">P</text>\n  <text class=\"t-b\" x=\"300\" y=\"288\">RAID 10</text>\n  <text class=\"t-sm t-pencil\" x=\"300\" y=\"306\">미러링한 쌍을 스트라이핑</text>\n  <rect x=\"210\" y=\"318\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"231\" y=\"329\">1</text>\n  <rect x=\"210\" y=\"340\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"231\" y=\"351\">3</text>\n  <rect x=\"210\" y=\"362\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"231\" y=\"373\">5</text>\n  <rect x=\"210\" y=\"384\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"231\" y=\"395\">7</text>\n  <rect x=\"256\" y=\"318\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"277\" y=\"329\">1</text>\n  <rect x=\"256\" y=\"340\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"277\" y=\"351\">3</text>\n  <rect x=\"256\" y=\"362\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"277\" y=\"373\">5</text>\n  <rect x=\"256\" y=\"384\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"277\" y=\"395\">7</text>\n  <rect x=\"302\" y=\"318\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"323\" y=\"329\">2</text>\n  <rect x=\"302\" y=\"340\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"323\" y=\"351\">4</text>\n  <rect x=\"302\" y=\"362\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"323\" y=\"373\">6</text>\n  <rect x=\"302\" y=\"384\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"323\" y=\"395\">8</text>\n  <rect x=\"348\" y=\"318\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"369\" y=\"329\">2</text>\n  <rect x=\"348\" y=\"340\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"369\" y=\"351\">4</text>\n  <rect x=\"348\" y=\"362\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"369\" y=\"373\">6</text>\n  <rect x=\"348\" y=\"384\" width=\"42\" height=\"22\"/>\n  <text class=\"t-mono t-sm\" x=\"369\" y=\"395\">8</text>\n  <path class=\"s-blue\" d=\"M210 412 v5 h88 v-5\"/>\n  <text class=\"t-sm t-blue\" x=\"254\" y=\"428\">미러 쌍</text>\n  <path class=\"s-blue\" d=\"M302 412 v5 h88 v-5\"/>\n  <text class=\"t-sm t-blue\" x=\"346\" y=\"428\">미러 쌍</text>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"450\">세로 한 줄 = 디스크 하나, 숫자 = 데이터 순서, P·Q = 패리티</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"468\">RAID 5·6에서 패리티가 놓이는 순서는 한 예이다</text>\n</svg>\n```\n\n## 고가용성(HA, High Availability)\n\n장애가 생겨도 서비스를 빠르게 이어 가도록 시스템을 이중화하는 것이다. 장애 시 대기 시스템이 업무를 넘겨받는 것을 **페일오버(Fail-over)** 라 한다.\n\n| 유형 | 동작 |\n|---|---|\n| Hot Standby | 가동 시스템과 평상시 대기하는 백업 시스템으로 구성. 장애 시 백업 시스템이 업무를 넘겨받는다. 가장 단순하고 널리 쓰인다 |\n| Mutual Takeover(상호 인수) | 두 시스템이 각자 고유 업무를 하다가, 한쪽에 장애가 나면 다른 쪽이 그 업무까지 수행한다. 각 시스템이 두 업무를 함께 감당할 용량을 갖춰야 한다 |\n| Concurrent Access(동시 접근) | 여러 시스템이 모두 활성(Active) 상태로 업무를 나눠 병렬 처리한다. 한 시스템에 장애가 나도 페일오버 없이 나머지가 계속 처리한다 |\n\n> 암기: RAID 0은 빠르지만 무방비, 1은 거울, 5는 패리티 분산(n-1), 6은 이중 패리티(n-2). NAS는 파일, SAN은 블록.",
   "keyPoints": [
    "참조 모니터는 모든 접근을 검사하는 추상 개념, 보안 커널은 그 구현, TCB는 보안 정책을 시행하는 보호 메커니즘 전체다.",
    "참조 모니터는 항상 호출(우회 불가), 변조 방지, 검증 가능의 요건을 갖춰야 한다.",
    "DAS는 서버 직접 연결, NAS는 LAN으로 파일 단위 공유(NFS·SMB), SAN은 전용 네트워크(파이버 채널)로 블록 단위 제공이다.",
    "RAID 0 스트라이핑, 1 미러링, 5 패리티 분산(최소 3개, n-1), 6 이중 패리티(최소 4개, n-2), 10은 미러링 후 스트라이핑이다.",
    "HA 구성: Hot Standby(대기 시스템), Mutual Takeover(서로의 업무 인수), Concurrent Access(모두 활성 병렬 처리)."
   ],
   "sources": [
    {
     "title": "Wikipedia - Standard RAID levels",
     "url": "https://en.wikipedia.org/wiki/Standard_RAID_levels"
    },
    {
     "title": "Wikipedia - Network-attached storage",
     "url": "https://en.wikipedia.org/wiki/Network-attached_storage"
    },
    {
     "title": "IT위키 - 고가용성 / TCB",
     "url": "https://itwiki.kr/w/고가용성"
    }
   ]
  },
  {
   "id": "gw4-u01-c07",
   "summary": "빅데이터의 특징과 하둡(HDFS·맵리듀스)·타조·스쿱, NoSQL의 유형, 데이터 마이닝 기법, 데이터 웨어하우스·데이터 마트와 OLAP 연산을 정리한다. 하둡 구성요소, OLAP 연산 이름, 데이터 웨어하우스 특징을 구별하는 문제가 자주 나온다.",
   "body": "## 빅데이터(Big Data)\n\n기존 도구로 다루기 어려울 만큼 크고 빠르고 다양한 데이터다. 처음에는 **3V**로 설명했고, 이후 2개를 더해 5V로 설명하기도 한다.\n\n| 특징 | 의미 |\n|---|---|\n| Volume(규모) | 생성·저장되는 데이터의 양이 매우 크다 |\n| Velocity(속도) | 데이터가 생성·처리되는 속도가 빠르다 |\n| Variety(다양성) | 정형·반정형·비정형 등 형태가 다양하다 |\n| Veracity(정확성) | 데이터의 품질과 신뢰성 |\n| Value(가치) | 분석으로 얻을 수 있는 가치 |\n\n## 하둡(Hadoop)과 관련 도구\n\n**하둡**은 저렴한 범용 서버 여러 대를 묶은 클러스터에서 대용량 데이터를 분산 저장·처리하는 아파치 오픈소스 프레임워크다. 핵심은 HDFS와 맵리듀스다.\n\n- **HDFS(Hadoop Distributed File System)**: 마스터/슬레이브 구조의 분산 파일 시스템. **네임노드(NameNode)** 는 파일 이름·위치 같은 메타데이터를 관리하고, **데이터노드(DataNode)** 가 실제 데이터 블록을 저장한다. 파일을 블록(기본 128MB)으로 나누고, 장애에 대비해 블록을 기본 3개씩 복제한다. 한 번 쓰고 여러 번 읽는(write-once-read-many) 사용을 전제로 한다.\n- **맵리듀스(MapReduce)**: 대용량 데이터를 병렬 처리하는 프로그래밍 모델. 입력을 독립된 조각으로 나눠 **Map** 작업이 병렬로 (키, 값) 쌍을 만들고, 프레임워크가 이를 정렬해 **Reduce** 작업에 넘기면 같은 키의 값을 모아 집계한다. 예: 문서의 단어별 출현 횟수 세기(WordCount).\n- **타조(Tajo)**: 하둡 위에서 동작하는 분산 데이터 웨어하우스 시스템. 표준 SQL로 HDFS 등의 데이터를 질의하며 ETL과 저지연 대화형 질의를 지원한다(아파치 프로젝트, 현재 개발 종료).\n- **스쿱(Sqoop)**: 하둡과 관계형 데이터베이스 사이에서 대량 데이터를 주고받는 전송 도구(현재 개발 종료).\n\n## NoSQL\n\n\"Not Only SQL\"의 뜻으로, 관계형 테이블 구조를 쓰지 않는 데이터베이스를 말한다. 고정된 스키마가 필요 없고, 서버를 늘리는 수평 확장(scale-out)에 강하다. 많은 제품이 엄격한 ACID 대신 **BASE**(Basically Available, Soft state, Eventually consistent: 언젠가는 일관성이 맞춰짐)를 택해 가용성과 속도를 우선한다.\n\n| 유형 | 저장 방식 | 예 |\n|---|---|---|\n| 키-값(Key-Value) | 고유한 키 하나에 값 하나 | Redis, DynamoDB |\n| 문서(Document) | JSON·XML·BSON 같은 문서 단위, 문서마다 필드가 달라도 됨 | MongoDB, CouchDB |\n| 와이드 컬럼(Column Family) | 컬럼 패밀리 단위로 저장 | Cassandra, HBase |\n| 그래프(Graph) | 노드와 관계(간선)로 저장, 관계가 중요한 데이터(SNS, 도로망)에 적합 | Neo4j |\n\n## 데이터 마이닝(Data Mining)\n\n대량의 데이터에서 숨어 있는 패턴·규칙을 찾아내는 기술이다.\n\n| 기법 | 내용 |\n|---|---|\n| 분류(Classification) | 이미 알려진 기준(정답)으로 새 데이터를 분류. 예: 스팸 메일 판별 |\n| 군집화(Clustering) | 미리 정한 기준 없이 비슷한 데이터끼리 묶음 |\n| 연관 규칙(Association Rule) | 함께 일어나는 항목 관계를 찾음. 예: 함께 팔리는 상품을 찾는 장바구니 분석 |\n| 이상 탐지(Anomaly Detection) | 평소와 다른 비정상 데이터를 찾음. 예: 카드 부정 사용 |\n| 회귀(Regression) | 변수 간 관계를 함수로 모델링해 값을 추정 |\n\n## 데이터 웨어하우스와 OLAP\n\n**데이터 웨어하우스(DW)** 는 여러 운영 시스템의 데이터를 추출·변환·적재(ETL)하여 의사결정 분석용으로 모아 둔 저장소다. 특징은 다음 네 가지다.\n\n- **주제 지향성**: 업무 처리 단위가 아니라 고객·상품 같은 주제 중심으로 구성한다.\n- **통합성**: 여러 시스템의 이름·코드·단위를 일관되게 맞춘다.\n- **시계열성(시간 가변성)**: 오랜 기간의 이력 데이터를 시간과 함께 보관한다.\n- **비휘발성**: 적재된 데이터는 읽기 전용으로, 수시로 갱신·삭제하지 않는다.\n\n**데이터 마트(Data Mart)** 는 영업·재무처럼 특정 부서나 주제 영역에 초점을 맞춘 작은 규모의 데이터 웨어하우스다.\n\n**OLAP(Online Analytical Processing)** 은 사용자가 다차원 데이터(큐브)를 대화식으로 분석하는 기술이다. 거래를 처리하는 OLTP가 입력·수정·삭제를 많이 하는 반면, OLAP은 주로 읽기와 복잡한 집계를 한다.\n\n| 연산 | 내용 |\n|---|---|\n| 롤업(Roll-up) | 차원을 따라 데이터를 요약해 상위 수준으로 올라간다(월 → 분기 → 연도) |\n| 드릴다운(Drill-down) | 요약된 수준에서 상세한 수준으로 내려간다(연도 → 분기 → 월) |\n| 슬라이스(Slice) | 한 차원의 값을 하나로 고정해 큐브의 단면을 잘라 본다 |\n| 다이스(Dice) | 여러 차원에서 특정 값들을 골라 작은 부분 큐브를 만든다 |\n| 피벗(Pivot) | 큐브를 회전하듯 축(행·열)에 놓인 차원을 바꿔 다른 면을 본다 |\n\n저장 방식에 따라 다차원 배열에 저장하는 MOLAP, 관계형 DB를 직접 쓰는 ROLAP, 둘을 섞은 HOLAP이 있다.\n\n## 그 밖의 용어\n\n- **메타데이터(Metadata)**: 데이터에 대한 데이터. 데이터의 구조, 의미, 형식, 출처 등을 설명하는 정보다.\n- **브로드 데이터(Broad Data)**: 데이터의 양보다 여러 출처·채널에서 오는 데이터의 다양성과 폭에 주목하는 용어다. 정의가 아직 표준화되어 있지 않다.\n\n> 구별 팁: 하둡 = HDFS(저장) + 맵리듀스(처리), 타조는 하둡 위 SQL 데이터 웨어하우스, 스쿱은 RDB와 하둡 사이 전송. 롤업은 요약(위로), 드릴다운은 상세(아래로).",
   "keyPoints": [
    "빅데이터의 3V는 Volume(규모)·Velocity(속도)·Variety(다양성)이며, Veracity·Value를 더해 5V로 설명한다.",
    "HDFS는 네임노드가 메타데이터를, 데이터노드가 블록을 저장하며, 블록 기본 크기 128MB, 기본 복제 수 3이다.",
    "맵리듀스는 Map이 (키, 값) 쌍을 병렬로 만들고 정렬 후 Reduce가 같은 키끼리 집계하는 처리 모델이다.",
    "NoSQL 유형은 키-값, 문서, 와이드 컬럼, 그래프이며 많은 제품이 ACID 대신 BASE(최종 일관성)를 택한다.",
    "데이터 웨어하우스의 특징은 주제 지향성·통합성·시계열성·비휘발성이고, 데이터 마트는 특정 부서·주제용 소규모 DW다.",
    "OLAP 연산: 롤업(요약), 드릴다운(상세), 슬라이스(한 차원 고정), 다이스(여러 차원 부분 선택), 피벗(축 회전)."
   ],
   "sources": [
    {
     "title": "Apache Hadoop - HDFS Architecture / hdfs-default.xml",
     "url": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"
    },
    {
     "title": "Wikipedia - OLAP cube",
     "url": "https://en.wikipedia.org/wiki/OLAP_cube"
    },
    {
     "title": "Wikipedia - Data warehouse",
     "url": "https://en.wikipedia.org/wiki/Data_warehouse"
    }
   ]
  },
  {
   "id": "gw4-u01-c08",
   "summary": "DBMS의 필수 기능(정의·조작·제어), 데이터베이스 관리자(DBA)의 역할, 공공기관 데이터베이스 표준화의 구성(표준 단어·도메인·용어·코드)을 정리한다. 필수 기능 3가지의 구별과 표준 용어가 단어와 도메인의 조합이라는 점이 핵심이다.",
   "body": "## DBMS의 필수 기능\n\n**DBMS(Database Management System)** 는 여러 사용자가 데이터베이스의 데이터에 접근하고 관리할 수 있게 해 주는 소프트웨어다. 필수 기능은 정의·조작·제어 세 가지이며, 각각 SQL의 DDL·DML·DCL과 대응한다.\n\n| 기능 | 내용 | 관련 언어와 명령 |\n|---|---|---|\n| 정의 기능(Definition) | 데이터베이스 구조(스키마)를 만들고 바꾸고 지운다. 데이터의 형식, 구조, 제약 조건을 명세한다 | DDL: CREATE, ALTER, DROP |\n| 조작 기능(Manipulation) | 데이터를 검색·삽입·수정·삭제한다. 사용자와 데이터베이스 사이의 인터페이스를 제공한다 | DML: SELECT, INSERT, UPDATE, DELETE |\n| 제어 기능(Control) | 데이터의 정확성과 안전성을 유지한다 | DCL: GRANT, REVOKE |\n\n제어 기능의 세부 내용:\n\n- **무결성 유지**: 데이터가 규칙(예: 학번 중복 불가)에 맞는지 검사하고 어긋나면 거부한다.\n- **보안·권한 관리**: 누가 어떤 데이터에 접근할 수 있는지 통제한다.\n- **병행(동시성) 제어**: 여러 사용자가 같은 데이터를 동시에 다뤄도 결과가 꼬이지 않게 한다.\n- **회복**: 장애가 생기면 로그를 이용해 데이터베이스를 일관된 상태로 되돌린다.\n\n## 데이터베이스 관리자(DBA)의 역할\n\n**DBA(Database Administrator)** 는 데이터베이스 시스템 전체를 관리·운영하는 사람이다.\n\n- DBMS 설치·구성·업그레이드\n- 데이터베이스 설계와 구현(스키마 정의, 데이터 모델 관리)\n- 보안 관리: 사용자·역할 생성, 권한 부여·회수\n- **백업과 회복** 정책·절차 수립, 장애 시 특정 시점으로 복구\n- 성능 모니터링과 튜닝\n- 데이터 증가에 대비한 용량 계획\n\n백업 종류(전체·증분·차등)와 회복 기법(REDO·UNDO 등)의 자세한 내용은 데이터베이스 과목에서 다룬다.\n\n## 데이터베이스 표준화\n\n**데이터베이스 표준화**는 용어·단어·도메인·코드·메타데이터 등의 표준을 세워 데이터베이스에 일관되게 적용하는 활동이다. 같은 데이터를 시스템마다 다른 이름·형식으로 만들면 통합과 공유가 어려워지므로, 누구나 같은 의미로 이해하고 같은 방식으로 쓰도록 맞춘다. 공공기관은 행정안전부 고시 「공공기관의 데이터베이스 표준화 지침」을 따르며, 표준은 **데이터 표준사전**에 관리한다.\n\n| 표준 | 내용 | 예 |\n|---|---|---|\n| 표준 단어 | 업무에서 쓰는 최소 단위의 명사형 단어 | 고객, 번호, 일자 |\n| 표준 도메인 | 표준 용어의 값이 공통으로 갖는 데이터 형식(타입·길이)과 값의 범위 | 번호: VARCHAR(20), 일자: DATE |\n| 표준 용어 | **표준 단어와 표준 도메인을 조합**해 만든 용어로, DB 컬럼 이름으로 쓴다 | 고객번호 = 고객 + 번호 |\n| 표준 코드 | 성별·지역처럼 코드로 관리하는 값의 표준 | 공공기관은 행정표준코드 준수 |\n\n표준은 행정안전부가 정하는 공통표준, 기관별 기관표준, DB별 DB표준의 계층으로 나뉘며, 아래 계층은 위 계층 표준을 준용한다.\n\n> 암기: 정의는 DDL(틀 만들기), 조작은 DML(넣고 빼기), 제어는 DCL(지키기). 표준 용어 = 표준 단어 + 표준 도메인.",
   "keyPoints": [
    "DBMS 필수 기능: 정의(DDL, 스키마 명세), 조작(DML, 검색·삽입·수정·삭제), 제어(DCL, 무결성·보안·병행 제어·회복).",
    "DBA는 설치·구성, 설계·구현, 보안·권한 관리, 백업·회복, 성능 튜닝, 용량 계획을 맡는다.",
    "표준 단어는 최소 단위 명사형 단어, 표준 도메인은 값의 데이터 형식과 범위, 표준 코드는 코드값의 표준이다.",
    "표준 용어는 표준 단어와 표준 도메인을 조합한 것으로 DB 컬럼 이름으로 쓴다."
   ],
   "sources": [
    {
     "title": "박상돈(대전대) - 데이터베이스 관리 시스템 강의노트 (DBMS 필수 기능)",
     "url": "https://sangdon-park.github.io/data/DB시스템/2장_데이터베이스_관리시스템_Lecture_Note.pdf"
    },
    {
     "title": "Wikipedia - Database administration",
     "url": "https://en.wikipedia.org/wiki/Database_administration"
    },
    {
     "title": "공공데이터포털 - 행정안전부 공통표준용어",
     "url": "https://www.data.go.kr/data/15156379/fileData.do"
    }
   ]
  },
  {
   "id": "gw4-u02-c01",
   "summary": "Secure SDLC는 소프트웨어 개발 생명주기의 모든 단계에 보안 활동을 넣어 안전한 소프트웨어를 만드는 방법이다. 단계별 보안 활동과 대표 방법론(MS-SDL, Seven Touchpoints, CLASP, BSIMM, OpenSAMM)의 특징을 구별하는 문제가 나온다.",
   "body": "## Secure SDLC란\n\n**Secure SDLC**는 기존 소프트웨어 개발 생명주기(SDLC: 요구사항 분석 → 설계 → 구현 → 테스트 → 유지보수)의 각 단계에 보안 활동을 추가하여 안전한 소프트웨어를 만드는 개발 방법이다. 여기서 안전한 소프트웨어란 보안 기능을 수행하는 소프트웨어가 아니라, 신뢰성이 위협받는 상황에서도 신뢰할 수 있는 상태를 유지하도록 만든 소프트웨어를 말한다.\n\n결함은 늦게 발견할수록 고치는 비용이 커진다. KISA 가이드가 인용한 NIST 자료에 따르면 설계 과정의 결함을 제품 출시 후에 고치면 설계 단계에서 고칠 때보다 약 30배의 비용이 든다. 그래서 보안을 개발 초기부터 넣는다.\n\n## 단계별 보안 활동\n\n| 단계 | 추가하는 보안 활동 |\n|---|---|\n| 요구사항 분석 | 보안 요구사항 식별: 어떤 정보를 다루고, 정보별 보안 등급(기밀성·무결성·가용성)과 법적 요구는 어떤지 점검 |\n| 설계 | **위협 모델링**으로 위협을 최대한 도출하고, 이를 제거하도록 보안 통제 기준을 세워 설계에 반영 |\n| 구현 | 시큐어코딩 표준(개발보안 가이드) 준수, 단위 테스트, 코드 리뷰·소스코드 진단(정적 분석) |\n| 테스트 | 설계 때 도출한 위협이 실제로 제거되었는지 **동적 분석 도구**와 **모의 침투 테스트**로 검증 |\n| 유지보수 | 보안 사고 관리·대응, 패치 관리, 교육 |\n\n## 대표 방법론\n\n### MS-SDL(Microsoft Secure Development Lifecycle)\n\n마이크로소프트가 안전한 소프트웨어 개발을 위해 자체 수립한 방법론이다. SDL을 적용한 소프트웨어는 이전 버전보다 취약점이 50% 이상 줄었다고 발표했다. 단계는 **교육 → 계획·분석 → 설계 → 구현 → 시험·검증 → 배포·운영 → 대응** 이다. 교육 단계에서는 개발팀이 매년 보안 교육을 받고, 설계 단계에서는 위협 모델링을, 시험·검증 단계에서는 퍼징(fuzzing)과 팀 전체가 위협 모델 갱신·코드 리뷰·테스트에 집중하는 보안 푸시(security push)를 수행한다.\n\n### Seven Touchpoints\n\n실무적으로 검증된 개발보안 방법론 중 하나로, 소프트웨어 보안의 모범 사례를 SDLC에 통합한다. SDLC 각 단계와 관련된 **7개의 보안 강화 활동**을 개발자가 집중적으로 관리하도록 요구한다.\n\n- 요구사항·유스케이스: 오용 사례(abuse case) 정의, 위험 분석\n- 구조 설계: 아키텍처 위험 분석\n- 테스트 계획: 위험 기반 보안 테스트\n- 코드: 코드 정적 분석(코드 리뷰)\n- 테스트 결과: 위험 분석, 침투 테스트\n- 현장 피드백: 보안 운영에서 얻은 공격 정보를 개발자에게 다시 전달\n\n### CLASP(Comprehensive, Lightweight Application Security Process)\n\nSDLC **초기 단계**의 보안 강화를 목적으로 하는 정형화된 프로세스로, **활동 중심·역할 기반**의 프로세스 집합이다. 이미 운영 중인 시스템에 적용하기 좋다. 개념 관점, 역할 기반 관점, 활동 평가 관점, 활동 구현 관점, 취약성 관점의 5가지 관점으로 구성되며, 24개의 보안 관련 활동을 프로젝트 관리자·요구사항 분석가·아키텍트·설계자·개발자 등 역할별로 정의한다.\n\n### BSIMM(Building Security In Maturity Model)\n\n여러 실제 기업의 소프트웨어 보안 활동을 **관찰·조사**한 데이터로 만든 **기술적(descriptive) 성숙도 모델**이다. \"무엇을 해야 한다\"고 처방하기보다 다른 조직들이 실제로 하는 활동을 기준으로 자기 조직의 수준을 비교·측정하는 데 쓴다. 거버넌스, 인텔리전스, SSDL 터치포인트, 배포의 4개 도메인에 12개 실천 영역이 있다.\n\n### OpenSAMM(현재 OWASP SAMM)\n\n조직이 소프트웨어 보안 수준을 평가하고 단계적으로 개선하도록 돕는 **개방형 성숙도 모델**이다. 2009년 1.0이 나왔고 현재는 OWASP SAMM으로 관리된다. 거버넌스, 설계, 구현, 검증, 운영의 5개 비즈니스 기능 아래 15개 보안 실천 항목을 두고, 각 항목을 3단계 성숙도로 평가한다.\n\n> 구별 팁: MS는 SDL, 일곱 개 활동은 Seven Touchpoints, 초기 단계·역할 기반·운영 중 시스템은 CLASP, 실제 기업 관찰·비교 측정은 BSIMM, 개방형 성숙도 모델은 OpenSAMM.",
   "keyPoints": [
    "Secure SDLC는 SDLC의 모든 단계(요구사항·설계·구현·테스트·유지보수)에 보안 활동을 추가하는 개발 방법이다.",
    "설계 단계는 위협 모델링, 구현 단계는 시큐어코딩과 소스코드 진단, 테스트 단계는 동적 분석과 모의 침투 테스트를 한다.",
    "MS-SDL은 마이크로소프트의 방법론으로 교육·계획/분석·설계·구현·시험/검증·배포/운영·대응 단계로 구성된다.",
    "Seven Touchpoints는 SW 보안 모범 사례를 SDLC에 통합한 7개 보안 강화 활동(코드 정적 분석, 위험 분석, 침투 테스트 등) 중심 방법론이다.",
    "CLASP는 SDLC 초기 단계 보안 강화를 위한 활동 중심·역할 기반 프로세스로 운영 중인 시스템에 적용하기 좋다.",
    "BSIMM은 실제 기업 관찰 기반의 기술적 성숙도 모델, OpenSAMM(OWASP SAMM)은 5개 비즈니스 기능의 개방형 성숙도 모델이다."
   ],
   "sources": [
    {
     "title": "KISA·행정안전부 - 소프트웨어 개발보안 가이드(2021.12) 제2장 제3절",
     "url": "https://www.kisa.or.kr/2060204/form?postSeq=5"
    },
    {
     "title": "Black Duck - What is BSIMM",
     "url": "https://www.blackduck.com/glossary/what-is-bsimm.html"
    },
    {
     "title": "OWASP SAMM - The Model",
     "url": "https://owaspsamm.org/model/"
    }
   ]
  },
  {
   "id": "gw4-u02-c02",
   "summary": "입력데이터 검증 및 표현은 외부 입력값을 검증하지 않거나 잘못 검증해서 생기는 보안약점 유형으로, SQL 삽입·XSS·CSRF·경로 조작·운영체제 명령어 삽입·위험한 형식 파일 업로드·버퍼 오버플로가 대표적이다. 공격 설명을 보고 이름을 고르는 문제와 대책을 묻는 문제가 자주 나온다.",
   "body": "## 입력데이터 검증 및 표현이란\n\n프로그램 입력값에 대한 검증 누락이나 부적절한 검증, 데이터 형식 지정 오류, 일관되지 않은 언어셋 사용 등으로 생기는 보안약점이다. 2021년 KISA 가이드 기준 구현단계 보안약점 49개 중 17개가 이 유형이다. 시험에 자주 나오는 항목은 아래와 같다.\n\n## SQL 삽입(SQL Injection)\n\nDB와 연동된 웹 프로그램이 입력값을 검증하지 않고 SQL 문을 동적으로 만들 때, 공격자가 입력 폼이나 URL에 SQL 문을 끼워 넣어 DB 정보를 열람·조작하는 공격이다.\n\n```\nString sql = \"SELECT * FROM board WHERE b_gubun = '\" + gubun + \"'\";\n```\n\ngubun 값으로 `a' or 'a' = 'a` 를 넣으면 조건이 `b_gubun = 'a' or 'a' = 'a'` 로 바뀌어 항상 참이 되고 board 테이블 전체가 조회된다.\n\n- 대책: `PreparedStatement` 같은 미리 컴파일된 쿼리에 입력값을 **바인딩**해 쿼리 구조가 바뀌지 않게 한다. 특수문자·예약어 필터링, DB 연결에 최소 권한 계정 사용을 함께 적용한다.\n\n## 크로스사이트 스크립트(XSS)\n\n검증되지 않은 외부 입력이 동적 웹페이지에 포함되어, 그 페이지를 열람한 사용자의 브라우저에서 악성 스크립트가 실행되는 공격이다. 쿠키·세션 탈취 등 정보 유출로 이어진다.\n\n| 유형 | 동작 |\n|---|---|\n| Stored XSS | 게시판·댓글·프로필 등에 악성 스크립트를 저장해 두고, 다른 사용자가 그 글을 열람할 때 실행 |\n| Reflected XSS | 악성 스크립트가 든 URL을 이메일·메신저로 보내 클릭을 유도하면, 서버가 그 파라미터를 응답(검색 결과, 에러 메시지)에 그대로 반사해 실행 |\n| DOM 기반 XSS | 서버를 거치지 않고 브라우저의 DOM 생성 과정에서 URL 파라미터 속 스크립트가 실행 |\n\n- 대책: 입출력값의 `& < > \" '` 등을 `&amp; &lt; &gt; &quot;` 처럼 HTML 인코딩(치환)하거나 검증된 XSS 방지 라이브러리를 쓴다. HTML을 허용하는 게시판은 허용 태그를 화이트리스트로 정한다.\n\n## 크로스사이트 요청 위조(CSRF)\n\n사용자가 인지하지 못한 상황에서, 사용자의 의도와 무관하게 공격자가 의도한 행위(수정·삭제·등록 등)를 웹사이트에 요청하게 만드는 공격이다. 로그인한 사용자의 인증 세션이 유지된다는 점을 악용하므로, 피해자가 관리자이면 관리자 기능까지 실행된다.\n\n- 대책: 입력 폼에 GET보다 POST를 쓰고, 폼과 처리 프로그램 사이에 **CSRF 토큰**을 두어 정상 요청인지 확인한다. 중요한 기능은 재인증을 요구한다.\n\nXSS는 사용자 **브라우저에서 스크립트가 실행**되는 것이 핵심이고, CSRF는 사용자의 권한으로 **서버에 위조된 요청**이 전달되는 것이 핵심이다.\n\n## 그 밖의 주요 약점\n\n| 약점 | 원리 | 대책 |\n|---|---|---|\n| 경로 조작 및 자원 삽입 | 외부 입력으로 파일 경로·포트 등 자원 식별자를 조작. 예: 파일명에 `../../../rootFile.txt` 를 넣는 경로 순회(directory traversal) | 입력값 검증, 미리 정한 목록에서 선택, `/ \\ ..` 같은 위험 문자 제거 |\n| 운영체제 명령어 삽입 | 검증하지 않은 입력값이 운영체제 명령어의 일부로 실행됨 | 웹 인터페이스로 시스템 명령을 전달하지 않음, 실행할 명령어를 미리 정해 두고 입력에 따라 선택만 하게 함 |\n| 위험한 형식 파일 업로드 | asp·jsp·php 같은 서버 실행 스크립트를 올린 뒤 웹으로 직접 실행해 시스템을 제어 | 허용 확장자 화이트리스트, 저장 파일명·확장자를 추측 불가하게 변경, 저장 경로를 웹 문서 루트 밖에 둠, 실행 속성 제거, 크기·개수 제한 |\n| 메모리 버퍼 오버플로 | 할당된 버퍼 범위를 넘어 읽거나 써서 오동작이나 악성 코드 실행을 유발. 스택·힙 버퍼 오버플로가 있다 | 버퍼 크기 설정과 경계 검사, 문자열의 널 문자 종료, `gets()` 같은 취약 함수 사용 금지 |\n\n예를 들어 `gets()` 는 입력 길이와 관계없이 연속된 메모리에 저장하므로, 공격자가 긴 입력으로 스택의 복귀 주소를 덮어써 공격 코드로 실행 흐름을 옮길 수 있다. 시스템 차원의 보호 기법도 함께 쓴다.\n\n- **스택 카나리(스택 가드)**: 버퍼와 복귀 주소 같은 제어 정보 사이에 알려진 값(카나리)을 두고, 함수가 복귀하기 직전에 값이 바뀌었으면 프로그램을 중단한다.\n- **ASLR(주소 공간 배치 난수화)**: 실행 파일, 스택, 힙, 공유 라이브러리의 메모리 위치를 무작위로 배치해 공격자가 이동할 주소를 예측하지 못하게 한다.\n\n> 암기: 입력값을 믿지 말 것. SQL은 바인딩, XSS는 출력 인코딩, CSRF는 토큰, 업로드는 화이트리스트와 실행 권한 제거, 버퍼는 경계 검사.",
   "keyPoints": [
    "SQL 삽입은 검증 없이 동적 SQL을 만들 때 발생하며, PreparedStatement로 입력값을 바인딩하는 것이 핵심 대책이다.",
    "XSS는 열람자의 브라우저에서 악성 스크립트가 실행되는 공격으로 Stored·Reflected·DOM 기반 유형이 있고, HTML 인코딩으로 막는다.",
    "CSRF는 인증된 사용자의 권한으로 사용자 의도와 무관한 요청을 서버에 보내게 하는 공격으로, CSRF 토큰·POST·재인증으로 막는다.",
    "경로 조작은 ../ 같은 경로 순회 문자로 허가되지 않은 자원에 접근하는 약점이다.",
    "위험한 형식 파일 업로드는 확장자 화이트리스트, 파일명 변경, 웹 루트 밖 저장, 실행 속성 제거로 막는다.",
    "버퍼 오버플로는 경계 검사와 취약 함수(gets 등) 금지로 막고, 스택 카나리와 ASLR이 시스템 차원 보호 기법이다."
   ],
   "sources": [
    {
     "title": "KISA·행정안전부 - 소프트웨어 개발보안 가이드(2021.12) 제4장 제1절",
     "url": "https://www.kisa.or.kr/2060204/form?postSeq=5"
    },
    {
     "title": "Wikipedia - Buffer overflow protection",
     "url": "https://en.wikipedia.org/wiki/Buffer_overflow_protection"
    },
    {
     "title": "Wikipedia - Address space layout randomization",
     "url": "https://en.wikipedia.org/wiki/Address_space_layout_randomization"
    }
   ]
  },
  {
   "id": "gw4-u02-c03",
   "summary": "보안기능 유형은 인증·접근제어·기밀성·암호화·권한 관리 같은 보안 기능을 부적절하게 구현해서 생기는 보안약점이다. 하드코드된 중요정보, 취약한 암호 알고리즘, 솔트 없는 해시, 예측 가능한 난수, 반복 인증 시도 제한 부재 등을 보고 이름과 대책을 고르는 문제가 나온다.",
   "body": "## 보안기능 보안약점이란\n\n인증, 접근제어, 기밀성, 암호화, 권한 관리 등 보안 기능을 부적절하게 구현할 때 생기는 보안약점이다. 2021년 KISA 가이드 기준 구현단계 보안약점 중 16개가 이 유형이다. 성격별로 묶어 보면 다음과 같다.\n\n## 인증·인가·권한\n\n| 약점 | 내용 | 대책 |\n|---|---|---|\n| 적절한 인증 없는 중요 기능 허용 | 계좌이체 정보·개인정보 같은 중요 정보를 적절한 인증 없이 열람·변경할 수 있음 | 클라이언트 쪽 검사를 우회해 서버에 접근하지 못하게 하고, 중요 기능은 재인증 |\n| 부적절한 인가 | 모든 실행 경로에서 접근 권한을 검사하지 않아 비인가자가 접근 가능 | 역할에 따라 기능을 나누어 공격 노출면 최소화, 사용자 권한별 ACL 관리 |\n| 중요한 자원에 대한 잘못된 권한 설정 | 설정 파일·실행 파일 등에 모든 사용자 쓰기 권한 등을 잘못 부여 | 중요 자원은 관리자만 읽고 쓰도록 설정 |\n| 반복된 인증시도 제한 기능 부재 | 인증 시도 횟수에 제한이 없어 무차별 대입·사전 공격으로 계정 탈취 가능 | 시도 횟수 제한, 초과 시 계정 잠금이나 추가 인증 |\n| 취약한 비밀번호 허용 | 비밀번호 조합 규칙(영문·숫자·특수문자)과 길이 요구가 미흡 | 생성 시 강한 조건 검증, 주기적 변경 |\n\n## 암호와 중요정보 보호\n\n| 약점 | 내용 | 대책 |\n|---|---|---|\n| 취약한 암호화 알고리즘 사용 | RC2, RC4, RC5, RC6, MD4, MD5, SHA1, DES처럼 취약하다고 알려진 알고리즘이나 직접 만든 비표준 알고리즘 사용. base64 같은 단순 인코딩은 암호화가 아니다 | 3DES, AES, SEED 등 검증된 표준 알고리즘과 검증필 암호모듈 사용 |\n| 충분하지 않은 키 길이 사용 | 검증된 알고리즘이라도 키가 짧으면 짧은 시간에 키를 찾아낼 수 있음 | RSA는 2,048비트 이상, 대칭키 알고리즘은 128비트 이상 |\n| 적절하지 않은 난수 값 사용 | 예측 가능한 난수로 세션 ID·암호키 등을 만들어 다음 값을 추측당함 | 보안용 값은 Java의 `java.util.Random`·`Math.random()` 대신 `java.security.SecureRandom` 사용 |\n| 솔트 없이 일방향 해시 함수 사용 | 솔트 없이 비밀번호 해시를 저장하면 미리 계산한 레인보우 테이블로 원래 비밀번호를 찾아낼 수 있음 | 비밀번호에 **솔트**(해시 전에 덧붙이는 무작위 데이터)를 붙여 해시 |\n| 암호화되지 않은 중요정보 | 비밀번호·개인정보를 평문으로 전송·저장 | 저장 시 암호화, 전송 시 암호화 또는 안전한 통신 채널 사용 |\n| 하드코드된 중요정보 | 비밀번호·암호키를 소스코드에 상수로 직접 작성. 소스가 유출되면 함께 노출되고 주기적으로 바꾸기도 어렵다 | 비밀번호는 암호화해 별도 파일에 저장, 상수 형태의 암호키를 소스에 두지 않음 |\n\n하드코드된 비밀번호는 하드코드된 중요정보의 대표 사례다.\n\n```\nprivate static final String USER = \"SCOTT\";\nprivate static final String PASS = \"SCOTT\";   // DB 비밀번호를 소스에 평문으로 작성\n```\n\n## 무결성·인증서·정보 노출\n\n| 약점 | 내용 |\n|---|---|\n| 부적절한 전자서명 확인 | 프로그램·라이브러리의 전자서명 유효성을 제대로 확인하지 않아 악성 코드가 실행될 수 있음 |\n| 부적절한 인증서 유효성 검증 | 인증서의 유효성을 제대로 검증하지 않음 |\n| 무결성 검사 없는 코드 다운로드 | 소스코드나 실행 파일을 무결성 검사 없이 내려받아 실행 |\n| 사용자 하드디스크에 저장되는 쿠키를 통한 정보노출 | 세션 ID·권한 정보 같은 중요정보를 만료 기간이 긴 영속 쿠키에 넣어 하드디스크에 저장됨. 쿠키 만료 시간은 최소로 설정한다 |\n| 주석문 안에 포함된 시스템 주요정보 | 소스코드 주석에 ID·비밀번호 같은 주요정보를 남김 |\n\n> 암기: 소스에 비밀번호는 하드코드, 해시엔 솔트, 보안용 난수는 SecureRandom, RSA 2048·대칭키 128 이상, 인증 시도는 횟수 제한.",
   "keyPoints": [
    "보안기능 약점은 인증·접근제어·기밀성·암호화·권한 관리를 부적절하게 구현해서 생긴다.",
    "하드코드된 중요정보는 비밀번호·암호키를 소스코드에 상수로 넣는 약점으로, 암호화해 별도 파일에 저장해야 한다.",
    "RC4·MD5·SHA1·DES 등은 취약한 알고리즘이며, KISA 가이드는 RSA 2,048비트·대칭키 128비트 이상을 권고한다.",
    "솔트 없이 해시하면 레인보우 테이블 공격에 취약하므로 비밀번호에 솔트를 붙여 해시한다.",
    "보안용 난수는 java.util.Random이 아니라 java.security.SecureRandom으로 만든다.",
    "반복된 인증시도 제한 기능 부재는 무차별 대입 공격을 허용하므로 시도 횟수 제한과 계정 잠금으로 막는다."
   ],
   "sources": [
    {
     "title": "KISA·행정안전부 - 소프트웨어 개발보안 가이드(2021.12) 제4장 제2절",
     "url": "https://www.kisa.or.kr/2060204/form?postSeq=5"
    },
    {
     "title": "KISA - 소프트웨어 보안약점 진단가이드(2021)",
     "url": "https://www.kisa.or.kr/2060204/form?postSeq=9"
    }
   ]
  },
  {
   "id": "gw4-u02-c04",
   "summary": "에러처리 보안약점(오류 메시지 정보노출, 오류 상황 대응 부재, 부적절한 예외 처리)과 세션통제 설계 기준(세션 간 데이터 공유 금지, 세션 ID 안전 관리, 로그인 시 세션 ID 재발급 등)을 정리한다. 코드나 상황을 보고 약점 이름과 대책을 고르는 문제가 나온다.",
   "body": "## 에러처리 보안약점\n\n에러를 처리하지 않거나 불충분하게 처리해서, 에러 정보에 시스템 내부 정보가 담기거나 프로그램이 의도하지 않게 동작하는 보안약점이다. KISA 가이드의 구현단계 기준에는 다음 3개 항목이 있다.\n\n| 약점 | 내용 | 대책 |\n|---|---|---|\n| 오류 메시지 정보노출 | 오류 메시지나 스택 정보에 시스템 내부 구조, 민감한 정보, 디버깅 정보가 담겨 외부에 노출됨. 예외 이름이나 스택 트레이스를 화면에 출력하면 프로그램 내부 구조를 쉽게 파악당한다 | 오류 메시지에는 사용자에게 필요한 최소한의 정보만 담고, 예외는 내부에서 처리하며 미리 정의된 메시지를 보여 준다 |\n| 오류 상황 대응 부재 | 오류가 날 수 있는 부분을 알면서도 예외 처리를 하지 않아, 공격자가 오류 상황을 악용해 프로그램을 의도와 다르게 동작시킴 | 오류가 생길 수 있는 부분에 적절한 예외 처리(C/C++의 if·switch, Java의 try-catch 등)를 한다 |\n| 부적절한 예외 처리 | 함수의 결과값이나 예외 조건을 제대로 검사하지 않거나, 여러 예외를 광범위한 예외 하나로 뭉뚱그려 처리해 예기치 않은 문제가 생김 | 값을 반환하는 함수의 결과를 모두 검사하고, 광범위한 예외 대신 구체적인 예외로 나누어 처리한다 |\n\n오류 상황 대응 부재의 예: 아래 코드는 사용자 이름이 맞고 비밀번호 파라미터가 없으면 `password.equals()` 에서 `NullPointerException` 이 나는데, catch 블록이 아무 조치도 하지 않아 로그인 실패 처리를 건너뛰고 인증된 것처럼 진행될 수 있다.\n\n```\ntry {\n  if (!\"webgoat\".equals(username) || !password.equals(\"webgoat\")) {\n    return makeLogin(s);   // 로그인 실패 처리\n  }\n} catch (NullPointerException e) {\n  // 아무 조치도 하지 않음\n}\n```\n\n설계 단계의 예외처리 기준은 명시적인 예외는 예외처리 블록으로 처리하고, 런타임 예외는 입력값의 범위를 검사해 예방하며, 에러가 나도 상세한 에러 정보를 사용자에게 노출하지 않는 것이다.\n\n## 세션통제\n\n**세션**은 로그인한 사용자를 서버가 기억하기 위해 유지하는 연결 상태이고, 세션 ID로 사용자를 구별한다. 세션 ID를 도용당하면 공격자가 그 사용자로 행세할 수 있다. KISA 가이드의 설계단계 세션통제 기준은 다른 세션 간 데이터 공유 금지, 세션 ID 노출 금지, (재)로그인 시 세션 ID 변경, 세션 종료 처리를 요구한다.\n\n### 세션 간 데이터 공유 금지\n\n다중 스레드 환경(Java 서블릿, 싱글톤 객체)에서는 클래스의 멤버 변수가 모든 사용자 요청에 공유된다. 여기에 사용자 정보를 저장하면 경쟁 조건으로 다른 사용자의 정보가 노출될 수 있다. 이 구현단계 약점의 이름은 **잘못된 세션에 의한 데이터 정보노출**(KISA 분류상 캡슐화 유형)이며, 멤버 변수 대신 지역 변수를 써서 막는다.\n\n### 세션 관리\n\n- 모든 페이지에서 로그아웃할 수 있게 하고, 로그아웃하면 세션을 완전히 제거한다(Java는 `session.invalidate()`).\n- 세션 타임아웃은 중요 기능이면 2~5분, 위험도가 낮으면 15~30분으로 설정한다. 브라우저 종료는 서버가 알 수 없으므로 일정 시간 쓰지 않은 세션은 강제로 삭제한다.\n- 중복 로그인을 허용하지 않는다면 새 로그인 때 이전 세션을 종료하거나 새 세션을 막는다.\n- 세션 ID가 든 쿠키에 **HttpOnly** 속성을 주어 자바스크립트로 읽지 못하게 해 XSS로 인한 탈취를 막는다.\n- 비밀번호를 바꾸면 현재 활성 세션을 삭제하고 다시 할당한다.\n\n### 세션 ID 관리\n\n- 생성: 안전한 서버에서 만들고, 최소 128비트 길이로 안전한 난수 알고리즘을 써서 예측할 수 없게 한다.\n- 사용: URL Rewrite 기능을 쓰면 세션 ID가 URL에 노출되므로 쓰지 않는다.\n- 폐기: 로그인에 성공하면 로그인 전에 받은 세션 ID를 버리고 새로 발급해 **세션 고정(Session Fixation) 공격**을 막는다. 오래 접속해 있으면 주기적으로 재할당한다.\n\n규칙적인 패턴의 세션 ID를 발급하거나 타임아웃을 너무 길게 두는 **불충분한 세션 관리**는 사용자 권한 도용으로 이어진다.\n\n> 암기: 에러는 \"숨기고(정보노출), 잡고(대응 부재), 구체적으로(부적절한 예외)\". 세션 ID는 128비트 이상 난수, URL 노출 금지, 로그인하면 새로 발급, 로그아웃하면 파기.",
   "keyPoints": [
    "오류 메시지 정보노출은 예외 이름·스택 트레이스 등 내부 정보를 사용자에게 보여 주는 약점이다.",
    "오류 상황 대응 부재는 예외를 잡고도 아무 조치를 하지 않는 등 오류에 대응하지 않는 약점이다.",
    "부적절한 예외 처리는 함수 결과값을 검사하지 않거나 광범위한 예외로 뭉뚱그려 처리하는 약점이다.",
    "세션 ID는 최소 128비트의 안전한 난수로 만들고 URL에 노출하지 않으며, 로그인 성공 시 새로 발급해 세션 고정 공격을 막는다.",
    "로그아웃 시 세션을 완전히 제거하고, 세션 쿠키에 HttpOnly를 설정하며, 일정 시간 미사용 세션은 삭제한다.",
    "멀티스레드 환경에서 멤버 변수에 사용자 정보를 두면 잘못된 세션에 의한 데이터 정보노출이 생긴다."
   ],
   "sources": [
    {
     "title": "KISA·행정안전부 - 소프트웨어 개발보안 가이드(2021.12) 제3장 4절, 제4장 제4절",
     "url": "https://www.kisa.or.kr/2060204/form?postSeq=5"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "gw4-u01-c01-q1",
   "conceptId": "gw4-u01-c01",
   "type": "mc",
   "stem": "수신한 신호를 들어온 포트를 제외한 모든 포트로 그대로 반복 전송하며, 연결된 장치 전체가 하나의 충돌 영역을 공유하는 1계층 장비는?",
   "choices": [
    "L2 스위치",
    "허브",
    "라우터",
    "게이트웨이"
   ],
   "answer": 1,
   "explanation": "허브는 물리 계층에서 신호를 모든 포트로 반복할 뿐 주소를 보지 않으므로, 연결된 장치 전체가 하나의 충돌 영역을 공유한다. L2 스위치는 MAC 주소를 보고 목적지 포트로만 보내 포트별로 충돌 영역을 나누고, 라우터는 IP 주소로 경로를 정한다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c01-q2",
   "conceptId": "gw4-u01-c01",
   "type": "mc",
   "stem": "웹 서버 여러 대 앞에 두고, IP 주소뿐 아니라 TCP/UDP 포트 번호까지 확인하여 요청을 서버들에 나누어 보내는 부하 분산 장비로 가장 적절한 것은?",
   "choices": [
    "허브",
    "L2 스위치",
    "L3 스위치",
    "L4 스위치"
   ],
   "answer": 3,
   "explanation": "L4 스위치는 전송 계층의 TCP/UDP 포트 번호까지 보고 트래픽을 분류하므로 서버 부하 분산에 쓰인다. L2 스위치는 MAC 주소, L3 스위치는 IP 주소까지만 보고 전달하며, 허브는 주소를 보지 않고 반복만 한다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c01-q3",
   "conceptId": "gw4-u01-c01",
   "type": "mc",
   "stem": "노드 6개를 완전 망형(Mesh) 토폴로지로 연결할 때 필요한 회선 수와 노드 하나당 필요한 포트 수로 옳은 것은?",
   "choices": [
    "회선 15개, 노드당 포트 5개",
    "회선 30개, 노드당 포트 5개",
    "회선 15개, 노드당 포트 6개",
    "회선 36개, 노드당 포트 6개"
   ],
   "answer": 0,
   "explanation": "완전 망형의 회선 수는 n(n-1)/2 이므로 6×5/2 = 15개이고, 각 노드는 자신을 뺀 나머지 노드와 연결되므로 포트가 n-1 = 5개 필요하다. 30은 n(n-1)을 2로 나누지 않은 값이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c01-q4",
   "conceptId": "gw4-u01-c01",
   "type": "mc",
   "stem": "CSMA/CD와 CSMA/CA에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "CSMA/CD는 IEEE 802.3 유선 이더넷에서 사용하는 방식이다.",
    "CSMA/CD는 충돌을 감지하면 잼 신호를 보내고 임의 시간 대기한 뒤 재전송한다.",
    "CSMA/CA는 무선 LAN에서 사용하며, RTS/CTS로 매체 사용을 미리 예약할 수 있다.",
    "CSMA/CA는 송신 중에 충돌을 감지하면 즉시 전송을 멈추는 충돌 감지 방식이다."
   ],
   "answer": 3,
   "explanation": "CSMA/CA는 충돌 '회피' 방식이다. 무선 장치는 송신 중에 다른 신호를 듣기 어렵기 때문에, 전송 전에 임의 시간 대기하고 ACK로 성공을 확인하며 필요하면 RTS/CTS로 예약한다. 송신 중 충돌을 감지해 멈추는 것은 유선 이더넷의 CSMA/CD다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c01-q5",
   "conceptId": "gw4-u01-c01",
   "type": "mc",
   "stem": "모든 단말이 중앙의 스위치에 1:1로 연결되어 단말 추가가 쉽지만, 중앙 장비가 고장 나면 전체 통신이 멈추는 토폴로지는?",
   "choices": [
    "버스형",
    "링형",
    "성형",
    "망형"
   ],
   "answer": 2,
   "explanation": "성형(Star)은 중앙 장비에 모든 단말이 연결되므로 단말 추가·관리가 쉽지만 중앙 장비가 단일 장애점이 된다. 버스형은 하나의 공유 케이블, 링형은 이웃끼리 원형 연결, 망형은 노드끼리 직접 연결하는 구조다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c02-q1",
   "conceptId": "gw4-u01-c02",
   "type": "mc",
   "stem": "SDN, NFV, SDDC에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "SDN은 제어 평면과 데이터 평면을 분리하고 중앙 컨트롤러가 소프트웨어로 네트워크를 제어한다.",
    "NFV는 방화벽·부하 분산기 같은 네트워크 기능을 범용 서버에서 소프트웨어로 실행한다.",
    "SDDC는 컴퓨팅·스토리지·네트워크 자원을 모두 가상화해 소프트웨어로 관리하는 데이터센터다.",
    "NFV는 SDN 컨트롤러가 없으면 동작할 수 없으므로 반드시 SDN과 함께 구축해야 한다."
   ],
   "answer": 3,
   "explanation": "NFV와 SDN은 서로 보완하는 기술이지만 독립적이어서, NFV는 SDN 없이도 구축할 수 있다. 나머지 설명은 SDN(제어·전달 분리), NFV(네트워크 기능의 소프트웨어화), SDDC(데이터센터 전체 자원의 가상화)의 정의에 맞는다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c02-q2",
   "conceptId": "gw4-u01-c02",
   "type": "mc",
   "stem": "다음 설명에 해당하는 프로토콜은?\n\n- IoT 기기를 위한 경량 메시지 프로토콜이다.\n- 클라이언트가 토픽에 메시지를 발행하면 브로커가 이를 구독한 클라이언트에게 전달한다.\n- 보통 TCP/IP 위에서 동작하며 저대역폭 환경을 고려해 설계되었다.",
   "choices": [
    "Zigbee",
    "MQTT",
    "NFC",
    "BLE"
   ],
   "answer": 1,
   "explanation": "브로커를 중심으로 한 발행/구독(publish/subscribe) 방식의 경량 메시지 프로토콜은 MQTT다. Zigbee, NFC, BLE는 메시지 교환 규칙이 아니라 근거리 무선 통신 기술이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c02-q3",
   "conceptId": "gw4-u01-c02",
   "type": "mc",
   "stem": "클래식 블루투스의 피코넷(Piconet)에서 마스터 1대가 동시에 연결할 수 있는 활성 슬레이브의 최대 수는?",
   "choices": [
    "3대",
    "15대",
    "7대",
    "255대"
   ],
   "answer": 2,
   "explanation": "피코넷은 마스터 1대와 활성 슬레이브 최대 7대로 구성되어, 동시에 활성 상태인 장치는 최대 8대다. 255는 활성이 아닌 대기(parked) 상태로 묶어 둘 수 있는 장치 수와 관련된 값으로, 활성 슬레이브 수가 아니다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c02-q4",
   "conceptId": "gw4-u01-c02",
   "type": "mc",
   "stem": "AP나 기지국 같은 고정 기반 시설 없이 이동하는 노드들이 스스로 네트워크를 구성하고, 각 노드가 다른 노드의 데이터를 중계하며, 군사 작전이나 재난 현장에서 쓰이는 네트워크는?",
   "choices": [
    "SDDC",
    "애드혹 네트워크",
    "네트워크 슬라이싱",
    "WSN"
   ],
   "answer": 1,
   "explanation": "기반 시설 없이 노드가 스스로 구성하고 서로 중계하는 분산형 무선 네트워크는 애드혹 네트워크다. WSN은 센서 노드가 환경 데이터를 수집해 기지국으로 보내는 네트워크이고, 네트워크 슬라이싱은 하나의 물리망을 가상망으로 나누는 기술이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c02-q5",
   "conceptId": "gw4-u01-c02",
   "type": "mc",
   "stem": "근거리 무선 통신 기술에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "Zigbee는 IEEE 802.15.4 기반의 저전력·저속 통신으로 메시 네트워크를 구성할 수 있다.",
    "NFC는 13.56MHz 대역을 쓰는 10cm 이내의 초근거리 통신이다.",
    "BLE는 블루투스 4.0에 포함된 저전력 블루투스로 비콘·웨어러블에 쓰인다.",
    "UWB는 좁은 주파수 대역에 높은 출력을 집중해 수 km 거리까지 전송하는 기술이다."
   ],
   "answer": 3,
   "explanation": "UWB(초광대역)는 500MHz 이상의 매우 넓은 대역에 아주 낮은 전력의 짧은 펄스를 보내는 근거리 기술로, 정밀 위치 측정에 강하다. 좁은 대역에 높은 출력을 집중한다는 설명은 UWB의 특징과 정반대다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c02-q6",
   "conceptId": "gw4-u01-c02",
   "type": "mc",
   "stem": "5G에서 하나의 물리적 네트워크 인프라 위에 서비스별 요구사항(초고속, 초저지연, 대규모 연결 등)에 맞춘 독립된 가상 네트워크를 여러 개 만들어 운용하는 기술은?",
   "choices": [
    "네트워크 슬라이싱",
    "메시 네트워크",
    "피코넷",
    "M2M"
   ],
   "answer": 0,
   "explanation": "물리 네트워크를 서비스별 독립 논리 네트워크(슬라이스)로 나누는 기술은 네트워크 슬라이싱이며, SDN·NFV로 구현된다. 메시 네트워크는 노드를 그물처럼 연결해 중계하는 구성 방식이고, 피코넷은 블루투스 소규모 네트워크다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c03-q1",
   "conceptId": "gw4-u01-c03",
   "type": "mc",
   "stem": "공장 설비를 가상 공간에 똑같이 구현하고 설비의 센서 데이터로 실시간 동기화하여, 실제 설비를 멈추지 않고 고장을 예측하고 운전 조건을 시뮬레이션하는 기술은?",
   "choices": [
    "매시업",
    "디지털 트윈",
    "증강현실",
    "블록체인"
   ],
   "answer": 1,
   "explanation": "실물을 가상 공간에 복제하고 실제 데이터로 계속 동기화하여 모니터링·시뮬레이션·예측에 쓰는 기술은 디지털 트윈이다. 증강현실은 실제 화면 위에 가상 정보를 겹쳐 보여 주는 기술이고, 매시업은 여러 API를 조합한 웹 서비스다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c03-q2",
   "conceptId": "gw4-u01-c03",
   "type": "mc",
   "stem": "지도 서비스의 공개 API와 다른 사이트의 맛집 리뷰 데이터를 조합하여 새로운 웹 서비스를 만드는 것처럼, 둘 이상의 출처에서 가져온 콘텐츠와 기능을 결합하는 웹 애플리케이션을 무엇이라 하는가?",
   "choices": [
    "매시업(Mashup)",
    "그레이웨어(Grayware)",
    "디지털 트윈(Digital Twin)",
    "스마트 계약(Smart Contract)"
   ],
   "answer": 0,
   "explanation": "여러 출처의 콘텐츠·API를 조합해 하나의 새로운 서비스를 만드는 것을 매시업이라 한다. 스마트 계약은 블록체인에서 조건 충족 시 자동 실행되는 계약이고, 그레이웨어는 원치 않는 동작을 하는 프로그램이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c03-q3",
   "conceptId": "gw4-u01-c03",
   "type": "mc",
   "stem": "블록체인에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "각 블록에는 이전 블록의 해시값이 들어 있어 과거 기록을 바꾸려면 이후 블록을 모두 바꿔야 한다.",
    "작업 증명(PoW)이나 지분 증명(PoS) 같은 합의 방식으로 새 블록을 승인한다.",
    "중앙 서버 한 곳만 원장을 보관하고 나머지 참여자는 그 서버에 조회만 요청한다.",
    "프라이빗 블록체인은 허가받은 참여자만 참여할 수 있다."
   ],
   "answer": 2,
   "explanation": "블록체인은 중앙 서버 없이 P2P 네트워크의 각 노드가 원장 사본을 나누어 가지는 분산 원장이다. 해시로 블록을 연결해 위변조를 어렵게 하고, 합의 방식으로 블록을 승인하며, 프라이빗 블록체인은 허가형이라는 나머지 설명은 블록체인의 특징에 맞는다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c03-q4",
   "conceptId": "gw4-u01-c03",
   "type": "mc",
   "stem": "정답(레이블)이 없는 고객 구매 데이터에서 구매 성향이 비슷한 고객끼리 자동으로 묶는 군집화에 해당하는 머신러닝 학습 방식은?",
   "choices": [
    "지도 학습",
    "강화 학습",
    "비지도 학습",
    "전이 학습"
   ],
   "answer": 2,
   "explanation": "레이블이 없는 데이터에서 구조를 찾아 비슷한 것끼리 묶는 군집화는 비지도 학습이다. 지도 학습은 정답이 붙은 데이터로 분류·회귀를 학습하고, 강화 학습은 환경에서 받는 보상을 최대화하도록 행동을 학습한다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c03-q5",
   "conceptId": "gw4-u01-c03",
   "type": "mc",
   "stem": "다음 설명에 해당하는 소프트웨어 아키텍처는?\n\n- 하나의 애플리케이션을 작고 느슨하게 결합된 여러 서비스로 나눈다.\n- 각 서비스를 독립적으로 개발·배포하고, 부하가 큰 서비스만 따로 확장할 수 있다.\n- 서비스끼리는 HTTP/REST 같은 가벼운 방식으로 통신한다.",
   "choices": [
    "모놀리식 아키텍처",
    "매시업",
    "디지털 트윈",
    "마이크로서비스 아키텍처"
   ],
   "answer": 3,
   "explanation": "애플리케이션을 독립 배포·확장 가능한 작은 서비스로 나누고 가벼운 프로토콜로 통신하는 구조는 마이크로서비스 아키텍처다. 모놀리식 구조는 모든 기능이 하나로 묶여 있어 일부 기능만 따로 확장할 수 없다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c03-q6",
   "conceptId": "gw4-u01-c03",
   "type": "mc",
   "stem": "바이러스나 트로이 목마처럼 악성코드로 분류되지는 않지만, 사용자가 원치 않는 광고를 띄우거나 사용자 정보를 수집하는 등 성가시거나 위험할 수 있는 동작을 하는 프로그램을 통틀어 이르는 말은?",
   "choices": [
    "그레이웨어",
    "SaaS",
    "SOA",
    "매시업"
   ],
   "answer": 0,
   "explanation": "악성코드와 정상 프로그램 사이의 회색지대에 있는 프로그램을 그레이웨어라 하며, 애드웨어와 트랙웨어가 대표적이다. SaaS는 소프트웨어를 인터넷으로 빌려 쓰는 방식이고, SOA는 서비스 조합으로 시스템을 만드는 아키텍처다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c04-q1",
   "conceptId": "gw4-u01-c04",
   "type": "mc",
   "stem": "쇼핑몰 서버가 대량의 트래픽 공격을 받아 정상 고객이 몇 시간 동안 접속하지 못했다. 이 사고로 직접 침해된 보안 요소는?",
   "choices": [
    "기밀성",
    "무결성",
    "가용성",
    "부인 방지"
   ],
   "answer": 2,
   "explanation": "가용성은 인가된 사용자가 필요할 때 정보와 서비스를 사용할 수 있어야 한다는 요소이므로, 서비스 거부로 접속이 불가능해진 상황은 가용성 침해다. 정보가 노출된 것이 아니므로 기밀성, 정보가 바뀐 것이 아니므로 무결성 침해로 보기 어렵다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c04-q2",
   "conceptId": "gw4-u01-c04",
   "type": "mc",
   "stem": "인터넷 뱅킹 이체 요청이 전송되는 도중 공격자가 받는 사람의 계좌번호를 다른 번호로 바꾸어 서버에 전달하였다. 이때 침해된 보안 요소로 가장 적절한 것은?",
   "choices": [
    "무결성",
    "기밀성",
    "가용성",
    "인증"
   ],
   "answer": 0,
   "explanation": "인가되지 않은 방법으로 정보가 수정된 것이므로 무결성이 침해되었다. 기밀성은 정보가 허가 없이 노출되는 문제이고, 가용성은 서비스를 쓸 수 없게 되는 문제다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c04-q3",
   "conceptId": "gw4-u01-c04",
   "type": "mc",
   "stem": "보안 관리 용어 중 '위협이 이용할 수 있는 정보시스템, 보안 절차, 내부 통제 또는 구현상의 약점'을 뜻하는 것은?",
   "choices": [
    "자산",
    "위협",
    "위험",
    "취약점"
   ],
   "answer": 3,
   "explanation": "위협이 이용할 수 있는 약점은 취약점이다. 위협은 자산에 피해를 줄 수 있는 사건·행위, 위험은 위협이 취약점을 이용해 피해를 일으킬 가능성과 그 영향, 자산은 보호해야 할 가치 있는 대상이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c04-q4",
   "conceptId": "gw4-u01-c04",
   "type": "mc",
   "stem": "국내 SW개발보안 체계에서 SW개발보안 가이드를 개발하고, SW개발보안 교육과정과 자격제도를 운영하며, 개발보안 정책·기술을 지원하는 기관은?",
   "choices": [
    "행정안전부",
    "한국인터넷진흥원(KISA)",
    "발주기관",
    "감리법인"
   ],
   "answer": 1,
   "explanation": "가이드 개발, 교육과정·자격제도 운영, 정책·기술 지원은 한국인터넷진흥원의 역할이다. 행정안전부는 법·제도 개선과 가이드 배포, 진단원 자격 부여를 맡고, 감리법인은 보안약점 제거 여부를 진단하며, 발주기관은 제안요청서에 개발보안 적용을 명시하고 준수 여부를 점검한다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c04-q5",
   "conceptId": "gw4-u01-c04",
   "type": "mc",
   "stem": "SW개발보안에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "좁은 의미로는 구현 단계에서 소스코드의 보안약점을 없애는 시큐어코딩을 뜻한다.",
    "넓은 의미로는 분석·설계·구현·테스트 등 개발 생명주기 각 단계의 보안 활동을 모두 포함한다.",
    "보안약점은 SW의 결함·오류 등으로 공격을 유발할 가능성이 있는 잠재적인 보안 취약점이다.",
    "방화벽 같은 보안 장비를 갖추면 응용 프로그램 취약점을 노린 공격도 완벽히 막을 수 있으므로 개발 단계 보안은 선택 사항이다."
   ],
   "answer": 3,
   "explanation": "보안 장비만으로는 응용 프로그램 자체의 취약점을 노리는 공격을 완벽히 막을 수 없기 때문에, 개발 단계에서 보안약점을 미리 제거하는 SW개발보안이 필요하다. 나머지는 SW개발보안의 넓은 의미·좁은 의미와 보안약점의 정의에 맞는다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c05-q1",
   "conceptId": "gw4-u01-c05",
   "type": "mc",
   "stem": "NIST의 클라우드 서비스 모델 중, 사용자가 처리·스토리지·네트워크 등 기본 컴퓨팅 자원을 할당받아 운영체제와 애플리케이션을 직접 설치·제어하고, 하부 물리 인프라는 제공자가 관리하는 모델은?",
   "choices": [
    "PaaS",
    "SaaS",
    "IaaS",
    "하이브리드 클라우드"
   ],
   "answer": 2,
   "explanation": "운영체제부터 사용자가 제어하는 모델은 IaaS다. PaaS는 사용자가 배포한 애플리케이션과 실행 환경 설정만 제어하고 운영체제는 제어하지 않으며, SaaS는 완성된 애플리케이션을 사용만 한다. 하이브리드 클라우드는 서비스 모델이 아니라 배포 모델이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c05-q2",
   "conceptId": "gw4-u01-c05",
   "type": "mc",
   "stem": "평소에는 회사 전용 사설 클라우드에서 서비스를 운영하다가, 이벤트 기간에 접속이 몰리면 초과 부하를 공용 클라우드로 넘겨 처리하도록 두 클라우드를 묶어 쓰는 배포 모델은?",
   "choices": [
    "공용 클라우드",
    "커뮤니티 클라우드",
    "사설 클라우드",
    "하이브리드 클라우드"
   ],
   "answer": 3,
   "explanation": "둘 이상의 서로 다른 클라우드(사설·커뮤니티·공용)를 묶어 데이터와 애플리케이션을 옮길 수 있게 한 것이 하이브리드 클라우드이고, 부하를 다른 클라우드로 넘기는 것을 클라우드 버스팅이라 한다. 커뮤니티 클라우드는 관심사가 같은 특정 집단이 함께 쓰는 클라우드다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c05-q3",
   "conceptId": "gw4-u01-c05",
   "type": "mc",
   "stem": "컨테이너와 가상 머신(VM)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "컨테이너는 호스트 운영체제의 커널을 공유하므로 VM보다 가볍고 빨리 시작된다.",
    "컨테이너는 각자 독립된 게스트 운영체제 커널을 부팅하므로 VM보다 무겁지만 격리가 더 강하다.",
    "도커에서 이미지는 읽기 전용 실행 패키지이고, 컨테이너는 이미지를 실행한 인스턴스다.",
    "쿠버네티스는 컨테이너화된 워크로드의 배포·확장·관리를 자동화하는 오픈소스 플랫폼이다."
   ],
   "answer": 1,
   "explanation": "각자 운영체제(커널)를 통째로 부팅하는 것은 VM이다. 컨테이너는 호스트 커널을 공유해 가볍고 빠른 대신, 하드웨어 수준에서 분리되는 VM보다 격리가 약하다. 도커 이미지·컨테이너와 쿠버네티스에 대한 설명은 옳다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c05-q4",
   "conceptId": "gw4-u01-c05",
   "type": "mc",
   "stem": "별도의 호스트 운영체제 없이 물리 하드웨어 위에서 직접 동작하며 여러 게스트 운영체제를 관리하는 하이퍼바이저 유형은?",
   "choices": [
    "Type 1(베어메탈) 하이퍼바이저",
    "Type 2(호스티드) 하이퍼바이저",
    "컨테이너 엔진",
    "컨테이너 오케스트레이터"
   ],
   "answer": 0,
   "explanation": "하드웨어 위에서 직접 동작하는 것은 Type 1(네이티브, 베어메탈) 하이퍼바이저다. Type 2는 일반 운영체제 위에서 하나의 프로그램처럼 동작한다. 컨테이너 엔진과 오케스트레이터는 VM이 아니라 컨테이너를 실행·관리한다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c05-q5",
   "conceptId": "gw4-u01-c05",
   "type": "mc",
   "stem": "자율주행차가 수집한 센서 데이터를 먼 중앙 데이터센터로 보내지 않고 차량이나 가까운 기지국에서 바로 처리하여 응답 지연과 네트워크 대역폭 사용을 줄이는 컴퓨팅 방식은?",
   "choices": [
    "그리드 컴퓨팅",
    "양자 컴퓨팅",
    "엣지 컴퓨팅",
    "SaaS"
   ],
   "answer": 2,
   "explanation": "데이터가 생성되는 곳 가까이(네트워크 가장자리)에서 연산해 지연과 대역폭을 줄이는 방식은 엣지 컴퓨팅이다. 그리드 컴퓨팅은 분산된 컴퓨터를 묶어 대규모 계산을 하는 방식이고, 양자 컴퓨팅은 큐비트를 이용한 계산 방식이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c05-q6",
   "conceptId": "gw4-u01-c05",
   "type": "mc",
   "stem": "지리적으로 흩어져 있고 서로 다른 기관에 속한 이기종 컴퓨터들을 네트워크로 느슨하게 연결하여, 하나의 가상 슈퍼컴퓨터처럼 대규모 계산을 나누어 처리하는 방식은?",
   "choices": [
    "엣지 컴퓨팅",
    "그리드 컴퓨팅",
    "컨테이너 오케스트레이션",
    "자원 풀링"
   ],
   "answer": 1,
   "explanation": "분산된 이기종 컴퓨터를 느슨하게 묶어 가상 슈퍼컴퓨터처럼 쓰는 것은 그리드 컴퓨팅이다. 엣지 컴퓨팅은 데이터 발생지 근처에서 처리하는 방식이고, 자원 풀링은 클라우드 제공자의 자원을 여러 사용자가 함께 쓰는 특징이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c06-q1",
   "conceptId": "gw4-u01-c06",
   "type": "mc",
   "stem": "블록 단위로 데이터를 여러 디스크에 나누어 저장하고 패리티 정보를 모든 디스크에 분산 저장하여, 최소 3개의 디스크로 구성하며 디스크 1개의 고장까지 복구할 수 있는 RAID 레벨은?",
   "choices": [
    "RAID 0",
    "RAID 1",
    "RAID 4",
    "RAID 5"
   ],
   "answer": 3,
   "explanation": "블록 스트라이핑에 패리티를 분산 저장하는 방식은 RAID 5다. RAID 4도 블록 스트라이핑과 패리티를 쓰지만 패리티를 전용 디스크 하나에 모아 병목이 생긴다. RAID 0은 중복이 없고, RAID 1은 미러링이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c06-q2",
   "conceptId": "gw4-u01-c06",
   "type": "mc",
   "stem": "용량이 1TB인 디스크 6개로 RAID 6을 구성하였을 때 데이터 저장에 사용할 수 있는 용량은?",
   "choices": [
    "3TB",
    "4TB",
    "5TB",
    "6TB"
   ],
   "answer": 1,
   "explanation": "RAID 6은 이중 패리티를 쓰므로 디스크 2개 분량이 패리티에 쓰여 사용 가능 용량은 (n-2)×디스크 용량 = (6-2)×1TB = 4TB다. 5TB는 패리티가 하나인 RAID 5, 6TB는 중복이 없는 RAID 0의 용량이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c06-q3",
   "conceptId": "gw4-u01-c06",
   "type": "mc",
   "stem": "파이버 채널 같은 전용 저장 네트워크로 서버들에 블록 단위 스토리지를 제공하여, 서버 입장에서는 로컬 디스크처럼 보이고 파일 시스템은 서버 쪽에서 관리하는 스토리지 방식은?",
   "choices": [
    "DAS",
    "NAS",
    "SAN",
    "RAID 0"
   ],
   "answer": 2,
   "explanation": "전용 네트워크로 블록 단위 접근을 제공하는 것은 SAN이다. NAS는 일반 LAN으로 파일 단위 공유를 제공하는 파일 서버이고, DAS는 네트워크 없이 서버에 직접 연결한 저장장치다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c06-q4",
   "conceptId": "gw4-u01-c06",
   "type": "mc",
   "stem": "주체가 객체에 접근할 때마다 그 접근이 허가되었는지 확인하는 추상적인 개념으로, 우회할 수 없고 변조되지 않으며 검증 가능해야 한다는 요건을 갖는 것은?",
   "choices": [
    "TCB",
    "참조 모니터",
    "보안 커널",
    "신뢰 경로"
   ],
   "answer": 1,
   "explanation": "모든 접근을 검사하는 추상 개념은 참조 모니터다. 보안 커널은 참조 모니터를 실제로 구현한 것이고, TCB는 보안 커널을 포함해 보안 정책 시행을 책임지는 보호 메커니즘 전체다. 신뢰 경로는 사용자와 TCB 사이의 위조되지 않은 통신 경로다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c06-q5",
   "conceptId": "gw4-u01-c06",
   "type": "mc",
   "stem": "고가용성(HA) 구성 중, 두 서버가 평소 각자의 고유 업무를 수행하다가 한 서버에 장애가 발생하면 다른 서버가 장애 서버의 업무까지 넘겨받아 함께 수행하는 방식은?",
   "choices": [
    "Mutual Takeover",
    "Hot Standby",
    "Concurrent Access",
    "RAID 1"
   ],
   "answer": 0,
   "explanation": "각자 업무를 하다가 장애 시 상대 업무까지 인수하는 방식은 Mutual Takeover(상호 인수)다. Hot Standby는 백업 시스템이 평상시 대기만 하고, Concurrent Access는 모든 시스템이 활성 상태로 업무를 나눠 처리해 페일오버 없이 계속 동작한다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c06-q6",
   "conceptId": "gw4-u01-c06",
   "type": "mc",
   "stem": "Secure OS(보안 운영체제)가 제공하는 보안 기능으로 거리가 먼 것은?",
   "choices": [
    "블록 스트라이핑을 통한 디스크 입출력 성능 향상",
    "식별 및 인증",
    "강제적 접근통제(MAC)",
    "객체 재사용 보호"
   ],
   "answer": 0,
   "explanation": "블록 스트라이핑은 RAID에서 성능을 높이는 저장 기술이며 보안 기능이 아니다. 식별 및 인증, 강제적 접근통제, 이전 사용자의 잔여 정보 노출을 막는 객체 재사용 보호는 Secure OS의 대표 보안 기능이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c07-q1",
   "conceptId": "gw4-u01-c07",
   "type": "mc",
   "stem": "하둡 분산 파일 시스템(HDFS)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "네임노드가 실제 데이터 블록을 직접 저장하고, 데이터노드는 파일 이름과 위치 같은 메타데이터만 관리한다.",
    "파일을 블록 단위로 나누어 저장하며 기본 블록 크기는 128MB다.",
    "장애에 대비해 블록을 여러 데이터노드에 복제하며 기본 복제 수는 3이다.",
    "한 번 쓰고 여러 번 읽는(write-once-read-many) 사용 방식을 전제로 설계되었다."
   ],
   "answer": 0,
   "explanation": "역할이 반대로 쓰였다. HDFS에서는 네임노드가 파일 시스템의 네임스페이스와 메타데이터를 관리하고, 데이터노드가 실제 데이터 블록을 저장한다. 기본 블록 128MB, 기본 복제 수 3, write-once-read-many 전제는 옳다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c07-q2",
   "conceptId": "gw4-u01-c07",
   "type": "mc",
   "stem": "하둡에서 입력 데이터를 독립된 조각으로 나누어 여러 작업이 병렬로 (키, 값) 쌍을 만들고, 이를 정렬하여 같은 키끼리 모아 집계하는 분산 처리 프로그래밍 모델은?",
   "choices": [
    "HDFS",
    "스쿱(Sqoop)",
    "맵리듀스(MapReduce)",
    "타조(Tajo)"
   ],
   "answer": 2,
   "explanation": "Map 단계에서 (키, 값) 쌍을 병렬로 만들고 Reduce 단계에서 같은 키끼리 집계하는 모델은 맵리듀스다. HDFS는 분산 파일 시스템, 스쿱은 하둡과 관계형 DB 간 데이터 전송 도구, 타조는 하둡 위에서 SQL로 질의하는 데이터 웨어하우스 시스템이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c07-q3",
   "conceptId": "gw4-u01-c07",
   "type": "mc",
   "stem": "연도·분기·월 계층을 가진 시간 차원의 매출 큐브에서, 연도별 합계를 보다가 특정 연도의 분기별, 다시 월별 매출로 내려가며 자세히 보는 OLAP 연산은?",
   "choices": [
    "롤업(Roll-up)",
    "드릴다운(Drill-down)",
    "슬라이스(Slice)",
    "피벗(Pivot)"
   ],
   "answer": 1,
   "explanation": "요약 수준에서 상세 수준으로 내려가는 연산은 드릴다운이다. 롤업은 반대로 월 → 분기 → 연도처럼 요약해 올라가는 연산이고, 슬라이스는 한 차원의 값을 고정해 단면을 보는 연산, 피벗은 축의 차원을 바꾸는 연산이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c07-q4",
   "conceptId": "gw4-u01-c07",
   "type": "mc",
   "stem": "데이터 웨어하우스의 특징으로 옳지 않은 것은?",
   "choices": [
    "고객·상품처럼 업무 처리 단위가 아닌 주제를 중심으로 데이터를 구성한다.",
    "여러 운영 시스템의 데이터를 이름·코드·단위가 일관되도록 통합한다.",
    "오랜 기간의 이력 데이터를 시간 정보와 함께 보관한다.",
    "운영 시스템처럼 데이터를 수시로 갱신·삭제하는 휘발성 데이터를 저장한다."
   ],
   "answer": 3,
   "explanation": "데이터 웨어하우스는 비휘발성을 가져, 한 번 적재된 데이터는 읽기 전용으로 쓰고 수시로 갱신·삭제하지 않는다. 주제 지향성, 통합성, 시계열성은 데이터 웨어하우스의 특징에 맞는다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c07-q5",
   "conceptId": "gw4-u01-c07",
   "type": "mc",
   "stem": "소셜 네트워크 서비스의 '친구의 친구' 관계처럼 데이터 사이의 연결 관계가 중요한 데이터를 노드와 간선으로 저장하는 데 가장 적합한 NoSQL 유형은?",
   "choices": [
    "키-값 저장소",
    "문서 저장소",
    "와이드 컬럼 저장소",
    "그래프 데이터베이스"
   ],
   "answer": 3,
   "explanation": "노드와 관계(간선)로 데이터를 저장하는 그래프 데이터베이스(예: Neo4j)가 관계 탐색에 가장 적합하다. 키-값 저장소는 키 하나에 값 하나, 문서 저장소는 JSON 같은 문서 단위, 와이드 컬럼 저장소는 컬럼 패밀리 단위로 저장한다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c07-q6",
   "conceptId": "gw4-u01-c07",
   "type": "mc",
   "stem": "대형마트의 판매 데이터를 분석하여 '빵을 산 고객은 우유도 함께 사는 경향이 있다'처럼 함께 발생하는 항목 사이의 관계를 찾아내는 데이터 마이닝 기법은?",
   "choices": [
    "분류",
    "군집화",
    "연관 규칙",
    "이상 탐지"
   ],
   "answer": 2,
   "explanation": "함께 일어나는 항목 사이의 관계를 찾는 것은 연관 규칙 분석이며, 장바구니 분석이라고도 한다. 분류는 알려진 기준으로 새 데이터를 나누는 것, 군집화는 기준 없이 비슷한 것끼리 묶는 것, 이상 탐지는 비정상 데이터를 찾는 것이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c08-q1",
   "conceptId": "gw4-u01-c08",
   "type": "mc",
   "stem": "DBMS의 필수 기능 중 무결성 유지, 보안·권한 검사, 병행 수행 제어, 장애 회복을 통해 데이터의 정확성과 안전성을 유지하는 기능은?",
   "choices": [
    "정의 기능",
    "제어 기능",
    "조작 기능",
    "저장 기능"
   ],
   "answer": 1,
   "explanation": "데이터의 정확성과 안전성을 지키는 무결성·보안·병행 제어·회복은 제어 기능이며 DCL과 대응한다. 정의 기능은 스키마와 제약 조건을 명세하고(DDL), 조작 기능은 데이터의 검색·삽입·수정·삭제를 한다(DML).",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c08-q2",
   "conceptId": "gw4-u01-c08",
   "type": "mc",
   "stem": "데이터베이스 관리자(DBA)의 역할로 가장 거리가 먼 것은?",
   "choices": [
    "현업 사용자를 대신해 매일 발생하는 업무 거래 데이터를 직접 입력하는 일",
    "백업과 회복 정책·절차를 수립하고 장애 시 데이터베이스를 복구하는 일",
    "사용자와 역할을 만들고 권한을 부여·회수하는 일",
    "데이터베이스 성능을 모니터링하고 튜닝하는 일"
   ],
   "answer": 0,
   "explanation": "업무 거래 데이터를 입력하는 것은 현업 사용자나 응용 프로그램의 일이지 DBA의 관리 업무가 아니다. 백업·회복, 사용자·권한 관리, 성능 모니터링·튜닝은 DBA의 대표 역할이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u01-c08-q3",
   "conceptId": "gw4-u01-c08",
   "type": "mc",
   "stem": "공공기관 데이터베이스 표준화의 구성 요소에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "표준 단어는 업무에서 쓰는 최소 단위의 명사형 단어다.",
    "표준 도메인은 표준 용어의 값이 갖는 데이터 형식과 값의 범위를 정한 것이다.",
    "표준 용어는 표준 단어와 표준 도메인을 조합해 만들며 컬럼 이름으로 쓴다.",
    "표준 코드는 표준 용어를 구성하는 최소 단위 명사로, 컬럼의 데이터 타입과 길이를 정한다."
   ],
   "answer": 3,
   "explanation": "표준 코드는 성별·지역처럼 코드로 관리하는 값의 표준이다. 표준 용어를 구성하는 최소 단위 명사는 표준 단어이고, 데이터 타입과 길이를 정하는 것은 표준 도메인이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u01-c08-q4",
   "conceptId": "gw4-u01-c08",
   "type": "mc",
   "stem": "DBMS의 필수 기능과 관련 SQL 명령의 연결로 옳지 않은 것은?",
   "choices": [
    "정의 기능 - CREATE",
    "조작 기능 - UPDATE",
    "정의 기능 - SELECT",
    "제어 기능 - GRANT"
   ],
   "answer": 2,
   "explanation": "SELECT는 데이터를 검색하는 조작 기능(DML)의 명령이다. CREATE는 정의 기능(DDL), UPDATE는 조작 기능(DML), GRANT는 권한을 주는 제어 기능(DCL)의 명령이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c01-q1",
   "conceptId": "gw4-u02-c01",
   "type": "mc",
   "stem": "다음 설명에 해당하는 Secure SDLC 방법론은?\n\n- SDLC 초기 단계의 보안 강화를 목적으로 하는 정형화된 프로세스다.\n- 활동 중심·역할 기반의 프로세스로 구성된 집합체다.\n- 이미 운영 중인 시스템에 적용하기 좋다.",
   "choices": [
    "MS-SDL",
    "Seven Touchpoints",
    "CLASP",
    "BSIMM"
   ],
   "answer": 2,
   "explanation": "초기 단계 보안 강화, 활동 중심·역할 기반 프로세스, 운영 중인 시스템 적용은 CLASP의 특징이다. MS-SDL은 마이크로소프트의 단계별 방법론, Seven Touchpoints는 7개 보안 강화 활동 중심, BSIMM은 실제 기업 관찰 기반 성숙도 모델이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c01-q2",
   "conceptId": "gw4-u02-c01",
   "type": "mc",
   "stem": "실무적으로 검증된 개발보안 방법론으로, 소프트웨어 보안의 모범 사례를 SDLC에 통합하여 코드 정적 분석, 위험 분석, 침투 테스트 등 7개의 보안 강화 활동을 개발자가 집중적으로 관리하도록 하는 것은?",
   "choices": [
    "Seven Touchpoints",
    "CLASP",
    "OpenSAMM",
    "MS-SDL"
   ],
   "answer": 0,
   "explanation": "SDLC 단계와 연결된 7개의 보안 강화 활동을 중심으로 하는 방법론은 Seven Touchpoints다. CLASP는 활동 중심·역할 기반 프로세스, OpenSAMM은 개방형 성숙도 모델, MS-SDL은 마이크로소프트가 수립한 방법론이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c01-q3",
   "conceptId": "gw4-u02-c01",
   "type": "mc",
   "stem": "Secure SDLC의 단계별 보안 활동으로 옳지 않은 것은?",
   "choices": [
    "요구사항 분석 단계: 다루는 정보의 보안 등급과 법적 요구를 점검해 보안 요구사항을 식별한다.",
    "설계 단계: 위협 모델링으로 위협을 도출하고 이를 제거하도록 보안 통제 기준을 설계에 반영한다.",
    "구현 단계: 시큐어코딩 표준을 지키고 코드 리뷰나 소스코드 진단으로 보안약점을 제거한다.",
    "테스트 단계: 처음으로 위협 모델링을 수행해 보안 요구사항을 정의하고 설계를 확정한다."
   ],
   "answer": 3,
   "explanation": "위협 모델링과 보안 통제 기준 설정은 설계 단계의 활동이다. 테스트 단계에서는 설계 때 도출한 위협이 제거되었는지 동적 분석 도구와 모의 침투 테스트로 검증한다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c01-q4",
   "conceptId": "gw4-u02-c01",
   "type": "mc",
   "stem": "마이크로소프트가 자체 수립한 개발보안 방법론으로, 교육 → 계획·분석 → 설계 → 구현 → 시험·검증 → 배포·운영 → 대응 단계로 구성된 것은?",
   "choices": [
    "CLASP",
    "MS-SDL",
    "BSIMM",
    "Seven Touchpoints"
   ],
   "answer": 1,
   "explanation": "마이크로소프트의 SDL(Secure Development Lifecycle)은 교육 단계부터 대응 단계까지로 구성되며, 적용 후 취약점이 50% 이상 줄었다고 발표되었다. 나머지는 마이크로소프트가 만든 방법론이 아니다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c01-q5",
   "conceptId": "gw4-u02-c01",
   "type": "mc",
   "stem": "여러 실제 기업의 소프트웨어 보안 활동을 관찰·조사한 데이터를 바탕으로 만든 기술적(descriptive) 성숙도 모델로, 자기 조직의 보안 활동 수준을 다른 조직과 비교·측정하는 데 쓰는 것은?",
   "choices": [
    "OpenSAMM",
    "CLASP",
    "BSIMM",
    "MS-SDL"
   ],
   "answer": 2,
   "explanation": "실제 조직들의 활동을 관찰한 결과로 만든 기술적 모델은 BSIMM이며, 거버넌스·인텔리전스·SSDL 터치포인트·배포의 4개 도메인으로 구성된다. OpenSAMM(OWASP SAMM)은 조직이 보안 수준을 평가하고 개선하도록 돕는 개방형 성숙도 모델이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c02-q1",
   "conceptId": "gw4-u02-c02",
   "type": "mc",
   "stem": "다음 Java 코드에서 공격자가 gubun 값으로 a' or 'a'='a 를 입력하면 테이블의 모든 행이 조회된다. 이 보안약점을 막는 가장 적절한 방법은?",
   "code": "String gubun = request.getParameter(\"gubun\");\nString sql = \"SELECT * FROM board WHERE b_gubun = '\" + gubun + \"'\";\nStatement stmt = con.createStatement();\nResultSet rs = stmt.executeQuery(sql);",
   "choices": [
    "출력할 때 < > 같은 문자를 HTML 엔티티로 치환한다.",
    "PreparedStatement를 사용해 입력값을 쿼리 파라미터로 바인딩한다.",
    "요청 폼에 CSRF 토큰을 추가한다.",
    "업로드 파일의 확장자를 화이트리스트로 제한한다."
   ],
   "answer": 1,
   "explanation": "입력값을 문자열로 이어 붙여 SQL을 만들면 입력에 따라 쿼리 구조가 바뀌는 SQL 삽입이 생긴다. PreparedStatement로 입력값을 바인딩하면 입력이 값으로만 취급되어 구조가 바뀌지 않는다. HTML 인코딩은 XSS, CSRF 토큰은 CSRF, 확장자 화이트리스트는 파일 업로드 약점의 대책이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c02-q2",
   "conceptId": "gw4-u02-c02",
   "type": "mc",
   "stem": "공격자가 게시판 글에 악성 스크립트를 넣어 저장해 두었고, 이후 그 글을 열람한 다른 사용자들의 브라우저에서 스크립트가 실행되어 쿠키가 공격자에게 전송되었다. 이 공격 유형은?",
   "choices": [
    "Reflected XSS",
    "DOM 기반 XSS",
    "CSRF",
    "Stored XSS"
   ],
   "answer": 3,
   "explanation": "악성 스크립트를 게시판 등에 저장해 두고 열람할 때 실행되게 하는 것은 Stored XSS다. Reflected XSS는 악성 URL 파라미터가 응답에 반사되어 실행되고, DOM 기반 XSS는 서버를 거치지 않고 브라우저 DOM에서 실행된다. CSRF는 스크립트 실행이 아니라 위조 요청을 서버에 보내게 하는 공격이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c02-q3",
   "conceptId": "gw4-u02-c02",
   "type": "mc",
   "stem": "관리자가 로그인한 상태에서 공격자가 보낸 메일 속 이미지를 열자, 관리자도 모르게 '사용자 권한 변경' 요청이 관리자 권한으로 서버에 전송되어 처리되었다. 이 보안약점과 대책의 연결로 옳은 것은?",
   "choices": [
    "크로스사이트 요청 위조(CSRF) - 요청마다 예측 불가능한 토큰을 확인하고 중요 기능은 재인증한다.",
    "SQL 삽입 - PreparedStatement로 입력값을 바인딩한다.",
    "경로 조작 및 자원 삽입 - 파일명에서 ../ 문자를 제거한다.",
    "메모리 버퍼 오버플로 - 버퍼의 경계를 검사한다."
   ],
   "answer": 0,
   "explanation": "사용자가 인지하지 못한 채 사용자의 인증된 세션으로 공격자가 의도한 요청이 서버에 전달되는 것은 CSRF다. 정상 폼에서 온 요청인지 토큰으로 확인하고, 중요 기능에 재인증을 요구하며, GET 대신 POST를 쓰는 것이 대책이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c02-q4",
   "conceptId": "gw4-u02-c02",
   "type": "mc",
   "stem": "위험한 형식 파일 업로드 약점에 대한 대책으로 옳지 않은 것은?",
   "choices": [
    "허용할 확장자를 화이트리스트로 정해 그 외 파일은 업로드를 거부한다.",
    "저장할 때 파일명과 확장자를 외부에서 추측할 수 없는 문자열로 바꾼다.",
    "업로드한 파일은 사용자가 바로 열어 볼 수 있도록 원래 이름 그대로 웹 문서 루트 안에 저장한다.",
    "업로드된 파일의 실행 속성을 제거하고 크기와 개수를 제한한다."
   ],
   "answer": 2,
   "explanation": "업로드 파일을 원래 이름으로 웹 문서 루트 안에 두면 공격자가 jsp·php 같은 스크립트를 올린 뒤 URL로 직접 실행할 수 있다. 저장 경로는 웹 문서 루트 밖에 두어 웹으로 직접 접근하지 못하게 해야 한다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c02-q5",
   "conceptId": "gw4-u02-c02",
   "type": "mc",
   "stem": "파일 다운로드 기능에서 파일명 파라미터에 ../../../etc/passwd 와 같은 값을 넣어, 허용된 디렉터리 밖의 시스템 파일을 내려받을 수 있었다. 이 보안약점은?",
   "choices": [
    "운영체제 명령어 삽입",
    "경로 조작 및 자원 삽입",
    "크로스사이트 스크립트",
    "메모리 버퍼 오버플로"
   ],
   "answer": 1,
   "explanation": "외부 입력으로 파일 경로를 조작해 허가되지 않은 자원에 접근하는 것은 경로 조작 및 자원 삽입이며, ../ 를 이용한 경로 순회가 대표적이다. 운영체제 명령어 삽입은 입력값이 OS 명령어로 실행되는 약점이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c02-q6",
   "conceptId": "gw4-u02-c02",
   "type": "mc",
   "stem": "버퍼 오버플로 공격에 대한 대응 방법으로 옳지 않은 것은?",
   "choices": [
    "버퍼에 쓰기 전에 입력 길이가 버퍼 크기를 넘지 않는지 경계를 검사한다.",
    "버퍼와 복귀 주소 사이에 카나리 값을 두고 함수 복귀 직전에 변조 여부를 확인한다.",
    "ASLR로 스택·힙·라이브러리의 메모리 주소를 무작위로 배치한다.",
    "입력 길이를 검사하지 않는 gets() 함수를 사용하고, 입력 크기는 사용자가 지키도록 안내한다."
   ],
   "answer": 3,
   "explanation": "gets()는 입력 길이와 관계없이 연속된 메모리에 저장하므로 버퍼 오버플로를 일으키는 대표적인 취약 함수이며 사용하지 말아야 한다. 경계 검사, 스택 카나리, ASLR은 모두 버퍼 오버플로 대응 방법이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c03-q1",
   "conceptId": "gw4-u02-c03",
   "type": "mc",
   "stem": "다음 Java 코드에 존재하는 보안약점으로 가장 적절한 것은?",
   "code": "public class MemberDAO {\n  private static final String URL = \"jdbc:oracle:thin:@192.168.0.3:1521:ORCL\";\n  private static final String USER = \"SCOTT\";\n  private static final String PASS = \"SCOTT\";\n  public Connection getConn() throws Exception {\n    return DriverManager.getConnection(URL, USER, PASS);\n  }\n}",
   "choices": [
    "주석문 안에 포함된 시스템 주요정보",
    "하드코드된 중요정보",
    "적절하지 않은 난수 값 사용",
    "부적절한 인가"
   ],
   "answer": 1,
   "explanation": "DB 접속 비밀번호를 소스코드에 상수로 직접 작성했으므로 하드코드된 중요정보(하드코드된 비밀번호)에 해당한다. 소스가 유출되면 비밀번호도 노출되고 주기적으로 바꾸기도 어렵다. 주석문 약점은 주석에 정보를 남긴 경우이고, 이 코드에는 주석이 없다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c03-q2",
   "conceptId": "gw4-u02-c03",
   "type": "mc",
   "stem": "세션 ID와 비밀번호 재설정 토큰을 java.util.Random으로 생성하고 있어 공격자가 다음 값을 예측할 위험이 있다. 이 약점에 대한 대책으로 가장 적절한 것은?",
   "choices": [
    "Random 객체의 시드(seed)를 고정된 상수로 지정한다.",
    "Math.random()으로 바꾸어 생성한다.",
    "암호학적으로 안전한 java.security.SecureRandom으로 생성한다.",
    "생성된 값을 base64로 인코딩해 사용한다."
   ],
   "answer": 2,
   "explanation": "보안 결정에 쓰는 값은 예측이 거의 불가능한 java.security.SecureRandom으로 만들어야 한다. 시드를 고정하면 매번 같은 값이 나와 더 위험하고, Math.random()도 보안용으로 부적합하며, base64는 단순 인코딩이라 예측 가능성을 없애지 못한다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c03-q3",
   "conceptId": "gw4-u02-c03",
   "type": "mc",
   "stem": "회원 비밀번호를 SHA-256으로 해시해 저장하였지만, 공격자가 미리 계산해 둔 레인보우 테이블로 해시값에서 원래 비밀번호를 찾아낼 수 있었다. 이 보안약점의 이름은?",
   "choices": [
    "솔트 없이 일방향 해시 함수 사용",
    "충분하지 않은 키 길이 사용",
    "암호화되지 않은 중요정보",
    "무결성 검사 없는 코드 다운로드"
   ],
   "answer": 0,
   "explanation": "솔트 없이 해시하면 같은 비밀번호는 항상 같은 해시값이 되어 미리 계산한 레인보우 테이블로 원문을 찾을 수 있다. 비밀번호에 솔트를 덧붙여 해시하는 것이 대책이다. 키 길이 약점은 암호키가 짧은 경우를 말한다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c03-q4",
   "conceptId": "gw4-u02-c03",
   "type": "mc",
   "stem": "KISA 소프트웨어 개발보안 가이드의 암호 관련 보안약점 설명으로 옳지 않은 것은?",
   "choices": [
    "DES, RC4, MD5, SHA1은 취약하다고 알려진 알고리즘이므로 사용하지 않는다.",
    "직접 만든 비표준 암호 알고리즘보다 검증된 표준 알고리즘을 사용한다.",
    "RSA는 2,048비트 이상, 대칭키 알고리즘은 128비트 이상의 키를 사용한다.",
    "설정 파일의 비밀번호를 base64로 인코딩해 두면 암호화한 것과 같은 수준으로 보호된다."
   ],
   "answer": 3,
   "explanation": "base64는 누구나 되돌릴 수 있는 단순 인코딩이라 비밀번호를 보호하지 못하며, 가이드도 이를 취약한 방법의 예로 든다. 취약 알고리즘 사용 금지, 표준 알고리즘 사용, RSA 2,048비트·대칭키 128비트 이상 권고는 가이드 내용과 같다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c03-q5",
   "conceptId": "gw4-u02-c03",
   "type": "mc",
   "stem": "로그인 실패 횟수에 아무 제한이 없어, 공격자가 자동화 도구로 하나의 계정에 수만 개의 비밀번호를 계속 대입해 로그인에 성공하였다. 이 보안약점과 대책으로 옳은 것은?",
   "choices": [
    "부적절한 인증서 유효성 검증 - 인증서 체인을 검증한다.",
    "반복된 인증시도 제한 기능 부재 - 인증 시도 횟수를 제한하고 초과 시 계정 잠금이나 추가 인증을 적용한다.",
    "주석문 안에 포함된 시스템 주요정보 - 배포 전에 주석을 삭제한다.",
    "사용자 하드디스크에 저장되는 쿠키를 통한 정보노출 - 쿠키 만료 시간을 줄인다."
   ],
   "answer": 1,
   "explanation": "인증 시도 횟수를 제한하지 않아 무차별 대입(brute-force)을 허용한 것은 반복된 인증시도 제한 기능 부재다. 시도 횟수를 제한하고, 초과하면 계정을 잠그거나 추가 인증을 거치게 해야 한다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c04-q1",
   "conceptId": "gw4-u02-c04",
   "type": "mc",
   "stem": "로그인 처리 중 예외가 발생하자 웹 화면에 예외 클래스 이름과 스택 트레이스, DB 테이블 이름이 그대로 출력되었다. 이 보안약점은?",
   "choices": [
    "오류 상황 대응 부재",
    "부적절한 예외 처리",
    "오류 메시지 정보노출",
    "잘못된 세션에 의한 데이터 정보노출"
   ],
   "answer": 2,
   "explanation": "오류 메시지나 스택 정보에 시스템 내부 구조가 담겨 외부에 노출되는 것은 오류 메시지 정보노출이다. 사용자에게는 미리 정의한 최소한의 메시지만 보여 주고, 상세 정보는 내부에서 처리해야 한다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c04-q2",
   "conceptId": "gw4-u02-c04",
   "type": "mc",
   "stem": "다음 코드에서 username이 webgoat이고 password 파라미터가 없으면 password.equals()에서 NullPointerException이 발생하는데, catch 블록이 아무 조치도 하지 않아 로그인 실패 처리를 건너뛰고 인증된 것처럼 진행된다. 이 코드의 보안약점으로 가장 적절한 것은?",
   "code": "try {\n  if (!\"webgoat\".equals(username) || !password.equals(\"webgoat\")) {\n    return makeLogin(s);\n  }\n} catch (NullPointerException e) {\n}",
   "choices": [
    "오류 상황 대응 부재",
    "오류 메시지 정보노출",
    "하드코드된 중요정보",
    "세션 고정"
   ],
   "answer": 0,
   "explanation": "오류가 날 수 있는 부분을 catch로 잡았지만 아무 조치를 하지 않아 프로그램이 의도와 다르게 동작하므로 오류 상황 대응 부재에 해당한다. 오류 내용을 화면에 출력하지 않으므로 오류 메시지 정보노출은 아니다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c04-q3",
   "conceptId": "gw4-u02-c04",
   "type": "mc",
   "stem": "로그인 전에 발급한 세션 ID를 로그인 성공 후에도 그대로 사용하는 웹 애플리케이션이 있다. 공격자가 미리 알고 있는 세션 ID를 피해자에게 쓰게 한 뒤, 피해자가 로그인하면 같은 세션 ID로 인증된 세션을 가로챌 수 있다. 이 공격을 막는 설계로 가장 적절한 것은?",
   "choices": [
    "세션 타임아웃을 길게 설정해 재로그인 횟수를 줄인다.",
    "세션 ID를 URL Rewrite로 URL에 포함해 전달한다.",
    "세션 ID를 사용자 이름과 접속 시각을 조합한 규칙으로 만든다.",
    "로그인에 성공하면 기존 세션 ID를 폐기하고 새 세션 ID를 발급한다."
   ],
   "answer": 3,
   "explanation": "로그인 성공 시 로그인 전에 받은 세션 ID를 버리고 새로 발급하면 공격자가 심어 둔 세션 ID가 쓸모없어져 세션 고정 공격을 막을 수 있다. URL로 세션 ID를 전달하거나 규칙적인 세션 ID를 쓰거나 타임아웃을 길게 두는 것은 오히려 세션 탈취 위험을 키운다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c04-q4",
   "conceptId": "gw4-u02-c04",
   "type": "mc",
   "stem": "KISA 소프트웨어 개발보안 가이드의 세션통제 설계 기준으로 옳지 않은 것은?",
   "choices": [
    "브라우저를 닫으면 서버가 이를 바로 알 수 있으므로 미사용 세션을 따로 삭제할 필요는 없다.",
    "세션 ID는 최소 128비트 길이로, 안전한 난수 알고리즘을 써서 예측할 수 없게 생성한다.",
    "로그아웃을 요청하면 사용자에게 할당된 세션을 완전히 제거한다.",
    "세션 ID가 들어 있는 쿠키에는 HttpOnly 속성을 설정한다."
   ],
   "answer": 0,
   "explanation": "웹 브라우저 종료로 인한 세션 종료는 서버가 알 수 없으므로, 일정 시간 사용되지 않은 세션은 강제로 삭제하도록 설계해야 한다. 128비트 이상의 안전한 난수 세션 ID, 로그아웃 시 세션 완전 제거, HttpOnly 설정은 모두 가이드의 기준이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c04-q5",
   "conceptId": "gw4-u02-c04",
   "type": "mc",
   "stem": "Java 서블릿 클래스의 멤버 변수에 로그인한 사용자의 이름을 저장해 응답을 만들었더니, 동시에 접속한 다른 사용자의 이름이 화면에 표시되는 문제가 생겼다. 이 보안약점과 대책으로 옳은 것은?",
   "choices": [
    "잘못된 세션에 의한 데이터 정보노출 - 서블릿에 멤버 변수를 두지 않고 지역 변수를 사용한다.",
    "오류 메시지 정보노출 - 미리 정의된 오류 메시지만 출력한다.",
    "부적절한 예외 처리 - 광범위한 Exception 대신 구체적인 예외를 처리한다.",
    "반복된 인증시도 제한 기능 부재 - 로그인 시도 횟수를 제한한다."
   ],
   "answer": 0,
   "explanation": "서블릿은 다중 스레드로 동작해 멤버 변수가 모든 요청에 공유되므로, 여기에 사용자 정보를 두면 다른 세션의 데이터가 노출된다. 이것이 잘못된 세션에 의한 데이터 정보노출이며, 멤버 변수 대신 지역 변수를 써서 세션 간 데이터 공유를 막는다.",
   "difficulty": 2
  }
 ]
}
);
