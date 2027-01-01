window.BB_CONTENT.push(
{
 "file": "mw-d",
 "concepts": [
  {
   "id": "mw3-u03-c03",
   "summary": "L2 스위치는 학습·플러딩·포워딩·필터링·에이징의 다섯 동작으로 프레임을 처리하고, 스위치를 이중으로 이을 때 생기는 루프는 STP로 막는다. 루트 브리지 선출, 포트 상태와 시간(20·15·15초), RSTP의 개선점이 자주 나온다.",
   "body": "## L2 스위치의 다섯 동작\n| 동작 | 내용 |\n|---|---|\n| 학습(Learning) | 들어온 프레임의 **출발지** MAC 주소와 포트를 MAC 주소 테이블에 적는다 |\n| 플러딩(Flooding) | 목적지가 테이블에 없거나 브로드캐스트이면 들어온 포트를 뺀 모든 포트로 내보낸다 |\n| 포워딩(Forwarding) | 목적지 MAC을 알면 해당 포트로만 보낸다 |\n| 필터링(Filtering) | 목적지가 있지 않은 포트로는 프레임이 나가지 않게 막는다 |\n| 에이징(Aging) | 일정 시간 쓰이지 않은 항목을 지운다 (Cisco 기본 300초) |\n\n## 스위칭 방식\n| 방식 | 전송을 시작하는 시점 | 특징 |\n|---|---|---|\n| 저장 후 전송(Store-and-Forward) | 프레임 전체를 받고 FCS를 검사한 뒤 | 오류 프레임을 버린다. 지연이 가장 길다 |\n| 컷스루(Cut-through) | 목적지 주소를 읽자마자 | 가장 빠르지만 오류 프레임도 전달한다 |\n| 프래그먼트 프리(Fragment-Free) | 처음 64바이트를 받은 뒤 | 충돌로 잘린 조각을 거른다. 둘의 절충이다 |\n\n## L3 스위치와 라우터\nL3 스위치는 전용 칩(ASIC)으로 VLAN 사이를 고속으로 라우팅하며 주로 구내망에 둔다. 라우터는 WAN 접속, NAT, VPN 같은 기능이 다양해 외부망과의 경계에 둔다.\n\n## 이더넷 프레임\n프리앰블 7 + SFD 1 + 목적지 MAC 6 + 출발지 MAC 6 + 타입/길이 2 + 데이터 46~1500 + FCS 4바이트이다. 프레임 길이는 프리앰블과 SFD를 빼고 세며 **최소 64, 최대 1518바이트**이다 (802.1Q 태그가 붙으면 1522). 타입/길이 값이 1500 이하이면 길이, 1536 이상이면 상위 프로토콜의 종류를 뜻한다.\n\n| 규격 | 표준 | 매체 |\n|---|---|---|\n| 100BASE-TX | 802.3u | 꼬임선 |\n| 1000BASE-T | 802.3ab | 꼬임선 |\n| 1000BASE-SX·LX | 802.3z | 광섬유 |\n| 10GBASE-T | 802.3an | 꼬임선 |\n| 10GBASE-SR·LR | 802.3ae | 광섬유 |\n| 40G·100G | 802.3ba | 광섬유 등 |\n| 200G·400G | 802.3bs | 광섬유 |\n\n## 루프와 STP\n스위치를 이중으로 연결하면 브로드캐스트 스톰, 같은 프레임의 중복 수신, MAC 테이블 불안정이 생긴다. **STP(IEEE 802.1D)** 는 일부 포트를 막아 논리적으로 루프 없는 트리를 만든다.\n\n1. 브리지 ID(우선순위 + MAC 주소)가 **가장 작은** 스위치가 루트 브리지가 된다. 기본 우선순위는 32768이고 4096 단위로 바꾼다.\n2. 루트가 아닌 스위치마다 루트까지 비용이 가장 작은 포트 하나를 루트 포트로 정한다.\n3. 세그먼트마다 지정 포트(Designated Port)를 하나 정한다.\n4. 둘 다 아닌 포트는 차단한다.\n\n경로 비용(802.1D-1998)은 100Mbps 19, 1Gbps 4, 10Gbps 2이다.\n\n```fig 스위치 세 대를 고리로 이었을 때 비용이 작은 쪽이 루트 포트가 되고, 남은 포트를 막아 루프를 끊는다\n<svg viewBox=\"0 0 400 328\">\n  <line x1=\"160\" y1=\"60\" x2=\"78\" y2=\"220\" class=\"w2\"/>\n  <line x1=\"240\" y1=\"60\" x2=\"322\" y2=\"220\" class=\"s-pencil dash\"/>\n  <line x1=\"128\" y1=\"244\" x2=\"272\" y2=\"244\" class=\"w2\"/>\n  <rect x=\"108\" y=\"8\" width=\"184\" height=\"52\" class=\"f-mark\"/>\n  <text x=\"200\" y=\"24\" class=\"t-b\">스위치 A</text>\n  <text x=\"200\" y=\"44\" class=\"t-sm\">루트 브리지 (ID가 가장 작다)</text>\n  <rect x=\"8\" y=\"220\" width=\"120\" height=\"48\" class=\"f-soft\"/>\n  <text x=\"68\" y=\"244\" class=\"t-b\">스위치 B</text>\n  <rect x=\"272\" y=\"220\" width=\"120\" height=\"48\" class=\"f-soft\"/>\n  <text x=\"332\" y=\"244\" class=\"t-b\">스위치 C</text>\n  <circle cx=\"160\" cy=\"60\" r=\"5\" class=\"f-okk\"/>\n  <text x=\"148\" y=\"74\" class=\"t-r t-sm t-ok\">지정 포트</text>\n  <circle cx=\"240\" cy=\"60\" r=\"5\" class=\"f-okk\"/>\n  <text x=\"254\" y=\"74\" class=\"t-l t-sm t-ok\">지정 포트</text>\n  <circle cx=\"78\" cy=\"220\" r=\"5\" class=\"f-bluek\"/>\n  <text x=\"70\" y=\"204\" class=\"t-r t-sm t-blue\">루트 포트</text>\n  <circle cx=\"128\" cy=\"244\" r=\"5\" class=\"f-okk\"/>\n  <text x=\"136\" y=\"229\" class=\"t-l t-sm t-ok\">지정 포트</text>\n  <circle cx=\"272\" cy=\"244\" r=\"5\" class=\"f-bluek\"/>\n  <text x=\"264\" y=\"229\" class=\"t-r t-sm t-blue\">루트 포트</text>\n  <circle cx=\"322\" cy=\"220\" r=\"7\" class=\"f-paper\"/>\n  <line x1=\"318\" y1=\"216\" x2=\"326\" y2=\"224\"/>\n  <line x1=\"318\" y1=\"224\" x2=\"326\" y2=\"216\"/>\n  <text x=\"334\" y=\"204\" class=\"t-l t-sm t-b\">차단 포트</text>\n  <text x=\"104\" y=\"132\" class=\"t-r t-sm\">1Gbps</text>\n  <text x=\"104\" y=\"149\" class=\"t-r t-sm\">비용 4</text>\n  <text x=\"296\" y=\"132\" class=\"t-l t-sm\">100Mbps</text>\n  <text x=\"296\" y=\"149\" class=\"t-l t-sm\">비용 19</text>\n  <text x=\"200\" y=\"261\" class=\"t-sm\">1Gbps, 비용 4</text>\n  <text x=\"200\" y=\"296\" class=\"t-sm\">C에서 루트까지: 바로 가면 19, B를 거치면 4 + 4 = 8</text>\n  <text x=\"200\" y=\"315\" class=\"t-sm\">8이 더 작으므로 C의 루트 포트는 B 쪽 포트다</text>\n</svg>\n```\n\n상태는 차단(Blocking) → 청취(Listening) → 학습(Learning) → 전송(Forwarding) 순으로 바뀐다. Max Age 20초, 청취 15초, 학습 15초이므로 최대 20 + 15 + 15 = **50초**가 걸린다. BPDU는 2초마다 보낸다.\n\n| 방식 | 특징 |\n|---|---|\n| RSTP(802.1w) | 상태를 폐기·학습·전송 3개로 줄이고 대체(Alternate)·백업 포트를 두어 빠르게 수렴한다 |\n| MSTP(802.1s) | 여러 VLAN을 인스턴스 하나로 묶어 트리 수를 줄인다 |\n| PVST | Cisco 방식. VLAN마다 트리를 따로 만들어 부하를 나눌 수 있다 |\n\n## VTP 모드\nVTP는 VLAN 정보를 트렁크로 전파하는 Cisco 프로토콜이다 (버전 1·2 기준).\n\n| 모드 | VLAN 생성·삭제 | 광고 처리 |\n|---|---|---|\n| 서버 | 가능 | 전파하고 자신도 동기화한다 |\n| 클라이언트 | 불가 | 받아서 동기화하고 전달한다 |\n| 투명(Transparent) | 자기 스위치 안에서만 가능 | 동기화하지 않고 전달만 한다 |\n\n> 수정 번호(Revision)가 더 높은 스위치를 같은 도메인에 잘못 연결하면 기존 VLAN 정보가 덮어써진다.",
   "keyPoints": [
    "스위치는 출발지 MAC으로 학습하고 목적지 MAC으로 포워딩하며, 목적지를 모르면 플러딩한다.",
    "저장 후 전송은 FCS까지 검사하고, 컷스루는 목적지 주소만 읽고, 프래그먼트 프리는 64바이트를 확인한 뒤 전송한다.",
    "루트 브리지는 브리지 ID(우선순위 + MAC 주소)가 가장 작은 스위치이다.",
    "STP 포트는 차단 20초, 청취 15초, 학습 15초를 거쳐 최대 50초 뒤에 전송 상태가 된다.",
    "RSTP(802.1w)는 포트 상태를 3개로 줄이고 대체·백업 포트를 두어 수렴 시간을 단축한다.",
    "이더넷 프레임은 최소 64바이트, 최대 1518바이트이며 802.1Q 태그가 붙으면 1522바이트이다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Spanning Tree Protocol",
     "url": "https://en.wikipedia.org/wiki/Spanning_Tree_Protocol"
    },
    {
     "title": "Wikipedia - Ethernet frame",
     "url": "https://en.wikipedia.org/wiki/Ethernet_frame"
    },
    {
     "title": "Cisco - Troubleshooting VLAN Trunk Protocol (VTP)",
     "url": "https://cisco-apps.cisco.com/c/en/us/support/docs/lan-switching/vtp/98155-tshoot-vlan.html"
    }
   ]
  },
  {
   "id": "mw3-u03-c05",
   "summary": "무선 LAN은 IEEE 802.11 표준을 따르며 규격마다 주파수 대역, 최고 속도, 변조 방식이 다르다. BSS·ESS 구성, 숨은 단말 문제와 RTS/CTS, 2.4GHz의 1·6·11 채널 배치가 자주 출제된다.",
   "body": "## 802.11 표준 비교\n| 표준 | 세대 이름 | 대역 | 이론상 최고 속도 | 전송·변조 |\n|---|---|---|---|---|\n| 802.11b | - | 2.4GHz | 11Mbps | DSSS(CCK) |\n| 802.11a | - | 5GHz | 54Mbps | OFDM |\n| 802.11g | - | 2.4GHz | 54Mbps | OFDM |\n| 802.11n | Wi-Fi 4 | 2.4·5GHz | 600Mbps | MIMO-OFDM, 64-QAM |\n| 802.11ac | Wi-Fi 5 | 5GHz | 약 6.9Gbps | 하향 MU-MIMO, 256-QAM |\n| 802.11ax | Wi-Fi 6 (6E는 6GHz 포함) | 2.4·5·6GHz | 약 9.6Gbps | OFDMA, 1024-QAM |\n| 802.11be | Wi-Fi 7 | 2.4·5·6GHz | 약 23Gbps | OFDMA, 4096-QAM, MLO |\n\n- 최대 채널 폭은 n이 40MHz, ac와 ax가 160MHz, be가 320MHz이다.\n- 802.11be의 약 23Gbps는 공간 스트림 8개 기준이다. 초기 규격안의 16개를 기준으로 약 46Gbps라고 적은 자료도 있다.\n- MLO(Multi-Link Operation)는 여러 대역의 링크를 동시에 쓰는 802.11be의 기능이다.\n- 1024-QAM은 심볼당 10비트, 4096-QAM은 12비트를 싣는다 (2의 10제곱 = 1024, 2의 12제곱 = 4096). 같은 조건이면 12 ÷ 10 = 1.2배 빠르다.\n\n## 망 구성\n| 용어 | 뜻 |\n|---|---|\n| BSS(기본 서비스 세트) | AP 하나와 거기에 접속한 단말들. BSSID(보통 AP의 MAC 주소)로 구별한다 |\n| ESS(확장 서비스 세트) | 여러 BSS를 분배 시스템(DS, 주로 유선 LAN)으로 이은 것. 같은 SSID를 쓴다 |\n| IBSS(애드혹) | AP 없이 단말끼리 직접 통신한다 |\n\n로밍(Roaming)은 단말이 같은 ESS 안에서 다른 AP로 옮겨 접속하는 것이다.\n\n## 매체 접근: CSMA/CA\n무선에서는 송신하면서 충돌을 알아내기 어려우므로 충돌을 미리 피한다.\n\n- **IFS(프레임 간 간격)**: 짧을수록 우선순위가 높다. 짧은 것부터 SIFS, PIFS, DIFS 순이다. ACK와 CTS는 SIFS만 기다리고, 일반 데이터는 DIFS를 기다린다.\n- **NAV(Network Allocation Vector)**: 다른 단말의 프레임에 적힌 점유 시간을 읽어 그동안 매체가 사용 중이라고 보는 타이머이다. 가상 반송파 감지라고 한다.\n\n| 문제 | 상황 | 결과 |\n|---|---|---|\n| 숨은 단말(Hidden Node) | A와 C가 서로의 신호를 듣지 못한 채 가운데 AP로 동시에 보낸다 | AP에서 충돌한다 |\n| 노출 단말(Exposed Node) | 이웃의 송신을 듣고, 보내도 되는 상황인데 기다린다 | 대역을 낭비한다 |\n\n숨은 단말 문제는 **RTS/CTS**로 줄인다. 보내려는 단말이 RTS를 보내고 AP가 CTS로 답하면, CTS를 들은 주변 단말은 NAV를 설정하고 기다린다. 짧은 프레임에서는 RTS/CTS 자체가 부담이 되므로 일정 크기가 넘는 프레임에만 쓴다.\n\n## 채널 배치\n2.4GHz 대역은 채널 중심이 5MHz 간격인데 채널 폭은 20~22MHz이다. 그래서 서로 겹치지 않는 **1·6·11번**을 이웃한 AP에 나누어 배치한다. 5GHz와 6GHz는 겹치지 않는 채널이 훨씬 많다.\n\n## AP 구성과 현장 조사\n| 방식 | 특징 |\n|---|---|\n| 단독형(Autonomous) AP | AP마다 직접 설정한다. 소규모에 알맞다 |\n| 컨트롤러 기반(경량 AP + WLC) | 무선 컨트롤러가 채널·출력·보안·로밍을 한곳에서 관리한다. CAPWAP(제어 UDP 5246, 데이터 UDP 5247)으로 통신한다 |\n\n현장 조사(Site Survey)는 도면과 벽 재질, 간섭원, 신호 세기를 확인해 AP의 수와 위치를 정하는 일이다. 예측 조사(도면 모의실험), 신호를 듣기만 하는 수동 조사, AP에 접속해 성능을 재는 능동 조사가 있다. 끊김 없는 로밍을 위해 셀을 15~20% 정도 겹치게 설계하는 것이 일반적이다.\n\n> 암기: a는 5GHz·54M, b는 2.4GHz·11M, g는 2.4GHz·54M. n은 두 대역, ac는 5GHz 전용, ax부터 OFDMA, be는 320MHz와 MLO.",
   "keyPoints": [
    "802.11a는 5GHz 54Mbps, b는 2.4GHz 11Mbps, g는 2.4GHz 54Mbps이며 802.11ac는 5GHz 대역만 쓴다.",
    "OFDMA는 802.11ax(Wi-Fi 6)부터, 320MHz 채널과 MLO는 802.11be(Wi-Fi 7)에서 도입되었다.",
    "BSS는 AP 하나의 구역, ESS는 같은 SSID를 쓰는 여러 BSS를 분배 시스템으로 이은 것, IBSS는 AP 없는 애드혹 구성이다.",
    "숨은 단말 문제는 RTS/CTS와 NAV로 줄인다.",
    "프레임 간 간격은 SIFS, PIFS, DIFS 순으로 길어지며 ACK와 CTS는 SIFS를 쓴다.",
    "2.4GHz에서 서로 겹치지 않는 채널 조합은 1·6·11번이다."
   ],
   "sources": [
    {
     "title": "Wikipedia - IEEE 802.11",
     "url": "https://en.wikipedia.org/wiki/IEEE_802.11"
    },
    {
     "title": "Wikipedia - Wi-Fi 7",
     "url": "https://en.wikipedia.org/wiki/Wi-Fi_7"
    },
    {
     "title": "Cisco - 802.11 MAC Layer",
     "url": "https://www.cisco.com/E-Learning/bulk/guest/celc/fwl/ch2/2_2_3/content.html"
    }
   ]
  },
  {
   "id": "mw3-u03-c06",
   "summary": "네트워크 장비는 사양서의 스위칭 용량·포워딩 속도, 법정·임의 인증(KC·TTA·GS·CC), 신뢰성 척도(MTBF·MTTR·가용도)를 보고 고른다. 포워딩 속도, 가용도, 연간 정지시간 계산이 자주 나온다.",
   "body": "## 하드웨어 사양서에서 볼 것\n| 항목 | 뜻 |\n|---|---|\n| 포트 | 종류(RJ-45, SFP, SFP+, QSFP 등), 수, 속도, PoE 지원 |\n| 스위칭 용량(bps) | 내부에서 처리할 수 있는 총 대역폭. 전이중이므로 포트 속도 합의 2배가 필요하다 |\n| 포워딩 속도(pps) | 1초에 전달하는 패킷 수. 가장 작은 64바이트 프레임 기준으로 적는다 |\n| 이중화 | 전원 이중화, 팬, 제어 모듈 이중화, 운영 중 교체(핫 스왑) |\n\n소프트웨어 사양서에서는 지원 프로토콜(VLAN, STP, OSPF 등), 관리 기능(SNMP, SSH), 보안 기능(ACL, 802.1X), 라이선스와 업데이트 기간을 본다.\n\n### 포워딩 속도 계산\n64바이트 프레임은 프리앰블·SFD 8바이트와 프레임 간 간격 12바이트까지 회선에서 84바이트, 즉 672비트를 차지한다. 1Gbps ÷ 672비트 ≒ 1,488,000pps이므로 **1Gbps마다 약 1.488Mpps**가 필요하다.\n\n예) 1Gbps 포트 24개인 스위치\n- 스위칭 용량: 24 × 1Gbps × 2 = 48Gbps\n- 포워딩 속도: 24 × 1.488Mpps ≒ 35.7Mpps\n\n사양서의 값이 이보다 크거나 같으면 모든 포트가 동시에 최고 속도로 동작할 수 있다(논블로킹, 와이어 스피드).\n\n## 시험·인증\n| 인증 | 대상 | 담당 |\n|---|---|---|\n| KC(방송통신기자재등 적합성평가) | 전파·전자파 영향이 있는 방송통신기자재 등. 전파법에 따른 **의무** 제도이다 | 국립전파연구원 |\n| TTA 인증(TTA Verified) | 정보통신 제품의 표준 적합성, 상호운용성, 성능 등 | 한국정보통신기술협회(TTA) |\n| GS(Good Software) | 소프트웨어 품질. 소프트웨어 진흥법 제20조. 1등급과 2등급이 있다 | TTA 등 지정 인증기관 |\n| CC(공통평가기준) | 방화벽 같은 정보보호제품의 보안 기능. ISO/IEC 15408, 보증 등급 EAL1~EAL7 | IT보안인증사무국 |\n\n전파법 제58조의2의 적합성평가는 적합인증, 적합등록, 자기적합확인, 잠정인증으로 나뉜다. 전파환경이나 통신망에 해를 줄 우려가 큰 기자재는 적합인증을 받고, 아직 기준이 없는 새 기자재는 조건을 붙여 잠정인증을 받는다.\n\n## 신뢰성 척도\n| 척도 | 뜻 |\n|---|---|\n| MTBF(Mean Time Between Failures) | 수리해서 쓰는 장비의 평균 고장 간격. 길수록 좋다 |\n| MTTR(Mean Time To Repair) | 고장을 고치는 데 걸리는 평균 시간. 짧을수록 좋다 |\n| MTTF(Mean Time To Failure) | 고장 날 때까지의 평균 동작 시간. 수리하지 않는 부품의 수명에 주로 쓴다 |\n\n**가용도 A = MTBF ÷ (MTBF + MTTR)**\n\n여기서 MTBF는 고장 사이의 평균 가동 시간이다. MTBF를 MTTF + MTTR로 정의하는 자료에서는 A = MTTF ÷ (MTTF + MTTR)로 적는데, 둘 다 \"가동 시간 ÷ 전체 시간\"이다.\n\n- 직렬(하나만 고장 나도 정지): A = A1 × A2\n- 병렬(모두 고장 나야 정지): A = 1 - (1 - A1)(1 - A2)\n\n예) 가용도 0.99인 장비 2대는 직렬이면 0.99 × 0.99 = 0.9801, 병렬이면 1 - 0.01 × 0.01 = 0.9999이다.\n\n## 연간 정지시간\n1년은 365 × 24 = 8,760시간이고, 정지시간은 8,760 × (1 - A)이다.\n\n| 가용도 | 연간 정지시간 |\n|---|---|\n| 99% | 87.6시간 |\n| 99.9% | 8.76시간 |\n| 99.99% | 약 52.6분 |\n| 99.999% | 약 5.26분 |",
   "keyPoints": [
    "스위칭 용량은 포트 속도의 합 × 2, 포워딩 속도는 1Gbps당 약 1.488Mpps로 계산한다.",
    "KC는 전파법에 따른 의무 제도이고 국립전파연구원이 맡으며, GS는 소프트웨어 품질, CC는 정보보호제품의 보안 기능을 본다.",
    "가용도 = MTBF ÷ (MTBF + MTTR). MTBF는 길수록, MTTR은 짧을수록 좋다.",
    "직렬 가용도는 곱하고, 병렬 가용도는 1에서 불가용도의 곱을 뺀다.",
    "가용도 99.9%의 연간 정지시간은 8.76시간, 99.99%는 약 52.6분, 99.999%는 약 5.26분이다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Availability",
     "url": "https://en.wikipedia.org/wiki/Availability"
    },
    {
     "title": "전파법 제58조의2 (2024.7.24 시행)",
     "url": "https://casenote.kr/법령/전파법/제58조의2"
    },
    {
     "title": "Cisco Community - Forwarding rate 계산",
     "url": "https://community.cisco.com/t5/switching/switching-forward-rate-calculation-tool-in-pps/m-p/1181554"
    }
   ]
  },
  {
   "id": "mw3-u03-c10",
   "summary": "라우팅 프로토콜의 기본 분류에서 한 걸음 나아가 VLSM 할당과 경로 요약 계산, 관리 거리(AD), OSPF의 영역·DR·비용, RIP 루프 방지, BGP 경로 속성을 다룬다. 계산과 수치 비교가 함께 나온다.",
   "body": "## VLSM과 경로 요약\nVLSM(가변 길이 서브넷 마스크)은 서브넷마다 마스크 길이를 다르게 주어 주소 낭비를 줄이는 방법이다. **호스트가 많은 서브넷부터** 할당한다.\n\n예) 192.168.10.0/24를 호스트 100대, 50대, 25대, 라우터 간 연결(2대)에 나눈다.\n\n| 필요 수 | 할당 | 쓸 수 있는 호스트 수 |\n|---|---|---|\n| 100 | 192.168.10.0/25 | 126 |\n| 50 | 192.168.10.128/26 | 62 |\n| 25 | 192.168.10.192/27 | 30 |\n| 2 | 192.168.10.224/30 | 2 |\n\n경로 요약(슈퍼네팅)은 연속한 네트워크를 공통 비트까지만 남겨 하나로 알리는 것이다. 172.16.4.0/24부터 172.16.7.0/24까지는 셋째 옥텟 앞 6비트(000001)가 같으므로 16 + 6 = 22, 즉 172.16.4.0/22이다.\n\n## 경로 선택 순서와 관리 거리\n라우터는 먼저 **최장 일치** 경로를 고른다. 같은 목적지를 여러 프로토콜로 배웠으면 **관리 거리(AD)** 가 작은 것을, 같은 프로토콜 안에서는 메트릭이 작은 것을 테이블에 올린다.\n\n| 경로(Cisco 기본값) | AD |\n|---|---|\n| 직접 연결 | 0 |\n| 정적 | 1 |\n| eBGP | 20 |\n| EIGRP(내부) | 90 |\n| OSPF | 110 |\n| IS-IS | 115 |\n| RIP | 120 |\n| EIGRP(외부) | 170 |\n| iBGP | 200 |\n\n## EIGRP와 IS-IS\n- EIGRP: Cisco가 만든 고급 거리 벡터 방식. DUAL 알고리즘을 쓰고, 기본 메트릭은 대역폭과 지연이다. 최적 경로(Successor)와 예비 경로(Feasible Successor)를 미리 정해 빠르게 전환한다.\n- IS-IS: 링크 상태 방식으로 다익스트라 알고리즘을 쓴다. IP가 아니라 2계층 위에서 바로 동작하고 레벨 1(영역 안)과 레벨 2(영역 사이)로 나눈다.\n\n## OSPF 심화\n- 비용 = 기준 대역폭(기본 100Mbps) ÷ 인터페이스 대역폭. 10Mbps는 10, 100Mbps는 1이다. 1Gbps도 기본값으로는 1이므로 기준 대역폭을 올려서 쓴다.\n- ABR(영역 경계 라우터)은 백본 영역 0과 다른 영역을 잇고, ASBR(AS 경계 라우터)은 외부 경로를 OSPF로 들여온다.\n- DR(지정 라우터)과 BDR(예비)은 이더넷 같은 다중 접속망에서 정보 교환량을 줄이려고 뽑는다. 인터페이스 우선순위가 **높은** 라우터, 같으면 라우터 ID가 높은 라우터가 된다. 우선순위 0은 뽑히지 않는다.\n\n## RIP의 루프 방지\n| 기법 | 내용 |\n|---|---|\n| 스플릿 호라이즌 | 어떤 인터페이스로 배운 경로를 그 인터페이스로 다시 알리지 않는다 |\n| 포이즌 리버스 | 배운 쪽으로 되돌려 알리되 거리를 16(도달 불가)으로 적는다 |\n| 홀드다운 | 경로가 끊기면 일정 시간(Cisco 기본 180초) 그 경로의 새 정보를 받아들이지 않는다 |\n\n## BGP 속성\nCisco 기준 비교 순서의 앞부분은 Weight(큰 값) → LOCAL_PREF(큰 값) → 자기가 만든 경로 → AS_PATH(짧은 것) → ORIGIN → MED(작은 값) → eBGP 우선이다. LOCAL_PREF는 AS에서 **나가는** 경로를, MED는 이웃 AS에서 **들어오는** 경로를 조정하는 데 쓴다.\n\n## 그 밖의 용어\n- 재분배(Redistribution): 한 프로토콜로 배운 경로를 다른 프로토콜로 알린다.\n- ECMP: 비용이 같은 여러 경로에 트래픽을 나눈다.\n- PIM: 유니캐스트 라우팅 테이블을 이용하는 멀티캐스트 라우팅 프로토콜. 밀집 모드(DM)는 모두에게 보낸 뒤 가지를 치고, 희소 모드(SM)는 랑데부 포인트(RP)를 중심으로 가입한 곳에만 보낸다.",
   "keyPoints": [
    "VLSM은 호스트가 많은 서브넷부터 할당한다.",
    "경로는 최장 일치, 관리 거리, 메트릭 순으로 정해진다.",
    "Cisco 기본 관리 거리: 직접 연결 0, 정적 1, eBGP 20, EIGRP 90, OSPF 110, IS-IS 115, RIP 120, iBGP 200.",
    "OSPF 비용은 기준 대역폭(100Mbps) ÷ 인터페이스 대역폭이고, DR은 우선순위가 높은 라우터, 같으면 라우터 ID가 높은 라우터가 된다.",
    "ABR은 영역 사이, ASBR은 외부 라우팅 도메인과의 경계에 있다.",
    "스플릿 호라이즌은 배운 쪽으로 다시 알리지 않고, 포이즌 리버스는 거리 16으로 알린다."
   ],
   "sources": [
    {
     "title": "Cisco - Administrative Distance",
     "url": "https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/15986-admin-distance.html"
    },
    {
     "title": "Cisco - BGP Best Path Selection Algorithm",
     "url": "https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html"
    },
    {
     "title": "Wikipedia - Open Shortest Path First",
     "url": "https://en.wikipedia.org/wiki/Open_Shortest_Path_First"
    }
   ]
  },
  {
   "id": "mw3-u04-c02",
   "summary": "전송망은 X.25·프레임 릴레이·ATM을 거쳐 MPLS와 이더넷·광 기반으로 발전했다. ATM 셀과 AAL, MPLS 레이블과 LER·LSR, CWDM·DWDM의 파장 간격, OTN 계층, 보호 절체 방식이 출제된다.",
   "body": "## X.25에서 ATM까지\n| 기술 | 전송 단위 | 특징 |\n|---|---|---|\n| X.25 | 가변 길이 패킷 | 구간마다 오류 제어를 한다. 믿을 만하지만 느리다 |\n| 프레임 릴레이 | 가변 길이 프레임 | 망에서는 오류를 검출만 하고 복구는 단말에 맡겨 빨라졌다. DLCI로 회선을 구별한다 |\n| ATM | **53바이트** 고정 길이 셀 | 헤더 5 + 데이터 48바이트. 음성·영상·데이터를 함께 나른다 |\n\nATM은 VPI와 VCI로 가상 회선을 구별하는 연결형 방식이다. 헤더 비율은 5 ÷ 53 ≒ 9.4%이다. ATM 적응 계층(AAL)은 상위 데이터를 48바이트로 나누고 다시 조립한다.\n\n| AAL | 용도 |\n|---|---|\n| AAL1 | 항등 비트율(CBR): 음성, 회선 에뮬레이션 |\n| AAL2 | 가변 비트율(VBR): 압축된 음성·영상 |\n| AAL3/4 | 데이터. 지금은 거의 쓰지 않는다 |\n| AAL5 | 데이터: IP 패킷 전송 |\n\n## MPLS(다중 프로토콜 레이블 교환)\nIP 주소 대신 짧은 **레이블**을 보고 전달하는 기술이다. 2계층과 3계층 헤더 사이에 32비트를 넣는다.\n\n| 필드 | 레이블 | TC(옛 EXP) | S(스택 끝) | TTL |\n|---|---|---|---|---|\n| 비트 수 | 20 | 3 | 1 | 8 |\n\n- LER: 망 경계의 라우터. 들어오는 패킷에 레이블을 붙이고(Push) 나갈 때 뗀다(Pop).\n- LSR: 망 안쪽의 라우터. 레이블만 보고 바꿔 달아(Swap) 전달한다.\n- LSP: 레이블로 만들어진 경로. 단방향이다.\n- FEC: 같은 경로와 방식으로 처리할 패킷의 묶음.\n- LDP, RSVP-TE: 레이블을 나누어 주고 경로를 만드는 프로토콜.\n\n주요 응용은 VPN(고객별로 트래픽을 분리)과 트래픽 엔지니어링이다.\n\n## WDM과 ROADM\n| 구분 | CWDM | DWDM |\n|---|---|---|\n| 간격 | 20nm | 100GHz(약 0.8nm), 50GHz(약 0.4nm) 등 |\n| 표준 | ITU-T G.694.2 | ITU-T G.694.1 (기준 193.1THz) |\n| 채널 | 1271~1611nm에 최대 18개 | C 대역에 40~80개 이상 |\n| 쓰임 | 저비용, 단거리 | 대용량, 장거리. EDFA로 한꺼번에 증폭 |\n\n예) 10Gbps 채널 80개를 쓰는 DWDM의 총용량은 80 × 10 = 800Gbps이다.\n\nROADM(재구성 가능 광 분기·결합기)은 원하는 파장을 원격 소프트웨어 제어로 빼내거나(Drop) 넣는(Add) 장비이다. 통과하는 파장은 전기 신호로 바꾸지 않고 그대로 지나간다.\n\n## MSPP·OTN·PTN\n- **MSPP**: SDH/SONET 전송 장비에 이더넷, TDM, ATM, DWDM 접속 기능을 합친 장비. 여러 장비를 하나로 줄인다.\n- **OTN(ITU-T G.709)**: 여러 종류의 신호를 디지털 래퍼로 감싸 파장에 싣는 광전송 표준이다. FEC로 전송 거리를 늘리고, 신호 종류와 관계없이 투명하게 나르며, 파장 단위로 감시·관리한다.\n- **PTN(패킷 전송망)**: 회선 방식 대신 패킷으로 나르면서도 전송망 수준의 관리(OAM)와 보호 절체를 갖춘 망. MPLS-TP와 캐리어 이더넷이 대표 기술이다.\n- 캐리어 이더넷: 이더넷을 통신사업자 망 수준의 신뢰성과 품질로 확장한 것. 점대점은 E-Line, 다점 간은 E-LAN이라고 한다.\n\n| OTN 계층(안쪽부터) | 역할 |\n|---|---|\n| OPU | 고객 신호를 담고 종류를 표시한다 |\n| ODU | 종단 간 경로 감시, 다중화와 스위칭의 단위 |\n| OTU | 구간 감시와 FEC를 더한다. OTU2는 약 10G, OTU4는 약 100G |\n\n## 보호 절체\n장애 때 예비 경로로 자동 전환하는 기능으로, 전송망에서는 **50ms 이내**를 목표로 한다.\n\n| 방식 | 동작 |\n|---|---|\n| 1+1 | 운용과 예비 양쪽에 늘 같은 신호를 보내고 수신 측이 좋은 쪽을 고른다 |\n| 1:1 | 평소에는 운용 쪽으로만 보내고 장애 때 예비로 바꾼다 |\n| 1:N | 운용 N개가 예비 1개를 함께 쓴다 |\n\n## 전력선 통신(PLC)\n전력선에 높은 주파수의 통신 신호를 겹쳐 보내는 기술이다. 새 배선이 필요 없어 원격검침과 가정 안 제어에 쓰지만, 잡음과 간섭에 약하다.",
   "keyPoints": [
    "ATM 셀은 헤더 5바이트 + 데이터 48바이트 = 53바이트 고정 길이이다.",
    "AAL1은 항등 비트율, AAL2는 가변 비트율, AAL5는 IP 같은 데이터에 쓴다.",
    "MPLS 레이블 항목은 레이블 20, TC 3, S 1, TTL 8비트로 모두 32비트이다.",
    "LER은 레이블을 붙이고 떼며, LSR은 레이블을 교환한다.",
    "CWDM의 파장 간격은 20nm, DWDM은 0.8nm(100GHz)나 0.4nm(50GHz) 등이다.",
    "OTN은 고객 신호를 OPU, ODU, OTU 순으로 감싸고 OTU에서 FEC를 더한다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Multiprotocol Label Switching",
     "url": "https://en.wikipedia.org/wiki/Multiprotocol_Label_Switching"
    },
    {
     "title": "Wikipedia - Asynchronous Transfer Mode",
     "url": "https://en.wikipedia.org/wiki/Asynchronous_Transfer_Mode"
    },
    {
     "title": "VIAVI - G.709 Optical Transport Network 백서",
     "url": "https://www.viavisolutions.com/en-us/literature/g709-optical-transport-network-otn-white-paper-en.pdf"
    }
   ]
  },
  {
   "id": "mw3-u04-c04",
   "summary": "이동통신망은 무선 접속망과 코어망으로 나뉜다. 세대별 장비의 이름과 역할, 특히 LTE EPC(MME·S-GW·P-GW·HSS·PCRF)와 5G 코어(AMF·SMF·UPF·UDM·PCF)의 대응, NSA와 SA의 차이가 자주 나온다.",
   "body": "## 3G(WCDMA) 구성\n| 구성요소 | 역할 |\n|---|---|\n| NodeB | 기지국. 단말과 무선으로 통신한다 |\n| RNC | 여러 NodeB를 제어한다 (무선 자원 관리, 핸드오버) |\n| SGSN | 패킷 교환. 단말의 이동성과 인증, 세션을 관리한다 |\n| GGSN | 인터넷 같은 외부 패킷망과 연결하는 관문이다 |\n| HLR | 가입자 정보와 위치를 저장한다 |\n\n음성은 회선 교환(MSC), 데이터는 패킷 교환(SGSN·GGSN)으로 나누어 처리한다.\n\n## LTE: eNB와 EPC\nLTE는 RNC를 없애고 그 기능을 기지국(eNB)에 넣어 구조를 단순하게 했다. 코어망은 모든 것을 IP 패킷으로 처리하는 EPC이다.\n\n| 구성요소 | 역할 |\n|---|---|\n| eNB | 기지국. 무선 자원 관리와 핸드오버 제어까지 맡는다 |\n| MME | **제어 평면**의 핵심. 인증, 위치·이동성 관리, 페이징, 베어러 설정 |\n| S-GW | 사용자 데이터를 전달한다. eNB 사이 핸드오버 때 기준점이 된다 |\n| P-GW | 외부 망과의 관문. 단말에 IP 주소를 주고 과금과 정책을 적용한다 |\n| HSS | 가입자 정보와 인증 정보를 저장한다 |\n| PCRF | 서비스 품질과 과금 정책을 정한다 |\n\n사용자 데이터는 단말 → eNB → S-GW → P-GW → 인터넷으로 흐르고, MME는 이 경로에 들어가지 않는다.\n\n## 5G: gNB와 5GC\n5GC는 기능을 소프트웨어 단위(NF)로 나누고 서비스 기반 구조(SBA)로 연결한다.\n\n| 5GC 기능 | 역할 | LTE에서 대응 |\n|---|---|---|\n| AMF | 접속·등록, 이동성 관리 | MME의 일부 |\n| SMF | 세션 관리, IP 주소 할당, UPF 제어 | MME·P-GW의 일부 |\n| UPF | 사용자 데이터 전달, 외부 망 연결 | S-GW·P-GW의 일부 |\n| AUSF | 인증 처리 | HSS의 일부 |\n| UDM | 가입자 정보 관리 | HSS의 일부 |\n| PCF | 정책 결정 | PCRF |\n| NSSF | 네트워크 슬라이스 선택 | 없음 |\n\n제어 평면(AMF·SMF 등)과 사용자 평면(UPF)이 완전히 나뉘어, UPF만 사용자 가까이에 둘 수 있다.\n\n### NSA와 SA\n| 구분 | NSA(비단독모드) | SA(단독모드) |\n|---|---|---|\n| 코어망 | LTE의 EPC (초기 방식인 옵션 3 기준) | 5GC |\n| 제어 신호 | LTE 기지국(eNB)이 주로 담당 | 5G 기지국(gNB)이 담당 |\n| 특징 | LTE 망을 이용해 빨리 도입할 수 있다 | 슬라이싱, 초저지연 등 5G 기능을 온전히 쓴다 |\n\n### 기지국 분리와 전송 구간\n5G 기지국은 CU(중앙 장치), DU(분산 장치), RU(무선 장치)로 나눌 수 있다. CU는 RRC·SDAP·PDCP 같은 상위 계층을, DU는 RLC·MAC과 물리 계층을 맡는다.\n\n| 구간 | 연결 |\n|---|---|\n| 프런트홀(Fronthaul) | RU - DU |\n| 미드홀(Midhaul) | DU - CU |\n| 백홀(Backhaul) | CU - 코어망 |\n\n```fig LTE와 5G의 망 구조 (5G 기지국은 RU·DU·CU로 나눈 경우): 파란 화살표는 사용자 데이터가 지나는 길이고, MME나 AMF·SMF는 이 길에 들어가지 않는다\n<svg viewBox=\"0 0 400 560\">\n  <text x=\"99\" y=\"14\" class=\"t-b t-lg\">LTE</text>\n  <text x=\"301\" y=\"14\" class=\"t-b t-lg\">5G</text>\n  <rect x=\"16\" y=\"30\" width=\"72\" height=\"28\" class=\"f-paper\"/>\n  <text x=\"52\" y=\"44\">단말</text>\n  <rect x=\"218\" y=\"30\" width=\"72\" height=\"28\" class=\"f-paper\"/>\n  <text x=\"254\" y=\"44\">단말</text>\n  <rect x=\"6\" y=\"82\" width=\"186\" height=\"150\" class=\"f-soft\"/>\n  <text x=\"184\" y=\"96\" class=\"t-r t-sm t-pencil\">기지국</text>\n  <rect x=\"16\" y=\"143\" width=\"72\" height=\"28\" class=\"f-paper\"/>\n  <text x=\"52\" y=\"157\" class=\"t-b\">eNB</text>\n  <rect x=\"208\" y=\"82\" width=\"186\" height=\"150\" class=\"f-soft\"/>\n  <text x=\"386\" y=\"96\" class=\"t-r t-sm t-b\">기지국 gNB</text>\n  <rect x=\"218\" y=\"90\" width=\"72\" height=\"28\" class=\"f-paper\"/>\n  <text x=\"254\" y=\"104\">RU</text>\n  <rect x=\"218\" y=\"143\" width=\"72\" height=\"28\" class=\"f-paper\"/>\n  <text x=\"254\" y=\"157\">DU</text>\n  <rect x=\"218\" y=\"196\" width=\"72\" height=\"28\" class=\"f-paper\"/>\n  <text x=\"254\" y=\"210\">CU</text>\n  <line x1=\"52\" y1=\"58\" x2=\"52\" y2=\"143\" class=\"s-blue w2\" marker-end=\"url(#bb-ar-b)\"/>\n  <line x1=\"254\" y1=\"58\" x2=\"254\" y2=\"90\" class=\"s-blue w2\" marker-end=\"url(#bb-ar-b)\"/>\n  <line x1=\"254\" y1=\"118\" x2=\"254\" y2=\"143\" class=\"s-blue w2\" marker-end=\"url(#bb-ar-b)\"/>\n  <line x1=\"254\" y1=\"171\" x2=\"254\" y2=\"196\" class=\"s-blue w2\" marker-end=\"url(#bb-ar-b)\"/>\n  <text x=\"264\" y=\"131\" class=\"t-l t-sm\">프런트홀</text>\n  <text x=\"264\" y=\"184\" class=\"t-l t-sm\">미드홀</text>\n  <text x=\"264\" y=\"246\" class=\"t-l t-sm\">백홀</text>\n  <rect x=\"6\" y=\"260\" width=\"186\" height=\"236\" class=\"f-blue\"/>\n  <rect x=\"208\" y=\"260\" width=\"186\" height=\"236\" class=\"f-blue\"/>\n  <text x=\"184\" y=\"276\" class=\"t-r t-sm t-b\">코어망 EPC</text>\n  <text x=\"386\" y=\"276\" class=\"t-r t-sm t-b\">코어망 5GC</text>\n  <line x1=\"52\" y1=\"171\" x2=\"52\" y2=\"296\" class=\"s-blue w2\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect x=\"16\" y=\"296\" width=\"72\" height=\"28\" class=\"f-paper\"/>\n  <text x=\"52\" y=\"310\" class=\"t-b\">S-GW</text>\n  <line x1=\"52\" y1=\"324\" x2=\"52\" y2=\"406\" class=\"s-blue w2\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect x=\"16\" y=\"406\" width=\"72\" height=\"28\" class=\"f-paper\"/>\n  <text x=\"52\" y=\"420\" class=\"t-b\">P-GW</text>\n  <line x1=\"52\" y1=\"434\" x2=\"52\" y2=\"516\" class=\"s-blue w2\" marker-end=\"url(#bb-ar-b)\"/>\n  <line x1=\"254\" y1=\"224\" x2=\"254\" y2=\"350\" class=\"s-blue w2\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect x=\"218\" y=\"350\" width=\"72\" height=\"28\" class=\"f-paper\"/>\n  <text x=\"254\" y=\"364\" class=\"t-b\">UPF</text>\n  <line x1=\"254\" y1=\"378\" x2=\"254\" y2=\"516\" class=\"s-blue w2\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect x=\"116\" y=\"296\" width=\"66\" height=\"28\" class=\"f-mark\"/>\n  <text x=\"149\" y=\"310\">MME</text>\n  <rect x=\"116\" y=\"351\" width=\"66\" height=\"28\" class=\"f-mark\"/>\n  <text x=\"149\" y=\"365\">HSS</text>\n  <rect x=\"116\" y=\"406\" width=\"66\" height=\"28\" class=\"f-mark\"/>\n  <text x=\"149\" y=\"420\">PCRF</text>\n  <rect x=\"318\" y=\"290\" width=\"66\" height=\"28\" class=\"f-mark\"/>\n  <text x=\"351\" y=\"304\">AMF</text>\n  <rect x=\"318\" y=\"323\" width=\"66\" height=\"28\" class=\"f-mark\"/>\n  <text x=\"351\" y=\"337\">SMF</text>\n  <rect x=\"318\" y=\"356\" width=\"66\" height=\"28\" class=\"f-mark\"/>\n  <text x=\"351\" y=\"370\">AUSF</text>\n  <rect x=\"318\" y=\"389\" width=\"66\" height=\"28\" class=\"f-mark\"/>\n  <text x=\"351\" y=\"403\">UDM</text>\n  <rect x=\"318\" y=\"422\" width=\"66\" height=\"28\" class=\"f-mark\"/>\n  <text x=\"351\" y=\"436\">PCF</text>\n  <rect x=\"318\" y=\"455\" width=\"66\" height=\"28\" class=\"f-mark\"/>\n  <text x=\"351\" y=\"469\">NSSF</text>\n  <line x1=\"318\" y1=\"337\" x2=\"290\" y2=\"355\" class=\"dash\" marker-end=\"url(#bb-ar)\"/>\n  <text x=\"300\" y=\"332\" class=\"t-r t-sm\">제어</text>\n  <rect x=\"6\" y=\"516\" width=\"388\" height=\"32\" class=\"f-paper\"/>\n  <text x=\"200\" y=\"532\">외부 망 (인터넷)</text>\n</svg>\n```\n\n### 슬라이싱과 MEC\n- 네트워크 슬라이싱: 하나의 물리 망을 SDN·NFV로 나누어 서비스별로 독립된 가상 망을 만든다.\n- MEC(다중 접속 엣지 컴퓨팅): 서버를 기지국 가까이에 두어 지연과 백홀 부담을 줄인다.\n- 슬라이스 예: eMBB(초고속 영상), URLLC(자율주행, 원격 제어), mMTC(대량의 센서).\n\n## IMS\nIP 망에서 음성·영상 같은 멀티미디어 서비스를 제공하는 제어 구조로, **SIP**으로 호를 제어한다. 세션 제어는 P-CSCF, I-CSCF, S-CSCF가 나누어 맡는다. VoLTE는 IMS를 이용해 LTE 데이터망에서 음성을 제공한다.\n\n> 암기: 이동성은 MME → AMF, 세션은 SMF, 데이터는 UPF, 가입자는 HSS → UDM, 정책은 PCRF → PCF.",
   "keyPoints": [
    "LTE는 RNC를 없애고 eNB가 무선 자원 관리를 직접 맡는다.",
    "MME는 제어 평면의 이동성·인증 관리, S-GW는 데이터 전달과 핸드오버 기준점, P-GW는 외부 망과의 관문이다.",
    "5GC에서 AMF는 접속·이동성, SMF는 세션, UPF는 사용자 데이터, UDM은 가입자 정보, PCF는 정책을 맡는다.",
    "NSA는 LTE의 EPC를 이용하고, SA는 gNB와 5GC만으로 동작한다.",
    "프런트홀은 RU와 DU, 미드홀은 DU와 CU, 백홀은 CU와 코어망 사이 구간이다.",
    "IMS는 SIP으로 멀티미디어 세션을 제어하며 VoLTE의 기반이다."
   ],
   "sources": [
    {
     "title": "Wikipedia - System Architecture Evolution(EPC)",
     "url": "https://en.wikipedia.org/wiki/System_Architecture_Evolution"
    },
    {
     "title": "Grandmetric - 5G Core Network Functions",
     "url": "https://www.grandmetric.com/5g-core-network-functions/"
    },
    {
     "title": "GSMA - Road to 5G: Introduction and Migration",
     "url": "https://www.gsma.com/futurenetworks/wp-content/uploads/2018/04/Road-to-5G-Introduction-and-Migration_FINAL.pdf"
    }
   ]
  },
  {
   "id": "mw3-u04-c06",
   "summary": "가정에서 쓰는 IPTV·OTT·VoD·VoIP는 전송 방식과 품질 보장 여부가 다르다. IoT 게이트웨이와 플랫폼이 조명·보안·냉난방·검침을 묶고, Matter·Thread·DLNA 같은 연동 표준이 기기를 잇는다.",
   "body": "## 미디어 서비스 비교\n| 서비스 | 쓰는 망 | 전송 방식 | 품질 |\n|---|---|---|---|\n| IPTV 실시간 채널 | 통신사가 관리하는 망 | **멀티캐스트** (가입·탈퇴는 IGMP) | QoS로 보장 |\n| VoD(주문형 비디오) | IPTV 망 또는 인터넷 | **유니캐스트** | 제공 방식에 따라 다름 |\n| OTT | 누구나 쓰는 인터넷 | 유니캐스트, HTTP 기반 적응형 스트리밍 | 망 상태에 좌우됨 |\n| VoIP(인터넷 전화) | IP 망 | SIP으로 호 제어, RTP로 음성 전송 | 지연·지터·손실에 민감 |\n\n- 멀티캐스트는 같은 채널을 보는 사람이 늘어도 망의 한 구간에는 스트림이 하나만 흐른다. 유니캐스트는 시청자 수만큼 늘어난다.\n\n예) 8Mbps 채널을 100명이 볼 때 공통 구간의 대역폭은 유니캐스트이면 8 × 100 = 800Mbps, 멀티캐스트이면 8Mbps이다.\n\n- 적응형 스트리밍(HLS, MPEG-DASH)은 영상을 여러 화질의 짧은 조각으로 나누어 두고, 단말이 망 상태에 맞는 화질을 골라 받는다.\n- 음성 통화는 ITU-T G.114에 따라 한쪽 방향 지연 150ms 이하가 권장된다. 음성 코덱 G.711은 64kbps, G.729는 8kbps이다.\n\n## 스마트홈 구성\n기기와 센서 → 홈(IoT) 게이트웨이 → 인터넷 → IoT 플랫폼(클라우드) → 스마트폰 앱, AI 스피커\n\n| 구성 | 역할 |\n|---|---|\n| 기기·센서 | 온도, 문 열림, 움직임 등을 재고 명령에 따라 동작한다 |\n| IoT 게이트웨이 | Zigbee·Thread·블루투스 같은 근거리 통신을 IP 망과 이어 준다. 프로토콜을 변환하고 데이터를 모은다 |\n| IoT 플랫폼 | 기기 등록과 인증, 상태 저장, 원격 제어, 자동화 규칙, 외부 서비스 연동을 맡는다 |\n| 앱·AI 음성비서 | 사용자가 명령하고 상태를 본다. 음성을 인식하고 뜻을 해석해 플랫폼에 명령을 보낸다 |\n\nIoT 기기는 가벼운 메시지 프로토콜을 쓴다. **MQTT**는 브로커를 거치는 발행·구독 방식이고(기본 포트 TCP 1883, 암호화 8883), **CoAP**은 UDP 위에서 HTTP처럼 요청·응답하는 방식이다.\n\n## 주요 서비스\n| 서비스 | 내용 |\n|---|---|\n| 스마트 조명 | 시간, 재실 여부, 밝기에 따라 켜고 끄며 밝기와 색을 조절한다 |\n| 보안 | 도어록, 카메라, 침입·화재·가스 감지기가 이상을 알린다 |\n| 냉난방 | 온도와 외출 여부에 따라 자동 조절한다 |\n| 원격검침 | AMR은 사용량을 한 방향으로 자동 수집한다. **AMI**는 양방향 통신으로 실시간 요금 정보와 수요 반응까지 지원한다 |\n| 에너지 관리(HEMS) | 사용량을 보여 주고 가전을 제어해 에너지를 아낀다 |\n\n## 연동 표준\n| 표준 | 성격 |\n|---|---|\n| Matter | 제조사가 달라도 함께 쓰게 하는 **응용 계층** 표준. IPv6 기반이며 Wi-Fi, 이더넷, Thread 위에서 동작한다. CSA가 관리한다 |\n| Thread | 저전력 **메시 네트워크**. IEEE 802.15.4(2.4GHz, 250kbps) 위에서 IPv6를 쓴다. 경계 라우터로 가정 IP 망에 연결한다 |\n| Zigbee | IEEE 802.15.4 기반 저전력 메시. IP를 쓰지 않아 허브가 필요하다 |\n| DLNA | UPnP 기반으로 가정 안에서 사진·음악·영상을 공유한다 |\n| oneM2M | 여러 분야의 IoT 플랫폼을 공통화하는 서비스 계층 표준 |\n\nDLNA에서는 콘텐츠를 저장·제공하는 기기를 DMS, 찾아서 재생하는 기기를 DMP, 지시를 받아 재생하는 기기를 DMR, 이들을 조종하는 기기를 DMC라고 한다.\n\n> 구분: Matter는 기기끼리 통하는 \"말\", Thread는 그 말을 나르는 \"길\"이다.",
   "keyPoints": [
    "IPTV 실시간 채널은 관리망에서 멀티캐스트로, VoD와 OTT는 유니캐스트로 전송한다.",
    "OTT는 일반 인터넷을 쓰므로 망 상태에 맞춰 화질을 바꾸는 적응형 스트리밍을 쓴다.",
    "IoT 게이트웨이는 근거리 통신 기기와 IP 망 사이에서 프로토콜을 변환한다.",
    "AMR은 단방향 자동 검침, AMI는 양방향 통신 기반의 검침 인프라이다.",
    "Matter는 IPv6 기반 응용 계층 표준이고, Thread는 IEEE 802.15.4 위의 저전력 IPv6 메시 네트워크이다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Matter (standard)",
     "url": "https://en.wikipedia.org/wiki/Matter_(standard)"
    },
    {
     "title": "Wikipedia - Thread (network protocol)",
     "url": "https://en.wikipedia.org/wiki/Thread_(network_protocol)"
    },
    {
     "title": "Wikipedia - MQTT",
     "url": "https://en.wikipedia.org/wiki/MQTT"
    }
   ]
  },
  {
   "id": "mw4-u01-c01",
   "summary": "리눅스 서버 구축은 배포판 설치와 파티션 나누기, 사용자·권한·서비스 관리, 네트워크 서비스 설정, 로그와 방화벽 관리로 이어진다. 서비스별 설정 파일과 포트, 권한 숫자 계산, cron 형식이 출제된다.",
   "body": "경로와 명령은 RHEL 8·9 계열(Rocky Linux 등)을 기준으로 한다.\n\n## 배포판과 설치\n| 계열 | 배포판 | 패키지 | 관리 명령 |\n|---|---|---|---|\n| 레드햇 | RHEL, Rocky Linux, Fedora | rpm | dnf (옛 yum) |\n| 데비안 | Debian, Ubuntu | deb | apt |\n\n파티션은 보통 `/`, `/boot`, `/home`, `/var`, swap으로 나눈다. swap은 메모리가 모자랄 때 쓰는 디스크 공간이다. `/var`를 따로 두면 로그가 가득 차도 루트 영역이 꽉 차는 것을 막을 수 있다.\n\n| 디렉터리 | 용도 |\n|---|---|\n| /etc | 시스템과 서비스의 설정 파일 |\n| /var | 로그, 메일, 대기열처럼 계속 바뀌는 데이터 |\n| /home, /root | 일반 사용자 / root의 홈 |\n| /boot | 커널과 부트로더 파일 |\n| /dev | 장치 파일 |\n| /proc | 프로세스와 커널 정보(가상 파일 시스템) |\n| /tmp | 임시 파일 |\n\n## 관리 명령\n| 분야 | 명령 |\n|---|---|\n| 사용자 | `useradd`, `passwd`, `usermod`, `userdel` |\n| 권한 | `chmod`, `chown`, `umask` |\n| 프로세스 | `ps`, `top`, `kill` |\n| 서비스 | `systemctl start`(지금 시작), `enable`(부팅 때 자동 시작), `status` |\n| 네트워크 | `ip addr`, `ss`, `nmcli`(NetworkManager 설정) |\n\n### 권한 계산\n읽기 r = 4, 쓰기 w = 2, 실행 x = 1을 더해 소유자·그룹·기타 순으로 적는다. `chmod 754`는 rwxr-xr--이다.\n\n`umask`는 새 파일에서 뺄 권한이다. 기본값은 파일 666, 디렉터리 777이므로 umask가 022이면 새 파일은 644, 새 디렉터리는 755가 된다.\n\n## 주요 서비스\n| 서비스 | 용도 | 설정 파일 | 포트 |\n|---|---|---|---|\n| Apache(httpd) | 웹 | /etc/httpd/conf/httpd.conf | 80, 443 |\n| Nginx | 웹, 리버스 프록시 | /etc/nginx/nginx.conf | 80, 443 |\n| BIND(named) | DNS | /etc/named.conf | 53 |\n| DHCP(dhcpd) | IP 자동 할당 | /etc/dhcp/dhcpd.conf | UDP 67, 68 |\n| Samba | 윈도와 파일·프린터 공유 | /etc/samba/smb.conf | 139, 445 |\n| NFS | 유닉스·리눅스 간 파일 공유 | /etc/exports | 2049 |\n| vsftpd | 파일 전송 | /etc/vsftpd/vsftpd.conf | 21(제어), 20(능동 모드 데이터) |\n| Postfix | 메일 송신(SMTP) | /etc/postfix/main.cf | 25 |\n| Dovecot | 메일 수신(POP3·IMAP) | /etc/dovecot/dovecot.conf | 110, 143 |\n| OpenSSH | 원격 접속 | /etc/ssh/sshd_config | 22 |\n\nNFS의 `/etc/exports`에는 공유할 디렉터리, 접속을 허용할 호스트, 옵션을 적는다. 기본 옵션인 root_squash는 클라이언트의 root를 익명 사용자로 바꾼다.\n\n## cron\n`crontab -e`로 등록하며 다섯 칸은 **분 시 일 월 요일** 순이다. 요일은 0과 7이 일요일이다.\n\n```\n30 2 * * 1-5 /usr/local/bin/backup.sh\n```\n월요일부터 금요일까지 매일 새벽 2시 30분에 실행한다.\n\n## 로그\n| 파일 | 내용 |\n|---|---|\n| /var/log/messages | 시스템 전반의 메시지 |\n| /var/log/secure | 로그인과 인증 |\n| /var/log/cron | 예약 작업 |\n| /var/log/maillog | 메일 서버 |\n| /var/log/wtmp, btmp | 로그인 기록(`last`), 로그인 실패 기록(`lastb`) |\n\nsystemd의 로그는 `journalctl`로 본다.\n\n## 방화벽(firewalld)\n영역(zone)마다 허용할 서비스를 정한다.\n\n```\nfirewall-cmd --permanent --add-service=http\nfirewall-cmd --reload\n```\n`--permanent`는 영구 설정에만 적으므로 `--reload`를 해야 지금 적용된다. 이 옵션 없이 추가하면 바로 적용되지만 다시 읽거나 재부팅하면 사라진다.",
   "keyPoints": [
    "설정 파일: 웹 httpd.conf, DNS named.conf, DHCP dhcpd.conf, Samba smb.conf, NFS /etc/exports.",
    "umask 022이면 새 파일은 644, 새 디렉터리는 755가 된다.",
    "systemctl start는 지금 시작, enable은 부팅 때 자동 시작이다.",
    "crontab의 다섯 칸은 분·시·일·월·요일 순이다.",
    "인증 관련 로그는 /var/log/secure, 로그인 실패 기록은 btmp에 남고 lastb로 본다.",
    "firewall-cmd --permanent로 바꾼 규칙은 --reload 뒤에 적용된다."
   ],
   "sources": [
    {
     "title": "IT위키 - 리눅스 네트워크 서비스",
     "url": "https://itwiki.kr/w/리눅스_네트워크_서비스"
    },
    {
     "title": "man7.org - crontab(5)",
     "url": "https://man7.org/linux/man-pages/man5/crontab.5.html"
    },
    {
     "title": "firewalld - firewall-cmd",
     "url": "https://firewalld.org/documentation/man-pages/firewall-cmd.html"
    }
   ]
  },
  {
   "id": "mw4-u01-c02",
   "summary": "윈도 서버는 역할(Role)을 추가해 디렉터리·웹·DNS·DHCP·파일 서버로 쓴다. Active Directory의 구조와 그룹 정책 적용 순서, NTFS 권한과 공유 권한의 결합, 계정 잠금 정책이 핵심이다.",
   "body": "## 역할과 기능\n서버 관리자(Server Manager)나 PowerShell로 필요한 것만 설치한다.\n\n- 역할(Role): 서버의 주된 임무. AD DS, DNS, DHCP, 웹 서버(IIS), 파일 서비스, Hyper-V\n- 기능(Feature): 역할을 돕는 부가 기능. 장애 조치 클러스터링, Windows Server 백업 등\n\n설치할 때 그래픽 화면이 있는 데스크톱 환경과, 화면을 최소화해 공격 지점과 자원 사용을 줄인 Server Core 중에서 고른다.\n\n| 역할 | 요점 |\n|---|---|\n| IIS | 웹 서버. 응용 프로그램 풀로 사이트를 서로 격리한다. 기본 폴더는 inetpub의 wwwroot |\n| DNS | AD DS가 도메인 컨트롤러를 찾을 때 꼭 필요하다 |\n| DHCP | 도메인 환경에서는 AD에서 **권한을 부여(Authorize)** 해야 주소를 임대한다 |\n| Hyper-V | Type 1 하이퍼바이저. 가상 머신을 실행한다 |\n\nHyper-V 가상 스위치는 세 종류이다.\n\n| 종류 | 통신 범위 |\n|---|---|\n| 외부(External) | 물리 네트워크까지 |\n| 내부(Internal) | 같은 호스트의 가상 머신끼리, 그리고 호스트와 |\n| 개인(Private) | 같은 호스트의 가상 머신끼리만 |\n\n## Active Directory(AD DS)\n사용자·컴퓨터·자원 정보를 한곳에 저장하고 인증하는 디렉터리 서비스이다.\n\n| 용어 | 뜻 |\n|---|---|\n| 도메인 컨트롤러(DC) | AD 데이터를 저장하고 로그온을 인증하는 서버. 같은 도메인의 DC끼리 복제한다 |\n| 도메인 | 계정과 정책을 함께 관리하는 기본 단위 |\n| 트리 | **이어진 이름 공간**을 쓰는 도메인의 묶음 (예: corp.com, seoul.corp.com) |\n| 포리스트 | 스키마와 글로벌 카탈로그를 공유하는 하나 이상의 도메인 묶음. 가장 큰 단위 |\n| OU(조직 구성 단위) | 도메인 안에서 개체를 묶는 그릇. 그룹 정책을 연결하고 관리 권한을 위임한다 |\n\n한 포리스트 안의 도메인은 양방향 전이 트러스트로 자동 연결된다.\n\n## 그룹 정책(GPO)\n적용 순서는 **로컬 → 사이트 → 도메인 → OU**(상위 OU 다음 하위 OU)이다. 충돌하면 나중에 적용된 것이 이긴다. 그래서 보통은 사용자나 컴퓨터에 가장 가까운 OU의 설정이 남는다. 상위 정책에 '적용(Enforced)'을 지정하면 하위의 상속 차단보다 우선한다. 바로 갱신하려면 `gpupdate /force`를 쓴다.\n\n## NTFS 권한과 공유 권한\n| 구분 | 적용되는 때 | 종류 |\n|---|---|---|\n| NTFS 권한 | 로컬 접근과 네트워크 접근 모두 | 읽기, 쓰기, 읽기 및 실행, 수정, 모든 권한 등 |\n| 공유 권한 | 네트워크로 접근할 때만 | 읽기, 변경, 모든 권한 |\n\n네트워크로 접근하면 두 권한 가운데 **더 제한적인 쪽**이 적용된다.\n\n예) 공유 권한이 읽기이고 NTFS 권한이 모든 권한이면, 네트워크로는 읽기만 할 수 있고 서버에 직접 로그온하면 모든 권한을 쓴다.\n\n## 계정 정책\n| 정책 | 내용 |\n|---|---|\n| 암호 복잡성 | 대문자, 소문자, 숫자, 특수문자 등의 분류 가운데 3가지 이상을 쓰고 계정 이름을 넣지 않는다 |\n| 계정 잠금 임계값 | 몇 번 틀리면 잠글지 정한다 |\n| 계정 잠금 기간 | 잠긴 상태를 유지하는 시간. 0이면 관리자가 풀 때까지 잠긴다 |\n| 잠금 수 원래대로 설정 | 실패 횟수를 0으로 되돌리기까지의 시간. 잠금 기간보다 길 수 없다 |\n\n## 관리 도구\n- 원격 데스크톱: RDP를 쓰며 기본 포트는 3389이다.\n- 이벤트 뷰어: 응용 프로그램, 보안, 시스템 등의 로그를 본다. 로그온 성공과 실패는 보안 로그에 남는다.\n- 성능 모니터: CPU, 메모리, 디스크 같은 카운터를 실시간으로 보거나 기록한다.\n- PowerShell: 동사-명사 형식의 명령을 쓴다. 예) `Get-Service`, `Install-WindowsFeature`, `New-ADUser`",
   "keyPoints": [
    "트리는 이어진 이름 공간을 쓰는 도메인 묶음, 포리스트는 스키마와 글로벌 카탈로그를 공유하는 가장 큰 단위이다.",
    "OU는 도메인 안에서 그룹 정책을 연결하고 관리 권한을 위임하는 단위이다.",
    "그룹 정책은 로컬, 사이트, 도메인, OU 순으로 적용되고 충돌하면 나중 것이 이긴다.",
    "네트워크로 공유 폴더에 접근하면 공유 권한과 NTFS 권한 중 더 제한적인 쪽이 적용된다.",
    "계정 잠금 기간을 0으로 두면 관리자가 직접 풀 때까지 잠긴다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn - Understanding the Active Directory Logical Model",
     "url": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/understanding-the-active-directory-logical-model"
    },
    {
     "title": "Microsoft Learn - Group Policy processing for Windows",
     "url": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing"
    },
    {
     "title": "Microsoft Learn - Plan for Hyper-V networking",
     "url": "https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/plan/plan-hyper-v-networking-in-windows-server"
    }
   ]
  },
  {
   "id": "mw4-u01-c03",
   "summary": "서버 장애에 대비하는 방법은 이중화(HA 클러스터), 백업, 재해복구로 나눈다. 하트비트와 스플릿 브레인, 증분·차등 백업의 복원 차이, RTO와 RPO, 복구 사이트의 종류가 자주 출제된다.",
   "body": "## HA 클러스터\n| 용어 | 뜻 |\n|---|---|\n| 하트비트(Heartbeat) | 서버끼리 살아 있음을 주기적으로 확인하는 신호. 전용 회선을 두고 이중화한다 |\n| 가상 IP(VIP) | 사용자가 접속하는 대표 주소. 장애 때 대기 서버가 넘겨받아 사용자는 주소를 바꿀 필요가 없다 |\n| 페일오버 / 페일백 | 예비 서버로 전환 / 복구된 원래 서버로 되돌림 |\n| 스플릿 브레인(Split Brain) | 하트비트가 끊겨 두 서버가 모두 자기가 활성이라고 판단하는 상태. 공유 데이터가 깨질 수 있다 |\n\n스플릿 브레인은 하트비트 회선 이중화, 과반수 투표(**쿼럼**), 상대 서버를 강제로 떼어 내는 **펜싱**으로 막는다.\n\n| 구성 | 특징 |\n|---|---|\n| 활성-대기(Active-Standby) | 한 대가 처리하고 한 대는 기다린다. 단순하지만 예비 자원이 논다 |\n| 활성-활성(Active-Active) | 모두 처리하며 부하를 나눈다. 한 대가 멈추면 남은 서버가 몫을 떠안으므로 용량에 여유가 있어야 한다 |\n\n리눅스는 Pacemaker·Corosync, 윈도는 장애 조치 클러스터링(Failover Clustering)을 쓴다.\n\n## 백업 방식\n| 방식 | 백업 대상 | 백업 시간·용량 | 복원에 필요한 것 |\n|---|---|---|---|\n| 전체(Full) | 모든 데이터 | 가장 크다 | 전체 백업 1개 |\n| 증분(Incremental) | **직전 백업**(종류 무관) 뒤 바뀐 것 | 가장 작다 | 전체 + 그 뒤의 증분 모두 |\n| 차등(Differential) | **마지막 전체 백업** 뒤 바뀐 것 | 날마다 커진다 | 전체 + 마지막 차등 1개 |\n\n예) 일요일에 100GB 전체 백업을 하고 매일 서로 다른 데이터가 10GB씩 바뀐다. 백업은 매일 밤에 한다. 목요일 낮에 장애가 나면\n\n- 증분: 월·화·수 10GB씩. 일 + 월 + 화 + 수, 백업본 4개로 복원한다.\n- 차등: 월 10, 화 20, 수 30GB. 일 + 수, 백업본 2개로 복원한다.\n\n3-2-1 규칙은 사본을 **3개** 이상, 매체 **2종류**에 두고, **1개**는 떨어진 장소에 보관하라는 원칙이다.\n\n## 스냅샷과 복제\n- 스냅샷(Snapshot): 특정 시점의 상태를 빠르게 남긴다. 보통 원본과 같은 저장장치에 있으므로 장치가 고장 나면 함께 잃는다. 백업을 대신하지 못한다.\n- 동기 복제: 양쪽에 모두 기록된 뒤 완료로 처리한다. RPO가 0에 가깝지만 거리가 멀면 느려진다.\n- 비동기 복제: 먼저 완료하고 나중에 보낸다. 먼 거리에 알맞지만 일부 데이터를 잃을 수 있다.\n\n복제는 실수로 지운 것까지 그대로 반영하므로 백업과 함께 쓴다.\n\n## 재해복구 목표와 사이트\n- **RTO**(복구 목표 시간): 중단된 뒤 서비스를 되살리기까지 허용하는 시간\n- **RPO**(복구 목표 시점): 잃어도 되는 데이터의 양을 시간으로 나타낸 것. 6시간마다 백업하면 최대 6시간분을 잃을 수 있다.\n\n| 사이트 | 준비 수준 | 복구 속도 |\n|---|---|---|\n| 미러 | 주 센터와 같은 시스템을 실시간으로 함께 운영 | 즉시 |\n| 핫 | 같은 수준의 장비를 대기 상태로 두고 데이터를 복제 | 몇 시간 안 |\n| 웜 | 중요한 장비 일부만 갖추고 주기적으로 백업 | 며칠~몇 주 |\n| 콜드 | 공간, 전원, 냉방 등 기반 시설만 | 몇 주 이상 |\n\n위로 갈수록 비용이 크다. 복구 기간은 대략의 값이고 자료마다 조금씩 다르므로, 기간보다 빠른 순서를 기억한다.\n\n## 백업 도구\n| 환경 | 도구 |\n|---|---|\n| 리눅스 | `tar`(묶기), `rsync`(바뀐 부분만 동기화), `dd`(디스크 통째 복사), LVM 스냅샷 |\n| 윈도 | Windows Server 백업, `wbadmin`, 사용 중인 파일도 일관되게 복사하게 돕는 VSS |\n| 가상화 | 가상 머신 스냅샷을 이용한 이미지 단위 백업 |\n\n## 서버 보안 설정\n- 쓰지 않는 서비스와 포트를 끄고, 쓰지 않는 계정과 기본 계정을 없애거나 막는다.\n- root·관리자의 직접 원격 로그인을 막고 필요한 만큼만 권한을 준다.\n- 보안 패치는 시험한 뒤 정기적으로 적용한다.\n- 로그는 별도의 로그 서버로도 보내고 시각을 NTP로 맞춘다.\n\n## 장애 처리 절차\n탐지·접수 → 등급 판단과 전파 → 원인 분석 → 조치·복구 → 정상 확인 → 기록과 재발 방지 순으로 진행한다. 백업은 복원 시험까지 해야 믿을 수 있다.",
   "keyPoints": [
    "스플릿 브레인은 하트비트 단절로 두 서버가 모두 활성이 되는 상태이며 쿼럼과 펜싱으로 막는다.",
    "증분은 직전 백업 이후, 차등은 마지막 전체 백업 이후 바뀐 데이터를 백업한다.",
    "증분 복원에는 전체와 모든 증분이, 차등 복원에는 전체와 마지막 차등이 필요하다.",
    "RTO는 복구까지 허용하는 시간, RPO는 잃어도 되는 데이터의 시점이다.",
    "복구가 빠르고 비용이 큰 순서는 미러, 핫, 웜, 콜드 사이트이다.",
    "스냅샷은 보통 원본과 같은 저장장치에 있으므로 백업을 대신하지 못한다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Split-brain (computing)",
     "url": "https://en.wikipedia.org/wiki/Split-brain_(computing)"
    },
    {
     "title": "IT위키 - 재해 복구 사이트",
     "url": "https://itwiki.kr/w/재해_복구_사이트"
    },
    {
     "title": "Wikipedia - Differential backup",
     "url": "https://en.wikipedia.org/wiki/Differential_backup"
    }
   ]
  },
  {
   "id": "mw4-u01-c04",
   "summary": "서버 가상화는 하이퍼바이저로 한 대의 물리 서버에서 여러 운영체제를 실행하는 기술이고, 컨테이너는 호스트 커널을 공유하는 가벼운 격리 방식이다. 하이퍼바이저의 종류, 전·반가상화, VXLAN, 쿠버네티스 구성요소가 출제된다.",
   "body": "## 하이퍼바이저의 종류\n| 구분 | Type 1(네이티브, 베어메탈) | Type 2(호스트형) |\n|---|---|---|\n| 위치 | 하드웨어 위에서 바로 실행 | 일반 운영체제 위에서 응용 프로그램처럼 실행 |\n| 성능 | 좋다 | 호스트 운영체제를 거쳐 낮은 편이다 |\n| 예 | VMware ESXi, Hyper-V, Xen, KVM | VirtualBox, VMware Workstation |\n| 쓰임 | 서버, 데이터센터 | 개인 PC, 시험 환경 |\n\nKVM은 리눅스 커널을 하이퍼바이저로 만드는 모듈이어서 보통 Type 1로 분류한다.\n\n## 가상화 방식\n| 방식 | 게스트 운영체제 수정 | 특징 |\n|---|---|---|\n| 전가상화(Full) | 필요 없음 | 하드웨어 전체를 흉내 내거나 명령을 변환해 부담이 크다 |\n| 반가상화(Para) | **필요함** | 게스트가 **하이퍼콜(Hypercall)** 로 하이퍼바이저에 직접 요청해 빠르다 |\n| 하드웨어 지원 | 필요 없음 | CPU의 Intel VT-x, AMD-V 기능을 써서 부담을 줄인다 |\n\n## 네트워크 가상화\n- 가상 스위치: 호스트 안에서 가상 머신의 가상 NIC와 물리 NIC를 잇는 소프트웨어 L2 스위치.\n- **VXLAN**: L2 프레임을 UDP(기본 포트 4789)로 감싸 L3 망 너머까지 같은 L2 망처럼 잇는 기술. 식별자(VNI)가 **24비트**여서 약 1,677만 개의 망을 구분한다. VLAN은 12비트로 4,094개까지이다. 감싸고 푸는 지점을 VTEP라고 한다.\n\n## 자원 활용\n- 라이브 마이그레이션: 실행 중인 가상 머신을 거의 멈추지 않고 다른 호스트로 옮긴다. 메모리를 먼저 복사하고 그사이 바뀐 부분을 거듭 복사한 뒤 아주 짧게 멈춰 전환한다. VMware에서는 vMotion이라고 한다.\n- 오버커밋: 실제 자원보다 많은 가상 자원을 할당한다. 가상 머신들이 동시에 최대로 쓰지 않는다는 점을 이용한다. 지나치면 성능이 떨어진다.\n\n예) 논리 코어 32개인 호스트에 vCPU 4개짜리 가상 머신 20대를 두면 vCPU는 80개이고, 오버커밋 비율은 80 ÷ 32 = 2.5, 즉 2.5:1이다.\n\n## 컨테이너와 가상 머신\n| 구분 | 가상 머신 | 컨테이너 |\n|---|---|---|\n| 운영체제 | 게스트 운영체제를 각각 포함 | 호스트의 **커널을 공유** |\n| 격리 | 강하다 | 프로세스 수준이라 상대적으로 약하다 |\n| 크기, 시작 시간 | GB 단위, 분 단위가 보통 | MB 단위, 초 단위가 보통 |\n\n리눅스 컨테이너는 네임스페이스(보이는 범위 격리)와 cgroups(자원 사용량 제한)로 만든다.\n\n### 도커\n- Dockerfile: 이미지를 만드는 순서를 적은 파일\n- 이미지(Image): 실행에 필요한 것을 담은 **읽기 전용** 묶음. 여러 층(Layer)으로 이루어진다\n- 컨테이너: 이미지를 실행한 것\n- 레지스트리(Registry): 이미지를 저장하고 나누어 주는 곳. 예) Docker Hub\n\n### 쿠버네티스(Kubernetes)\n여러 서버에서 컨테이너의 배치, 확장, 복구를 자동으로 하는 오케스트레이션 도구이다. 배포의 최소 단위는 **파드(Pod)** 이다.\n\n| 위치 | 구성요소 | 역할 |\n|---|---|---|\n| 컨트롤 플레인 | kube-apiserver | 모든 요청을 받는 API 창구 |\n| 컨트롤 플레인 | etcd | 클러스터 상태를 저장하는 키-값 저장소 |\n| 컨트롤 플레인 | kube-scheduler | 파드를 실행할 노드를 고른다 |\n| 컨트롤 플레인 | kube-controller-manager | 원하는 상태가 되도록 조정한다 |\n| 노드 | kubelet | 그 노드에서 파드의 컨테이너가 실행되게 한다 |\n| 노드 | kube-proxy | 서비스로 가는 네트워크 규칙을 관리한다 |\n| 노드 | 컨테이너 런타임 | 컨테이너를 실제로 실행한다 |\n\n## 그 밖의 가상화\n- 데스크톱 가상화(VDI): 개인 데스크톱을 중앙 서버의 가상 머신으로 실행하고 사용자는 화면만 받는다. 데이터가 단말에 남지 않지만 서버나 망이 멈추면 쓸 수 없다.\n- 스토리지 가상화: 여러 저장장치를 하나의 저장 풀로 묶어 필요한 만큼 나누어 준다.",
   "keyPoints": [
    "Type 1 하이퍼바이저는 하드웨어 위에서 바로, Type 2는 호스트 운영체제 위에서 실행된다.",
    "반가상화는 게스트 운영체제를 수정해 하이퍼콜을 쓰고, 전가상화는 수정하지 않는다.",
    "VXLAN은 L2 프레임을 UDP로 감싸며 24비트 VNI로 약 1,677만 개의 망을 구분한다.",
    "컨테이너는 호스트 커널을 공유해 가볍고 빠르지만 격리는 가상 머신보다 약하다.",
    "도커 이미지는 읽기 전용이고, 이를 실행한 것이 컨테이너이다.",
    "쿠버네티스에서 etcd는 상태 저장, kube-scheduler는 노드 선택, kubelet은 노드의 파드 실행을 맡는다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Hypervisor",
     "url": "https://en.wikipedia.org/wiki/Hypervisor"
    },
    {
     "title": "Kubernetes 공식 문서 - Components",
     "url": "https://kubernetes.io/docs/concepts/overview/components/"
    },
    {
     "title": "Wikipedia - Virtual Extensible LAN",
     "url": "https://en.wikipedia.org/wiki/Virtual_Extensible_LAN"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "mw3-u03-c03-q1",
   "conceptId": "mw3-u03-c03",
   "type": "mc",
   "stem": "L2 스위치가 받은 프레임의 목적지 MAC 주소가 MAC 주소 테이블에 없을 때 하는 동작은?",
   "choices": [
    "프레임을 버리고 송신 측에 재전송을 요청한다",
    "기본 게이트웨이가 연결된 포트로만 보낸다",
    "들어온 포트를 제외한 모든 포트로 내보낸다",
    "목적지 주소를 알 때까지 프레임을 저장해 둔다"
   ],
   "answer": 2,
   "explanation": "목적지를 모르는 유니캐스트 프레임은 플러딩한다. 목적지 장비가 응답하면 그 프레임의 출발지 주소를 학습해 다음부터는 해당 포트로만 포워딩한다. L2 스위치는 재전송을 요청하지 않으며 기본 게이트웨이 개념으로 전달하지도 않는다.",
   "difficulty": 1
  },
  {
   "id": "mw3-u03-c03-q2",
   "conceptId": "mw3-u03-c03",
   "type": "mc",
   "stem": "네 스위치의 우선순위와 MAC 주소가 다음과 같을 때 STP 루트 브리지로 선출되는 것은?",
   "code": "SW1  우선순위 32768  MAC 00:10:00:00:00:01\nSW2  우선순위 28672  MAC 00:10:00:00:00:02\nSW3  우선순위 24576  MAC 00:10:00:00:00:0A\nSW4  우선순위 24576  MAC 00:10:00:00:00:0B",
   "choices": [
    "SW3",
    "SW1",
    "SW2",
    "SW4"
   ],
   "answer": 0,
   "explanation": "브리지 ID는 우선순위를 먼저 비교하고 같으면 MAC 주소를 비교하며, 작은 쪽이 이긴다. SW3과 SW4의 우선순위가 24576으로 가장 작고, 그중 MAC 주소는 SW3이 더 작다. SW1은 MAC 주소가 전체에서 가장 작지만 우선순위가 커서 선출되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u03-c03-q3",
   "conceptId": "mw3-u03-c03",
   "type": "short",
   "stem": "IEEE 802.1D STP의 기본 타이머에서 차단(Blocking) 상태의 포트가 Max Age 만료를 기다린 뒤 청취와 학습 상태를 거쳐 전송(Forwarding) 상태가 되기까지 걸리는 최대 시간은 몇 초인지 쓰시오.",
   "answers": [
    [
     "50",
     "50초",
     "50s",
     "50sec"
    ]
   ],
   "explanation": "Max Age 20초에 청취(Listening) 15초와 학습(Learning) 15초를 더해 50초이다. 이 긴 수렴 시간을 줄인 것이 RSTP(IEEE 802.1w)이다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u03-c03-q4",
   "conceptId": "mw3-u03-c03",
   "type": "mc",
   "stem": "스위칭 방식 가운데 처음 64바이트를 받아 충돌로 생긴 조각이 아님을 확인한 뒤 전송을 시작하는 것은?",
   "choices": [
    "저장 후 전송(Store-and-Forward)",
    "컷스루(Cut-through)",
    "플러딩(Flooding)",
    "프래그먼트 프리(Fragment-Free)"
   ],
   "answer": 3,
   "explanation": "이더넷의 최소 프레임이 64바이트이므로 그보다 짧은 것은 충돌 조각으로 보고 거른다. 저장 후 전송은 프레임 전체를 받아 FCS까지 검사하고, 컷스루는 목적지 주소만 읽고 바로 보낸다. 플러딩은 스위칭 방식이 아니라 목적지를 모를 때의 동작이다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u03-c03-q5",
   "conceptId": "mw3-u03-c03",
   "type": "mc",
   "stem": "RSTP(IEEE 802.1w)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "대체 포트(Alternate Port)를 두어 루트 포트 장애 때 빠르게 전환한다",
    "포트 상태를 차단·청취·학습·전송·비활성의 5개로 늘려 안정성을 높였다",
    "기존 STP보다 토폴로지 변화에 빠르게 수렴한다",
    "브리지 ID가 가장 작은 스위치를 루트 브리지로 뽑는 점은 STP와 같다"
   ],
   "answer": 1,
   "explanation": "포트 상태가 5개인 것은 기존 STP(802.1D)이다. RSTP는 폐기(Discarding)·학습·전송의 3개로 줄였다. 대체 포트와 백업 포트를 미리 정해 두어 장애 때 빠르게 전환한다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u03-c03-q6",
   "conceptId": "mw3-u03-c03",
   "type": "mc",
   "stem": "VTP 버전 2를 쓰는 망에서, 자기 스위치의 VLAN은 직접 만들고 지울 수 있지만 다른 스위치의 VTP 광고로 동기화하지는 않고 광고를 트렁크로 전달만 하는 모드는?",
   "choices": [
    "투명(Transparent) 모드",
    "서버(Server) 모드",
    "클라이언트(Client) 모드",
    "액세스(Access) 모드"
   ],
   "answer": 0,
   "explanation": "투명 모드는 자기만의 VLAN 정보를 유지하고 받은 광고는 전달만 한다. 서버 모드는 변경 내용을 도메인 전체에 전파하고, 클라이언트 모드는 VLAN을 직접 만들거나 지울 수 없다. 액세스는 VTP 모드가 아니라 스위치 포트의 종류이다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u03-c05-q1",
   "conceptId": "mw3-u03-c05",
   "type": "mc",
   "stem": "IEEE 802.11 표준과 사용 주파수 대역을 바르게 짝지은 것은?",
   "choices": [
    "802.11a - 2.4GHz",
    "802.11ac - 5GHz",
    "802.11g - 5GHz",
    "802.11b - 5GHz"
   ],
   "answer": 1,
   "explanation": "802.11ac는 5GHz 대역만 사용한다. 802.11a는 5GHz에서 54Mbps, 802.11b는 2.4GHz에서 11Mbps, 802.11g는 2.4GHz에서 54Mbps를 낸다.",
   "difficulty": 1
  },
  {
   "id": "mw3-u03-c05-q2",
   "conceptId": "mw3-u03-c05",
   "type": "mc",
   "stem": "802.11ax(Wi-Fi 6)에서 새로 도입되어, 한 채널의 부반송파를 여러 단말에 나누어 동시에 전송할 수 있게 한 방식은?",
   "choices": [
    "DSSS",
    "CSMA/CD",
    "FHSS",
    "OFDMA"
   ],
   "answer": 3,
   "explanation": "OFDMA는 부반송파 묶음을 단말별로 할당해 밀집 환경의 효율을 높인다. DSSS는 802.11b에서 쓴 대역 확산 방식이고, CSMA/CD는 유선 이더넷의 접근 방식이다. FHSS는 주파수를 도약하며 전송하는 대역 확산 방식이다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u03-c05-q3",
   "conceptId": "mw3-u03-c05",
   "type": "mc",
   "stem": "무선 LAN에서 단말 A와 C는 서로의 신호를 들을 수 없고, 둘 다 가운데 있는 AP와는 통신할 수 있다. 이때 생기는 문제와 이를 줄이는 방법을 바르게 짝지은 것은?",
   "choices": [
    "숨은 단말 문제 - RTS/CTS 교환",
    "노출 단말 문제 - 채널 폭 확대",
    "숨은 단말 문제 - CSMA/CD 적용",
    "노출 단말 문제 - SSID 숨김"
   ],
   "answer": 0,
   "explanation": "서로를 감지하지 못한 두 단말이 동시에 보내 AP에서 충돌하는 것이 숨은 단말 문제이다. AP가 보낸 CTS를 들은 단말이 NAV를 설정하고 기다리므로 충돌이 줄어든다. 무선에서는 송신 중 충돌 감지가 어려워 CSMA/CD를 쓸 수 없고, SSID 숨김은 매체 접근과 관계가 없다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u03-c05-q4",
   "conceptId": "mw3-u03-c05",
   "type": "mc",
   "stem": "2.4GHz 대역에서 이웃한 AP 세 대에 서로 겹치지 않는 채널을 배치하려고 한다. 가장 알맞은 조합은?",
   "choices": [
    "1번, 2번, 3번",
    "1번, 4번, 7번",
    "1번, 6번, 11번",
    "3번, 6번, 9번"
   ],
   "answer": 2,
   "explanation": "2.4GHz 채널은 중심 주파수가 5MHz 간격이고 채널 폭이 20~22MHz이므로 번호가 5 이상 떨어져야 겹치지 않는다. 번호 차이가 1이나 3이면 중심이 5MHz나 15MHz만 떨어져 서로 간섭한다.",
   "difficulty": 1
  },
  {
   "id": "mw3-u03-c05-q5",
   "conceptId": "mw3-u03-c05",
   "type": "short",
   "stem": "802.11 무선 LAN에서 다른 단말이 보낸 프레임의 점유 시간(Duration) 정보를 읽어 그동안 매체가 사용 중이라고 간주하게 하는 타이머로, 가상 반송파 감지에 쓰이는 것의 영문 약어를 쓰시오.",
   "answers": [
    [
     "NAV",
     "Network Allocation Vector",
     "네트워크 할당 벡터",
     "NAV(Network Allocation Vector)"
    ]
   ],
   "explanation": "NAV(Network Allocation Vector)이다. 단말은 실제 신호를 감지하는 물리적 감지와 함께 NAV가 0이 될 때까지 전송을 미룬다. RTS나 CTS를 들은 단말도 NAV를 설정한다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u03-c05-q6",
   "conceptId": "mw3-u03-c05",
   "type": "mc",
   "stem": "무선 LAN 구성 요소에 대한 설명으로 옳은 것은?",
   "choices": [
    "IBSS는 여러 AP를 무선 컨트롤러로 묶어 관리하는 구성이다",
    "ESS는 여러 BSS를 분배 시스템으로 연결하고 같은 SSID를 써서 로밍할 수 있게 한다",
    "BSSID는 사용자가 정하는 무선망의 이름이다",
    "단독형 AP는 CAPWAP으로 컨트롤러에서 설정을 받아야만 동작한다"
   ],
   "answer": 1,
   "explanation": "ESS 안의 AP들은 SSID가 같아 단말이 이동하며 접속을 이어 갈 수 있다. IBSS는 AP 없이 단말끼리 통신하는 애드혹 구성이고, BSSID는 보통 AP의 MAC 주소이며 사용자가 정하는 이름은 SSID이다. CAPWAP은 컨트롤러 기반의 경량 AP가 쓴다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u03-c06-q1",
   "conceptId": "mw3-u03-c06",
   "type": "mc",
   "stem": "1Gbps 포트 48개와 10Gbps 업링크 포트 4개를 가진 스위치가 모든 포트에서 전이중 최고 속도로 동작하려면 스위칭 용량은 최소 얼마여야 하는가?",
   "choices": [
    "88Gbps",
    "96Gbps",
    "176Gbps",
    "352Gbps"
   ],
   "answer": 2,
   "explanation": "포트 속도의 합은 48 × 1 + 4 × 10 = 88Gbps이고, 전이중은 송신과 수신을 함께 하므로 2배인 176Gbps가 필요하다. 88Gbps는 한 방향만 센 값이고, 96Gbps는 업링크를 빠뜨린 값이다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u03-c06-q2",
   "conceptId": "mw3-u03-c06",
   "type": "mc",
   "stem": "고장과 고장 사이의 평균 가동 시간(MTBF)이 4,990시간이고 평균 수리 시간(MTTR)이 10시간인 장비의 가용도는?",
   "choices": [
    "99.8%",
    "98.0%",
    "99.0%",
    "99.98%"
   ],
   "answer": 0,
   "explanation": "가용도 = MTBF ÷ (MTBF + MTTR) = 4,990 ÷ 5,000 = 0.998, 즉 99.8%이다.",
   "difficulty": 1
  },
  {
   "id": "mw3-u03-c06-q3",
   "conceptId": "mw3-u03-c06",
   "type": "mc",
   "stem": "가용도가 0.99인 라우터 1대 뒤에 가용도가 0.9인 서버 2대를 병렬로 두었다. 서버는 1대만 살아 있어도 서비스가 된다. 전체 가용도는 약 얼마인가?",
   "choices": [
    "0.802",
    "0.891",
    "0.990",
    "0.980"
   ],
   "answer": 3,
   "explanation": "서버 병렬 부분은 1 - (1 - 0.9) × (1 - 0.9) = 0.99이다. 이것이 라우터와 직렬이므로 0.99 × 0.99 = 0.9801이다. 0.802는 세 장비를 모두 직렬로 곱한 값이고, 0.891은 서버를 1대만 둔 값이다.",
   "difficulty": 3
  },
  {
   "id": "mw3-u03-c06-q4",
   "conceptId": "mw3-u03-c06",
   "type": "short",
   "stem": "가용도가 99.9%인 시스템의 연간 정지시간은 몇 시간인지 소수 둘째 자리까지 쓰시오. (1년은 365일로 계산)",
   "answers": [
    [
     "8.76",
     "8.76시간",
     "8.76h",
     "8.76hour",
     "8.76hours"
    ]
   ],
   "explanation": "1년은 8,760시간이고 정지 비율은 1 - 0.999 = 0.001이므로 8,760 × 0.001 = 8.76시간이다. 99.99%이면 약 52.6분으로 줄어든다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u03-c06-q5",
   "conceptId": "mw3-u03-c06",
   "type": "mc",
   "stem": "방화벽 같은 정보보호제품의 보안 기능을 ISO/IEC 15408에 따라 평가하고 보증 수준을 EAL 등급으로 나타내는 인증은?",
   "choices": [
    "GS 인증",
    "CC 인증",
    "KC 적합성평가",
    "TTA Verified 인증"
   ],
   "answer": 1,
   "explanation": "CC(공통평가기준) 인증은 정보보호제품의 보안 기능을 평가하며 국내 인증기관은 IT보안인증사무국이다. GS는 소프트웨어 품질, KC 적합성평가는 전파·전자파 영향이 있는 기자재, TTA Verified는 정보통신 제품의 표준 적합성과 상호운용성 등을 본다.",
   "difficulty": 1
  },
  {
   "id": "mw3-u03-c06-q6",
   "conceptId": "mw3-u03-c06",
   "type": "mc",
   "stem": "신뢰성 척도에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "MTTR이 짧을수록 가용도가 높아진다",
    "MTBF가 길수록 고장이 드물게 일어난다",
    "같은 장비를 직렬로 늘릴수록 전체 시스템의 가용도가 높아진다",
    "MTTF는 수리하지 않는 부품의 평균 수명을 나타내는 데 쓴다"
   ],
   "answer": 2,
   "explanation": "직렬 시스템의 가용도는 각 장비 가용도의 곱이므로 장비를 늘릴수록 낮아진다. 가용도를 높이려면 병렬로 이중화해야 한다. MTBF를 늘리거나 MTTR을 줄여도 가용도가 올라간다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u03-c10-q1",
   "conceptId": "mw3-u03-c10",
   "type": "mc",
   "stem": "192.168.20.0/24를 VLSM으로 나누어 호스트가 60대, 28대, 12대인 서브넷에 큰 것부터 앞 주소부터 차례로 할당한다. 호스트 12대인 서브넷에 알맞은 주소는?",
   "choices": [
    "192.168.20.96/28",
    "192.168.20.64/28",
    "192.168.20.96/29",
    "192.168.20.112/28"
   ],
   "answer": 0,
   "explanation": "60대에는 192.168.20.0/26(62대), 28대에는 192.168.20.64/27(30대)을 준다. 그다음 주소인 192.168.20.96부터 12대를 담는 가장 작은 블록은 14대를 쓸 수 있는 /28이다. /29는 6대만 쓸 수 있다.",
   "difficulty": 3
  },
  {
   "id": "mw3-u03-c10-q2",
   "conceptId": "mw3-u03-c10",
   "type": "short",
   "stem": "10.1.8.0/24부터 10.1.15.0/24까지 연속한 8개 네트워크를 하나의 경로로 요약하여 프리픽스 표기로 쓰시오.",
   "answers": [
    [
     "10.1.8.0/21",
     "10.1.8.0 255.255.248.0"
    ]
   ],
   "explanation": "네트워크가 8개(2의 3제곱)이므로 마스크를 24비트에서 3비트 줄여 /21이 된다. 셋째 옥텟 8~15는 앞 5비트(00001)가 같으므로 요약 주소는 10.1.8.0/21이다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u03-c10-q3",
   "conceptId": "mw3-u03-c10",
   "type": "mc",
   "stem": "한 라우터가 같은 목적지 네트워크(프리픽스 길이도 같음)로 가는 경로를 OSPF, RIP, 내부 EIGRP, iBGP로 모두 배웠다. Cisco 기본 관리 거리를 쓸 때 라우팅 테이블에 올라가는 경로는?",
   "choices": [
    "OSPF로 배운 경로",
    "RIP로 배운 경로",
    "iBGP로 배운 경로",
    "내부 EIGRP로 배운 경로"
   ],
   "answer": 3,
   "explanation": "관리 거리가 작을수록 믿을 만한 경로로 본다. 내부 EIGRP는 90으로 OSPF 110, RIP 120, iBGP 200보다 작다.",
   "difficulty": 1
  },
  {
   "id": "mw3-u03-c10-q4",
   "conceptId": "mw3-u03-c10",
   "type": "mc",
   "stem": "OSPF에 대한 설명으로 옳은 것은?",
   "choices": [
    "DR은 인터페이스 우선순위 값이 가장 작은 라우터가 된다",
    "ASBR은 OSPF가 아닌 외부에서 온 경로를 OSPF 안으로 들여온다",
    "ABR은 모든 인터페이스가 한 영역에만 속한 라우터이다",
    "기준 대역폭이 100Mbps일 때 10Mbps 링크의 비용은 1이다"
   ],
   "answer": 1,
   "explanation": "ASBR은 다른 라우팅 도메인과의 경계에서 외부 경로를 들여온다. DR은 우선순위가 가장 높은 라우터가 되고, ABR은 백본과 다른 영역에 함께 걸쳐 있다. 10Mbps 링크의 비용은 100 ÷ 10 = 10이다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u03-c10-q5",
   "conceptId": "mw3-u03-c10",
   "type": "mc",
   "stem": "거리 벡터 라우팅에서 어떤 인터페이스로 배운 경로를 같은 인터페이스로 되돌려 알리되, 거리를 도달 불가(RIP에서는 16)로 적어 루프를 막는 기법은?",
   "choices": [
    "스플릿 호라이즌(Split Horizon)",
    "홀드다운(Hold-down)",
    "포이즌 리버스(Poison Reverse)",
    "경로 재분배(Redistribution)"
   ],
   "answer": 2,
   "explanation": "포이즌 리버스는 배운 쪽으로 경로를 알리되 도달 불가 값으로 알린다. 스플릿 호라이즌은 배운 쪽으로 아예 알리지 않는 기법이고, 홀드다운은 끊긴 경로의 새 정보를 일정 시간 받아들이지 않는 것이다. 재분배는 프로토콜 사이에 경로를 넘겨주는 기능이다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u04-c02-q1",
   "conceptId": "mw3-u04-c02",
   "type": "mc",
   "stem": "ATM에 대한 설명으로 옳은 것은?",
   "choices": [
    "셀은 헤더 5바이트와 데이터 48바이트로 이루어진 고정 길이이다",
    "셀의 길이는 데이터 양에 따라 53바이트까지 늘어난다",
    "가상 회선은 DLCI로 구별한다",
    "AAL5는 항등 비트율 음성 전용 계층이다"
   ],
   "answer": 0,
   "explanation": "ATM 셀은 항상 53바이트이다. DLCI는 프레임 릴레이에서 쓰는 식별자이고 ATM은 VPI와 VCI를 쓴다. 항등 비트율 서비스는 AAL1이 맡고 AAL5는 IP 같은 데이터에 쓴다.",
   "difficulty": 1
  },
  {
   "id": "mw3-u04-c02-q2",
   "conceptId": "mw3-u04-c02",
   "type": "short",
   "stem": "MPLS의 32비트 레이블 항목은 레이블, TC(EXP), S, TTL 필드로 이루어진다. 이 가운데 레이블 값 자체가 차지하는 비트 수를 쓰시오.",
   "answers": [
    [
     "20",
     "20비트",
     "20bit",
     "20bits"
    ]
   ],
   "explanation": "레이블 20비트, TC 3비트, S 1비트, TTL 8비트를 더해 32비트이다. S 비트는 레이블이 여러 개 쌓였을 때 마지막 항목임을 나타낸다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u04-c02-q3",
   "conceptId": "mw3-u04-c02",
   "type": "mc",
   "stem": "MPLS 망에서 들어오는 IP 패킷을 분류해 처음으로 레이블을 붙이고, 망을 나갈 때 레이블을 제거하는 장비는?",
   "choices": [
    "LSR(Label Switching Router)",
    "LSP(Label Switched Path)",
    "LER(Label Edge Router)",
    "LDP(Label Distribution Protocol)"
   ],
   "answer": 2,
   "explanation": "망 경계에 있는 LER이 레이블을 붙이고(Push) 뗀다(Pop). LSR은 망 안쪽에서 레이블을 교환(Swap)한다. LSP는 장비가 아니라 경로이고, LDP는 레이블을 나누어 주는 프로토콜이다.",
   "difficulty": 1
  },
  {
   "id": "mw3-u04-c02-q4",
   "conceptId": "mw3-u04-c02",
   "type": "mc",
   "stem": "CWDM과 DWDM을 비교한 설명으로 옳지 않은 것은?",
   "choices": [
    "CWDM의 파장 간격은 20nm이다",
    "DWDM의 100GHz 간격은 1550nm 부근에서 약 0.8nm에 해당한다",
    "DWDM은 EDFA로 여러 채널을 한꺼번에 증폭할 수 있다",
    "CWDM은 DWDM보다 파장 간격이 좁아 장거리 대용량 전송에 유리하다"
   ],
   "answer": 3,
   "explanation": "CWDM은 간격이 20nm로 넓어 채널 수가 적고 저비용 단거리용이다. DWDM은 0.8nm나 0.4nm처럼 촘촘하게 배치해 대용량 장거리 전송에 쓴다. CWDM은 파장이 넓게 퍼져 있어 EDFA로 전체를 증폭하기 어렵다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u04-c02-q5",
   "conceptId": "mw3-u04-c02",
   "type": "mc",
   "stem": "OTN(ITU-T G.709)에서 고객 신호를 감싸는 순서를 안쪽부터 바르게 나열한 것은?",
   "choices": [
    "ODU → OPU → OTU",
    "OPU → ODU → OTU",
    "OTU → ODU → OPU",
    "OPU → OTU → ODU"
   ],
   "answer": 1,
   "explanation": "고객 신호는 먼저 OPU에 담기고, 경로 감시용 정보가 붙어 ODU가 되며, 구간 감시 정보와 FEC가 더해져 OTU가 된다. 이렇게 감싸기 때문에 디지털 래퍼라고 부른다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u04-c02-q6",
   "conceptId": "mw3-u04-c02",
   "type": "mc",
   "stem": "전송망 보호 절체 방식 가운데 평소에도 운용 경로와 예비 경로 양쪽에 같은 신호를 계속 보내고, 수신 측이 상태가 좋은 쪽을 고르는 것은?",
   "choices": [
    "1+1 방식",
    "1:1 방식",
    "1:N 방식",
    "ECMP 방식"
   ],
   "answer": 0,
   "explanation": "1+1은 송신 측이 늘 두 경로로 보내므로 수신 측의 선택만으로 빠르게 전환된다. 1:1은 평소 운용 경로로만 보내다가 장애 때 예비로 바꾸고, 1:N은 운용 여러 개가 예비 하나를 함께 쓴다. ECMP는 비용이 같은 여러 경로에 트래픽을 나누는 라우팅 기능이다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u04-c04-q1",
   "conceptId": "mw3-u04-c04",
   "type": "mc",
   "stem": "LTE EPC에서 단말의 인증, 위치와 이동성 관리, 페이징을 맡는 제어 평면의 핵심 장비는?",
   "choices": [
    "S-GW",
    "P-GW",
    "PCRF",
    "MME"
   ],
   "answer": 3,
   "explanation": "MME는 사용자 데이터를 직접 나르지 않고 제어 신호를 처리한다. S-GW와 P-GW는 사용자 데이터가 지나가는 관문이고, PCRF는 서비스 품질과 과금 정책을 정한다.",
   "difficulty": 1
  },
  {
   "id": "mw3-u04-c04-q2",
   "conceptId": "mw3-u04-c04",
   "type": "mc",
   "stem": "3G WCDMA 망과 비교한 LTE 망 구조의 특징으로 옳은 것은?",
   "choices": [
    "NodeB와 RNC를 그대로 쓰고 코어망만 회선 교환으로 바꾸었다",
    "RNC가 없어지고 무선 자원 관리 기능이 기지국(eNB)으로 옮겨졌다",
    "음성은 회선 교환, 데이터는 패킷 교환으로 나누어 처리하는 코어망을 쓴다",
    "SGSN과 GGSN이 기지국 안으로 통합되었다"
   ],
   "answer": 1,
   "explanation": "LTE는 RNC를 없애 망의 단계를 줄이고 지연을 낮추었다. 회선 교환과 패킷 교환을 나누는 것은 3G의 구조이고, EPC는 모두 IP 패킷으로 처리한다. SGSN과 GGSN의 역할은 기지국이 아니라 코어망의 MME, S-GW, P-GW가 이어받았다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u04-c04-q3",
   "conceptId": "mw3-u04-c04",
   "type": "short",
   "stem": "다음 설명에 해당하는 5G 코어망(5GC) 기능의 영문 약어를 쓰시오. ① 세션의 설정·변경·해제와 단말 IP 주소 할당을 맡고 사용자 평면을 제어한다. ② 사용자 데이터 패킷을 전달하며 외부 데이터망과 연결된다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "SMF",
     "Session Management Function"
    ],
    [
     "UPF",
     "User Plane Function"
    ]
   ],
   "explanation": "SMF는 세션을 관리하는 제어 평면 기능이고, UPF는 실제 데이터를 나르는 사용자 평면 기능이다. 접속과 이동성 관리는 AMF가 맡는다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u04-c04-q4",
   "conceptId": "mw3-u04-c04",
   "type": "mc",
   "stem": "5G SA(단독모드)에 대한 설명으로 옳은 것은?",
   "choices": [
    "LTE 기지국이 제어 신호를 맡고 코어망은 EPC를 쓴다",
    "LTE 망을 그대로 이용하므로 NSA보다 먼저 쉽게 도입할 수 있다",
    "5G 기지국(gNB)이 5G 코어망(5GC)에 연결되어 제어 신호와 데이터를 모두 처리한다",
    "네트워크 슬라이싱을 쓸 수 없어 NSA로 전환해야 한다"
   ],
   "answer": 2,
   "explanation": "SA는 LTE 망에 기대지 않고 gNB와 5GC만으로 동작하므로 네트워크 슬라이싱 같은 기능을 온전히 쓸 수 있다. LTE 기지국과 EPC를 이용해 빠르게 도입하는 방식은 NSA이다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u04-c04-q5",
   "conceptId": "mw3-u04-c04",
   "type": "mc",
   "stem": "CU·DU·RU로 나눈 5G 기지국 구조에서 프런트홀(Fronthaul)에 해당하는 구간은?",
   "choices": [
    "RU와 DU 사이",
    "DU와 CU 사이",
    "CU와 코어망 사이",
    "UPF와 인터넷 사이"
   ],
   "answer": 0,
   "explanation": "프런트홀은 안테나 쪽의 무선 장치 RU와 DU를 잇는다. DU와 CU 사이는 미드홀, CU와 코어망 사이는 백홀이다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u04-c04-q6",
   "conceptId": "mw3-u04-c04",
   "type": "mc",
   "stem": "하나의 물리적인 5G 망을 서비스 요구에 맞는 여러 개의 독립된 가상 망으로 나누어 제공하는 기술은?",
   "choices": [
    "MEC",
    "네트워크 슬라이싱",
    "IMS",
    "핸드오버"
   ],
   "answer": 1,
   "explanation": "네트워크 슬라이싱은 SDN과 NFV를 바탕으로 eMBB, URLLC, mMTC처럼 요구가 다른 서비스에 별도의 가상 망을 준다. MEC는 서버를 사용자 가까이에 두어 지연을 줄이는 기술이고, IMS는 멀티미디어 세션을 제어하는 구조이다.",
   "difficulty": 1
  },
  {
   "id": "mw3-u04-c06-q1",
   "conceptId": "mw3-u04-c06",
   "type": "mc",
   "stem": "IPTV와 OTT를 비교한 설명으로 옳은 것은?",
   "choices": [
    "OTT는 통신사 전용망에서만 이용할 수 있다",
    "IPTV의 실시간 채널은 시청자마다 별도의 유니캐스트 스트림을 보낸다",
    "OTT는 망 상태와 관계없이 항상 같은 화질로 전송한다",
    "IPTV의 실시간 채널은 통신사 관리망에서 멀티캐스트로 전송해 품질을 보장한다"
   ],
   "answer": 3,
   "explanation": "IPTV는 관리되는 망에서 QoS를 적용하고 실시간 채널은 멀티캐스트로 보낸다. OTT는 일반 인터넷을 쓰므로 망 상태에 따라 화질을 바꾸는 적응형 스트리밍을 쓴다. 시청자마다 따로 보내는 유니캐스트는 VoD와 OTT의 방식이다.",
   "difficulty": 1
  },
  {
   "id": "mw3-u04-c06-q2",
   "conceptId": "mw3-u04-c06",
   "type": "mc",
   "stem": "10Mbps 영상 채널 하나를 같은 공통 구간 뒤의 시청자 50명이 동시에 본다. 이 구간에 필요한 대역폭을 유니캐스트와 멀티캐스트 순으로 바르게 나타낸 것은?",
   "choices": [
    "500Mbps, 10Mbps",
    "10Mbps, 500Mbps",
    "500Mbps, 50Mbps",
    "50Mbps, 10Mbps"
   ],
   "answer": 0,
   "explanation": "유니캐스트는 시청자마다 스트림을 보내므로 10 × 50 = 500Mbps가 필요하다. 멀티캐스트는 공통 구간에 스트림 하나만 흐르고 갈라지는 지점에서 복제되므로 10Mbps이면 된다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u04-c06-q3",
   "conceptId": "mw3-u04-c06",
   "type": "short",
   "stem": "IPTV 셋톱박스가 채널을 바꿀 때 멀티캐스트 그룹에 가입하거나 탈퇴한다는 것을 라우터에 알리는 프로토콜의 영문 약어를 쓰시오. (IPv4 기준)",
   "answers": [
    [
     "IGMP",
     "Internet Group Management Protocol"
    ]
   ],
   "explanation": "IGMP(Internet Group Management Protocol)이다. 채널마다 멀티캐스트 그룹 주소가 다르므로, 채널을 바꾸면 이전 그룹에서 탈퇴하고 새 그룹에 가입한다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u04-c06-q4",
   "conceptId": "mw3-u04-c06",
   "type": "mc",
   "stem": "스마트홈 표준 Matter와 Thread에 대한 설명으로 옳은 것은?",
   "choices": [
    "Matter는 IEEE 802.15.4를 대신하는 물리 계층 표준이다",
    "Thread는 IP를 쓰지 않아 인터넷 프로토콜과 연결할 수 없다",
    "Matter는 응용 계층 표준이고, Thread는 그 아래에서 쓸 수 있는 저전력 메시 네트워크이다",
    "Matter 기기는 Thread로만 연결할 수 있고 Wi-Fi는 쓸 수 없다"
   ],
   "answer": 2,
   "explanation": "Matter는 IPv6 위에서 동작하는 응용 계층 표준으로 Wi-Fi, 이더넷, Thread를 모두 이용할 수 있다. Thread는 IEEE 802.15.4 위에서 IPv6를 쓰는 메시 네트워크이며 경계 라우터를 통해 가정의 IP 망과 이어진다.",
   "difficulty": 2
  },
  {
   "id": "mw3-u04-c06-q5",
   "conceptId": "mw3-u04-c06",
   "type": "mc",
   "stem": "IoT 게이트웨이의 역할로 가장 알맞은 것은?",
   "choices": [
    "사용자의 음성을 인식해 뜻을 해석한다",
    "Zigbee나 블루투스 같은 근거리 통신 기기의 데이터를 모아 IP 망의 플랫폼으로 전달한다",
    "전기 사용량에 따라 요금을 매기고 청구서를 발행한다",
    "영상을 여러 화질의 조각으로 나누어 저장해 둔다"
   ],
   "answer": 1,
   "explanation": "게이트웨이는 서로 다른 통신 방식 사이에서 프로토콜을 변환해 기기를 IP 망에 연결한다. 음성 해석은 AI 음성비서, 화질별 조각 저장은 적응형 스트리밍 서버의 일이다. 요금 계산과 청구는 검침 정보를 받은 공급 회사의 시스템이 한다.",
   "difficulty": 1
  },
  {
   "id": "mw4-u01-c01-q1",
   "conceptId": "mw4-u01-c01",
   "type": "mc",
   "stem": "리눅스 서버의 서비스와 주 설정 파일을 바르게 짝지은 것은? (RHEL 계열 기준)",
   "choices": [
    "NFS - /etc/samba/smb.conf",
    "DNS(BIND) - /etc/named.conf",
    "DHCP - /etc/exports",
    "웹(Apache) - /etc/postfix/main.cf"
   ],
   "answer": 1,
   "explanation": "BIND의 데몬은 named이고 설정 파일은 /etc/named.conf이다. smb.conf는 Samba, /etc/exports는 NFS, main.cf는 메일 서버 Postfix의 설정 파일이다.",
   "difficulty": 1
  },
  {
   "id": "mw4-u01-c01-q2",
   "conceptId": "mw4-u01-c01",
   "type": "short",
   "stem": "umask 값이 022인 사용자가 새로 만드는 일반 파일(①)과 디렉터리(②)의 권한을 각각 세 자리 숫자로 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "644",
     "0644"
    ],
    [
     "755",
     "0755"
    ]
   ],
   "explanation": "기본값인 파일 666, 디렉터리 777에서 umask 022에 해당하는 그룹과 기타의 쓰기 권한을 뺀다. 그래서 파일은 644(rw-r--r--), 디렉터리는 755(rwxr-xr-x)가 된다.",
   "difficulty": 2
  },
  {
   "id": "mw4-u01-c01-q3",
   "conceptId": "mw4-u01-c01",
   "type": "mc",
   "stem": "매주 일요일 오전 3시 15분에 스크립트를 실행하도록 crontab에 등록하려고 한다. 시각을 나타내는 다섯 칸으로 알맞은 것은?",
   "choices": [
    "3 15 * * 0",
    "15 3 0 * *",
    "0 * * 3 15",
    "15 3 * * 0"
   ],
   "answer": 3,
   "explanation": "crontab의 칸은 분, 시, 일, 월, 요일 순이므로 분 15, 시 3, 일과 월은 모두(*), 요일은 일요일인 0(또는 7)이다. 3 15 * * 0은 오후 3시 3분에 실행된다.",
   "difficulty": 2
  },
  {
   "id": "mw4-u01-c01-q4",
   "conceptId": "mw4-u01-c01",
   "type": "mc",
   "stem": "firewalld에서 firewall-cmd --permanent --add-service=https 명령만 실행했을 때의 상태로 옳은 것은?",
   "choices": [
    "영구 설정에는 기록되었지만 다시 읽기(--reload) 전까지 현재 동작에는 적용되지 않는다",
    "현재 동작에 바로 적용되고 재부팅하면 사라진다",
    "현재 동작과 영구 설정에 모두 바로 적용된다",
    "기본 영역이 trusted로 바뀌어 모든 접속이 허용된다"
   ],
   "answer": 0,
   "explanation": "--permanent는 영구 설정만 바꾸므로 firewall-cmd --reload나 서비스 재시작을 해야 현재 동작에 반영된다. 바로 적용되고 재부팅 때 사라지는 것은 이 옵션 없이 추가한 경우이다.",
   "difficulty": 2
  },
  {
   "id": "mw4-u01-c01-q5",
   "conceptId": "mw4-u01-c01",
   "type": "mc",
   "stem": "RHEL 계열 서버에서 SSH 로그인 시도의 성공과 실패 같은 인증 관련 메시지를 확인하려고 할 때 먼저 볼 로그 파일은?",
   "choices": [
    "/var/log/cron",
    "/var/log/maillog",
    "/var/log/secure",
    "/etc/ssh/sshd_config"
   ],
   "answer": 2,
   "explanation": "인증과 보안 관련 메시지는 /var/log/secure에 기록된다. cron은 예약 작업, maillog는 메일 서버의 로그이고, sshd_config는 로그가 아니라 SSH 서버의 설정 파일이다.",
   "difficulty": 1
  },
  {
   "id": "mw4-u01-c01-q6",
   "conceptId": "mw4-u01-c01",
   "type": "mc",
   "stem": "httpd 서비스를 지금 실행하지는 않고 다음 부팅 때부터 자동으로 시작되게만 하려고 한다. 알맞은 명령은?",
   "choices": [
    "systemctl start httpd",
    "systemctl enable httpd",
    "systemctl status httpd",
    "systemctl restart httpd"
   ],
   "answer": 1,
   "explanation": "enable은 부팅 때 자동 시작되도록 등록할 뿐 지금 서비스를 실행하지는 않는다. start는 지금 시작하지만 자동 시작은 등록하지 않는다. status는 상태를 보고, restart는 지금 다시 시작한다.",
   "difficulty": 1
  },
  {
   "id": "mw4-u01-c02-q1",
   "conceptId": "mw4-u01-c02",
   "type": "mc",
   "stem": "Active Directory 환경에서 그룹 정책이 적용되는 순서로 옳은 것은? (강제 적용이나 상속 차단은 없다)",
   "choices": [
    "OU → 도메인 → 사이트 → 로컬",
    "로컬 → 도메인 → 사이트 → OU",
    "로컬 → 사이트 → 도메인 → OU",
    "사이트 → 로컬 → OU → 도메인"
   ],
   "answer": 2,
   "explanation": "그룹 정책은 로컬, 사이트, 도메인, OU 순으로 적용된다. 설정이 충돌하면 나중에 적용된 정책이 남으므로 보통 가장 가까운 OU의 설정이 효력을 갖는다.",
   "difficulty": 2
  },
  {
   "id": "mw4-u01-c02-q2",
   "conceptId": "mw4-u01-c02",
   "type": "mc",
   "stem": "공유 폴더의 공유 권한은 \"읽기\", NTFS 권한은 \"모든 권한\"으로 한 사용자에게 주었다. 이 사용자가 다른 PC에서 네트워크로 접근할 때의 실제 권한은?",
   "choices": [
    "읽기",
    "모든 권한",
    "변경",
    "접근 거부"
   ],
   "answer": 0,
   "explanation": "네트워크로 접근하면 공유 권한과 NTFS 권한 가운데 더 제한적인 쪽이 적용되므로 읽기만 할 수 있다. 서버에 직접 로그온해 접근하면 공유 권한은 적용되지 않아 모든 권한을 쓴다.",
   "difficulty": 2
  },
  {
   "id": "mw4-u01-c02-q3",
   "conceptId": "mw4-u01-c02",
   "type": "short",
   "stem": "Active Directory 도메인 안에서 사용자와 컴퓨터 개체를 묶어 그룹 정책을 연결하거나 관리 권한을 위임하는 데 쓰는 컨테이너의 이름을 쓰시오. (영문 약어 가능)",
   "answers": [
    [
     "OU",
     "조직 구성 단위",
     "조직구성단위",
     "조직 단위",
     "조직단위",
     "Organizational Unit",
     "Organization Unit",
     "OU(Organizational Unit)",
     "조직 구성 단위(OU)",
     "조직 단위(OU)"
    ]
   ],
   "explanation": "OU(Organizational Unit, 조직 구성 단위)이다. 부서나 지역에 맞춰 만들고 정책을 연결한다. 도메인보다 작은 단위이며, 도메인을 묶는 트리나 포리스트와 구별해야 한다.",
   "difficulty": 1
  },
  {
   "id": "mw4-u01-c02-q4",
   "conceptId": "mw4-u01-c02",
   "type": "mc",
   "stem": "Active Directory의 구조에 대한 설명으로 옳은 것은?",
   "choices": [
    "트리는 서로 이어지지 않는 이름 공간을 쓰는 도메인만 묶은 것이다",
    "같은 포리스트의 도메인은 관리자가 트러스트를 직접 만들어야 연결된다",
    "도메인 컨트롤러는 한 도메인에 한 대만 둘 수 있다",
    "포리스트는 스키마와 글로벌 카탈로그를 공유하는 하나 이상의 도메인 묶음이다"
   ],
   "answer": 3,
   "explanation": "포리스트는 Active Directory의 가장 큰 단위로 스키마, 구성, 글로벌 카탈로그를 공유한다. 트리는 이어진 이름 공간을 쓰는 도메인 묶음이고, 같은 포리스트의 도메인은 양방향 전이 트러스트로 자동 연결된다. 도메인 컨트롤러는 여러 대를 두고 서로 복제해 장애에 대비한다.",
   "difficulty": 2
  },
  {
   "id": "mw4-u01-c02-q5",
   "conceptId": "mw4-u01-c02",
   "type": "mc",
   "stem": "Hyper-V에서 가상 머신끼리, 그리고 가상 머신과 호스트 사이는 통신할 수 있지만 외부 물리 네트워크와는 연결되지 않는 가상 스위치는?",
   "choices": [
    "외부(External) 스위치",
    "내부(Internal) 스위치",
    "개인(Private) 스위치",
    "트렁크(Trunk) 스위치"
   ],
   "answer": 1,
   "explanation": "내부 스위치는 같은 호스트의 가상 머신과 호스트 사이의 통신만 제공한다. 외부 스위치는 물리 네트워크 어댑터에 연결되고, 개인 스위치는 가상 머신끼리만 통신하며 호스트와는 통신하지 못한다. 트렁크는 Hyper-V 가상 스위치의 종류가 아니다.",
   "difficulty": 2
  },
  {
   "id": "mw4-u01-c03-q1",
   "conceptId": "mw4-u01-c03",
   "type": "mc",
   "stem": "이중화된 두 서버 사이의 하트비트 회선이 끊겨, 두 서버가 모두 자신이 활성 서버라고 판단하고 공유 자원을 동시에 쓰려고 하는 현상은?",
   "choices": [
    "페일백",
    "브로드캐스트 스톰",
    "스플릿 브레인",
    "콜드 스타트"
   ],
   "answer": 2,
   "explanation": "스플릿 브레인은 공유 데이터의 손상으로 이어질 수 있어 쿼럼이나 펜싱으로 막는다. 페일백은 복구된 원래 서버로 서비스를 되돌리는 것이고, 브로드캐스트 스톰은 네트워크 루프에서 생기는 현상이다.",
   "difficulty": 1
  },
  {
   "id": "mw4-u01-c03-q2",
   "conceptId": "mw4-u01-c03",
   "type": "mc",
   "stem": "일요일 밤에 전체 백업을 하고 월요일부터 토요일까지 매일 밤 증분 백업을 한다. 금요일 낮에 디스크가 고장 났다면 가장 최근 상태로 복원하는 데 필요한 백업본은 모두 몇 개인가?",
   "choices": [
    "1개",
    "2개",
    "6개",
    "5개"
   ],
   "answer": 3,
   "explanation": "증분 백업은 직전 백업 뒤 바뀐 것만 담으므로 전체(일)와 월, 화, 수, 목요일의 증분이 모두 필요해 5개이다. 금요일 밤 백업은 아직 하지 않았다. 차등 백업이었다면 일요일의 전체와 목요일의 차등, 2개로 충분하다.",
   "difficulty": 2
  },
  {
   "id": "mw4-u01-c03-q3",
   "conceptId": "mw4-u01-c03",
   "type": "short",
   "stem": "다음 설명에 해당하는 재해복구 지표의 영문 약어를 쓰시오. ① 서비스가 중단된 뒤 다시 살리기까지 허용하는 최대 시간 ② 재해 때 잃어도 되는 데이터의 양을 시점(시간)으로 나타낸 목표",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "RTO",
     "Recovery Time Objective"
    ],
    [
     "RPO",
     "Recovery Point Objective"
    ]
   ],
   "explanation": "RTO(Recovery Time Objective)는 복구에 걸리는 시간의 목표이고, RPO(Recovery Point Objective)는 어느 시점의 데이터까지 되살릴지의 목표이다. RPO를 줄이려면 백업 주기를 짧게 하거나 실시간 복제를 쓴다.",
   "difficulty": 1
  },
  {
   "id": "mw4-u01-c03-q4",
   "conceptId": "mw4-u01-c03",
   "type": "mc",
   "stem": "재해복구 사이트 가운데 공간과 전원, 냉방 같은 기반 시설만 갖추고 재해가 나면 장비를 들여와 설치하는 것은?",
   "choices": [
    "콜드 사이트",
    "미러 사이트",
    "핫 사이트",
    "웜 사이트"
   ],
   "answer": 0,
   "explanation": "콜드 사이트는 유지 비용이 가장 적지만 복구에 가장 오래 걸린다. 미러는 주 센터와 함께 실시간으로 운영하고, 핫은 같은 수준의 장비를 대기시키며, 웜은 중요한 장비 일부만 갖춘다.",
   "difficulty": 1
  },
  {
   "id": "mw4-u01-c03-q5",
   "conceptId": "mw4-u01-c03",
   "type": "mc",
   "stem": "스냅샷과 복제, 백업에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "동기 복제는 RPO를 0에 가깝게 할 수 있지만 거리가 멀면 쓰기가 느려진다",
    "같은 저장장치에 스냅샷을 자주 만들면 저장장치가 고장 나도 복구할 수 있으므로 백업이 필요 없다",
    "비동기 복제는 먼 거리에 알맞지만 일부 데이터를 잃을 수 있다",
    "복제만 쓰면 실수로 지운 내용도 상대편에 반영될 수 있다"
   ],
   "answer": 1,
   "explanation": "스냅샷이 원본과 같은 저장장치에 있으면 장치가 고장 날 때 함께 잃는다. 그래서 다른 매체와 다른 장소에 백업본을 따로 두어야 한다. 복제는 변경을 그대로 옮기므로 삭제 실수까지 반영된다.",
   "difficulty": 2
  },
  {
   "id": "mw4-u01-c03-q6",
   "conceptId": "mw4-u01-c03",
   "type": "mc",
   "stem": "서버 보안 설정으로 적절하지 않은 것은?",
   "choices": [
    "사용하지 않는 서비스와 포트를 비활성화한다",
    "퇴직자 계정과 쓰지 않는 기본 계정을 제거하거나 잠근다",
    "관리 편의를 위해 root 계정의 직접 원격 로그인을 모든 주소에 허용한다",
    "로그를 별도의 로그 서버로도 전송하고 시각을 NTP로 맞춘다"
   ],
   "answer": 2,
   "explanation": "root의 직접 원격 로그인은 막고, 일반 계정으로 접속한 뒤 필요한 권한만 쓰게 해야 한다. 불필요한 서비스와 계정을 없애면 공격 지점이 줄고, 로그를 따로 보관하면 침해 때 기록이 지워지는 것에 대비할 수 있다.",
   "difficulty": 1
  },
  {
   "id": "mw4-u01-c04-q1",
   "conceptId": "mw4-u01-c04",
   "type": "mc",
   "stem": "Type 1 하이퍼바이저에 대한 설명으로 옳은 것은?",
   "choices": [
    "일반 운영체제에 설치한 응용 프로그램으로 실행되며 VirtualBox가 대표적인 예이다",
    "호스트 운영체제의 커널을 공유해 게스트 운영체제가 필요 없다",
    "개인 PC의 시험 환경에만 쓰이고 데이터센터에서는 쓰지 않는다",
    "물리 하드웨어 위에서 바로 실행되며 VMware ESXi가 대표적인 예이다"
   ],
   "answer": 3,
   "explanation": "Type 1은 하드웨어를 직접 제어해 성능이 좋아 데이터센터에서 주로 쓴다. 일반 운영체제 위에서 실행되는 VirtualBox는 Type 2이다. 호스트 커널을 공유하는 것은 컨테이너의 특징이다.",
   "difficulty": 1
  },
  {
   "id": "mw4-u01-c04-q2",
   "conceptId": "mw4-u01-c04",
   "type": "mc",
   "stem": "반가상화(Para-virtualization)의 특징으로 옳은 것은?",
   "choices": [
    "게스트 운영체제의 커널을 수정해 하이퍼콜로 하이퍼바이저에 요청한다",
    "게스트 운영체제를 전혀 수정하지 않고 하드웨어 전체를 흉내 낸다",
    "게스트 운영체제 없이 호스트 커널만으로 응용 프로그램을 격리한다",
    "하이퍼바이저 없이 CPU의 가상화 기능만으로 동작한다"
   ],
   "answer": 0,
   "explanation": "반가상화는 게스트가 가상화 환경임을 알고 하이퍼콜을 쓰므로 부담이 적지만 커널을 수정해야 한다. 수정 없이 하드웨어를 흉내 내는 것은 전가상화이고, 호스트 커널을 공유해 격리하는 것은 컨테이너이다. CPU의 가상화 기능(VT-x, AMD-V)도 하이퍼바이저가 이용하는 것이다.",
   "difficulty": 2
  },
  {
   "id": "mw4-u01-c04-q3",
   "conceptId": "mw4-u01-c04",
   "type": "mc",
   "stem": "VXLAN에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "L2 프레임을 UDP 데이터그램으로 감싸 전송한다",
    "12비트 식별자를 써서 최대 4,094개의 망을 구분한다",
    "감싸고 푸는 지점을 VTEP라고 한다",
    "L3 망으로 떨어진 곳 사이에도 같은 L2 망을 만들 수 있다"
   ],
   "answer": 1,
   "explanation": "12비트로 4,094개를 구분하는 것은 802.1Q VLAN이다. VXLAN의 VNI는 24비트이므로 2의 24제곱, 약 1,677만 개를 구분한다. VTEP가 L2 프레임을 UDP로 감싸 L3 망을 건너게 한다.",
   "difficulty": 2
  },
  {
   "id": "mw4-u01-c04-q4",
   "conceptId": "mw4-u01-c04",
   "type": "mc",
   "stem": "가상 머신과 비교한 컨테이너의 특징으로 옳은 것은?",
   "choices": [
    "컨테이너마다 게스트 운영체제 전체를 포함해 격리가 더 강하다",
    "하이퍼바이저가 가상 하드웨어를 만들어 주어야만 실행된다",
    "호스트 운영체제의 커널을 공유하므로 이미지가 작고 시작이 빠르다",
    "실행 중에 바뀐 내용이 원본 이미지에 바로 기록된다"
   ],
   "answer": 2,
   "explanation": "컨테이너는 게스트 운영체제 없이 호스트 커널을 함께 쓰므로 가볍고 빠르다. 그 대신 프로세스 수준의 격리여서 가상 머신보다 격리가 약하다. 이미지는 읽기 전용이므로 실행 중에 바뀐 내용이 이미지에 기록되지 않는다.",
   "difficulty": 1
  },
  {
   "id": "mw4-u01-c04-q5",
   "conceptId": "mw4-u01-c04",
   "type": "short",
   "stem": "쿠버네티스에서 각 노드에서 동작하며, 그 노드에 배정된 파드의 컨테이너가 실행되고 있도록 관리하는 구성요소의 이름을 영문으로 쓰시오.",
   "answers": [
    [
     "kubelet",
     "kubelet(큐블릿)",
     "쿠블릿",
     "큐블릿"
    ]
   ],
   "explanation": "kubelet이다. 파드를 어느 노드에 둘지 고르는 것은 컨트롤 플레인의 kube-scheduler이고, 클러스터의 상태는 etcd에 저장된다. 노드에서 서비스로 가는 네트워크 규칙은 kube-proxy가 관리한다.",
   "difficulty": 2
  },
  {
   "id": "mw4-u01-c04-q6",
   "conceptId": "mw4-u01-c04",
   "type": "mc",
   "stem": "논리 코어가 24개인 호스트에 vCPU 6개씩 할당한 가상 머신 12대를 운영한다. vCPU 오버커밋 비율(vCPU : 논리 코어)은?",
   "choices": [
    "3:1",
    "2:1",
    "4:1",
    "6:1"
   ],
   "answer": 0,
   "explanation": "할당한 vCPU는 6 × 12 = 72개이고 논리 코어는 24개이므로 72 ÷ 24 = 3, 즉 3:1이다. 비율이 지나치게 높으면 가상 머신들이 CPU를 기다리느라 성능이 떨어진다.",
   "difficulty": 2
  }
 ]
}
);
