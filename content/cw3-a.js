window.BB_CONTENT.push(
{
 "file": "cw3-a",
 "concepts": [
  {
   "id": "cw3-u01-c01",
   "summary": "가입자 회선은 전화국(교환국)과 가입자 단말을 잇는 회선이고, 가입자망은 이 구간을 이루는 망이다. MDF에서 댁내까지의 구조(피더망·배선망·인입선)와 xDSL·HFC·ISDN·FTTH 같은 가입자망 종류의 특징을 구분하는 문제가 나온다.",
   "body": "## 가입자 회선(Subscriber Line)\n가입자 회선은 전화국(교환국)의 교환기와 가입자 단말(전화기, 모뎀 등)을 잇는 회선이다. 가입자 선로, 로컬 루프(local loop)라고도 하며, 통신망의 마지막 구간이라는 뜻에서 라스트 마일(last mile)이라고도 부른다. 전통적인 전화 가입자 회선은 가입자마다 구리 꼬임쌍선(twisted pair) 한 쌍을 쓴다.\n\n## 전화 가입자망의 구조\n전화(PSTN) 가입자망은 전화국의 주배선반(MDF)에서 가입자 댁내까지 이어지는 구간이다.\n\n| 구성 | 역할 |\n|---|---|\n| 주배선반(MDF, Main Distribution Frame) | 국사 안에서 바깥 가입자 케이블과 교환기 쪽 회선을 점퍼선으로 연결하는 배선반. 보안기(과전압 보호)를 달고 회선 시험점 역할도 한다 |\n| 피더망(Feeder) | MDF에 연결된 대용량 피더 케이블이 가입자 부근의 피더 종단까지 포설된 부분 |\n| 배선망(Distribution) | 피더 종단에서 갈라져 접속단자함을 거쳐 가입자 쪽으로 가는 부분 |\n| 인입선(Drop) | 단자함에서 가입자 건물(댁내)로 끌어들이는 선 |\n\n```fig 전화 가입자망의 구조: 전화국 MDF에서 나온 피더 케이블이 피더 종단과 단자함을 거치며 갈라져 인입선으로 댁내까지 이어진다\n<svg viewBox=\"0 0 400 276\">\n  <rect class=\"dash s-pencil\" x=\"6\" y=\"92\" width=\"128\" height=\"96\"/>\n  <text class=\"t-sm t-b\" x=\"70\" y=\"80\">전화국(국사)</text>\n  <rect class=\"f-soft\" x=\"12\" y=\"122\" width=\"52\" height=\"36\"/>\n  <text class=\"t-sm\" x=\"38\" y=\"140\">교환기</text>\n  <rect class=\"f-mark\" x=\"84\" y=\"122\" width=\"42\" height=\"36\"/>\n  <text class=\"t-sm t-b\" x=\"105\" y=\"140\">MDF</text>\n  <line x1=\"64\" y1=\"140\" x2=\"84\" y2=\"140\"/>\n  <text class=\"t-sm t-pencil\" x=\"70\" y=\"175\">MDF에서 점퍼선 연결</text>\n  <line class=\"w3\" x1=\"126\" y1=\"140\" x2=\"186\" y2=\"140\"/>\n  <rect class=\"f-soft\" x=\"186\" y=\"120\" width=\"40\" height=\"40\"/>\n  <text class=\"t-sm\" x=\"206\" y=\"132\">피더</text>\n  <text class=\"t-sm\" x=\"206\" y=\"148\">종단</text>\n  <path class=\"w2\" d=\"M226 140 H242 V82 H258\"/>\n  <rect class=\"f-soft\" x=\"258\" y=\"66\" width=\"46\" height=\"32\"/>\n  <text class=\"t-sm\" x=\"281\" y=\"82\">단자함</text>\n  <path class=\"w1\" d=\"M304 82 H326 V54 H348\"/>\n  <rect class=\"f-paper\" x=\"348\" y=\"40\" width=\"46\" height=\"28\"/>\n  <text class=\"t-sm\" x=\"371\" y=\"54\">댁내</text>\n  <path class=\"w1\" d=\"M304 82 H326 V110 H348\"/>\n  <rect class=\"f-paper\" x=\"348\" y=\"96\" width=\"46\" height=\"28\"/>\n  <text class=\"t-sm\" x=\"371\" y=\"110\">댁내</text>\n  <path class=\"w2\" d=\"M226 140 H242 V198 H258\"/>\n  <rect class=\"f-soft\" x=\"258\" y=\"182\" width=\"46\" height=\"32\"/>\n  <text class=\"t-sm\" x=\"281\" y=\"198\">단자함</text>\n  <path class=\"w1\" d=\"M304 198 H326 V170 H348\"/>\n  <rect class=\"f-paper\" x=\"348\" y=\"156\" width=\"46\" height=\"28\"/>\n  <text class=\"t-sm\" x=\"371\" y=\"170\">댁내</text>\n  <path class=\"w1\" d=\"M304 198 H326 V226 H348\"/>\n  <rect class=\"f-paper\" x=\"348\" y=\"212\" width=\"46\" height=\"28\"/>\n  <text class=\"t-sm\" x=\"371\" y=\"226\">댁내</text>\n  <text class=\"t-sm t-b\" x=\"371\" y=\"30\">가입자</text>\n  <path class=\"s-blue\" d=\"M107 250 V256 H204 V250\"/>\n  <text class=\"t-sm t-b\" x=\"155.5\" y=\"267\">피더망</text>\n  <path class=\"s-ok\" d=\"M208 250 V256 H279 V250\"/>\n  <text class=\"t-sm t-b\" x=\"243.5\" y=\"267\">배선망</text>\n  <path class=\"w1\" d=\"M283 250 V256 H346 V250\"/>\n  <text class=\"t-sm t-b\" x=\"314.5\" y=\"267\">인입선</text>\n</svg>\n```\n\n> 흐름 암기: 교환기 → MDF → 피더 케이블 → 배선 케이블·단자함 → 인입선 → 댁내 단말\n\n## 가입자망의 종류\n| 종류 | 전송 매체 | 특징 |\n|---|---|---|\n| 전화망(PSTN) 가입자선 | 구리 꼬임쌍선 | 아날로그 음성 전송 |\n| ISDN | 구리 꼬임쌍선 | 디지털 가입자 회선. 기본 접속(BRI)은 2B+D로, B채널(64kbps) 2개와 D채널(16kbps) 1개를 합해 144kbps. B채널은 음성·데이터, D채널은 신호·제어용 |\n| xDSL | 기존 전화 구리선 | 음성보다 높은 주파수 대역으로 고속 데이터 전송 |\n| HFC(Hybrid Fiber Coax) | 광케이블 + 동축케이블 | 케이블TV망. 헤드엔드에서 광노드까지는 광케이블, 광노드에서 가입자까지는 동축케이블. 케이블 모뎀(DOCSIS)으로 인터넷 제공 |\n| 광가입자망(FTTx) | 광케이블 | 광섬유를 가입자 가까이 또는 댁내까지 포설. 구조는 '광 액세스 네트워크'에서 다룬다 |\n\n## xDSL(Digital Subscriber Line)\nxDSL은 이미 깔린 전화 구리선을 그대로 써서 고속 데이터를 보내는 기술의 통칭이다. x 자리에 방식 이름이 들어간다.\n- ADSL(Asymmetric DSL): 비대칭형. 하향(국 → 가입자) 속도가 상향보다 빠르다. 내려받는 양이 많은 인터넷 이용에 맞다. 변조는 DMT(Discrete MultiTone) 방식이다.\n- VDSL(Very high-bit-rate DSL): 매우 빠르지만 전송 거리가 짧다.\n- SDSL·HDSL: 상향과 하향 속도가 같은 대칭형이다.\n- 국사에서 멀어질수록(선로가 길수록) 쓸 수 있는 대역이 줄어 속도가 떨어진다.\n\n### 음성과 데이터의 분리\nADSL은 한 전화선에서 음성은 낮은 대역을, 데이터는 그보다 높은 대역(ADSL Annex A 기준 상향 약 26~138kHz, 하향 약 138~1,104kHz)을 쓴다. 스플리터(splitter, DSL 필터)가 두 대역을 나누므로 전화 통화와 인터넷을 동시에 쓸 수 있다.\n\n> xDSL = 기존 전화선 재활용, ADSL = 하향 > 상향(비대칭), 음성·데이터 분리 장치 = 스플리터, HFC = 광 + 동축.",
   "keyPoints": [
    "가입자 회선(로컬 루프)은 전화국 교환기와 가입자 단말을 잇는 회선이다.",
    "전화 가입자망은 MDF → 피더 케이블 → 배선 케이블·단자함 → 인입선 → 댁내 순서로 이어진다.",
    "MDF(주배선반)는 국사에서 외부 케이블과 교환기 회선을 점퍼선으로 연결하고 보안·시험점 역할을 한다.",
    "ADSL은 기존 전화선을 쓰는 비대칭(하향 > 상향) 방식이며, 스플리터로 음성과 데이터를 분리해 동시에 쓴다.",
    "HFC는 광케이블과 동축케이블을 함께 쓰는 케이블TV 가입자망이다.",
    "ISDN 기본 접속(BRI)은 2B+D = 64 + 64 + 16 = 144kbps이다."
   ],
   "sources": [
    {
     "title": "Wikipedia: Asymmetric digital subscriber line (주파수 대역, 스플리터, DMT)",
     "url": "https://en.wikipedia.org/wiki/Asymmetric_digital_subscriber_line"
    },
    {
     "title": "Wikipedia: Digital subscriber line (대칭/비대칭 방식, 거리와 속도)",
     "url": "https://en.wikipedia.org/wiki/Digital_subscriber_line"
    },
    {
     "title": "한국과학기술정보 논문(가입자망의 피더망·배선망 구성)",
     "url": "https://koreascience.or.kr/article/JAKO200165349398604.pdf"
    }
   ]
  },
  {
   "id": "cw3-u01-c02",
   "summary": "교환은 여러 단말 가운데 통신하려는 상대끼리 통신로를 이어 주는 기능이다. 회선교환과 축적교환(메시지교환·패킷교환), 패킷교환의 데이터그램·가상회선 방식 차이, 교환기 가입자 회로의 BORSCHT 기능이 출제된다.",
   "body": "## 교환(Switching)이 필요한 이유\n단말 n대를 모두 서로 직접 연결하면 n(n-1)/2개의 회선이 필요하다. 그래서 단말을 교환기에 연결해 두고, 통신할 때만 교환기가 상대와의 통신로를 이어 준다.\n\n## 교환 방식의 분류\n- 회선교환(Circuit Switching)\n- 축적교환(Store-and-Forward): 메시지교환, 패킷교환(데이터그램 방식, 가상회선 방식)\n\n## 회선교환\n통신 전에 송신자와 수신자 사이에 경로(회선)를 먼저 설정하고, 통신이 끝날 때까지 그 회선을 독점한다. 순서는 회선 설정 → 데이터 전송 → 회선 해제이다.\n- 경로가 고정되어 전송 지연이 짧고 일정하다. 실시간 음성 통화(전화망)에 적합하다.\n- 말하지 않는 동안에도 회선을 점유하므로 회선 이용 효율이 낮다.\n- 대역폭이 미리 확보되므로 통신 중 품질이 보장된다.\n\n## 메시지교환\n메시지를 나누지 않고 전체를 하나의 단위로 교환기에 저장했다가 다음 교환기로 넘긴다. 전용 경로를 미리 잡지 않는다.\n- 메시지 길이와 거치는 교환기 수만큼 지연이 커지고, 대기도 생긴다. 실시간 대화형 통신에 맞지 않는다.\n- 전보, 전자우편처럼 지연이 허용되는 서비스에 쓰였다.\n\n## 패킷교환\n데이터를 짧은 패킷으로 나누고, 각 패킷에 헤더(주소 등 제어 정보)를 붙여 축적 후 전송한다. 메시지교환을 개량한 방식이다.\n- 회선을 필요할 때만 나눠 쓰므로(통계적 다중화) 회선 효율이 높다.\n- 교환기가 저장했다가 보내므로 속도가 다른 단말끼리도 통신할 수 있다.\n- 노드나 회선에 장애가 나면 다른 경로로 우회할 수 있다.\n- 대역폭이 보장되지 않아 트래픽이 몰리면 지연이 늘어난다.\n\n| 구분 | 데이터그램(Datagram) | 가상회선(Virtual Circuit) |\n|---|---|---|\n| 연결 설정 | 없음(비연결형) | 전송 전에 논리적 연결 설정(연결형) |\n| 경로 | 패킷마다 독립적으로 결정, 서로 다를 수 있음 | 설정된 하나의 경로로 모든 패킷 전송 |\n| 도착 순서 | 바뀔 수 있어 수신 측이 순서 번호로 재조립 | 보낸 순서대로 도착 |\n| 헤더의 주소 | 패킷마다 전체 목적지 주소 | 짧은 연결 식별자(논리 채널 번호) |\n| 예 | IP, UDP, 이더넷 | X.25, 프레임 릴레이 |\n\n```fig 회선교환은 정해 둔 한 경로를 독점하고, 패킷교환의 가상회선은 한 경로로, 데이터그램은 패킷마다 경로를 따로 정한다\n<svg viewBox=\"0 0 400 330\">\n  <g transform=\"translate(0,4)\">\n    <text class=\"t-l t-b\" x=\"6\" y=\"10\">회선교환</text>\n    <text class=\"t-l t-sm t-pencil\" x=\"78\" y=\"10\">통신 전에 경로를 설정하고 끝날 때까지 독점</text>\n    <line class=\"s-pencil\" x1=\"110\" y1=\"55\" x2=\"190\" y2=\"82\"/>\n    <line class=\"s-pencil\" x1=\"190\" y1=\"82\" x2=\"270\" y2=\"55\"/>\n    <line class=\"s-blue w3\" x1=\"62\" y1=\"55\" x2=\"110\" y2=\"55\"/>\n    <line class=\"s-blue w3\" x1=\"110\" y1=\"55\" x2=\"190\" y2=\"28\"/>\n    <line class=\"s-blue w3\" x1=\"190\" y1=\"28\" x2=\"270\" y2=\"55\"/>\n    <line class=\"s-blue w3\" x1=\"270\" y1=\"55\" x2=\"338\" y2=\"55\"/>\n    <rect class=\"f-soft\" x=\"6\" y=\"41\" width=\"56\" height=\"28\"/><text x=\"34\" y=\"55\">송신자</text>\n    <rect class=\"f-soft\" x=\"338\" y=\"41\" width=\"56\" height=\"28\"/><text x=\"366\" y=\"55\">수신자</text>\n    <circle class=\"f-paper\" cx=\"110\" cy=\"55\" r=\"11\"/>\n    <circle class=\"f-paper\" cx=\"190\" cy=\"28\" r=\"11\"/>\n    <circle class=\"f-paper\" cx=\"190\" cy=\"82\" r=\"11\"/>\n    <circle class=\"f-paper\" cx=\"270\" cy=\"55\" r=\"11\"/>\n    <text class=\"t-sm t-blue\" x=\"304\" y=\"80\">전용 회선</text>\n  </g>\n  <line class=\"s-rule\" x1=\"6\" y1=\"108\" x2=\"394\" y2=\"108\"/>\n  <g transform=\"translate(0,114)\">\n    <text class=\"t-l t-b\" x=\"6\" y=\"10\">패킷교환: 가상회선</text>\n    <text class=\"t-l t-sm t-pencil\" x=\"146\" y=\"10\">설정된 한 경로로, 보낸 순서대로</text>\n    <line class=\"s-pencil\" x1=\"110\" y1=\"55\" x2=\"190\" y2=\"82\"/>\n    <line class=\"s-pencil\" x1=\"190\" y1=\"82\" x2=\"270\" y2=\"55\"/>\n    <line class=\"s-blue dash\" x1=\"62\" y1=\"55\" x2=\"110\" y2=\"55\"/>\n    <line class=\"s-blue dash\" x1=\"110\" y1=\"55\" x2=\"190\" y2=\"28\"/>\n    <line class=\"s-blue dash\" x1=\"190\" y1=\"28\" x2=\"270\" y2=\"55\"/>\n    <line class=\"s-blue dash\" x1=\"270\" y1=\"55\" x2=\"338\" y2=\"55\"/>\n    <rect class=\"f-soft\" x=\"6\" y=\"41\" width=\"56\" height=\"28\"/><text x=\"34\" y=\"55\">송신자</text>\n    <rect class=\"f-soft\" x=\"338\" y=\"41\" width=\"56\" height=\"28\"/><text x=\"366\" y=\"55\">수신자</text>\n    <circle class=\"f-paper\" cx=\"110\" cy=\"55\" r=\"11\"/>\n    <circle class=\"f-paper\" cx=\"190\" cy=\"28\" r=\"11\"/>\n    <circle class=\"f-paper\" cx=\"190\" cy=\"82\" r=\"11\"/>\n    <circle class=\"f-paper\" cx=\"270\" cy=\"55\" r=\"11\"/>\n    <rect class=\"f-mark\" x=\"295\" y=\"47\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"303\" y=\"55\">1</text>\n    <rect class=\"f-mark\" x=\"222\" y=\"33\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"230\" y=\"41\">2</text>\n    <rect class=\"f-mark\" x=\"142\" y=\"33\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"150\" y=\"41\">3</text>\n    <text class=\"t-sm t-blue\" x=\"304\" y=\"80\">논리적 연결</text>\n  </g>\n  <line class=\"s-rule\" x1=\"6\" y1=\"216\" x2=\"394\" y2=\"216\"/>\n  <g transform=\"translate(0,222)\">\n    <text class=\"t-l t-b\" x=\"6\" y=\"10\">패킷교환: 데이터그램</text>\n    <text class=\"t-l t-sm t-pencil\" x=\"160\" y=\"10\">패킷마다 경로를 따로 정함</text>\n    <line class=\"s-pencil\" x1=\"62\" y1=\"55\" x2=\"110\" y2=\"55\"/>\n    <line class=\"s-pencil\" x1=\"110\" y1=\"55\" x2=\"190\" y2=\"28\"/>\n    <line class=\"s-pencil\" x1=\"190\" y1=\"28\" x2=\"270\" y2=\"55\"/>\n    <line class=\"s-pencil\" x1=\"110\" y1=\"55\" x2=\"190\" y2=\"82\"/>\n    <line class=\"s-pencil\" x1=\"190\" y1=\"82\" x2=\"270\" y2=\"55\"/>\n    <line class=\"s-pencil\" x1=\"270\" y1=\"55\" x2=\"338\" y2=\"55\"/>\n    <rect class=\"f-soft\" x=\"6\" y=\"41\" width=\"56\" height=\"28\"/><text x=\"34\" y=\"55\">송신자</text>\n    <rect class=\"f-soft\" x=\"338\" y=\"41\" width=\"56\" height=\"28\"/><text x=\"366\" y=\"55\">수신자</text>\n    <circle class=\"f-paper\" cx=\"110\" cy=\"55\" r=\"11\"/>\n    <circle class=\"f-paper\" cx=\"190\" cy=\"28\" r=\"11\"/>\n    <circle class=\"f-paper\" cx=\"190\" cy=\"82\" r=\"11\"/>\n    <circle class=\"f-paper\" cx=\"270\" cy=\"55\" r=\"11\"/>\n    <rect class=\"f-mark\" x=\"206\" y=\"28\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"214\" y=\"36\">1</text>\n    <rect class=\"f-mark\" x=\"238\" y=\"55\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"246\" y=\"63\">2</text>\n    <rect class=\"f-mark\" x=\"142\" y=\"33\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"150\" y=\"41\">3</text>\n    <text class=\"t-r t-sm t-pencil\" x=\"394\" y=\"88\">수신 측이 순서 번호로 재조립</text>\n  </g>\n  <circle class=\"f-paper\" cx=\"14\" cy=\"316\" r=\"5\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"24\" y=\"316\">교환기</text>\n</svg>\n```\n\n## 세 방식 비교\n| 항목 | 회선교환 | 메시지교환 | 패킷교환 |\n|---|---|---|---|\n| 경로 | 통신 전 전용 회선 설정 | 미리 설정 안 함 | 데이터그램은 설정 안 함, 가상회선은 논리적 설정 |\n| 전송 단위 | 연속 신호 | 메시지 전체 | 패킷 |\n| 지연 | 짧고 일정 | 큼 | 중간(변동 있음) |\n| 회선 효율 | 낮음 | 높음 | 높음 |\n\n## 교환기의 가입자 회로: BORSCHT\n교환기의 가입자 회로(가입자 선로 인터페이스)가 하는 7가지 기능의 머리글자이다.\n\n| 문자 | 기능 |\n|---|---|\n| B(Battery feed) | 가입자 선로에 통화 전원 공급 |\n| O(Overvoltage protection) | 선로에 들어오는 과전압으로부터 교환기 보호 |\n| R(Ringing) | 착신 가입자에게 호출(벨) 신호 송출 |\n| S(Supervision, 자료에 따라 Signaling) | 루프 전류로 송수화기 들림(off-hook)·놓임(on-hook) 감시와 신호 처리 |\n| C(Coding) | 아날로그 음성과 디지털 신호의 변환(A/D·D/A, 코덱) |\n| H(Hybrid) | 2선식 가입자 선로와 4선식 교환기 내부 회로 사이의 변환 |\n| T(Testing) | 선로와 회로 시험 |\n\n> 회선교환 = 전화(실시간, 독점), 메시지교환 = 전보·메일(통째로 저장), 패킷교환 = 데이터(쪼개서 저장 후 전송). 데이터그램 = 패킷마다 각자 길 찾기, 가상회선 = 정해진 길로 순서대로.",
   "keyPoints": [
    "회선교환은 통신 전 전용 경로를 설정해 독점하므로 지연이 짧고 일정하지만 회선 효율이 낮다.",
    "메시지교환은 메시지 전체를 저장 후 전달(축적교환)하며 지연이 커서 실시간 통신에 맞지 않는다.",
    "패킷교환은 데이터를 패킷으로 나눠 축적 후 전송하며 회선 효율이 높고 장애 시 우회할 수 있다.",
    "데이터그램은 연결 설정 없이 패킷마다 경로가 달라 순서가 바뀔 수 있고, 가상회선은 논리적 연결을 먼저 설정해 순서대로 전달한다.",
    "BORSCHT는 가입자 회로 기능(급전, 과전압 보호, 호출, 감시, 부호화, 2선/4선 변환, 시험)이다."
   ],
   "sources": [
    {
     "title": "Wikipedia: Packet switching (데이터그램과 가상회선 방식, 회선교환과 비교)",
     "url": "https://en.wikipedia.org/wiki/Packet_switching"
    },
    {
     "title": "Wikipedia: Message switching",
     "url": "https://en.wikipedia.org/wiki/Message_switching"
    },
    {
     "title": "Wikipedia: BORSHT (가입자 회로 기능)",
     "url": "https://en.wikipedia.org/wiki/BORSHT"
    }
   ]
  },
  {
   "id": "cw3-u02-c01",
   "summary": "광통신 시스템은 전기신호를 빛으로 바꾸는 광송신기, 빛을 실어 나르는 광섬유, 빛을 다시 전기로 바꾸는 광수신기로 이루어진다. 발광소자 LED·LD와 수광소자 PIN-PD·APD의 특징 비교, 광증폭기 EDFA가 자주 출제된다.",
   "body": "## 기본 구성\n```\n전기신호 → [광송신기: 구동회로 + 발광소자] → 광섬유 → (중계기·광증폭기) → 광섬유 → [광수신기: 수광소자 + 증폭·재생] → 전기신호\n```\n- 광송신기는 전기신호를 광신호로 바꾼다(E/O 변환). 핵심 부품은 발광소자(LED, LD)이다.\n- 광수신기는 광신호를 전기신호로 바꾼다(O/E 변환). 핵심 부품은 수광소자(PIN-PD, APD)이다.\n- 광섬유는 빛을 나르는 전송로이다. 광섬유의 구조·종류·손실·분산은 '광섬유: 물리적 특성·종류·전송특성'에서 다룬다.\n\n```fig 광통신의 기본 구성: 광송신기가 전기신호를 빛으로 바꾸고(E/O), 광섬유로 보낸 빛을 광수신기가 다시 전기신호로 바꾼다(O/E)\n<svg viewBox=\"0 0 400 194\">\n  <text x=\"56\" y=\"14\">전기신호</text>\n  <line class=\"w1\" x1=\"56\" y1=\"24\" x2=\"56\" y2=\"54\" marker-end=\"url(#bb-ar)\"/>\n  <text x=\"344\" y=\"14\">전기신호</text>\n  <line class=\"w1\" x1=\"344\" y1=\"54\" x2=\"344\" y2=\"24\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-soft\" x=\"6\" y=\"56\" width=\"100\" height=\"92\"/>\n  <text class=\"t-b\" x=\"56\" y=\"74\">광송신기</text>\n  <text class=\"t-sm\" x=\"56\" y=\"98\">구동회로</text>\n  <text class=\"t-sm\" x=\"56\" y=\"114\">+ 발광소자</text>\n  <text class=\"t-sm t-pencil\" x=\"56\" y=\"132\">LED, LD</text>\n  <rect class=\"f-soft dash\" x=\"150\" y=\"56\" width=\"100\" height=\"92\"/>\n  <text class=\"t-b\" x=\"200\" y=\"86\">(중계기·</text>\n  <text class=\"t-b\" x=\"200\" y=\"106\">광증폭기)</text>\n  <rect class=\"f-soft\" x=\"294\" y=\"56\" width=\"100\" height=\"92\"/>\n  <text class=\"t-b\" x=\"344\" y=\"74\">광수신기</text>\n  <text class=\"t-sm\" x=\"344\" y=\"98\">수광소자</text>\n  <text class=\"t-sm\" x=\"344\" y=\"114\">+ 증폭·재생</text>\n  <text class=\"t-sm t-pencil\" x=\"344\" y=\"132\">PIN-PD, APD</text>\n  <line class=\"s-blue w2\" x1=\"106\" y1=\"102\" x2=\"148\" y2=\"102\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue w2\" x1=\"250\" y1=\"102\" x2=\"292\" y2=\"102\" marker-end=\"url(#bb-ar-b)\"/>\n  <text class=\"t-sm t-blue\" x=\"128\" y=\"88\">광섬유</text>\n  <text class=\"t-sm t-blue\" x=\"272\" y=\"88\">광섬유</text>\n  <text class=\"t-b\" x=\"56\" y=\"166\">E/O 변환</text>\n  <text class=\"t-sm t-pencil\" x=\"56\" y=\"184\">전기 → 빛</text>\n  <text class=\"t-b\" x=\"344\" y=\"166\">O/E 변환</text>\n  <text class=\"t-sm t-pencil\" x=\"344\" y=\"184\">빛 → 전기</text>\n</svg>\n```\n\n## 발광소자: LED와 LD\n| 항목 | LED(발광 다이오드) | LD(레이저 다이오드) |\n|---|---|---|\n| 발광 원리 | 자연방출(spontaneous emission) | 유도방출(stimulated emission) |\n| 빛의 성질 | 비간섭성(incoherent) | 간섭성(coherent) |\n| 스펙트럼 폭 | 넓다(약 30~60nm) | 좁다 |\n| 광출력 | 작다 | 크다 |\n| 변조 속도 | 느리다 | 빠르다 |\n| 광섬유 결합 효율 | 낮다 | 높다(단일모드 광섬유에 적합) |\n| 용도 | 단거리·저속(LAN 등) | 장거리·고속·대용량 |\n| 기타 | 구조가 간단하고 값이 싸다 | 값이 비싸고 온도 변화에 민감하다 |\n\n## 수광소자: PIN-PD와 APD\n| 항목 | PIN 포토다이오드(PIN-PD) | 애벌런시 포토다이오드(APD) |\n|---|---|---|\n| 원리 | 빛을 받으면 전자-정공 쌍이 생겨 전류가 흐름 | 높은 역바이어스 전압에서 전자 사태(애벌런시) 증배로 전류를 키움 |\n| 내부 이득 | 없음 | 있음(실리콘 APD는 약 100배) |\n| 수신 감도 | 보통 | 높다(미약한 빛도 검출) |\n| 동작 전압 | 낮다 | 높다(실리콘 APD는 100~200V 정도) |\n| 잡음·온도 | 증배 잡음이 없다 | 증배 과정에서 과잉 잡음이 생기고, 이득이 온도에 민감 |\n| 용도 | 근거리, 저가 | 장거리, 고감도 |\n\n- 수광소자 재료: 실리콘(Si)은 가시광~근적외선(850nm대)에, 게르마늄(Ge)과 InGaAs는 1,300~1,550nm 장파장 대역에 쓴다.\n\n## 중계기와 광증폭기\n- 재생 중계기(O-E-O): 약해진 광신호를 전기신호로 바꿔 증폭·파형 정형·타이밍 재생을 한 뒤 다시 빛으로 보낸다. 비용이 크다.\n- 광증폭기: 광신호를 전기로 바꾸지 않고 빛 상태 그대로 증폭한다. 대표인 EDFA(Erbium-Doped Fiber Amplifier, 어븀 첨가 광섬유 증폭기)는 어븀을 첨가한 광섬유에 펌프 광(주로 980nm)을 넣어 1,550nm 대역(C 밴드)을 증폭한다. 넓은 대역을 한꺼번에 증폭하므로 여러 파장을 묶은 WDM 신호에 알맞다.\n\n## 전송로로서의 광섬유\n- 장점: 광대역·대용량, 저손실이라 중계 간격이 길다, 전자기 간섭(EMI)을 받지 않고 누화가 사실상 없다, 가볍고 가늘다, 전기적으로 절연되어 불꽃(아크) 위험이 없다.\n- 단점: 금속선보다 접속이 어렵고 비용이 많이 든다, 과도한 구부림·꺾임에 약하다.\n- 주로 쓰는 파장: 850nm(다중모드, 단거리), 1,310nm(분산이 거의 0인 대역), 1,550nm(손실이 가장 작고 EDFA를 쓰는 대역).\n\n> LD = 레이저 = 유도방출·고출력·좁은 스펙트럼·장거리. LED = 자연방출·저가·단거리. APD = 애벌런시 = 내부 이득·고감도·고전압. EDFA = 빛 그대로 1,550nm 증폭.",
   "keyPoints": [
    "광송신기는 E/O 변환(발광소자 LED·LD), 광수신기는 O/E 변환(수광소자 PIN-PD·APD)을 한다.",
    "LD는 유도방출을 이용해 출력이 크고 스펙트럼이 좁아 장거리·고속에, LED는 자연방출로 스펙트럼이 넓고 저가라 단거리에 쓴다.",
    "APD는 높은 역바이어스 전압에서 애벌런시 증배로 내부 이득을 얻어 감도가 높지만 증배 잡음이 있고 온도에 민감하다.",
    "PIN-PD는 내부 이득이 없지만 낮은 전압으로 동작하고 증배 잡음이 없다.",
    "EDFA는 광신호를 전기로 바꾸지 않고 1,550nm(C 밴드) 대역을 직접 증폭한다."
   ],
   "sources": [
    {
     "title": "Wikipedia: Fiber-optic communication (송신기·수신기·광증폭기·파장대)",
     "url": "https://en.wikipedia.org/wiki/Fiber-optic_communication"
    },
    {
     "title": "Wikipedia: Avalanche photodiode",
     "url": "https://en.wikipedia.org/wiki/Avalanche_photodiode"
    }
   ]
  },
  {
   "id": "cw3-u02-c02",
   "summary": "광 액세스 네트워크는 국사에서 가입자까지의 구간을 광섬유로 구성한 망이며, 광섬유가 어디까지 가느냐에 따라 FTTH·FTTB·FTTC 등으로 나눈다. PON의 OLT·수동 광분배기·ONU 구성과 WDM(CWDM·DWDM)의 개념이 출제된다.",
   "body": "## 광 액세스 네트워크와 FTTx\n광 액세스 네트워크는 국사(전화국)에서 가입자까지의 가입자 구간을 광섬유로 구성한 망이다. 광섬유가 어디까지 들어가느냐에 따라 FTTx(Fiber To The x)로 부른다.\n\n| 방식 | 광섬유가 끝나는 곳 | 나머지 구간 |\n|---|---|---|\n| FTTH(Home) | 가입자 주거 공간(댁내) 경계 | 댁내 배선만 남음 |\n| FTTB(Building) | 건물 경계(지하 통신실 등) | 건물 안 UTP·동축케이블 등 |\n| FTTC(Curb) | 가입자 근처(약 300m 이내) 길가 함체·전주 | 구리선(xDSL)·동축케이블 |\n| FTTN(Node) | 가입자와 더 멀리 떨어질 수 있는 길가 함체(노드) | 구리선 |\n| FTTO(Office) | 사무실 업무 공간 | 짧은 UTP 패치 코드 |\n\n## 광 액세스 망의 구조: AON과 PON\n| 구분 | AON(능동형, Active Optical Network) | PON(수동형, Passive Optical Network) |\n|---|---|---|\n| 분배 장치 | 전원이 필요한 스위치·라우터 | 전원이 필요 없는 수동 광분배기(광 스플리터) |\n| 구조 | 능동 장비가 각 가입자에게 따로 전달 | 점대다점(P2MP), 광섬유 한 가닥을 여러 가입자가 나눠 씀 |\n| 특징 | 신호가 해당 가입자에게만 간다 | 옥외에 전자 장비가 없어 전원·유지보수 부담이 적다 |\n\n### PON의 구성\n- OLT(Optical Line Terminal, 광 회선 단말): 국사 쪽 장치. 상위 망과 PON을 잇는다.\n- ODN(Optical Distribution Network, 광 분배망): OLT와 ONU 사이의 광섬유와 수동 광분배기.\n- ONU/ONT(Optical Network Unit/Terminal, 광 망 종단 장치): 가입자 쪽 장치. ONT는 한 가입자용 ONU를 가리키는 ITU-T 용어이다.\n- 분기비: 1:32, 1:64 등이 흔하다.\n- 하향(OLT → ONU): OLT가 모든 ONU에 방송(broadcast)하고, 각 ONU는 자기 몫만 받는다. 엿듣기를 막으려고 암호화한다.\n- 상향(ONU → OLT): 여러 ONU가 시간을 나눠 보내는 TDMA 방식을 쓴다.\n\n```fig PON 구조: 국사의 OLT에서 나온 광섬유 한 가닥을 수동 광분배기가 여러 ONU로 나누며, 하향은 방송, 상향은 TDMA로 보낸다\n<svg viewBox=\"0 0 400 286\">\n  <text class=\"t-l t-b\" x=\"6\" y=\"10\">하향(OLT → ONU): 방송</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"6\" y=\"30\">각 ONU는 자기 몫만 받는다</text>\n  <line x1=\"66\" y1=\"72\" x2=\"179\" y2=\"72\" marker-end=\"url(#bb-ar)\"/>\n  <polyline points=\"236,72 256,40 329,40\" marker-end=\"url(#bb-ar)\"/>\n  <polyline points=\"236,72 256,72 329,72\" marker-end=\"url(#bb-ar)\"/>\n  <polyline points=\"236,72 256,104 329,104\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-soft\" x=\"6\" y=\"54\" width=\"60\" height=\"36\"/><text class=\"t-b\" x=\"36\" y=\"72\">OLT</text>\n  <rect class=\"f-paper\" x=\"180\" y=\"60\" width=\"56\" height=\"24\"/><text class=\"t-sm\" x=\"208\" y=\"72\">광분배기</text>\n  <rect class=\"f-soft\" x=\"330\" y=\"28\" width=\"64\" height=\"24\"/><text x=\"362\" y=\"40\">ONU 1</text>\n  <rect class=\"f-soft\" x=\"330\" y=\"60\" width=\"64\" height=\"24\"/><text x=\"362\" y=\"72\">ONU 2</text>\n  <rect class=\"f-soft\" x=\"330\" y=\"92\" width=\"64\" height=\"24\"/><text x=\"362\" y=\"104\">ONU 3</text>\n  <rect class=\"f-mark\" x=\"96\" y=\"64\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"104\" y=\"72\">1</text>\n  <rect class=\"f-mark\" x=\"116\" y=\"64\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"124\" y=\"72\">2</text>\n  <rect class=\"f-mark\" x=\"136\" y=\"64\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"144\" y=\"72\">3</text>\n  <rect class=\"f-mark\" x=\"264\" y=\"32\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"272\" y=\"40\">1</text>\n  <rect class=\"f-paper\" x=\"284\" y=\"32\" width=\"16\" height=\"16\"/><text class=\"t-sm t-pencil\" x=\"292\" y=\"40\">2</text>\n  <rect class=\"f-paper\" x=\"304\" y=\"32\" width=\"16\" height=\"16\"/><text class=\"t-sm t-pencil\" x=\"312\" y=\"40\">3</text>\n  <rect class=\"f-paper\" x=\"264\" y=\"64\" width=\"16\" height=\"16\"/><text class=\"t-sm t-pencil\" x=\"272\" y=\"72\">1</text>\n  <rect class=\"f-mark\" x=\"284\" y=\"64\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"292\" y=\"72\">2</text>\n  <rect class=\"f-paper\" x=\"304\" y=\"64\" width=\"16\" height=\"16\"/><text class=\"t-sm t-pencil\" x=\"312\" y=\"72\">3</text>\n  <rect class=\"f-paper\" x=\"264\" y=\"96\" width=\"16\" height=\"16\"/><text class=\"t-sm t-pencil\" x=\"272\" y=\"104\">1</text>\n  <rect class=\"f-paper\" x=\"284\" y=\"96\" width=\"16\" height=\"16\"/><text class=\"t-sm t-pencil\" x=\"292\" y=\"104\">2</text>\n  <rect class=\"f-mark\" x=\"304\" y=\"96\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"312\" y=\"104\">3</text>\n  <text class=\"t-sm t-pencil\" x=\"124\" y=\"94\">광섬유 한 가닥</text>\n  <line class=\"s-rule\" x1=\"6\" y1=\"126\" x2=\"394\" y2=\"126\"/>\n  <g transform=\"translate(0,130)\">\n    <text class=\"t-l t-b\" x=\"6\" y=\"10\">상향(ONU → OLT): TDMA</text>\n    <text class=\"t-l t-sm t-pencil\" x=\"6\" y=\"30\">ONU들이 시간을 나눠 차례로 보낸다</text>\n    <line x1=\"179\" y1=\"72\" x2=\"67\" y2=\"72\" marker-end=\"url(#bb-ar)\"/>\n    <polyline points=\"236,72 256,40 330,40\"/>\n    <polyline points=\"236,72 256,72 330,72\"/>\n    <polyline points=\"236,72 256,104 330,104\"/>\n    <rect class=\"f-soft\" x=\"6\" y=\"54\" width=\"60\" height=\"36\"/><text class=\"t-b\" x=\"36\" y=\"72\">OLT</text>\n    <rect class=\"f-paper\" x=\"180\" y=\"60\" width=\"56\" height=\"24\"/><text class=\"t-sm\" x=\"208\" y=\"72\">광분배기</text>\n    <rect class=\"f-soft\" x=\"330\" y=\"28\" width=\"64\" height=\"24\"/><text x=\"362\" y=\"40\">ONU 1</text>\n    <rect class=\"f-soft\" x=\"330\" y=\"60\" width=\"64\" height=\"24\"/><text x=\"362\" y=\"72\">ONU 2</text>\n    <rect class=\"f-soft\" x=\"330\" y=\"92\" width=\"64\" height=\"24\"/><text x=\"362\" y=\"104\">ONU 3</text>\n    <rect class=\"f-mark\" x=\"96\" y=\"64\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"104\" y=\"72\">1</text>\n    <rect class=\"f-mark\" x=\"116\" y=\"64\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"124\" y=\"72\">2</text>\n    <rect class=\"f-mark\" x=\"136\" y=\"64\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"144\" y=\"72\">3</text>\n    <rect class=\"f-mark\" x=\"264\" y=\"32\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"272\" y=\"40\">1</text>\n    <rect class=\"f-mark\" x=\"284\" y=\"64\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"292\" y=\"72\">2</text>\n    <rect class=\"f-mark\" x=\"304\" y=\"96\" width=\"16\" height=\"16\"/><text class=\"t-sm\" x=\"312\" y=\"104\">3</text>\n  </g>\n  <text class=\"t-sm t-pencil\" x=\"36\" y=\"256\">국사 쪽</text>\n  <text class=\"t-sm t-pencil\" x=\"362\" y=\"256\">가입자 쪽</text>\n  <path class=\"s-pencil\" d=\"M70 248 V256 H326 V248\"/>\n  <text class=\"t-sm t-pencil\" x=\"198\" y=\"272\">ODN(광 분배망) = 광섬유 + 수동 광분배기</text>\n</svg>\n```\n\n| 규격 | 표준 | 속도 | 파장 |\n|---|---|---|---|\n| EPON | IEEE 802.3ah | 상·하향 1Gbps 대칭, 이더넷 프레임 | 하향 1,490nm, 상향 1,310nm |\n| GPON | ITU-T G.984 | 하향 2.488Gbps, 상향 1.244Gbps | 하향 1,490nm, 상향 1,310nm |\n\n1,550nm는 방송 영상(RF 비디오) 오버레이용으로 남겨 둔다.\n\n## 광통신의 다중화: WDM\nWDM(Wavelength Division Multiplexing, 파장분할다중화)은 서로 다른 파장(빛의 색)마다 다른 신호를 실어 광섬유 한 가닥으로 동시에 보내는 방식이다. 원리는 주파수분할다중화(FDM)와 같다.\n- 송신 쪽 광 MUX가 여러 파장을 합치고, 수신 쪽 광 DEMUX가 파장별로 나눈다.\n- 상향과 하향에 다른 파장을 쓰면 광섬유 한 가닥으로 양방향 통신을 할 수 있다.\n- 이미 깔린 광섬유를 바꾸지 않고 파장 수를 늘려 용량을 키울 수 있다.\n\n| 구분 | CWDM(Coarse WDM) | DWDM(Dense WDM) |\n|---|---|---|\n| 채널 간격 | 20nm(넓다) | 100GHz(약 0.8nm), 50GHz 등(좁다) |\n| 파장 범위 | 1,271~1,611nm | 주로 C 밴드(약 1,530~1,565nm) |\n| 채널 수 | 최대 18파장 | 40채널, 80채널 등 |\n| 표준 | ITU-T G.694.2 | ITU-T G.694.1 |\n| 용도 | 저가, 근거리·도시권 | 대용량·장거리. EDFA 하나로 여러 채널을 한꺼번에 증폭 |\n\n- OADM(Optical Add-Drop Multiplexer, 광 분기 결합 다중화기): 중간 지점에서 특정 파장만 빼내거나(drop) 끼워 넣는다(add). 원격 명령으로 바꿀 수 있는 것을 ROADM이라 한다.\n\n> PON = 수동 광분배기(전원 불필요), OLT(국사) → 스플리터 → ONU(가입자), 하향 방송·상향 TDMA. WDM = 파장마다 다른 신호. DWDM = 간격이 좁고 채널이 많다.",
   "keyPoints": [
    "FTTH는 광섬유를 가입자 댁내까지, FTTB는 건물까지, FTTC는 가입자 근처 길가 함체까지 포설한다.",
    "PON은 전원이 필요 없는 수동 광분배기로 광섬유 한 가닥을 여러 가입자가 나눠 쓰는 점대다점 구조이다.",
    "PON은 국사의 OLT, 광섬유와 스플리터로 된 ODN, 가입자 쪽 ONU/ONT로 구성된다.",
    "PON 하향은 방송 방식, 상향은 TDMA 방식이며 EPON·GPON은 하향 1,490nm, 상향 1,310nm를 쓴다.",
    "WDM은 파장이 다른 여러 광신호를 광섬유 한 가닥으로 보내며, DWDM은 CWDM(20nm 간격)보다 채널 간격이 좁아 채널이 많다."
   ],
   "sources": [
    {
     "title": "Wikipedia: Passive optical network (OLT·ONU·ODN, 파장, EPON·GPON)",
     "url": "https://en.wikipedia.org/wiki/Passive_optical_network"
    },
    {
     "title": "Wikipedia: Fiber to the x",
     "url": "https://en.wikipedia.org/wiki/Fiber_to_the_x"
    },
    {
     "title": "Wikipedia: Wavelength-division multiplexing (CWDM G.694.2, DWDM G.694.1)",
     "url": "https://en.wikipedia.org/wiki/Wavelength-division_multiplexing"
    }
   ]
  },
  {
   "id": "cw3-u02-c03",
   "summary": "광섬유 접속은 영구 접속인 융착접속·기계식 접속과, 붙였다 뗄 수 있는 커넥터 접속으로 나뉜다. 융착접속의 작업 순서와 접속손실 요인은 실기 제2과제(광케이블 융착 접속)와도 이어져 자주 출제된다.",
   "body": "## 접속 방법의 구분\n| 구분 | 융착접속(Fusion Splice) | 기계식 접속(Mechanical Splice) | 커넥터 접속(Connector) |\n|---|---|---|---|\n| 성격 | 영구 접속 | 반영구 접속(정렬 기구로 고정) | 착탈식(붙였다 뗄 수 있음) |\n| 원리 | 두 광섬유 끝을 아크 방전 열로 녹여 하나로 붙임 | V홈·정렬관 같은 정렬 기구 안에서 두 광섬유를 맞대어 고정하고, 사이에 굴절률 정합제(젤)를 넣음 | 페룰에 고정한 광섬유 끝을 어댑터 안에서 맞댐 |\n| 손실·반사 | 가장 작다(단일모드 융착은 보통 0.05dB 미만) | 융착보다 크다 | 탈착 부분이라 손실이 생김(TIA-568 허용 최대 0.75dB) |\n| 장비·비용 | 고가의 융착접속기 필요, 접속 1회 비용은 적음 | 공구는 싸고 간단, 접속 부품은 비쌈 | 커넥터·어댑터 |\n| 주 용도 | 단일모드 장거리·고속망, 가공·해저 구간 | 긴급 복구, 다중모드 | 장비 연결부, 배선반 |\n\n## 융착접속 순서\n1. 케이블 외피를 벗기고 광섬유를 정리한다.\n2. 보호 슬리브(열수축관)를 한쪽 광섬유에 미리 끼워 둔다. 융착한 뒤에는 광섬유가 이어져 있어 끼울 수 없다.\n3. 스트리퍼로 광섬유 피복(코팅)을 벗긴다.\n4. 알코올을 묻힌 거즈로 피복을 벗긴 광섬유를 닦는다.\n5. 절단기(클리버, cleaver)로 끝면을 광섬유 축에 직각으로 평탄하게 자른다. 접속 품질은 절단 품질에 크게 좌우된다.\n6. 융착접속기의 홈에 양쪽 광섬유를 올려 고정한다.\n7. 접속기가 절단면을 검사하고, 예비 방전으로 끝을 청소·예열한 뒤 코어를 정렬하고 아크 방전으로 융착한다.\n8. 접속기가 표시하는 추정 손실을 확인하고, 기준을 넘거나 기포·코어 어긋남이 보이면 다시 접속한다.\n9. 보호 슬리브를 접속부로 옮겨 가열기로 수축시켜 보강한다.\n10. 접속함(클로저) 트레이에 여유 길이를 두고 수납한다.\n\n접속기의 추정 손실은 추정값일 뿐이다. 정확한 접속손실은 OTDR로 양방향 측정해 평균한다.\n\n## 접속손실의 요인\n- 외적 요인(접속 작업 때문): 축 어긋남(코어 중심이 옆으로 벗어남), 각도 어긋남(축이 기울어짐), 끝면 사이 간격, 절단면 불량(비스듬하거나 깨짐), 먼지·이물질, 기포.\n- 내적 요인(광섬유 자체의 차이): 코어 지름·모드필드 지름 차이, 개구수(NA) 차이, 굴절률 분포 차이, 코어 편심.\n\n## 광 커넥터\n| 종류 | 결합 방식 | 페룰 지름 |\n|---|---|---|\n| SC | 밀고 당기는 래치식(push-pull) | 2.5mm |\n| LC | 래치식 소형, 2개를 묶어도 RJ-45 정도 크기 | 1.25mm |\n| FC | 나사식 | 2.5mm |\n| ST | 바요넷식(꽂고 돌려 잠금) | 2.5mm |\n\n- 끝면 연마: PC(물리적 접촉), UPC(PC보다 손실·반사가 작음), APC(8° 경사 연마, 녹색 부트나 몸체로 구분, 커넥터를 분리해도 반사광이 작음).\n\n> 손실이 가장 작은 접속 = 융착. 굴절률 정합제 = 기계식. 보호 슬리브는 피복을 벗기기 전에 미리 끼운다.",
   "keyPoints": [
    "융착접속은 아크 방전으로 두 광섬유를 녹여 붙이는 영구 접속으로, 손실과 반사가 가장 작다.",
    "기계식 접속은 정렬 기구 안에 두 광섬유를 맞대고 굴절률 정합제를 넣어 고정하며 긴급 복구에 많이 쓴다.",
    "융착접속 순서: 보호 슬리브 끼우기 → 피복 제거 → 청소 → 절단 → 융착 → 손실 확인 → 슬리브 가열 보강 → 수납.",
    "축 어긋남·각도 어긋남·간격·절단면 불량·오염은 작업에 따른 외적 손실 요인, 코어 지름·NA 차이는 내적 요인이다.",
    "APC 커넥터는 끝면을 8° 경사로 연마해 반사를 줄이고 녹색으로 구분한다."
   ],
   "sources": [
    {
     "title": "FOA: Fusion Splicing (융착 절차와 불량 원인)",
     "url": "https://www.thefoa.org/tech/ref/termination/fusion.html"
    },
    {
     "title": "FOA: OSP Termination (융착·기계식 접속 비교)",
     "url": "https://www.thefoa.org/tech/ref/OSP/term.html"
    },
    {
     "title": "Fujikura 90S 융착접속기 Quick Reference Guide (슬리브 장착 순서)",
     "url": "https://www.HellermannTyton.com/binaries/content/assets/local-pdf-files/si/fujikura/90s-quick-reference-guide.pdf"
    }
   ]
  },
  {
   "id": "cw3-u02-c04",
   "summary": "광케이블 시험은 OTDR로 한쪽 끝에서 길이·손실 분포·접속점·장애 위치를 재고, 광원과 광파워미터로 양 끝 사이의 전체 삽입손실을 잰다. 실기 제2과제의 OTDR 측정(길이·손실·접속손실·장애지점)과 직결된다.",
   "body": "## 측정 장비\n| 장비 | 측정 방법 | 주요 측정 항목 |\n|---|---|---|\n| OTDR(Optical Time Domain Reflectometer, 광펄스 시험기) | 한쪽 끝에서 광펄스를 쏘고 되돌아오는 빛을 시간에 따라 측정 | 광섬유 길이, 손실(dB/km), 접속점·커넥터 위치와 손실, 반사, 단선 등 장애 지점까지 거리 |\n| 광원 + 광파워미터 | 한쪽 끝에 광원, 다른 끝에 광파워미터 연결 | 링크 전체의 삽입손실(dB) |\n\n## OTDR의 원리\n- 광펄스가 광섬유를 지나는 동안 빛의 일부가 산란되어 되돌아온다(후방산란). 커넥터나 절단된 끝면에서는 프레넬 반사가 생겨 더 강한 빛이 돌아온다.\n- 돌아온 시간을 거리로 바꾼다. 빛이 갔다가 돌아오므로 왕복 시간의 절반을 쓴다.\n\n```\n거리 L = (c × t) / (2 × n)\nc: 진공에서 빛의 속도 3×10^8 m/s\nt: 펄스가 갔다가 돌아오는 데 걸린 시간\nn: 광섬유 코어의 굴절률\n```\n예: t = 100µs, n = 1.5이면 L = (3×10^8 × 100×10^-6) / (2 × 1.5) = 10,000m = 10km\n\n## OTDR 파형(트레이스) 읽기\n| 파형 | 의미 |\n|---|---|\n| 오른쪽 아래로 완만하게 기우는 직선 | 광섬유 자체의 손실. 기울기가 dB/km |\n| 반사 피크 없이 계단처럼 떨어짐 | 융착 접속점(비반사 사건) |\n| 위로 솟는 반사 피크 + 계단 | 커넥터, 기계식 접속점(반사 사건) |\n| 그 뒤로 파형이 잡음 수준으로 떨어짐 | 광섬유 끝 또는 단선 지점(끝면이 깨끗하면 큰 반사 피크가 함께 보임) |\n\n```fig 링크의 각 지점이 OTDR 트레이스에 나타나는 모양: 커넥터는 반사 피크와 계단, 융착 접속점은 계단만, 끝은 잡음 수준으로 떨어진다\n<svg viewBox=\"0 0 400 330\">\n  <text class=\"t-b t-l\" x=\"6\" y=\"12\">측정하는 링크</text>\n  <rect class=\"f-soft\" x=\"6\" y=\"38\" width=\"48\" height=\"28\"/>\n  <text class=\"t-sm t-b\" x=\"30\" y=\"52\">OTDR</text>\n  <line class=\"s-blue w3\" x1=\"54\" y1=\"52\" x2=\"118\" y2=\"52\"/>\n  <line class=\"w3\" x1=\"118\" y1=\"52\" x2=\"350\" y2=\"52\"/>\n  <text class=\"t-sm t-blue\" x=\"82\" y=\"72\">런치 케이블</text>\n  <rect class=\"f-paper s-none\" x=\"111\" y=\"45\" width=\"14\" height=\"14\"/>\n  <rect class=\"f-mark\" x=\"111\" y=\"45\" width=\"14\" height=\"14\"/>\n  <rect class=\"f-paper s-none\" x=\"279\" y=\"45\" width=\"14\" height=\"14\"/>\n  <rect class=\"f-mark\" x=\"279\" y=\"45\" width=\"14\" height=\"14\"/>\n  <circle class=\"f-ink\" cx=\"206\" cy=\"52\" r=\"5\"/>\n  <line class=\"w3\" x1=\"350\" y1=\"44\" x2=\"350\" y2=\"60\"/>\n  <text class=\"t-sm\" x=\"118\" y=\"32\">커넥터</text>\n  <text class=\"t-sm\" x=\"206\" y=\"32\">융착 접속점</text>\n  <text class=\"t-sm\" x=\"286\" y=\"32\">커넥터</text>\n  <text class=\"t-sm\" x=\"350\" y=\"32\">끝</text>\n  <line class=\"s-pencil w1 dash\" x1=\"118\" y1=\"62\" x2=\"118\" y2=\"262\"/>\n  <line class=\"s-pencil w1 dash\" x1=\"206\" y1=\"62\" x2=\"206\" y2=\"262\"/>\n  <line class=\"s-pencil w1 dash\" x1=\"286\" y1=\"62\" x2=\"286\" y2=\"262\"/>\n  <line class=\"s-pencil w1 dash\" x1=\"350\" y1=\"62\" x2=\"350\" y2=\"262\"/>\n  <line x1=\"54\" y1=\"262\" x2=\"388\" y2=\"262\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"54\" y1=\"262\" x2=\"54\" y2=\"88\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-r t-sm t-pencil\" x=\"48\" y=\"96\">세기</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"388\" y=\"276\">거리</text>\n  <path class=\"w2\" d=\"M55 262 L57 96 L61 122 C65 136, 72 147.4, 82 150 L118 154.7 L120 112 L124 112 L127 168.7 L206 179.0 L208 191.0 L286 201.1 L288 134 L292 134 L295 215.1 L350 222.2 L352 146 L356 146 L359 246\"/>\n  <polyline class=\"w1\" points=\"359,245.6 362,249.0 365,247.1 368,249.6 371,249.9 374,243.7 377,243.1 380,252.2 383,245.9\"/>\n  <text class=\"t-b\" x=\"136\" y=\"118\">①</text>\n  <text class=\"t-b\" x=\"218\" y=\"158\">②</text>\n  <text class=\"t-b\" x=\"304\" y=\"140\">①</text>\n  <text class=\"t-b\" x=\"368\" y=\"152\">③</text>\n  <text class=\"t-sm\" x=\"162\" y=\"196\">직선 기울기</text>\n  <text class=\"t-sm\" x=\"162\" y=\"212\">= dB/km</text>\n  <text class=\"t-sm t-pencil\" x=\"92\" y=\"122\">불감대</text>\n  <text class=\"t-l t-sm\" x=\"10\" y=\"288\">① 반사 피크 + 계단</text>\n  <text class=\"t-l t-sm\" x=\"150\" y=\"288\">② 반사 피크 없이 계단만</text>\n  <text class=\"t-l t-sm\" x=\"10\" y=\"310\">③ 끝: 반사 피크(끝면이 깨끗할 때) 뒤 잡음 수준</text>\n</svg>\n```\n\n## 불감대와 런치 케이블\n- 불감대(Dead Zone): 강한 펄스와 반사 때문에 OTDR 수신기가 포화되어, OTDR 가까운 구간이나 큰 반사 직후의 사건을 구분하지 못하는 구간이다.\n- 런치 케이블(더미 광섬유, 펄스 억제기): OTDR과 측정할 광섬유 사이에 넣으면 수신기가 회복된 뒤 측정이 시작되고, 첫 커넥터의 손실도 잴 수 있다. 먼 끝에 수신 케이블을 붙이면 마지막 커넥터도 잴 수 있다.\n\n## 게이너와 양방향 측정\n후방산란 특성이 다른 두 광섬유를 이은 점은 한쪽 방향에서 재면 손실이 음수, 즉 이득처럼 보일 수 있다(게이너, gainer). 반대 방향에서 재면 실제보다 크게 보인다. 그래서 접속손실은 양방향에서 재서 평균한다.\n\n## 광원과 광파워미터에 의한 손실 측정\n- 기준 설정: 광원과 광파워미터를 기준 코드로 이어 기준 레벨을 잡는다.\n- 측정: 링크 양 끝에 광원과 광파워미터를 연결해 수신 레벨을 읽는다.\n- 손실(dB) = 기준(송신) 레벨(dBm) − 수신 레벨(dBm). 예: −5dBm을 보냈는데 −12.5dBm이 수신되면 손실은 7.5dB이다.\n- 설치된 링크의 삽입손실은 광원과 광파워미터로 재는 것이 원칙이다. OTDR은 손실 분포와 사건·장애 위치를 찾는 데 강하다.\n\n## 손실 예산(Loss Budget)\n링크의 예상 손실 = 광섬유 길이 × 손실계수 + 커넥터 수 × 커넥터 손실 + 접속점 수 × 접속 손실\n- 일반적인 손실계수(FOA 제시값): 단일모드 1,310nm 약 0.4dB/km, 1,550nm 약 0.3dB/km. 다중모드 850nm 약 3dB/km, 1,300nm 약 1dB/km. 이 값은 케이블 상태를 고려해 손실 예산을 넉넉히 잡을 때 쓰는 일반값이며, 광섬유 자체의 최저 손실은 1,550nm 부근에서 약 0.2dB/km 수준이다. 같은 광섬유에서는 1,550nm의 손실이 가장 작다.\n- 예: 1,550nm에서 0.3dB/km 광섬유 20km, 커넥터 2개(각 0.5dB), 융착 접속 3개(각 0.1dB) → 6.0 + 1.0 + 0.3 = 7.3dB\n\n## 광섬유 손실 측정법(IEC 60793-1-40)\n절단법(cut-back: 긴 상태와 잘라 짧게 한 상태의 광파워를 비교하는 파괴 시험), 삽입손실법, 후방산란법(OTDR)이 있다.\n\n> OTDR = 한쪽 끝에서, 시간을 거리로. 광원 + 광파워미터 = 양 끝에서, 전체 손실. 융착점 = 비반사 계단, 커넥터 = 반사 피크.",
   "keyPoints": [
    "OTDR은 한쪽 끝에서 광펄스를 보내 후방산란광과 반사광의 시간과 세기로 길이·손실·접속점·장애 위치를 측정한다.",
    "OTDR 거리 L = (c × t) / (2n)이며, 왕복 시간이므로 2로 나눈다.",
    "OTDR 파형에서 융착점은 반사 없는 계단, 커넥터·기계식 접속은 반사 피크와 계단, 기울기는 광섬유 손실(dB/km)이다.",
    "불감대를 피하고 첫 커넥터 손실을 재려면 OTDR과 측정 광섬유 사이에 런치 케이블(더미 광섬유)을 넣는다.",
    "광원과 광파워미터로 잰 손실(dB) = 송신 레벨(dBm) − 수신 레벨(dBm)이다.",
    "게이너가 생길 수 있으므로 접속손실은 양방향으로 측정해 평균한다."
   ],
   "sources": [
    {
     "title": "FOA: OTDR (원리, 불감대, 런치 케이블, 게이너)",
     "url": "https://www.thefoa.org/tech/ref/testing/OTDR/OTDR.html"
    },
    {
     "title": "FOA: Loss Budget (광섬유·커넥터·접속 손실 일반값)",
     "url": "https://www.thefoa.org/tech/lossbudg.htm"
    },
    {
     "title": "IEC 60793-1-40 Optical fibres - Attenuation measurement methods (미리보기)",
     "url": "https://webstore.iec.ch/p-preview/info_iec60793-1-40%7Bed1.0%7Db.pdf"
    }
   ]
  },
  {
   "id": "cw3-u02-c05",
   "summary": "광케이블 포설은 관로·직매·가공·트레이 같은 경로에 케이블을 끌어 넣거나 놓는 작업이다. 허용 장력과 허용 곡률반경을 지키고, 당기는 힘은 인장선에만 걸며, 스위블과 8자 놓기로 꼬임을 막는 것이 핵심이다.",
   "body": "## 포설 방식\n| 방식 | 내용 |\n|---|---|\n| 관로 포설 | 지하에 묻은 관로나 그 안의 내관(innerduct)에 케이블을 견인하거나 공기압으로 불어 넣는다 |\n| 직매 포설 | 케이블을 땅속에 직접 묻는다 |\n| 가공 포설 | 전주와 전주 사이에 케이블을 건다. 조가선(메신저 와이어)에 매다는 방식이 대표적이다 |\n| 옥내 포설 | 건물 안의 케이블 트레이, 덕트·레이스웨이, 관로에 놓거나 끌어 넣는다 |\n\n## 견인(풀링) 작업의 요점\n- 당기는 힘은 인장선에만: 광케이블 안의 인장선(아라미드 섬유, 중심 FRP 봉 등)이 견인 하중을 받도록 견인 공구를 인장선에 연결한다. 외피(재킷)를 잡고 당기는 것은 제조사가 허용한 케이블과 전용 그립을 쓸 때만 한다.\n- 허용 장력: 제조사가 정한 최대 견인 장력을 넘기지 않는다. 장력을 감시하거나, 정해진 힘을 넘으면 끊어지는 브레이크어웨이(breakaway) 견인 고리를 쓴다.\n- 스위블(swivel, 회전 고리): 당길 때 생기는 비틀림이 케이블에 전달되지 않도록 견인 로프와 케이블 사이에 단다.\n- 윤활제: 긴 구간이나 굴곡이 많은 관로에서는 케이블 외피에 맞는 윤활제를 쓴다.\n- 꼬임 방지: 드럼을 돌려 케이블을 풀어 낸다. 드럼을 고정한 채 케이블을 드럼 축 방향(옆면 쪽)으로 뽑아내면 한 바퀴마다 꼬임이 하나씩 생긴다. 긴 구간을 중간에서 나눠 당길 때는 케이블을 바닥에 8자(figure-8) 모양으로 놓는다. 8자의 한쪽 고리에서 생긴 꼬임을 다른 쪽 고리가 풀어 주어 꼬임이 쌓이지 않는다.\n- 접속은 손실과 비용이 들므로 길이가 충분한지 확인하고 가능하면 한 번에 끝까지 포설한다. 아주 긴 구간은 가운데에서 양 끝 방향으로 나누어 당긴다.\n- 수직 구간은 아래에서 끌어올리기보다 위에서 내려보낸다.\n\n## 허용 곡률반경\n케이블을 너무 작게 구부리면 손실이 늘고 꺾임(킹크)으로 광섬유가 손상된다. 허용 곡률반경은 케이블 제조사 사양을 따르며, FOA가 제시하는 일반 권고값은 다음과 같다.\n\n| 상태 | 최소 곡률반경 |\n|---|---|\n| 포설 중(장력이 걸린 상태) | 케이블 외경의 20배 |\n| 포설 후(장력 없이 고정된 상태) | 케이블 외경의 10배 |\n\n- 케이블 종류에 따라 포설 중 15배처럼 다른 값을 쓰기도 하므로 실제로는 해당 케이블 사양을 확인한다. 어느 기준이든 장력이 걸린 포설 중에 더 큰 곡률반경이 필요하다.\n- 예: 외경 15mm 케이블에 위 권고값을 적용하면 포설 중 300mm, 고정 후 150mm 이상으로 구부린다.\n\n## 그 밖의 주의사항\n- 광케이블은 눌림(압축 하중)에 약하다. 밟거나 무거운 물건을 올리지 않고, 케이블 타이는 손으로 밀어 움직일 정도로만 조인다.\n- 나중에 보수·재배치할 수 있도록 여유 길이(서비스 루프)를 남긴다.\n- 포설 중 손상되면 제조사 보증을 받을 수 없으므로 제조사 권고 사항을 따른다.\n\n> 당기는 힘은 인장선에, 비틀림은 스위블로, 쌓이는 꼬임은 8자 놓기로, 곡률반경은 포설 중에 더 크게.",
   "keyPoints": [
    "견인 하중은 케이블 안의 인장선(아라미드 섬유, 중심 인장 부재)이 받도록 견인 공구를 인장선에 연결한다.",
    "포설 중에는 제조사가 정한 최대 허용 장력을 넘지 않게 한다.",
    "스위블은 견인 때 생기는 비틀림이 케이블에 전달되지 않게 하고, 8자 놓기는 꼬임이 쌓이지 않게 한다.",
    "허용 곡률반경은 장력이 걸린 포설 중이 포설 후보다 크다(FOA 일반 권고: 외경의 20배와 10배).",
    "광케이블은 압축 하중에 약하므로 밟거나 케이블 타이를 세게 조이지 않는다."
   ],
   "sources": [
    {
     "title": "FOA: Installing Fiber Optic Cable (포설 방식, 곡률반경 20배·10배, 꼬임·압축 주의)",
     "url": "https://www.thefoa.org/tech/ref/install/installcbl.html"
    },
    {
     "title": "FOA: Pulling Fiber Optic Cable (인장선, 스위블, 8자 놓기)",
     "url": "https://www.thefoa.org/tech/ref/install/pulling.html"
    },
    {
     "title": "FOA: Bend Radius",
     "url": "https://thefoa.org/tech/ref/install/bend_radius.html"
    }
   ]
  },
  {
   "id": "cw3-u03-c01",
   "summary": "주파수 공용 통신(TRS)은 중계국에 할당된 여러 채널을 많은 이용자가 공동으로 쓰고, 통화가 필요할 때 빈 채널을 자동으로 배정하는 업무용 무선통신이다. 채널 공용(트렁킹)에 의한 주파수 이용 효율과 그룹·지령 통신이 핵심이다.",
   "body": "## 정의\nTRS(Trunked Radio System, 주파수 공용 통신 시스템)는 중계국(기지국)에 할당된 소수의 채널(주파수)을 다수의 이용자가 함께 쓰는 무선통신 방식이다. 이용자 그룹마다 채널을 하나씩 고정해 주는 대신 채널 묶음(풀)을 두고, 통화 요청이 오면 제어 장치가 빈 채널을 골라 자동으로 배정한다. 이처럼 채널을 묶어 공동으로 쓰는 것을 트렁킹(trunking)이라 한다.\n\n## 동작 원리\n- 제어 채널: 단말이 제어 채널로 통화를 요청하면 시스템이 빈 통화 채널을 지정하고, 같은 그룹의 단말들이 그 채널로 옮겨 통화한다.\n- 통화가 끝나면 채널을 반납해 다른 그룹이 쓴다.\n- 모든 이용자가 동시에 말하지는 않으므로 적은 채널로 많은 그룹을 수용할 수 있다. 주파수 이용 효율이 높고, 빈 채널을 찾느라 기다리는 일이 줄어든다.\n- 채널 이용에 우선순위를 줄 수 있어 긴급 호출이 가능하다.\n\n### 채널 반납 시점에 따른 방식\n| 방식 | 채널 점유 |\n|---|---|\n| 전송 트렁킹(transmission trunking) | PTT(누름 통화) 버튼을 놓으면 채널을 반납하고, 다시 누를 때 새로 배정받는다 |\n| 메시지 트렁킹(message trunking) | 대화가 끝날 때까지 채널을 유지한다. PTT를 놓아도 일정 시간(행 타임) 동안 채널을 붙잡아 둔다 |\n\n## 통화 기능\n- 일제 통화(전체 호출), 그룹 통화, 개별 통화, 긴급 통화를 지원하고 데이터 전송도 할 수 있다.\n- 일대다 그룹 통화와 지령(배차) 통신이 가장 큰 특징이다. 토크그룹(talkgroup)은 시스템 안에서 함께 통화하도록 묶인 이용자 그룹이다.\n- 단신(한쪽씩 번갈아 말함)과 복신 통화가 모두 가능하다.\n\n## 용도와 표준\n- 용도: 경찰·소방 같은 공공 안전 기관, 운송·물류 회사의 배차, 전력·제철 같은 기업의 자가통신망.\n- 아날로그 표준: MPT 1327\n- 디지털 표준: TETRA, APCO P25(Project 25), iDEN, TETRAPOL\n\n## 일반 무전기와 비교\n| 구분 | 일반 무전기 | TRS |\n|---|---|---|\n| 채널 | 그룹마다 고정 채널 | 채널 풀에서 빈 채널을 자동 배정 |\n| 채널이 바쁠 때 | 다른 그룹과 같은 채널을 쓰면 기다려야 함 | 다른 빈 채널로 배정받음 |\n| 주파수 효율 | 낮음 | 높음 |\n\n> TRS = Trunked(채널을 묶어 공용), 빈 채널 자동 배정, 그룹·지령 통신. 전송 트렁킹은 PTT를 놓으면 반납, 메시지 트렁킹은 대화가 끝날 때 반납.",
   "keyPoints": [
    "TRS는 중계국에 할당된 여러 채널을 다수 이용자가 공동으로 쓰며, 통화 요청 시 빈 채널을 자동 배정한다.",
    "제어 채널로 통화를 요청하면 시스템이 통화 채널을 지정한다.",
    "채널을 공용하므로 주파수 이용 효율이 높고 대기 시간이 줄어든다.",
    "일대다 그룹 통화와 지령 통신이 특징이며 경찰·소방·물류 등 업무용으로 쓴다.",
    "전송 트렁킹은 PTT를 놓을 때마다 채널을 반납하고, 메시지 트렁킹은 대화가 끝날 때까지 채널을 유지한다.",
    "디지털 TRS 표준에는 TETRA, APCO P25, iDEN, TETRAPOL 등이 있다."
   ],
   "sources": [
    {
     "title": "Wikipedia: Trunked radio system (제어 채널, 채널 풀, 토크그룹, 표준)",
     "url": "https://en.wikipedia.org/wiki/Trunked_radio_system"
    },
    {
     "title": "Tait Radio Academy: DMR call features (전송 트렁킹)",
     "url": "https://www.taitradioacademy.com/topic/dmr-call-features-1/"
    },
    {
     "title": "전자신문 1995.5.23 TRS 특집 (통화 기능, 용도)",
     "url": "https://m.etnews.com/199505230084"
    }
   ]
  },
  {
   "id": "cw3-u03-c02",
   "summary": "셀룰러 이동통신은 서비스 지역을 작은 셀로 나누고 떨어진 셀에서 같은 주파수를 다시 쓰며, 이동 중에는 핸드오버로 통화를 이어 간다. 다중접속 방식(FDMA·TDMA·CDMA·OFDMA)과 세대별 특징이 출제된다.",
   "body": "## 셀룰러(Cellular) 개념\n- 셀(cell): 기지국 하나가 맡는 작은 서비스 구역이다. 그림에서는 보통 육각형으로 나타낸다.\n- 기지국은 작은 출력으로 자기 셀만 담당하고, 이웃한 셀은 서로 다른 주파수 묶음을 쓴다.\n- 주파수 재사용(frequency reuse): 충분히 떨어진 셀에서 같은 주파수를 다시 쓴다. 한정된 주파수로 서비스 범위와 가입자 용량을 늘리는 셀룰러의 핵심이다.\n- 클러스터(cluster): 서로 다른 주파수를 쓰는 셀의 묶음이다. 클러스터 크기 N이 7이면 재사용 계수는 1/7이다.\n- 동일채널 간섭: 같은 주파수를 쓰는 셀끼리 일으키는 간섭이다. 재사용 거리 D = R√(3N)(R: 셀 반지름)이므로, N을 크게 하면 재사용 거리가 멀어져 간섭은 줄지만 셀 하나가 쓸 수 있는 채널 수는 줄어든다.\n- 셀 분할(cell splitting): 통화량이 많은 지역의 셀을 더 작은 셀로 나누어 용량을 늘린다.\n- 섹터화(sectorization): 기지국에 120° 지향성 안테나 3개를 달아 셀을 3개 섹터로 나눈다.\n\n```fig 셀룰러 주파수 재사용(N = 7): 이웃한 셀은 서로 다른 주파수 묶음을 쓰고, 재사용 거리 D만큼 떨어진 셀이 같은 묶음을 다시 쓴다\n<svg viewBox=\"0 0 400 232\">\n  <polygon class=\"f-paper s-pencil\" points=\"23.3,96 40.6,106 40.6,126 23.3,136 6,126 6,106\"/>\n  <polygon class=\"f-mark s-pencil\" points=\"40.6,126 58,136 58,156 40.6,166 23.3,156 23.3,136\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"58,156 75.3,166 75.3,186 58,196 40.6,186 40.6,166\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"75.3,186 92.6,196 92.6,216 75.3,226 58,216 58,196\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"40.6,66 58,76 58,96 40.6,106 23.3,96 23.3,76\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"58,96 75.3,106 75.3,126 58,136 40.6,126 40.6,106\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"75.3,126 92.6,136 92.6,156 75.3,166 58,156 58,136\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"92.6,156 109.9,166 109.9,186 92.6,196 75.3,186 75.3,166\"/>\n  <polygon class=\"f-mark s-pencil\" points=\"109.9,186 127.2,196 127.2,216 109.9,226 92.6,216 92.6,196\"/>\n  <polygon class=\"f-mark s-pencil\" points=\"58,36 75.3,46 75.3,66 58,76 40.6,66 40.6,46\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"75.3,66 92.6,76 92.6,96 75.3,106 58,96 58,76\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"92.6,96 109.9,106 109.9,126 92.6,136 75.3,126 75.3,106\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"109.9,126 127.2,136 127.2,156 109.9,166 92.6,156 92.6,136\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"127.2,156 144.6,166 144.6,186 127.2,196 109.9,186 109.9,166\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"144.6,186 161.9,196 161.9,216 144.6,226 127.2,216 127.2,196\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"75.3,6 92.6,16 92.6,36 75.3,46 58,36 58,16\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"92.6,36 109.9,46 109.9,66 92.6,76 75.3,66 75.3,46\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"109.9,66 127.2,76 127.2,96 109.9,106 92.6,96 92.6,76\"/>\n  <polygon class=\"f-mark s-pencil\" points=\"127.2,96 144.6,106 144.6,126 127.2,136 109.9,126 109.9,106\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"144.6,126 161.9,136 161.9,156 144.6,166 127.2,156 127.2,136\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"161.9,156 179.2,166 179.2,186 161.9,196 144.6,186 144.6,166\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"179.2,186 196.5,196 196.5,216 179.2,226 161.9,216 161.9,196\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"109.9,6 127.2,16 127.2,36 109.9,46 92.6,36 92.6,16\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"127.2,36 144.6,46 144.6,66 127.2,76 109.9,66 109.9,46\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"144.6,66 161.9,76 161.9,96 144.6,106 127.2,96 127.2,76\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"161.9,96 179.2,106 179.2,126 161.9,136 144.6,126 144.6,106\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"179.2,126 196.5,136 196.5,156 179.2,166 161.9,156 161.9,136\"/>\n  <polygon class=\"f-mark s-pencil\" points=\"196.5,156 213.8,166 213.8,186 196.5,196 179.2,186 179.2,166\"/>\n  <polygon class=\"f-mark s-pencil\" points=\"144.6,6 161.9,16 161.9,36 144.6,46 127.2,36 127.2,16\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"161.9,36 179.2,46 179.2,66 161.9,76 144.6,66 144.6,46\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"179.2,66 196.5,76 196.5,96 179.2,106 161.9,96 161.9,76\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"196.5,96 213.8,106 213.8,126 196.5,136 179.2,126 179.2,106\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"213.8,126 231.2,136 231.2,156 213.8,166 196.5,156 196.5,136\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"179.2,6 196.5,16 196.5,36 179.2,46 161.9,36 161.9,16\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"196.5,36 213.8,46 213.8,66 196.5,76 179.2,66 179.2,46\"/>\n  <polygon class=\"f-mark s-pencil\" points=\"213.8,66 231.2,76 231.2,96 213.8,106 196.5,96 196.5,76\"/>\n  <polygon class=\"f-paper s-pencil\" points=\"231.2,96 248.5,106 248.5,126 231.2,136 213.8,126 213.8,106\"/>\n  <polygon class=\"w3\" points=\"161.9,96 179.2,106 179.2,126 161.9,136 161.9,156 144.6,166 127.2,156 109.9,166 92.6,156 92.6,136 75.3,126 75.3,106 92.6,96 92.6,76 109.9,66 127.2,76 144.6,66 161.9,76\"/>\n  <text class=\"t-pencil\" x=\"23.3\" y=\"116\">5</text>\n  <text class=\"t-b\" x=\"40.6\" y=\"146\">1</text>\n  <text class=\"t-pencil\" x=\"58\" y=\"176\">4</text>\n  <text class=\"t-pencil\" x=\"75.3\" y=\"206\">7</text>\n  <text class=\"t-pencil\" x=\"40.6\" y=\"86\">3</text>\n  <text class=\"t-pencil\" x=\"58\" y=\"116\">6</text>\n  <text class=\"t-pencil\" x=\"75.3\" y=\"146\">2</text>\n  <text class=\"t-pencil\" x=\"92.6\" y=\"176\">5</text>\n  <text class=\"t-b\" x=\"109.9\" y=\"206\">1</text>\n  <text class=\"t-b\" x=\"58\" y=\"56\">1</text>\n  <text class=\"t-pencil\" x=\"75.3\" y=\"86\">4</text>\n  <text class=\"t-pencil\" x=\"92.6\" y=\"116\">7</text>\n  <text class=\"t-pencil\" x=\"109.9\" y=\"146\">3</text>\n  <text class=\"t-pencil\" x=\"127.2\" y=\"176\">6</text>\n  <text class=\"t-pencil\" x=\"144.6\" y=\"206\">2</text>\n  <text class=\"t-pencil\" x=\"75.3\" y=\"26\">6</text>\n  <text class=\"t-pencil\" x=\"92.6\" y=\"56\">2</text>\n  <text class=\"t-pencil\" x=\"109.9\" y=\"86\">5</text>\n  <text class=\"t-b\" x=\"127.2\" y=\"116\">1</text>\n  <text class=\"t-pencil\" x=\"144.6\" y=\"146\">4</text>\n  <text class=\"t-pencil\" x=\"161.9\" y=\"176\">7</text>\n  <text class=\"t-pencil\" x=\"179.2\" y=\"206\">3</text>\n  <text class=\"t-pencil\" x=\"109.9\" y=\"26\">7</text>\n  <text class=\"t-pencil\" x=\"127.2\" y=\"56\">3</text>\n  <text class=\"t-pencil\" x=\"144.6\" y=\"86\">6</text>\n  <text class=\"t-pencil\" x=\"161.9\" y=\"116\">2</text>\n  <text class=\"t-pencil\" x=\"179.2\" y=\"146\">5</text>\n  <text class=\"t-b\" x=\"196.5\" y=\"176\">1</text>\n  <text class=\"t-b\" x=\"144.6\" y=\"26\">1</text>\n  <text class=\"t-pencil\" x=\"161.9\" y=\"56\">4</text>\n  <text class=\"t-pencil\" x=\"179.2\" y=\"86\">7</text>\n  <text class=\"t-pencil\" x=\"196.5\" y=\"116\">3</text>\n  <text class=\"t-pencil\" x=\"213.8\" y=\"146\">6</text>\n  <text class=\"t-pencil\" x=\"179.2\" y=\"26\">2</text>\n  <text class=\"t-pencil\" x=\"196.5\" y=\"56\">5</text>\n  <text class=\"t-b\" x=\"213.8\" y=\"86\">1</text>\n  <text class=\"t-pencil\" x=\"231.2\" y=\"116\">4</text>\n  <line class=\"s-blue w2\" x1=\"136.3\" y1=\"123.9\" x2=\"187.5\" y2=\"168.1\" marker-start=\"url(#bb-ar-b)\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect class=\"f-paper s-none\" x=\"155\" y=\"137\" width=\"14\" height=\"18\"/>\n  <text class=\"t-b t-blue\" x=\"162\" y=\"146\">D</text>\n  <text class=\"t-l t-sm\" x=\"262\" y=\"24\">육각형 = 셀</text>\n  <text class=\"t-l t-sm\" x=\"262\" y=\"44\">숫자 = 주파수 묶음</text>\n  <rect class=\"f-mark s-pencil\" x=\"262\" y=\"62\" width=\"14\" height=\"14\"/>\n  <text class=\"t-l t-sm\" x=\"282\" y=\"69\">1번 묶음 재사용</text>\n  <line class=\"w3\" x1=\"262\" y1=\"96\" x2=\"276\" y2=\"96\"/>\n  <text class=\"t-l t-sm\" x=\"282\" y=\"96\">클러스터(N = 7)</text>\n  <line class=\"s-blue w2\" x1=\"262\" y1=\"122\" x2=\"276\" y2=\"122\"/>\n  <text class=\"t-l t-sm\" x=\"282\" y=\"122\">D: 재사용 거리</text>\n  <text class=\"t-l t-sm\" x=\"262\" y=\"152\">D = R√(3N)</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"262\" y=\"170\">R: 셀 반지름</text>\n  <text class=\"t-l t-sm\" x=\"262\" y=\"198\">재사용 계수 1/7</text>\n</svg>\n```\n\n## 핸드오버(Handover, 핸드오프)\n통화 중인 단말이 한 셀에서 다른 셀로 옮겨 갈 때 통화가 끊기지 않도록 통화 채널을 새 셀로 넘겨주는 기능이다.\n\n| 구분 | 방식 | 사용 |\n|---|---|---|\n| 하드 핸드오버 | 기존 채널을 먼저 끊고 새 채널에 연결(break before make) | FDMA·TDMA 방식(AMPS, GSM 등) |\n| 소프트 핸드오버 | 새 셀과 먼저 연결한 뒤 기존 연결을 끊음(make before break). 잠시 두 셀 이상과 동시에 연결 | CDMA 방식 |\n| 소프터 핸드오버 | 같은 기지국 안의 섹터 사이에서 일어나는 소프트 핸드오버 | CDMA 방식 |\n\n## 다중접속 방식\n| 방식 | 원리 | 대표 시스템 |\n|---|---|---|\n| FDMA(주파수분할 다중접속) | 사용자마다 다른 주파수 채널 | 1세대 아날로그(AMPS) |\n| TDMA(시분할 다중접속) | 같은 주파수를 시간 슬롯으로 나눔 | 2세대 GSM |\n| CDMA(코드분할 다중접속) | 같은 주파수·같은 시간에 사용자마다 다른 확산 코드 | 2세대 IS-95, 3세대의 기반 |\n| OFDMA(직교 주파수분할 다중접속) | 서로 직교하는 많은 부반송파를 사용자에게 나눠 줌 | 4세대 LTE 하향링크 |\n\n- CDMA는 이웃 셀도 같은 주파수를 쓸 수 있어 재사용 계수가 1이다.\n- LTE 상향링크는 단말의 전력 부담을 줄이기 위해 SC-FDMA를 쓴다.\n\n## 세대별 특징\n| 세대 | 특징 | 주요 기술 |\n|---|---|---|\n| 1G | 아날로그 음성 | FDMA(AMPS) |\n| 2G | 디지털 전송 | TDMA(GSM), CDMA(IS-95) |\n| 3G(IMT-2000) | 대역 확산 전송, 고속 데이터(목표 속도: 고속 이동 144kbps, 보행 384kbps, 정지 2Mbps) | WCDMA, CDMA2000 |\n| 4G(IMT-Advanced) | 모든 서비스를 IP 패킷으로(All-IP), 최고 속도 고속 이동 100Mbps·저속 이동 1Gbps | LTE-Advanced, WirelessMAN-Advanced(WiMAX 2), OFDMA, MIMO |\n| 5G(IMT-2020) | 최고 하향 20Gbps, 무선 구간 지연 1ms(URLLC), 1km²당 100만 개 기기 연결 | NR, 3대 서비스 eMBB·URLLC·mMTC |\n\n### 5G 3대 서비스(사용 시나리오)\n- eMBB(enhanced Mobile Broadband): 초고속·대용량 데이터\n- URLLC(Ultra-Reliable Low Latency Communications): 초고신뢰·초저지연\n- mMTC(massive Machine Type Communications): 대규모 사물 연결\n\n> 이웃 셀은 다른 주파수, 멀리 떨어진 셀은 같은 주파수(재사용). 하드는 끊고 잇기, 소프트는 잇고 끊기(CDMA). 1G FDMA → 2G TDMA·CDMA → 3G CDMA → 4G OFDMA.",
   "keyPoints": [
    "셀룰러 방식은 지역을 셀로 나누고 충분히 떨어진 셀에서 같은 주파수를 재사용해 용량을 늘린다.",
    "재사용 거리 D = R√(3N)이며, 클러스터 크기 N이 클수록 동일채널 간섭이 줄어든다.",
    "하드 핸드오버는 끊고 연결(FDMA·TDMA), 소프트 핸드오버는 연결 후 끊음(CDMA)이다.",
    "1G는 FDMA(아날로그), 2G는 TDMA(GSM)·CDMA(IS-95), 4G LTE 하향은 OFDMA를 쓴다.",
    "4G(IMT-Advanced)는 All-IP, 5G(IMT-2020)는 최고 20Gbps, 지연 1ms, 1km²당 100만 기기 연결을 목표로 한다.",
    "5G 3대 서비스는 eMBB(초고속), URLLC(초저지연·고신뢰), mMTC(대규모 사물 연결)이다."
   ],
   "sources": [
    {
     "title": "Wikipedia: Cellular network (주파수 재사용, 셀 분할, 섹터화, 다중접속)",
     "url": "https://en.wikipedia.org/wiki/Cellular_network"
    },
    {
     "title": "Wikipedia: Handover (하드·소프트 핸드오버)",
     "url": "https://en.wikipedia.org/wiki/Handover"
    },
    {
     "title": "Wikipedia: IMT-2020 (ITU-R M.2410 최소 요구사항)",
     "url": "https://en.wikipedia.org/wiki/IMT-2020"
    }
   ]
  },
  {
   "id": "cw3-u04-c01",
   "summary": "위성 통신 시스템은 우주의 위성(우주국)과 지상의 지구국으로 이루어지며, 지구국에서 위성으로 가는 상향 링크와 위성에서 지구국으로 오는 하향 링크로 통신한다. 정지궤도의 고도·주기·전파 지연, 상향과 하향의 주파수 관계, 태양 간섭·위성 식 같은 운용 현상이 자주 출제된다.",
   "body": "## 위성 통신 시스템의 구성\n### 우주국(위성)\n- 트랜스폰더(Transponder, 중계기): 상향 신호를 받아 저잡음 증폭기(LNA)로 증폭하고, 주파수 변환기로 하향 주파수로 바꾼 뒤, 전력 증폭기(진행파관 증폭기 TWTA 또는 반도체 증폭기 SSPA)로 키워 내려보낸다. 대부분의 위성은 증폭과 주파수 변환만 하는 벤트 파이프(bent-pipe) 방식이다.\n- 그 밖에 안테나, 전원계(태양전지와 축전지), 자세 제어계, 추진계, 원격 측정·추적·명령(TT&C)계가 있다.\n\n### 지구국\n- 안테나(주로 파라볼라), 송신계(상향 주파수 변환기, 대전력 증폭기 HPA), 수신계(저잡음 증폭기 LNA, 하향 주파수 변환기), 모뎀, 안테나 추적 장치로 구성된다.\n\n## 상향 링크와 하향 링크\n| 대역 | 상향 링크(지구국 → 위성) | 하향 링크(위성 → 지구국) |\n|---|---|---|\n| C 밴드 | 5.925~6.425GHz(약 6GHz) | 3.7~4.2GHz(약 4GHz) |\n| Ku 밴드 | 14.0~14.5GHz(약 14GHz) | 약 11~12GHz |\n\n- 상향에 높은 주파수, 하향에 낮은 주파수를 쓴다. 주파수가 높을수록 전파 손실이 크므로, 전력을 넉넉히 쓸 수 있는 지구국 송신(상향)에 높은 주파수를 주고, 태양전지로 전력이 제한된 위성 송신(하향)에는 손실이 작은 낮은 주파수를 준다.\n- 상향과 하향 주파수를 다르게 해서 위성의 송신 신호가 수신 신호에 간섭하지 않게 한다.\n\n```fig 위성 통신 구성: 지구국이 높은 주파수로 올려 보낸 신호를 위성의 트랜스폰더가 증폭하고 낮은 주파수로 바꿔 다른 지구국으로 내려보낸다\n<svg viewBox=\"0 0 400 284\">\n  <rect x=\"12\" y=\"6\" width=\"376\" height=\"84\"/>\n  <text class=\"t-sm t-b\" x=\"200\" y=\"20\">우주국(위성) 트랜스폰더(중계기)</text>\n  <rect class=\"f-soft\" x=\"25\" y=\"32\" width=\"90\" height=\"48\"/>\n  <text class=\"t-sm\" x=\"70\" y=\"47\">저잡음 증폭기</text>\n  <text class=\"t-sm t-pencil\" x=\"70\" y=\"66\">LNA</text>\n  <rect class=\"f-soft\" x=\"155\" y=\"32\" width=\"90\" height=\"48\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"47\">주파수 변환기</text>\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"66\">하향 주파수로</text>\n  <rect class=\"f-soft\" x=\"285\" y=\"32\" width=\"90\" height=\"48\"/>\n  <text class=\"t-sm\" x=\"330\" y=\"47\">전력 증폭기</text>\n  <text class=\"t-sm t-pencil\" x=\"330\" y=\"66\">TWTA·SSPA</text>\n  <line class=\"w1\" x1=\"115\" y1=\"56\" x2=\"154\" y2=\"56\" marker-end=\"url(#bb-ar)\"/>\n  <line class=\"w1\" x1=\"245\" y1=\"56\" x2=\"284\" y2=\"56\" marker-end=\"url(#bb-ar)\"/>\n  <line class=\"s-blue w2\" x1=\"70\" y1=\"234\" x2=\"70\" y2=\"82\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue w2\" x1=\"330\" y1=\"80\" x2=\"330\" y2=\"232\" marker-end=\"url(#bb-ar-b)\"/>\n  <text class=\"t-l t-b t-blue\" x=\"84\" y=\"110\">상향 링크</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"84\" y=\"128\">지구국 → 위성, 높은 주파수</text>\n  <text class=\"t-l t-sm\" x=\"84\" y=\"146\">C 밴드 약 6GHz</text>\n  <text class=\"t-l t-sm\" x=\"84\" y=\"164\">Ku 밴드 약 14GHz</text>\n  <text class=\"t-r t-b t-blue\" x=\"316\" y=\"164\">하향 링크</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"316\" y=\"182\">위성 → 지구국, 낮은 주파수</text>\n  <text class=\"t-r t-sm\" x=\"316\" y=\"200\">C 밴드 약 4GHz</text>\n  <text class=\"t-r t-sm\" x=\"316\" y=\"218\">Ku 밴드 약 11~12GHz</text>\n  <rect class=\"f-soft\" x=\"6\" y=\"236\" width=\"128\" height=\"42\"/>\n  <text class=\"t-b\" x=\"70\" y=\"249\">지구국</text>\n  <text class=\"t-sm\" x=\"70\" y=\"267\">송신계 HPA</text>\n  <rect class=\"f-soft\" x=\"266\" y=\"236\" width=\"128\" height=\"42\"/>\n  <text class=\"t-b\" x=\"330\" y=\"249\">지구국</text>\n  <text class=\"t-sm\" x=\"330\" y=\"267\">수신계 LNA</text>\n</svg>\n```\n\n## 위성 궤도\n| 궤도 | 고도 | 특징 |\n|---|---|---|\n| 저궤도(LEO) | 약 2,000km 이하(보통 180km 이상) | 한 바퀴 약 90분. 지연이 작지만 한 위성이 보이는 시간이 짧아 많은 위성이 필요 |\n| 중궤도(MEO) | 저궤도와 정지궤도 사이 | 위성항법(Galileo 등) |\n| 정지궤도(GEO) | 적도 상공 약 35,786km | 공전 주기가 지구 자전 주기(1항성일, 약 23시간 56분 4초)와 같음 |\n\n## 정지궤도 위성의 특징\n- 적도면 위에서 지구 자전과 같은 방향·주기로 돌기 때문에 지상에서 보면 멈춰 있는 것처럼 보인다. 그래서 지구국 안테나를 한 방향에 고정해 둘 수 있다.\n- 같은 간격으로 3개를 두면 극지방을 뺀 거의 전 지구를 덮는다. 위도 약 81° 이상에서는 위성이 지평선 아래에 있어 보이지 않고, 극지방에 가까울수록 위성이 낮게 보인다.\n- 전파 지연: 지구국 → 위성 → 지구국 한 번에 약 0.24초(240ms)가 걸린다(36,000km × 2 ÷ 300,000km/s). 음성 통화에서는 이 지연 때문에 대화가 어색해지고 에코 대책이 필요하다.\n- 궤도가 조금씩 틀어지므로 추진제를 써서 위치를 유지(station keeping)한다.\n\n## 운용 중에 생기는 현상\n| 현상 | 내용 | 시기 |\n|---|---|---|\n| 태양 간섭(sun outage) | 지구국에서 볼 때 태양이 위성 바로 뒤에 일직선으로 놓여 태양 잡음이 위성 신호를 덮음. 하루 12분 미만씩 며칠 동안 | 춘분·추분 무렵 |\n| 위성 식(eclipse) | 위성이 지구 그림자에 들어가 태양전지 발전이 멈추므로 축전지로 운용. 하루 최대 약 72분 | 춘분·추분 무렵 |\n| 강우 감쇠(rain fade) | 비 때문에 신호가 약해짐. 주파수가 높을수록 커서 C 밴드보다 Ku·Ka 밴드에서 크다 | 비가 올 때 |\n\n## 위성 통신의 장단점\n- 장점: 한 번에 넓은 지역을 덮는 광역성, 여러 곳에 같은 신호를 동시에 보내는 동보성, 지상 재해의 영향이 적음, 통신 비용이 거리와 거의 무관, 회선 구성이 유연함.\n- 단점: 전파 지연, 강우 감쇠, 신호가 넓게 퍼져 도청 대책이 필요함, 위성 수명이 한정되고 발사 비용이 큼.\n\n> 정지궤도: 적도 상공 약 35,786km, 주기 약 24시간(1항성일), 3개로 극지방 외 전 지구, 지연 약 0.24초. 상향은 높은 주파수(6GHz, 14GHz), 하향은 낮은 주파수(4GHz, 12GHz). 태양 간섭·위성 식은 춘분·추분 무렵.",
   "keyPoints": [
    "위성 통신은 우주국(위성, 트랜스폰더)과 지구국으로 구성되며, 지구국 → 위성이 상향 링크, 위성 → 지구국이 하향 링크이다.",
    "트랜스폰더는 상향 신호를 수신·증폭하고 하향 주파수로 변환해 다시 송신한다.",
    "상향에 높은 주파수, 하향에 낮은 주파수를 쓴다(C 밴드 6/4GHz, Ku 밴드 14/12GHz).",
    "정지궤도는 적도 상공 약 35,786km, 주기는 지구 자전 주기와 같고, 3개로 극지방을 뺀 전 지구를 덮는다.",
    "정지위성 경유 지구국-위성-지구국 전파 지연은 약 0.24초이다.",
    "태양 간섭과 위성 식은 춘분·추분 무렵에 생기며, 강우 감쇠는 주파수가 높을수록 크다."
   ],
   "sources": [
    {
     "title": "ESA: Types of orbits (GEO 35,786km, LEO 2,000km 이하)",
     "url": "https://www.esa.int/Enabling_Support/Space_Transportation/Types_of_orbits"
    },
    {
     "title": "Wikipedia: Geostationary orbit (지연 약 240ms, 위도 81° 한계)",
     "url": "https://en.wikipedia.org/wiki/Geostationary_orbit"
    },
    {
     "title": "Wikipedia: C band (IEEE) (상향 5.925~6.425GHz, 하향 3.7~4.2GHz)",
     "url": "https://en.wikipedia.org/wiki/C_band_(IEEE)"
    },
    {
     "title": "NOAA NESDIS: GOES Eclipse Schedule (위성 식 하루 최대 72분)",
     "url": "https://www.nesdis.noaa.gov/our-satellites/currently-flying/goes-east-west/goes-eclipse-schedule"
    }
   ]
  },
  {
   "id": "cw3-u04-c02",
   "summary": "위성 방송은 방송국이 정지궤도 방송 위성으로 올려 보낸 신호를 가정의 작은 수신 안테나로 직접 받는 방식이다. 디지털 위성 방송 규격(DVB-S·DVB-S2), 강우 감쇠·태양 간섭 같은 수신 환경, 오프셋 파라볼라 안테나와 LNB의 역할이 출제된다.",
   "body": "## 위성 방송 시스템\n- 흐름: 방송국(프로그램 송출) → 상향 지구국 → 방송 위성(트랜스폰더) → 가정의 수신 안테나와 LNB → 동축케이블 → 위성 수신기(셋톱박스) → TV\n- 직접 위성 방송(DBS, Direct Broadcasting Satellite): 가정에서 위성 신호를 직접 받는다. 주로 Ku 밴드(12GHz대)를 써서 지름 수십 cm의 작은 안테나로도 수신할 수 있다.\n- 특징: 위성 하나로 넓은 지역에 동시에 같은 방송을 보낼 수 있다. 산간·도서 지역의 난시청 해소에 유리하고 지상 재해의 영향이 적다.\n\n## 디지털 위성 방송\n영상과 음성을 디지털로 압축(MPEG-2, H.264 등)해 보내므로 같은 대역에 더 많은 채널을 넣을 수 있다. 대표 전송 규격은 DVB-S와 그 후속인 DVB-S2(ETSI EN 302 307, 2005년 제정)이다.\n\n| 구분 | DVB-S | DVB-S2 |\n|---|---|---|\n| 변조 | QPSK | QPSK, 8PSK, 16APSK, 32APSK |\n| 오류 정정 | 리드-솔로몬(RS) 부호 등 | LDPC 부호 + BCH 부호 |\n| 전송 효율 | 기준 | 같은 대역·전력에서 약 30% 향상 |\n| 기타 | 고정 방식 | 수신 상태에 맞춰 변조·부호율을 바꾸는 ACM 지원 |\n\n## 위성 방송 수신 환경\n- 강우 감쇠: 12GHz대 신호는 폭우 때 약해져 화면이 멈추거나 끊길 수 있다.\n- 태양 간섭: 춘분·추분 무렵 며칠 동안 하루 몇 분씩 태양 잡음 때문에 수신이 나빠진다.\n- 가시선 확보: 안테나와 위성 사이에 건물·나무 같은 장애물이 없어야 한다.\n- 안테나 방향: 정지위성은 적도 상공에 있으므로 우리나라(북반구)에서는 안테나가 남쪽 하늘을 향한다. 방위각(수평 방향)과 앙각(올려보는 각도), 편파각을 맞춘다. 위도가 높을수록 앙각이 낮아진다.\n\n## 위성 수신 안테나\n### 파라볼라 안테나(Parabolic Antenna)\n포물면 반사판의 초점에 1차 복사기(피드 혼)를 둔다. 위성에서 평행하게 들어온 전파가 반사판에서 반사되어 초점에 모인다.\n- 이득 G = η(πD/λ)². η는 개구 효율(보통 0.55~0.70), D는 지름, λ는 파장이다. 지름이 클수록, 주파수가 높을수록(파장이 짧을수록) 이득이 커진다. 지름이 2배가 되면 이득은 4배(약 6dB)가 된다.\n- 빔 폭 ≈ 70λ/D(도). 이득이 클수록 빔이 좁아져 방향을 정확히 맞춰야 한다.\n\n| 형태 | 특징 |\n|---|---|\n| 정초점(프라임 포커스) 파라볼라 | 피드가 반사판 정면 초점에 있어 피드와 지지대가 전파 일부를 가린다 |\n| 오프셋 파라볼라 | 포물면의 한쪽 부분만 쓰고 피드를 빔 경로 밖 옆쪽에 둔다. 가림(블로킹)이 없어 효율이 높다(0.7~0.8까지). 가정용 위성 안테나 대부분이 이 형태 |\n| 카세그레인 | 주반사기(포물면)와 볼록한 쌍곡면 부반사기. 피드를 주반사기 쪽에 두어 크고 무거운 급전 장치에 알맞다 |\n| 그레고리안 | 주반사기(포물면)와 오목한 타원면 부반사기 |\n\n### LNB(Low Noise Block downconverter, 저잡음 블록 하향 변환기)\n- 안테나 초점부(피드 혼)에 붙어, 수신한 미약한 신호를 저잡음 증폭한 뒤 낮은 중간 주파수(IF, 약 950~2,150MHz)로 낮춰 값싼 동축케이블로 수신기에 보낸다.\n- LNB 전원은 수신기(셋톱박스)가 신호와 같은 동축케이블로 공급한다.\n- 유니버설 Ku 밴드 LNB는 공급 전압(13V 수직, 18V 수평)으로 편파를 고르고, 22kHz 신호로 국부발진 주파수(9.75GHz/10.6GHz)를 바꿔 수신 대역을 고른다.\n\n> 가정용 위성 수신 = 오프셋 파라볼라 + LNB. 파라볼라 이득은 (지름/파장)²에 비례. DVB-S2 = 고차 변조 + LDPC·BCH, DVB-S보다 약 30% 효율 향상.",
   "keyPoints": [
    "직접 위성 방송(DBS)은 방송 위성의 신호를 가정의 작은 안테나로 직접 받는 방식이며 주로 Ku 밴드를 쓴다.",
    "DVB-S2는 QPSK·8PSK·16APSK·32APSK 변조와 LDPC+BCH 부호를 써서 DVB-S보다 효율이 약 30% 높다.",
    "파라볼라 안테나 이득 G = η(πD/λ)²로, 지름이 2배면 이득은 4배(약 6dB)이다.",
    "오프셋 파라볼라는 피드가 빔 경로 밖에 있어 가림이 없고 효율이 높아 가정용 위성 안테나에 쓴다.",
    "LNB는 수신 신호를 저잡음 증폭하고 중간 주파수(약 950~2,150MHz)로 낮춰 동축케이블로 보낸다.",
    "위성 방송 수신은 강우 감쇠와 태양 간섭의 영향을 받으며, 우리나라에서 안테나는 남쪽 하늘을 향한다."
   ],
   "sources": [
    {
     "title": "Wikipedia: Parabolic antenna (이득 공식, 오프셋·카세그레인·그레고리안)",
     "url": "https://en.wikipedia.org/wiki/Parabolic_antenna"
    },
    {
     "title": "Wikipedia: Low-noise block downconverter",
     "url": "https://en.wikipedia.org/wiki/Low-noise_block_downconverter"
    },
    {
     "title": "Wikipedia: DVB-S2",
     "url": "https://en.wikipedia.org/wiki/DVB-S2"
    },
    {
     "title": "Wikipedia: Sun outage",
     "url": "https://en.wikipedia.org/wiki/Sun_outage"
    }
   ]
  },
  {
   "id": "cw3-u05-c01",
   "summary": "IP 주소는 인터넷에서 호스트(네트워크 인터페이스)를 구별하는 네트워크 계층의 논리 주소로, 네트워크부와 호스트부로 이루어진다. IPv4 클래스별 첫 옥텟 범위, 사설 주소와 루프백 같은 특수 주소, IPv6의 128비트 표기와 특징이 자주 출제된다.",
   "body": "## IP 주소란\n- 인터넷에 연결된 장치(정확히는 네트워크 인터페이스)를 구별하는 주소로, OSI 3계층(네트워크 계층)의 논리 주소이다. 랜카드에 정해져 있는 48비트 MAC 주소(물리 주소)와 달리, 장치가 속한 네트워크에 따라 정해 준다.\n- 구조: 네트워크부(어느 네트워크인가) + 호스트부(그 네트워크 안의 어느 장치인가)\n\n## IPv4 주소\n- 길이는 32비트이다. 8비트(옥텟)씩 네 부분으로 나눠 각각 10진수(0~255)로 쓰고 점(.)으로 구분한다(점 10진 표기). 예: 192.168.10.25\n- 만들 수 있는 주소는 2^32개(약 43억 개)이다.\n\n## IPv4 클래스(RFC 791)\n| 클래스 | 첫 비트 | 첫 옥텟 범위 | 기본 마스크 | 네트워크부/호스트부 | 용도 |\n|---|---|---|---|---|---|\n| A | 0 | 0~127 | 255.0.0.0(/8) | 8비트/24비트 | 대규모 네트워크 |\n| B | 10 | 128~191 | 255.255.0.0(/16) | 16비트/16비트 | 중규모 네트워크 |\n| C | 110 | 192~223 | 255.255.255.0(/24) | 24비트/8비트 | 소규모 네트워크 |\n| D | 1110 | 224~239 | 없음 | 구분 없음 | 멀티캐스트 |\n| E | 1111 | 240~255 | 없음 | 구분 없음 | 예약(실험용) |\n\n- A 클래스 범위 가운데 0.x.x.x와 127.x.x.x는 특수 용도라 일반 네트워크에 배정하지 않는다.\n- 첫 옥텟을 2진수로 바꿔 앞자리 비트를 보면 클래스를 알 수 있다. 예: 172 = 10101100 → 10으로 시작 → B 클래스\n- 클래스 구분은 1993년 CIDR 도입으로 대체되었지만(현재 RFC 4632), 기본 개념으로 그대로 출제된다.\n\n## 특수 주소\n| 주소 | 의미 |\n|---|---|\n| 호스트부가 모두 0 | 네트워크 자체를 나타내는 네트워크 주소 |\n| 호스트부가 모두 1 | 그 네트워크의 모든 호스트에 보내는 브로드캐스트 주소 |\n| 127.0.0.0/8(보통 127.0.0.1) | 루프백. 자기 자신을 가리키며 네트워크 기능 시험에 쓴다 |\n| 255.255.255.255 | 제한된 브로드캐스트(같은 네트워크 전체) |\n| 사설 IP(RFC 1918) | 10.0.0.0/8(10.0.0.0~10.255.255.255), 172.16.0.0/12(172.16.0.0~172.31.255.255), 192.168.0.0/16(192.168.0.0~192.168.255.255) |\n\n- 사설 IP는 기관 내부에서 자유롭게 쓰고, 인터넷으로는 라우팅하지 않는다. 내부 장치가 인터넷을 쓸 때는 NAT 같은 주소 변환 장치를 거친다.\n- 네트워크 주소와 브로드캐스트 주소를 실제로 구하는 계산은 '서브네팅의 활용'에서 다룬다.\n\n## IPv6 주소\n- 길이는 128비트이다. 16비트씩 여덟 부분으로 나눠 16진수로 쓰고 콜론(:)으로 구분한다.\n- 예: 2001:0db8:0000:0000:0000:0000:0000:0001\n- 생략 규칙(RFC 4291): 각 부분의 앞쪽 0은 생략할 수 있다(0db8 → db8). 0으로만 된 부분이 연속되면 ::로 줄일 수 있지만 한 주소에 한 번만 쓴다. 위 예는 2001:db8::1이 된다.\n- 주소 유형: 유니캐스트, 애니캐스트, 멀티캐스트. 브로드캐스트 주소는 없고 멀티캐스트가 그 역할을 대신한다.\n- 특수 주소: ::1 루프백, :: 미지정 주소, FE80::/10 링크 로컬, FF00::/8 멀티캐스트\n\n```fig IPv4는 8비트씩 4부분을 10진수로 점(.) 구분, IPv6은 16비트씩 8부분을 16진수로 콜론(:) 구분하며, 연속된 0 부분은 ::로 한 번 줄인다\n<svg viewBox=\"0 0 400 226\">\n  <text class=\"t-l t-b\" x=\"6\" y=\"12\">IPv4 32비트 = 8비트 × 4</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"190\" y=\"12\">10진수, 점(.) 구분</text>\n  <rect class=\"f-soft\" x=\"6\" y=\"26\" width=\"91\" height=\"28\"/><text class=\"t-mono\" x=\"51.5\" y=\"40\">192</text>\n  <text class=\"t-mono t-sm t-pencil\" x=\"51.5\" y=\"68\">11000000</text>\n  <text class=\"t-b\" x=\"101\" y=\"46\">.</text>\n  <rect class=\"f-soft\" x=\"105\" y=\"26\" width=\"91\" height=\"28\"/><text class=\"t-mono\" x=\"150.5\" y=\"40\">168</text>\n  <text class=\"t-mono t-sm t-pencil\" x=\"150.5\" y=\"68\">10101000</text>\n  <text class=\"t-b\" x=\"200\" y=\"46\">.</text>\n  <rect class=\"f-soft\" x=\"204\" y=\"26\" width=\"91\" height=\"28\"/><text class=\"t-mono\" x=\"249.5\" y=\"40\">10</text>\n  <text class=\"t-mono t-sm t-pencil\" x=\"249.5\" y=\"68\">00001010</text>\n  <text class=\"t-b\" x=\"299\" y=\"46\">.</text>\n  <rect class=\"f-soft\" x=\"303\" y=\"26\" width=\"91\" height=\"28\"/><text class=\"t-mono\" x=\"348.5\" y=\"40\">25</text>\n  <text class=\"t-mono t-sm t-pencil\" x=\"348.5\" y=\"68\">00011001</text>\n  <line class=\"s-rule\" x1=\"6\" y1=\"88\" x2=\"394\" y2=\"88\"/>\n  <text class=\"t-l t-b\" x=\"6\" y=\"106\">IPv6 128비트 = 16비트 × 8</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"204\" y=\"106\">16진수, 콜론(:) 구분</text>\n  <rect class=\"f-soft\" x=\"7\" y=\"120\" width=\"43\" height=\"28\"/><text class=\"t-mono t-sm\" x=\"28.5\" y=\"134\">2001</text>\n  <text class=\"t-b\" x=\"53\" y=\"133\">:</text>\n  <rect class=\"f-soft\" x=\"56\" y=\"120\" width=\"43\" height=\"28\"/><text class=\"t-mono t-sm\" x=\"77.5\" y=\"134\">0db8</text>\n  <text class=\"t-b\" x=\"102\" y=\"133\">:</text>\n  <rect class=\"f-mark\" x=\"105\" y=\"120\" width=\"43\" height=\"28\"/><text class=\"t-mono t-sm\" x=\"126.5\" y=\"134\">0000</text>\n  <text class=\"t-b\" x=\"151\" y=\"133\">:</text>\n  <rect class=\"f-mark\" x=\"154\" y=\"120\" width=\"43\" height=\"28\"/><text class=\"t-mono t-sm\" x=\"175.5\" y=\"134\">0000</text>\n  <text class=\"t-b\" x=\"200\" y=\"133\">:</text>\n  <rect class=\"f-mark\" x=\"203\" y=\"120\" width=\"43\" height=\"28\"/><text class=\"t-mono t-sm\" x=\"224.5\" y=\"134\">0000</text>\n  <text class=\"t-b\" x=\"249\" y=\"133\">:</text>\n  <rect class=\"f-mark\" x=\"252\" y=\"120\" width=\"43\" height=\"28\"/><text class=\"t-mono t-sm\" x=\"273.5\" y=\"134\">0000</text>\n  <text class=\"t-b\" x=\"298\" y=\"133\">:</text>\n  <rect class=\"f-mark\" x=\"301\" y=\"120\" width=\"43\" height=\"28\"/><text class=\"t-mono t-sm\" x=\"322.5\" y=\"134\">0000</text>\n  <text class=\"t-b\" x=\"347\" y=\"133\">:</text>\n  <rect class=\"f-soft\" x=\"350\" y=\"120\" width=\"43\" height=\"28\"/><text class=\"t-mono t-sm\" x=\"371.5\" y=\"134\">0001</text>\n  <path class=\"s-pencil\" d=\"M105 154 V160 H344 V154\"/>\n  <text class=\"t-sm\" x=\"224.5\" y=\"174\">0으로만 된 부분이 연속 → ::</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"6\" y=\"174\">앞쪽 0 생략: 0db8 → db8</text>\n  <text class=\"t-l t-sm\" x=\"6\" y=\"206\">줄여 쓰면</text>\n  <text class=\"t-l t-mono t-b\" x=\"70\" y=\"206\">2001:db8::1</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"190\" y=\"206\">(::는 한 주소에 한 번만)</text>\n</svg>\n```\n\n| 항목 | IPv4 | IPv6 |\n|---|---|---|\n| 주소 길이 | 32비트 | 128비트 |\n| 표기 | 10진수, 점(.) 구분 | 16진수, 콜론(:) 구분 |\n| 헤더 | 옵션에 따라 길이가 변함 | 기본 헤더 40바이트 고정, 옵션은 확장 헤더로 분리 |\n| 헤더 체크섬 | 있음 | 없음 |\n| 브로드캐스트 | 있음 | 없음(멀티캐스트로 대체) |\n| 주소 설정 | 수동 또는 DHCP | 상태 비저장 자동 구성(SLAAC) 지원 |\n| 단편화 | 라우터도 수행 | 출발지 호스트만 수행 |\n\n- 플로 레이블(Flow Label, 20비트) 필드로 같은 흐름의 패킷을 표시해 실시간 서비스 같은 특별 처리를 돕는다.\n- 인증·무결성·기밀성 같은 보안 기능을 확장 헤더로 지원한다.\n- IPv4와 함께 쓰는 전환 기술: 듀얼 스택, 터널링, 주소 변환(NAT64 등)\n\n> 첫 옥텟: A 0~127, B 128~191, C 192~223, D 224~239(멀티캐스트), E 240~255. 사설: 10, 172.16~172.31, 192.168. IPv6 = 128비트, 16진수 8묶음, ::는 한 번만, 브로드캐스트 없음.",
   "keyPoints": [
    "IP 주소는 네트워크 계층의 논리 주소로 네트워크부와 호스트부로 구성된다.",
    "IPv4는 32비트를 8비트씩 4개의 10진수로 나눠 점으로 구분해 표기한다.",
    "첫 옥텟 범위: A 0~127, B 128~191, C 192~223, D 224~239(멀티캐스트), E 240~255(예약).",
    "사설 IP는 10.0.0.0/8, 172.16.0.0/12(172.16~172.31), 192.168.0.0/16이고, 루프백은 127.0.0.1(IPv6는 ::1)이다.",
    "IPv6는 128비트를 16비트씩 8개의 16진수로 나눠 콜론으로 구분하며, ::는 한 주소에 한 번만 쓴다.",
    "IPv6에는 브로드캐스트가 없고, 기본 헤더가 40바이트로 고정되며, 주소 자동 구성을 지원한다."
   ],
   "sources": [
    {
     "title": "Wikipedia: Classful network (RFC 791 클래스 범위)",
     "url": "https://en.wikipedia.org/wiki/Classful_network"
    },
    {
     "title": "RFC 1918: Address Allocation for Private Internets",
     "url": "https://www.rfc-editor.org/rfc/rfc1918"
    },
    {
     "title": "RFC 4291: IP Version 6 Addressing Architecture",
     "url": "https://www.rfc-editor.org/rfc/rfc4291"
    }
   ]
  },
  {
   "id": "cw3-u05-c02",
   "summary": "서브넷 마스크는 IP 주소에서 네트워크부와 호스트부의 경계를 알려 주는 32비트 값으로, 네트워크부 자리는 1, 호스트부 자리는 0이다. 클래스별 기본 마스크, 마스크와 프리픽스(/n) 표기의 상호 변환, 올바른 마스크 판별이 자주 출제된다.",
   "body": "## 서브넷 마스크(Subnet Mask)란\n- IP 주소와 같은 32비트 길이의 값이다. 네트워크부 자리는 1, 호스트부 자리는 0으로 채운다.\n- 1은 왼쪽부터 빈틈없이 이어지고, 0은 그 뒤에 이어진다. 255.255.0.255나 255.255.255.130(10000010)처럼 1과 0이 섞여 있으면 서브넷 마스크로 쓸 수 없다.\n- IP 주소와 서브넷 마스크를 비트별로 AND 연산하면 네트워크 주소가 나온다. 두 호스트의 네트워크 주소가 같으면 같은 네트워크에 있다.\n\n```\nIP 주소   172.16.45.10   10101100.00010000.00101101.00001010\n마스크    255.255.0.0    11111111.11111111.00000000.00000000\nAND 결과  172.16.0.0     10101100.00010000.00000000.00000000\n```\n\n## 클래스별 기본 서브넷 마스크\n| 클래스 | 기본 서브넷 마스크 | 프리픽스 |\n|---|---|---|\n| A | 255.0.0.0 | /8 |\n| B | 255.255.0.0 | /16 |\n| C | 255.255.255.0 | /24 |\n\n## 프리픽스(CIDR) 표기\n- CIDR(Classless Inter-Domain Routing)는 클래스에 얽매이지 않고 네트워크부 길이를 자유롭게 정하는 방식으로, 1993년 클래스 방식을 대체했다(현재 RFC 4632).\n- 표기: IP 주소 뒤에 /와 마스크의 1비트 개수(프리픽스 길이)를 쓴다. 예: 192.168.1.0/24 = 마스크 255.255.255.0\n- 서브넷 마스크와 프리픽스 표기는 같은 정보를 다르게 적은 것이다.\n- 프리픽스 길이가 n이면 호스트부는 32 − n비트이고, 그 주소 블록에는 2^(32−n)개의 주소가 있다.\n- 슈퍼네팅(경로 요약): 연속된 작은 네트워크 여러 개를 더 짧은 프리픽스 하나로 묶어 라우팅 표를 줄인다. 예: 연속된 /24 16개를 /20 하나로 광고한다.\n\n```fig 서브넷 마스크 32비트: 왼쪽부터 이어지는 1이 네트워크부, 뒤의 0이 호스트부이며, 프리픽스는 1의 개수다\n<svg viewBox=\"0 0 400 196\">\n  <g transform=\"translate(0,4)\">\n    <text class=\"t-l t-b\" x=\"6\" y=\"10\">/24 = 255.255.255.0</text>\n    <text class=\"t-r t-sm t-pencil\" x=\"394\" y=\"10\">호스트부 8비트 → 주소 256개</text>\n    <text class=\"t-l t-sm t-blue\" x=\"12\" y=\"32\">네트워크부: 1이 24개</text>\n    <text class=\"t-r t-sm\" x=\"388\" y=\"32\">호스트부: 0이 8개</text>\n    <path class=\"s-blue\" d=\"M13 48 V42 H291 V48\"/>\n    <path class=\"s-pencil\" d=\"M301 48 V42 H387 V48\"/>\n    <rect class=\"f-blue\" x=\"12\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"17.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"23\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"28.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"34\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"39.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"45\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"50.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"56\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"61.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"67\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"72.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"78\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"83.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"89\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"94.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"108\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"113.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"119\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"124.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"130\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"135.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"141\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"146.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"152\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"157.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"163\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"168.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"174\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"179.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"185\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"190.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"204\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"209.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"215\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"220.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"226\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"231.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"237\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"242.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"248\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"253.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"259\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"264.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"270\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"275.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"281\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"286.5\" y=\"59\">1</text>\n    <rect class=\"f-paper\" x=\"300\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"305.5\" y=\"59\">0</text>\n    <rect class=\"f-paper\" x=\"311\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"316.5\" y=\"59\">0</text>\n    <rect class=\"f-paper\" x=\"322\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"327.5\" y=\"59\">0</text>\n    <rect class=\"f-paper\" x=\"333\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"338.5\" y=\"59\">0</text>\n    <rect class=\"f-paper\" x=\"344\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"349.5\" y=\"59\">0</text>\n    <rect class=\"f-paper\" x=\"355\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"360.5\" y=\"59\">0</text>\n    <rect class=\"f-paper\" x=\"366\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"371.5\" y=\"59\">0</text>\n    <rect class=\"f-paper\" x=\"377\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"382.5\" y=\"59\">0</text>\n    <text class=\"t-mono t-sm t-pencil\" x=\"56\" y=\"82\">255</text>\n    <text class=\"t-mono t-sm t-pencil\" x=\"152\" y=\"82\">255</text>\n    <text class=\"t-mono t-sm t-pencil\" x=\"248\" y=\"82\">255</text>\n    <text class=\"t-mono t-sm t-pencil\" x=\"344\" y=\"82\">0</text>\n  </g>\n  <line class=\"s-rule\" x1=\"6\" y1=\"98\" x2=\"394\" y2=\"98\"/>\n  <g transform=\"translate(0,104)\">\n    <text class=\"t-l t-b\" x=\"6\" y=\"10\">/26 = 255.255.255.192</text>\n    <text class=\"t-r t-sm t-pencil\" x=\"394\" y=\"10\">호스트부 6비트 → 주소 64개</text>\n    <text class=\"t-l t-sm t-blue\" x=\"12\" y=\"32\">네트워크부: 1이 26개</text>\n    <text class=\"t-r t-sm\" x=\"388\" y=\"32\">호스트부: 0이 6개</text>\n    <path class=\"s-blue\" d=\"M13 48 V42 H321 V48\"/>\n    <path class=\"s-pencil\" d=\"M323 48 V42 H387 V48\"/>\n    <rect class=\"f-blue\" x=\"12\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"17.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"23\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"28.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"34\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"39.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"45\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"50.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"56\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"61.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"67\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"72.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"78\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"83.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"89\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"94.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"108\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"113.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"119\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"124.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"130\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"135.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"141\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"146.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"152\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"157.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"163\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"168.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"174\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"179.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"185\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"190.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"204\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"209.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"215\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"220.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"226\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"231.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"237\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"242.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"248\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"253.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"259\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"264.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"270\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"275.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"281\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"286.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"300\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"305.5\" y=\"59\">1</text>\n    <rect class=\"f-blue\" x=\"311\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"316.5\" y=\"59\">1</text>\n    <rect class=\"f-paper\" x=\"322\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"327.5\" y=\"59\">0</text>\n    <rect class=\"f-paper\" x=\"333\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"338.5\" y=\"59\">0</text>\n    <rect class=\"f-paper\" x=\"344\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"349.5\" y=\"59\">0</text>\n    <rect class=\"f-paper\" x=\"355\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"360.5\" y=\"59\">0</text>\n    <rect class=\"f-paper\" x=\"366\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"371.5\" y=\"59\">0</text>\n    <rect class=\"f-paper\" x=\"377\" y=\"50\" width=\"11\" height=\"18\"/><text class=\"t-mono t-sm\" x=\"382.5\" y=\"59\">0</text>\n    <text class=\"t-mono t-sm t-pencil\" x=\"56\" y=\"82\">255</text>\n    <text class=\"t-mono t-sm t-pencil\" x=\"152\" y=\"82\">255</text>\n    <text class=\"t-mono t-sm t-pencil\" x=\"248\" y=\"82\">255</text>\n    <text class=\"t-mono t-sm t-pencil\" x=\"344\" y=\"82\">192</text>\n  </g>\n</svg>\n```\n\n## 옥텟 값 표(암기)\n한 옥텟에 1을 왼쪽부터 채울 때의 값이다.\n\n| 1의 개수 | 2진수 | 10진수 |\n|---|---|---|\n| 1 | 10000000 | 128 |\n| 2 | 11000000 | 192 |\n| 3 | 11100000 | 224 |\n| 4 | 11110000 | 240 |\n| 5 | 11111000 | 248 |\n| 6 | 11111100 | 252 |\n| 7 | 11111110 | 254 |\n| 8 | 11111111 | 255 |\n\n## 변환 방법과 예\n- 프리픽스 → 마스크: 8비트씩 255를 채우고 남은 비트 수를 옥텟 값 표에서 찾는다. 예: /26 = 24 + 2 → 255.255.255.192, /20 = 16 + 4 → 255.255.240.0\n- 마스크 → 프리픽스: 옥텟마다 1의 개수를 더한다. 예: 255.255.255.248 = 8 + 8 + 8 + 5 → /29, 255.255.252.0 = 8 + 8 + 6 → /22\n\n| 프리픽스 | 서브넷 마스크 | 블록의 주소 수 |\n|---|---|---|\n| /8 | 255.0.0.0 | 16,777,216 |\n| /16 | 255.255.0.0 | 65,536 |\n| /24 | 255.255.255.0 | 256 |\n| /25 | 255.255.255.128 | 128 |\n| /26 | 255.255.255.192 | 64 |\n| /27 | 255.255.255.224 | 32 |\n| /28 | 255.255.255.240 | 16 |\n| /29 | 255.255.255.248 | 8 |\n| /30 | 255.255.255.252 | 4 |\n\n서브넷 수와 사용 가능한 호스트 수, 서브넷별 네트워크·브로드캐스트 주소 계산은 '서브네팅의 활용'에서 다룬다.\n\n> 마스크는 1이 네트워크, 0이 호스트. 128-192-224-240-248-252-254-255를 외우면 변환이 빨라진다.",
   "keyPoints": [
    "서브넷 마스크는 32비트이며 네트워크부를 1, 호스트부를 0으로 표시하고, 1이 왼쪽부터 연속되어야 한다.",
    "IP 주소와 서브넷 마스크를 AND 연산하면 네트워크 주소를 얻는다.",
    "기본 마스크: A 255.0.0.0(/8), B 255.255.0.0(/16), C 255.255.255.0(/24).",
    "CIDR 표기 /n은 마스크의 1비트 개수이며, 호스트부는 32 − n비트이다.",
    "옥텟 값: 128, 192, 224, 240, 248, 252, 254, 255(1이 1~8개). 예: /27 = 255.255.255.224, 255.255.248.0 = /21."
   ],
   "sources": [
    {
     "title": "Wikipedia: Classless Inter-Domain Routing (프리픽스와 마스크, 주소 수)",
     "url": "https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing"
    },
    {
     "title": "Wikipedia: Classful network (클래스별 기본 마스크)",
     "url": "https://en.wikipedia.org/wiki/Classful_network"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "cw3-u01-c01-q1",
   "conceptId": "cw3-u01-c01",
   "type": "mc",
   "stem": "전화 가입자망에서 국사(전화국) 안에 설치되어 바깥 가입자 케이블과 교환기 쪽 회선을 점퍼선으로 연결하고, 보안기 설치와 회선 시험점 역할을 하는 설비는?",
   "choices": [
    "스플리터(DSL 필터)",
    "인입선(드롭선)",
    "주배선반(MDF)",
    "접속단자함"
   ],
   "answer": 2,
   "explanation": "MDF(Main Distribution Frame, 주배선반)는 국사 안에서 외부 가입자 케이블과 교환기 쪽 회선을 점퍼선으로 잇는 배선반이며 보안기와 시험점 역할도 한다. 접속단자함은 배선망에서 가입자 쪽으로 갈라지는 지점의 함체이고, 인입선은 단자함에서 댁내로 들어가는 선이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u01-c01-q2",
   "conceptId": "cw3-u01-c01",
   "type": "mc",
   "stem": "ADSL에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "가입자 댁내까지 광케이블을 새로 포설해야 쓸 수 있다",
    "하향 속도가 상향 속도보다 빠른 비대칭 방식이다",
    "음성보다 높은 주파수 대역을 데이터 전송에 쓴다",
    "스플리터로 음성과 데이터 대역을 나누어 통화와 인터넷을 동시에 쓸 수 있다"
   ],
   "answer": 0,
   "explanation": "ADSL은 이미 깔려 있는 전화 구리선을 그대로 이용하는 xDSL 기술이므로 광케이블을 새로 깔 필요가 없다. 하향이 상향보다 빠른 비대칭 방식이고, 음성 위의 높은 대역을 데이터에 쓰며 스플리터로 두 대역을 분리한다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u01-c01-q3",
   "conceptId": "cw3-u01-c01",
   "type": "mc",
   "stem": "케이블TV 사업자가 주로 쓰는 가입자망으로, 헤드엔드에서 광노드까지는 광케이블을, 광노드에서 각 가입자까지는 동축케이블을 쓰는 방식은?",
   "choices": [
    "ADSL",
    "ISDN",
    "FTTH",
    "HFC"
   ],
   "answer": 3,
   "explanation": "HFC(Hybrid Fiber Coax)는 광케이블과 동축케이블을 함께 쓰는 케이블TV망이며 케이블 모뎀으로 인터넷을 제공한다. ADSL과 ISDN은 전화 구리선을, FTTH는 댁내까지 광케이블을 쓴다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u01-c01-q4",
   "conceptId": "cw3-u01-c01",
   "type": "mc",
   "stem": "ISDN 기본 접속(BRI) 2B+D에서 B채널 2개와 D채널 1개의 속도를 모두 더한 값은?",
   "choices": [
    "64kbps",
    "144kbps",
    "128kbps",
    "2.048Mbps"
   ],
   "answer": 1,
   "explanation": "BRI는 64kbps B채널 2개와 16kbps D채널 1개로 이루어지므로 64 + 64 + 16 = 144kbps이다. 128kbps는 B채널 2개만 더한 값이고, 64kbps는 B채널 하나의 속도이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u01-c01-q5",
   "conceptId": "cw3-u01-c01",
   "type": "mc",
   "stem": "전화국에서 가입자 방향으로 전화 가입자망의 구성 순서를 바르게 나열한 것은?",
   "choices": [
    "교환기 → 인입선 → 피더 케이블 → MDF → 가입자 단말",
    "교환기 → 피더 케이블 → MDF → 인입선 → 가입자 단말",
    "교환기 → MDF → 피더 케이블 → 배선 케이블(단자함) → 인입선 → 가입자 단말",
    "교환기 → MDF → 인입선 → 배선 케이블(단자함) → 피더 케이블 → 가입자 단말"
   ],
   "answer": 2,
   "explanation": "국사 안의 MDF에 연결된 대용량 피더 케이블이 가입자 부근까지 가고(피더망), 거기서 배선 케이블과 단자함으로 갈라진 뒤(배선망) 인입선으로 댁내에 들어간다. 인입선은 가입자 건물에 가장 가까운 마지막 구간이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u01-c02-q1",
   "conceptId": "cw3-u01-c02",
   "type": "mc",
   "stem": "회선교환 방식에 대한 설명으로 옳은 것은?",
   "choices": [
    "패킷마다 경로가 달라질 수 있어 도착 순서가 바뀔 수 있다",
    "통신 전에 전용 경로를 설정해 통신하는 동안 독점하므로 실시간 음성 통화에 적합하다",
    "메시지 전체를 교환기에 저장했다가 다음 교환기로 넘긴다",
    "통화가 없는 동안 다른 사용자가 회선을 나눠 쓰므로 회선 효율이 높다"
   ],
   "answer": 1,
   "explanation": "회선교환은 회선 설정 → 전송 → 해제 순서로 동작하며, 설정된 회선을 독점하므로 지연이 짧고 일정해 전화망에 쓰인다. 패킷마다 경로가 다른 것은 데이터그램 방식, 메시지 전체 저장은 메시지교환, 회선을 나눠 써 효율이 높은 것은 패킷교환의 특징이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u01-c02-q2",
   "conceptId": "cw3-u01-c02",
   "type": "mc",
   "stem": "메시지를 나누지 않고 전체를 하나의 단위로 교환기에 저장했다가 전달하며, 지연이 커서 실시간 대화에는 맞지 않고 전보·전자우편처럼 지연이 허용되는 서비스에 쓰인 교환 방식은?",
   "choices": [
    "회선교환",
    "데이터그램 패킷교환",
    "가상회선 패킷교환",
    "메시지교환"
   ],
   "answer": 3,
   "explanation": "메시지교환은 메시지 전체를 축적 후 전송하는 방식이라 메시지 길이와 거치는 교환기 수만큼 지연이 커진다. 패킷교환(데이터그램·가상회선)은 데이터를 짧은 패킷으로 나누어 보내고, 회선교환은 저장 없이 전용 회선으로 바로 전송한다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u01-c02-q3",
   "conceptId": "cw3-u01-c02",
   "type": "mc",
   "stem": "패킷교환의 데이터그램(Datagram) 방식에 대한 설명으로 옳은 것은?",
   "choices": [
    "연결 설정 없이 패킷마다 독립적으로 경로가 정해지므로 도착 순서가 바뀔 수 있다",
    "데이터를 보내기 전에 반드시 논리적 연결을 설정해야 한다",
    "모든 패킷이 미리 정해진 하나의 경로로만 전달된다",
    "X.25가 대표적인 데이터그램 방식이다"
   ],
   "answer": 0,
   "explanation": "데이터그램 방식은 비연결형으로, 각 패킷이 전체 목적지 주소를 가지고 각자 경로를 찾으므로 순서가 바뀔 수 있어 수신 측이 재조립한다. 연결을 먼저 설정하고 같은 경로로 보내는 것은 가상회선 방식이며, X.25는 가상회선 방식의 예이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u01-c02-q4",
   "conceptId": "cw3-u01-c02",
   "type": "mc",
   "stem": "패킷교환의 가상회선(Virtual Circuit) 방식에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "데이터 전송 전에 송수신 사이에 논리적 연결을 설정한다",
    "모든 패킷이 설정된 같은 경로를 따라 전달된다",
    "패킷마다 전체 목적지 주소를 넣어 노드마다 각자 경로를 새로 찾는다",
    "패킷이 보낸 순서대로 도착한다"
   ],
   "answer": 2,
   "explanation": "가상회선 방식은 연결 설정 단계에서 경로를 정해 두므로, 이후 패킷은 짧은 연결 식별자만 가지고 같은 경로로 순서대로 전달된다. 패킷마다 전체 주소를 넣고 각자 경로를 찾는 것은 데이터그램 방식의 특징이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u01-c02-q5",
   "conceptId": "cw3-u01-c02",
   "type": "mc",
   "stem": "패킷교환 방식의 특징으로 옳지 않은 것은?",
   "choices": [
    "회선을 필요할 때만 나눠 쓰므로 회선 이용 효율이 높다",
    "노드나 회선에 장애가 생기면 다른 경로로 우회할 수 있다",
    "교환기가 저장 후 전송하므로 속도가 다른 단말끼리도 통신할 수 있다",
    "통신 중 대역폭이 항상 보장되어 전송 지연이 일정하다"
   ],
   "answer": 3,
   "explanation": "패킷교환은 회선을 여러 사용자가 통계적으로 나눠 쓰므로 대역폭이 보장되지 않고, 트래픽이 몰리면 대기 때문에 지연이 변한다. 대역폭이 미리 확보되어 지연이 일정한 것은 회선교환의 특징이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u01-c02-q6",
   "conceptId": "cw3-u01-c02",
   "type": "mc",
   "stem": "교환기 가입자 회로의 기능 BORSCHT 중 2선식 가입자 선로와 4선식 교환기 내부 회로 사이의 변환을 담당하는 기능은?",
   "choices": [
    "B: Battery feed",
    "H: Hybrid",
    "S: Supervision",
    "C: Coding"
   ],
   "answer": 1,
   "explanation": "H(Hybrid)는 2선/4선 변환 기능이다. B는 통화 전원 공급, S는 송수화기 들림·놓임 감시, C는 아날로그 음성과 디지털 신호 사이의 변환(코덱)이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u02-c01-q1",
   "conceptId": "cw3-u02-c01",
   "type": "mc",
   "stem": "광통신용 발광소자인 LD(레이저 다이오드)에 대한 설명으로 옳은 것은?",
   "choices": [
    "자연방출을 이용해 비간섭성 빛을 낸다",
    "스펙트럼 폭이 넓고 광출력이 작다",
    "유도방출을 이용하며 스펙트럼 폭이 좁아 장거리·고속 전송에 적합하다",
    "광신호를 전기신호로 바꾸는 수광소자이다"
   ],
   "answer": 2,
   "explanation": "LD는 유도방출로 간섭성 빛을 내며, 출력이 크고 스펙트럼 폭이 좁아 단일모드 광섬유를 쓰는 장거리·고속 전송에 쓴다. 자연방출, 넓은 스펙트럼, 작은 출력은 LED의 특징이고, 광신호를 전기로 바꾸는 것은 PD·APD 같은 수광소자이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u02-c01-q2",
   "conceptId": "cw3-u02-c01",
   "type": "mc",
   "stem": "APD(애벌런시 포토다이오드)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "낮은 전압으로 동작하며 증배 잡음이 없다",
    "높은 역바이어스 전압에서 전자 사태 증배로 내부 이득을 얻는다",
    "PIN 포토다이오드보다 수신 감도가 높아 장거리 수신에 유리하다",
    "이득이 온도 변화에 민감하다"
   ],
   "answer": 0,
   "explanation": "APD는 높은 역바이어스 전압이 필요하고, 애벌런시 증배 과정에서 과잉 잡음이 생긴다. 낮은 전압으로 동작하고 증배 잡음이 없는 것은 내부 이득이 없는 PIN 포토다이오드의 특징이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u02-c01-q3",
   "conceptId": "cw3-u02-c01",
   "type": "mc",
   "stem": "광수신기에서 광신호를 전기신호로 바꾸는 데 쓰는 소자끼리 짝지은 것은?",
   "choices": [
    "LED, LD",
    "PIN-PD, APD",
    "EDFA, LD",
    "LED, APD"
   ],
   "answer": 1,
   "explanation": "PIN 포토다이오드와 APD는 빛을 받아 전류를 만드는 수광소자로 O/E 변환을 한다. LED와 LD는 전기를 빛으로 바꾸는 발광소자이고, EDFA는 빛을 그대로 증폭하는 광증폭기이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u02-c01-q4",
   "conceptId": "cw3-u02-c01",
   "type": "mc",
   "stem": "광신호를 전기신호로 바꾸지 않고 빛 상태 그대로 1,550nm 대역을 증폭하여, 여러 파장을 한꺼번에 증폭할 수 있는 장치는?",
   "choices": [
    "APD",
    "재생 중계기(O-E-O)",
    "LED",
    "EDFA"
   ],
   "answer": 3,
   "explanation": "EDFA(어븀 첨가 광섬유 증폭기)는 펌프 광으로 여기된 어븀 첨가 광섬유가 1,550nm 대역(C 밴드)의 빛을 직접 증폭하는 광증폭기이다. 재생 중계기는 광신호를 전기로 바꾸었다가 다시 빛으로 보내는 방식이고, APD는 수광소자, LED는 발광소자이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u02-c01-q5",
   "conceptId": "cw3-u02-c01",
   "type": "mc",
   "stem": "전송로로서 광섬유의 특징으로 옳지 않은 것은?",
   "choices": [
    "광대역·대용량 전송이 가능하다",
    "전자기 간섭을 받지 않고 누화가 사실상 없다",
    "금속선보다 접속이 쉽고 접속 비용이 적게 든다",
    "손실이 작아 중계 간격을 길게 할 수 있다"
   ],
   "answer": 2,
   "explanation": "광섬유는 금속선보다 접속이 어렵고 융착접속기 같은 장비가 필요해 비용이 많이 드는 것이 단점이다. 광대역, 전자기 간섭에 강함, 저손실로 긴 중계 간격은 광섬유의 대표적인 장점이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u02-c01-q6",
   "conceptId": "cw3-u02-c01",
   "type": "mc",
   "stem": "광통신 발광소자로서 LED가 LD보다 유리한 점은?",
   "choices": [
    "구조가 간단하고 값이 싸다",
    "광출력이 크다",
    "스펙트럼 폭이 좁다",
    "고속 변조에 유리하다"
   ],
   "answer": 0,
   "explanation": "LED는 자연방출을 이용하는 단순한 구조라 값이 싸서 근거리·저속 링크에 쓴다. 큰 광출력, 좁은 스펙트럼, 빠른 변조 속도는 모두 LD의 장점이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u02-c02-q1",
   "conceptId": "cw3-u02-c02",
   "type": "mc",
   "stem": "PON(수동형 광 네트워크)에서 국사 쪽부터 가입자 쪽까지 장치를 바르게 나열한 것은?",
   "choices": [
    "OLT → 수동 광분배기(스플리터) → ONU",
    "ONU → 수동 광분배기(스플리터) → OLT",
    "OLT → 전원이 필요한 스위치 → ONU",
    "ONU → EDFA → OLT"
   ],
   "answer": 0,
   "explanation": "PON은 국사의 OLT에서 나온 광섬유를 수동 광분배기로 나누어 가입자 쪽 ONU(ONT)에 연결한다. 분배 지점에 전원이 필요한 스위치를 두는 것은 능동형(AON) 구조이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u02-c02-q2",
   "conceptId": "cw3-u02-c02",
   "type": "mc",
   "stem": "PON(Passive Optical Network)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "광섬유 한 가닥을 수동 광분배기로 나누어 여러 가입자가 함께 쓰는 점대다점 구조이다",
    "하향 신호는 OLT가 모든 ONU에 방송하고 각 ONU가 자기 몫만 받는다",
    "상향 신호는 여러 ONU가 시간을 나누어 보내는 TDMA 방식을 쓴다",
    "국사와 가입자 사이 분배 지점에 전원이 필요한 능동 장비를 반드시 둔다"
   ],
   "answer": 3,
   "explanation": "PON의 분배 장치는 전원이 필요 없는 수동 광분배기이며, 옥외에 전자 장비가 없다는 것이 PON의 특징이다. 분배 지점에 전원이 필요한 능동 장비를 두는 것은 AON(능동형 광 네트워크)이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u02-c02-q3",
   "conceptId": "cw3-u02-c02",
   "type": "mc",
   "stem": "광섬유를 가입자의 주거 공간(댁내)까지 직접 포설하는 광 가입자망 방식은?",
   "choices": [
    "FTTC",
    "FTTH",
    "FTTN",
    "HFC"
   ],
   "answer": 1,
   "explanation": "FTTH(Fiber To The Home)는 광섬유가 가입자 댁내 경계까지 들어간다. FTTC와 FTTN은 길가 함체까지만 광섬유이고 나머지는 구리선이며, HFC는 광케이블과 동축케이블을 함께 쓰는 케이블TV망이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u02-c02-q4",
   "conceptId": "cw3-u02-c02",
   "type": "mc",
   "stem": "서로 다른 파장의 광신호 여러 개에 각각 다른 정보를 실어 광섬유 한 가닥으로 동시에 전송하는 다중화 방식은?",
   "choices": [
    "시분할 다중화(TDM)",
    "코드분할 다중화(CDM)",
    "파장분할 다중화(WDM)",
    "공간분할 다중화(SDM)"
   ],
   "answer": 2,
   "explanation": "WDM(Wavelength Division Multiplexing)은 파장(빛의 색)마다 다른 신호를 실어 하나의 광섬유로 보내는 방식으로, 원리는 주파수분할 다중화와 같다. TDM은 시간을, CDM은 코드를 나누어 다중화한다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u02-c02-q5",
   "conceptId": "cw3-u02-c02",
   "type": "mc",
   "stem": "DWDM(Dense WDM)에 대한 설명으로 옳은 것은?",
   "choices": [
    "채널 간격이 100GHz(약 0.8nm) 등으로 좁아 많은 파장을 다중화하며, 주로 C 밴드에서 EDFA와 함께 장거리·대용량 전송에 쓴다",
    "채널 간격이 20nm로 넓어 값싼 부품으로 근거리에 주로 쓴다",
    "1,271~1,611nm의 넓은 범위에 최대 18파장을 배치하는 방식이다",
    "광섬유 한 가닥에 한 파장만 보내므로 다중화를 하지 않는다"
   ],
   "answer": 0,
   "explanation": "DWDM은 ITU-T G.694.1 격자에 따라 100GHz(약 0.8nm)나 50GHz 간격으로 촘촘하게 채널을 배치하고, EDFA로 여러 채널을 한꺼번에 증폭해 장거리 대용량 전송에 쓴다. 20nm 간격, 1,271~1,611nm, 최대 18파장은 CWDM(ITU-T G.694.2)의 특징이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u02-c03-q1",
   "conceptId": "cw3-u02-c03",
   "type": "mc",
   "stem": "광섬유의 융착접속에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "두 광섬유 끝을 아크 방전 열로 녹여 하나로 붙인다",
    "접속 방법 가운데 손실과 반사가 가장 작다",
    "접속부는 열수축 보호 슬리브로 보강한다",
    "두 광섬유 사이에 굴절률 정합제(젤)를 채워 정렬 기구로 고정한다"
   ],
   "answer": 3,
   "explanation": "정렬 기구 안에서 광섬유를 맞대고 굴절률 정합제를 넣어 고정하는 것은 기계식 접속이다. 융착접속은 아크 방전으로 광섬유를 녹여 붙이며 손실·반사가 가장 작고, 접속 후 열수축 슬리브로 보강한다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u02-c03-q2",
   "conceptId": "cw3-u02-c03",
   "type": "mc",
   "stem": "정렬 기구(V홈, 정렬관 등) 안에서 두 광섬유를 맞대고 굴절률 정합제를 채워 고정하는 방식으로, 공구가 싸고 간단해 긴급 복구에 많이 쓰는 접속은?",
   "choices": [
    "융착접속",
    "커넥터 접속",
    "기계식 접속",
    "광 스플리터 접속"
   ],
   "answer": 2,
   "explanation": "기계식 접속(Mechanical Splice)은 고가의 융착접속기 없이 정렬 기구와 굴절률 정합제로 광섬유를 맞대어 고정한다. 융착접속은 아크 방전으로 녹여 붙이고, 커넥터 접속은 붙였다 뗄 수 있는 착탈식이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u02-c03-q3",
   "conceptId": "cw3-u02-c03",
   "type": "mc",
   "stem": "광섬유 융착접속 작업 순서를 바르게 나열한 것은?",
   "code": "ㄱ. 보호 슬리브(열수축관)를 한쪽 광섬유에 끼운다\nㄴ. 광섬유 피복을 벗긴다\nㄷ. 클리버로 광섬유 끝을 직각으로 절단한다\nㄹ. 융착접속기에서 아크 방전으로 융착한다\nㅁ. 슬리브를 접속부로 옮겨 가열 수축한다",
   "choices": [
    "ㄴ → ㄷ → ㄹ → ㄱ → ㅁ",
    "ㄱ → ㄴ → ㄷ → ㄹ → ㅁ",
    "ㄴ → ㄱ → ㄹ → ㄷ → ㅁ",
    "ㄱ → ㄷ → ㄴ → ㄹ → ㅁ"
   ],
   "answer": 1,
   "explanation": "보호 슬리브는 융착 후에는 끼울 수 없으므로 피복을 벗기기 전에 미리 끼운다. 이어서 피복 제거, 절단(클리빙), 아크 방전 융착을 하고 마지막에 슬리브를 접속부로 옮겨 가열 수축한다. 피복을 벗기지 않고는 직각 절단을 할 수 없으므로 절단이 피복 제거보다 앞설 수 없다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u02-c03-q4",
   "conceptId": "cw3-u02-c03",
   "type": "mc",
   "stem": "융착접속을 할 때 보호 슬리브(열수축관)를 피복을 벗기기 전에 미리 한쪽 광섬유에 끼워 두는 이유는?",
   "choices": [
    "융착이 끝나면 광섬유가 이어져 있어 슬리브를 끼울 수 없기 때문",
    "슬리브가 피복을 쉽게 벗겨 주기 때문",
    "슬리브가 절단 각도를 직각으로 맞춰 주기 때문",
    "아크 방전 때 전극을 보호하기 때문"
   ],
   "answer": 0,
   "explanation": "열수축 슬리브는 관 모양이라 광섬유 끝으로만 끼울 수 있는데, 융착 후에는 양쪽 광섬유가 하나로 이어져 끝이 없다. 그래서 피복을 벗기기 전에 미리 끼워 두었다가 융착 후 접속부로 옮겨 가열한다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u02-c03-q5",
   "conceptId": "cw3-u02-c03",
   "type": "mc",
   "stem": "광섬유 접속손실의 요인 가운데 접속 작업 때문에 생기는 외적 요인이 아닌 것은?",
   "choices": [
    "두 광섬유의 축 어긋남",
    "절단면이 비스듬하거나 깨진 절단 불량",
    "끝면의 먼지·이물질",
    "두 광섬유의 코어 지름 차이"
   ],
   "answer": 3,
   "explanation": "코어 지름, 모드필드 지름, 개구수(NA)의 차이는 광섬유 자체가 달라서 생기는 내적 요인이다. 축 어긋남, 절단 불량, 먼지·이물질은 접속 작업 상태에 따라 생기는 외적 요인이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u02-c03-q6",
   "conceptId": "cw3-u02-c03",
   "type": "mc",
   "stem": "광 커넥터 끝면을 8° 기울여 연마해 반사광을 줄이며, 보통 녹색 부트나 몸체로 구분하는 연마 방식은?",
   "choices": [
    "PC",
    "UPC",
    "APC",
    "FC"
   ],
   "answer": 2,
   "explanation": "APC(Angled Physical Contact)는 끝면을 8° 경사로 연마해 반사광이 광섬유로 되돌아가지 않게 하며 녹색으로 구분한다. PC와 UPC는 경사 없이 맞닿게 연마하는 방식이고, FC는 나사식 커넥터의 종류 이름이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u02-c04-q1",
   "conceptId": "cw3-u02-c04",
   "type": "mc",
   "stem": "OTDR(광펄스 시험기)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "광펄스를 보내고 되돌아오는 후방산란광과 반사광을 측정한다",
    "광섬유 양 끝에 장비를 하나씩 연결해야만 측정할 수 있다",
    "빛이 되돌아오는 시간으로 사건 지점까지의 거리를 계산한다",
    "단선 등 장애 지점까지의 거리를 찾을 수 있다"
   ],
   "answer": 1,
   "explanation": "OTDR은 한쪽 끝에서 광펄스를 보내고 같은 끝으로 돌아오는 빛을 측정하므로 한쪽 끝에만 연결하면 된다. 양 끝에 장비를 하나씩 연결하는 것은 광원과 광파워미터로 삽입손실을 재는 방법이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u02-c04-q2",
   "conceptId": "cw3-u02-c04",
   "type": "mc",
   "stem": "OTDR로 측정할 때 광펄스를 보낸 뒤 광섬유 끝에서 반사된 빛이 돌아오기까지 50µs가 걸렸다. 광섬유 코어의 굴절률이 1.5, 진공에서 빛의 속도가 3×10^8 m/s일 때 광섬유의 길이는?",
   "choices": [
    "2.5km",
    "5km",
    "10km",
    "15km"
   ],
   "answer": 1,
   "explanation": "L = (c × t) / (2n) = (3×10^8 × 50×10^-6) / (2 × 1.5) = 15,000 / 3 = 5,000m = 5km이다. 왕복 시간이므로 2로 나누는 것을 빠뜨리면 10km라는 틀린 답이 나온다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u02-c04-q3",
   "conceptId": "cw3-u02-c04",
   "type": "mc",
   "stem": "OTDR 파형에서 반사 피크 없이 레벨이 계단 모양으로 뚝 떨어지는 사건이 나타났다. 이 지점으로 가장 알맞은 것은?",
   "choices": [
    "융착 접속점",
    "커넥터 접속점",
    "깨끗하게 절단된 광섬유 끝",
    "광섬유 자체의 균일한 손실 구간"
   ],
   "answer": 0,
   "explanation": "융착 접속점은 반사가 거의 없어 피크 없이 손실만큼 계단처럼 떨어지는 비반사 사건으로 나타난다. 커넥터와 깨끗한 절단 끝면은 프레넬 반사로 위로 솟는 피크가 생기고, 광섬유 자체 손실은 계단이 아니라 완만한 기울기로 나타난다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u02-c04-q4",
   "conceptId": "cw3-u02-c04",
   "type": "mc",
   "stem": "OTDR 가까운 곳에서 수신기가 포화되어 사건을 구분하지 못하는 구간(불감대)을 피하고 첫 커넥터의 손실도 측정하기 위해, OTDR과 측정할 광섬유 사이에 연결하는 것은?",
   "choices": [
    "굴절률 정합제",
    "열수축 보호 슬리브",
    "광 스플리터",
    "런치 케이블(더미 광섬유)"
   ],
   "answer": 3,
   "explanation": "런치 케이블(더미 광섬유, 펄스 억제기)을 넣으면 수신기가 회복된 뒤 측정 대상이 시작되고, 런치 케이블과의 연결부를 기준으로 첫 커넥터 손실을 잴 수 있다. 굴절률 정합제는 기계식 접속용, 열수축 슬리브는 융착부 보강용이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u02-c04-q5",
   "conceptId": "cw3-u02-c04",
   "type": "mc",
   "stem": "광원과 광파워미터로 광케이블 링크의 손실을 측정하였다. 광원 출력이 −3.0dBm이고 광파워미터의 수신 레벨이 −10.6dBm일 때 링크의 손실은?",
   "choices": [
    "3.5dB",
    "13.6dB",
    "7.6dB",
    "10.6dB"
   ],
   "answer": 2,
   "explanation": "손실(dB) = 송신 레벨 − 수신 레벨 = (−3.0) − (−10.6) = 7.6dB이다. 두 값을 단순히 더한 13.6dB나 수신 레벨만 읽은 10.6dB는 틀린 계산이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u02-c04-q6",
   "conceptId": "cw3-u02-c04",
   "type": "mc",
   "stem": "1,310nm에서 손실계수 0.4dB/km인 단일모드 광섬유 15km로 링크를 만들었다. 커넥터 2개(각 0.5dB)와 융착 접속점 4개(각 0.1dB)가 있을 때 예상 총손실은?",
   "choices": [
    "6.0dB",
    "7.0dB",
    "8.2dB",
    "7.4dB"
   ],
   "answer": 3,
   "explanation": "광섬유 손실 0.4 × 15 = 6.0dB, 커넥터 손실 2 × 0.5 = 1.0dB, 접속 손실 4 × 0.1 = 0.4dB를 더하면 7.4dB이다. 6.0dB는 광섬유 손실만, 7.0dB는 접속 손실을 빠뜨린 값이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u02-c05-q1",
   "conceptId": "cw3-u02-c05",
   "type": "mc",
   "stem": "광케이블을 견인할 때 견인 로프와 케이블 사이에 스위블(swivel)을 다는 주된 이유는?",
   "choices": [
    "케이블의 곡률반경을 작게 하기 위해",
    "광섬유의 손실을 측정하기 위해",
    "견인할 때 생기는 비틀림이 케이블에 전달되지 않게 하기 위해",
    "케이블 외피에 윤활제를 고르게 바르기 위해"
   ],
   "answer": 2,
   "explanation": "스위블은 회전 고리로, 견인 중 로프의 비틀림이 케이블로 전해져 꼬이지 않게 한다. 곡률반경은 오히려 크게 유지해야 하고, 손실 측정은 OTDR이나 광파워미터로 한다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u02-c05-q2",
   "conceptId": "cw3-u02-c05",
   "type": "mc",
   "stem": "광케이블을 견인할 때 당기는 힘이 걸리도록 견인 공구를 연결해야 하는 부분은?",
   "choices": [
    "케이블 안의 인장선(아라미드 섬유, 중심 인장 부재)",
    "광섬유 심선",
    "광섬유를 감싼 루즈튜브",
    "케이블의 방수 테이프"
   ],
   "answer": 0,
   "explanation": "광케이블은 인장선이 견인 하중을 받도록 설계되어 있으므로 견인 공구를 인장선에 연결한다. 광섬유 심선이나 튜브에 힘이 걸리면 광섬유가 늘어나거나 손상되어 손실이 커진다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u02-c05-q3",
   "conceptId": "cw3-u02-c05",
   "type": "mc",
   "stem": "광케이블의 허용 곡률반경에 대한 설명으로 옳은 것은?",
   "choices": [
    "포설이 끝나고 고정된 상태에서 포설 중보다 더 큰 곡률반경이 필요하다",
    "장력이 걸린 포설 중에 고정된 상태보다 더 큰 곡률반경이 필요하다",
    "곡률반경은 케이블 외경과 관계없이 일정하다",
    "곡률반경을 작게 할수록 손실이 줄어든다"
   ],
   "answer": 1,
   "explanation": "장력이 걸린 상태에서 구부리면 광섬유에 더 큰 응력이 걸리므로 포설 중의 최소 곡률반경이 더 크다(FOA 일반 권고: 포설 중 외경의 20배, 고정 후 10배). 곡률반경은 케이블 외경의 배수로 정하며, 너무 작게 구부리면 손실이 늘고 광섬유가 손상된다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u02-c05-q4",
   "conceptId": "cw3-u02-c05",
   "type": "mc",
   "stem": "긴 구간의 광케이블을 중간 지점에서 나누어 견인할 때 케이블을 바닥에 8자(figure-8) 모양으로 놓는 이유는?",
   "choices": [
    "케이블의 길이를 측정하기 쉽게 하려고",
    "케이블의 허용 장력을 높이려고",
    "케이블을 작은 곡률반경으로 감아 공간을 줄이려고",
    "한쪽 고리에서 생긴 꼬임을 다른 쪽 고리가 풀어 주어 꼬임이 쌓이지 않게 하려고"
   ],
   "answer": 3,
   "explanation": "케이블을 원형으로 계속 감으면 한 바퀴마다 꼬임이 쌓이지만, 8자로 놓으면 두 고리의 꼬임 방향이 반대라 서로 상쇄된다. 8자 놓기는 장력이나 길이 측정과는 관계가 없고, 곡률반경은 허용값 이상으로 유지해야 한다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u02-c05-q5",
   "conceptId": "cw3-u02-c05",
   "type": "mc",
   "stem": "광케이블 포설 작업의 주의사항으로 옳지 않은 것은?",
   "choices": [
    "제조사가 정한 최대 허용 장력을 넘지 않도록 한다",
    "인장선이 있으므로 허용 장력을 넘겨 당겨도 광섬유에는 문제가 없다",
    "케이블을 밟거나 케이블 타이를 세게 조이지 않는다",
    "드럼을 돌려 케이블을 풀어 내어 꼬임을 막는다"
   ],
   "answer": 1,
   "explanation": "인장선이 있더라도 제조사의 최대 허용 장력을 넘기면 케이블과 광섬유가 손상될 수 있으므로 허용 장력을 반드시 지킨다. 광케이블은 눌림에 약하므로 밟거나 타이를 세게 조이지 않고, 드럼을 돌려 풀어야 꼬임이 생기지 않는다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u03-c01-q1",
   "conceptId": "cw3-u03-c01",
   "type": "mc",
   "stem": "중계국에 할당된 여러 채널을 다수의 이용자가 공동으로 사용하며, 통화 요청이 있을 때 비어 있는 채널을 자동으로 배정하고 그룹 통화·지령 통신에 주로 쓰는 무선통신 방식은?",
   "choices": [
    "주파수 공용 통신(TRS)",
    "무선 호출(페이징)",
    "직접 위성 방송(DBS)",
    "무선 LAN"
   ],
   "answer": 0,
   "explanation": "TRS(Trunked Radio System)는 채널을 묶어 공동으로 쓰는 트렁킹 방식으로, 제어 장치가 빈 채널을 자동 배정하며 경찰·소방·물류 등의 그룹·지령 통신에 쓴다. 무선 호출은 개인에게 호출 신호를 보내는 서비스이고, DBS는 위성 방송 방식, 무선 LAN은 근거리 데이터 통신망이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u03-c01-q2",
   "conceptId": "cw3-u03-c01",
   "type": "mc",
   "stem": "주파수 공용 통신(TRS)의 특징으로 옳지 않은 것은?",
   "choices": [
    "여러 채널을 묶어 공동으로 쓰므로 주파수 이용 효율이 높다",
    "통화 요청이 오면 제어 장치가 빈 채널을 배정한다",
    "이용자 그룹마다 전용 채널을 고정 할당하여 다른 그룹은 그 채널을 쓸 수 없다",
    "그룹 통화, 개별 통화, 긴급 통화 등의 기능을 제공한다"
   ],
   "answer": 2,
   "explanation": "TRS는 그룹마다 채널을 고정하지 않고 채널 풀에서 빈 채널을 자동 배정하는 것이 핵심이다. 그룹마다 고정 채널을 쓰는 것은 일반 무전기 방식이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u03-c01-q3",
   "conceptId": "cw3-u03-c01",
   "type": "mc",
   "stem": "TRS에서 이용자가 PTT(누름 통화) 버튼을 놓으면 바로 채널을 반납하고, 다시 누를 때 새로 채널을 배정받는 방식은?",
   "choices": [
    "메시지 트렁킹",
    "전송 트렁킹",
    "주파수 재사용",
    "소프트 핸드오버"
   ],
   "answer": 1,
   "explanation": "전송 트렁킹(transmission trunking)은 송신(PTT)할 때마다 채널을 배정하고 PTT를 놓으면 반납한다. 메시지 트렁킹은 대화가 끝날 때까지 채널을 유지하며, PTT를 놓아도 일정 시간 채널을 붙잡아 둔다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u03-c01-q4",
   "conceptId": "cw3-u03-c01",
   "type": "mc",
   "stem": "디지털 주파수 공용 통신(TRS) 표준이 아닌 것은?",
   "choices": [
    "TETRA",
    "APCO P25",
    "iDEN",
    "DVB-S2"
   ],
   "answer": 3,
   "explanation": "TETRA, APCO P25(Project 25), iDEN은 디지털 트렁킹 무선 표준이다. DVB-S2는 디지털 위성 방송 전송 규격이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u03-c02-q1",
   "conceptId": "cw3-u03-c02",
   "type": "mc",
   "stem": "셀룰러 이동통신의 주파수 재사용에 대한 설명으로 옳은 것은?",
   "choices": [
    "이웃한 셀끼리 같은 주파수를 써서 동일채널 간섭을 없앤다",
    "통화 중 셀을 옮겨 갈 때 통화 채널을 새 셀로 넘겨준다",
    "충분히 떨어진 셀에서 같은 주파수를 다시 써서 한정된 주파수로 용량을 늘린다",
    "기지국 출력을 크게 하여 셀 하나로 넓은 지역을 담당한다"
   ],
   "answer": 2,
   "explanation": "주파수 재사용은 동일채널 간섭이 문제되지 않을 만큼 떨어진 셀에서 같은 주파수를 다시 쓰는 것이다. 이웃 셀은 서로 다른 주파수를 쓰며, 통화 채널을 넘겨주는 것은 핸드오버이고, 셀룰러는 작은 출력의 작은 셀을 쓴다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u03-c02-q2",
   "conceptId": "cw3-u03-c02",
   "type": "mc",
   "stem": "소프트 핸드오버(soft handover)에 대한 설명으로 옳은 것은?",
   "choices": [
    "새 기지국과 먼저 연결한 뒤 기존 연결을 끊는 방식으로 CDMA 방식에서 쓴다",
    "기존 채널을 먼저 끊고 새 채널에 연결하는 방식으로 GSM에서 쓴다",
    "같은 기지국 안의 섹터 사이에서만 일어나는 핸드오버를 말한다",
    "가입한 사업자의 서비스 지역 밖에서 다른 사업자 망을 이용하는 것을 말한다"
   ],
   "answer": 0,
   "explanation": "소프트 핸드오버는 make before break 방식으로, 잠시 두 셀 이상과 동시에 연결되며 같은 주파수를 쓰는 CDMA에서 가능하다. 먼저 끊고 잇는 것은 하드 핸드오버, 같은 기지국 섹터 사이는 소프터 핸드오버, 다른 사업자 망 이용은 로밍이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u03-c02-q3",
   "conceptId": "cw3-u03-c02",
   "type": "mc",
   "stem": "이동통신 세대와 다중접속 방식의 연결로 옳지 않은 것은?",
   "choices": [
    "1세대 아날로그 AMPS - FDMA",
    "2세대 GSM - TDMA",
    "4세대 LTE 하향링크 - OFDMA",
    "1세대 아날로그 AMPS - CDMA"
   ],
   "answer": 3,
   "explanation": "1세대 AMPS는 아날로그 음성을 주파수로 나누는 FDMA 방식이다. CDMA는 2세대 IS-95에서 상용화되어 3세대의 기반이 되었다. GSM은 TDMA, LTE 하향링크는 OFDMA를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u03-c02-q4",
   "conceptId": "cw3-u03-c02",
   "type": "mc",
   "stem": "5G(IMT-2020)의 3대 서비스 가운데 원격 수술·자율주행처럼 초고신뢰·초저지연(약 1ms)이 필요한 서비스는?",
   "choices": [
    "eMBB",
    "URLLC",
    "mMTC",
    "MIMO"
   ],
   "answer": 1,
   "explanation": "URLLC(Ultra-Reliable Low Latency Communications)는 초고신뢰·초저지연 서비스로 IMT-2020 요구 지연은 1ms이다. eMBB는 초고속 대용량, mMTC는 대규모 사물 연결 서비스이고, MIMO는 다중 안테나 기술 이름이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u03-c02-q5",
   "conceptId": "cw3-u03-c02",
   "type": "mc",
   "stem": "통화량이 많은 지역의 셀을 더 작은 셀 여러 개로 나누어 가입자 수용 용량을 늘리는 것은?",
   "choices": [
    "셀 분할",
    "로밍",
    "하드 핸드오버",
    "소프터 핸드오버"
   ],
   "answer": 0,
   "explanation": "셀 분할(cell splitting)은 큰 셀을 작은 셀로 쪼개 같은 지역에서 주파수를 더 많이 재사용하게 하여 용량을 늘린다. 로밍은 다른 사업자 망 이용, 핸드오버는 이동 중 채널을 넘겨주는 기능이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u03-c02-q6",
   "conceptId": "cw3-u03-c02",
   "type": "mc",
   "stem": "셀 반지름 R이 2km이고 클러스터 크기 N이 3인 셀룰러 시스템에서 동일 주파수 재사용 거리 D는? (D = R√(3N))",
   "choices": [
    "3km",
    "12km",
    "6km",
    "18km"
   ],
   "answer": 2,
   "explanation": "D = R√(3N) = 2 × √(3 × 3) = 2 × √9 = 2 × 3 = 6km이다. 루트를 씌우지 않고 2 × 9로 계산하면 18km라는 틀린 값이 나온다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u04-c01-q1",
   "conceptId": "cw3-u04-c01",
   "type": "mc",
   "stem": "정지궤도(GEO) 위성의 고도로 가장 알맞은 것은?",
   "choices": [
    "적도 상공 약 500km",
    "적도 상공 약 2,000km",
    "적도 상공 약 35,786km",
    "극 상공 약 35,786km"
   ],
   "answer": 2,
   "explanation": "정지궤도는 적도 상공 약 35,786km에 있으며 공전 주기가 지구 자전 주기와 같다. 2,000km 이하는 저궤도 범위이고, 정지궤도는 극이 아니라 적도면 위에 있어야 지상에서 정지한 것처럼 보인다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u04-c01-q2",
   "conceptId": "cw3-u04-c01",
   "type": "mc",
   "stem": "위성 통신의 상향 링크와 하향 링크 주파수에 대한 설명으로 옳은 것은?",
   "choices": [
    "C 밴드에서 상향은 약 6GHz, 하향은 약 4GHz처럼 상향에 더 높은 주파수를 쓴다",
    "C 밴드에서 상향은 약 4GHz, 하향은 약 6GHz처럼 하향에 더 높은 주파수를 쓴다",
    "간섭을 줄이기 위해 상향과 하향에 같은 주파수를 쓴다",
    "위성은 전력이 넉넉하므로 하향 링크에 손실이 큰 높은 주파수를 쓴다"
   ],
   "answer": 0,
   "explanation": "주파수가 높을수록 손실이 크므로 전력을 넉넉히 쓸 수 있는 지구국 송신(상향)에 높은 주파수를, 전력이 제한된 위성 송신(하향)에 낮은 주파수를 준다(C 밴드 6/4GHz, Ku 밴드 14/12GHz). 상향과 하향 주파수는 간섭을 막기 위해 서로 다르게 쓴다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u04-c01-q3",
   "conceptId": "cw3-u04-c01",
   "type": "mc",
   "stem": "정지궤도 위성에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "적도 상공에서 지구 자전과 같은 주기로 돈다",
    "지상에서 보면 정지한 것처럼 보여 지구국 안테나를 고정해 둘 수 있다",
    "지구국-위성-지구국 전파 지연이 약 0.24초로 지상 통신보다 길다",
    "같은 간격의 위성 3개로 극지방을 포함한 지구 전체를 빠짐없이 덮는다"
   ],
   "answer": 3,
   "explanation": "정지위성 3개는 극지방을 뺀 거의 전 지구를 덮는다. 위도 약 81° 이상에서는 정지위성이 지평선 아래에 있어 보이지 않으므로 극지방은 덮을 수 없다. 나머지는 정지궤도 위성의 올바른 특징이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u04-c01-q4",
   "conceptId": "cw3-u04-c01",
   "type": "mc",
   "stem": "춘분·추분 무렵 며칠 동안 하루 몇 분씩, 지구국에서 볼 때 태양이 위성 바로 뒤에 일직선으로 놓여 태양 잡음 때문에 수신 품질이 나빠지는 현상은?",
   "choices": [
    "위성 식(eclipse)",
    "태양 간섭(sun outage)",
    "강우 감쇠(rain fade)",
    "도플러 효과"
   ],
   "answer": 1,
   "explanation": "태양 간섭은 태양-위성-지구국이 일직선이 될 때 태양의 강한 전파 잡음이 위성 신호를 덮는 현상이다. 위성 식은 같은 시기에 위성이 지구 그림자에 들어가 축전지로 운용하는 현상이고, 강우 감쇠는 비 때문에 신호가 약해지는 현상이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u04-c01-q5",
   "conceptId": "cw3-u04-c01",
   "type": "mc",
   "stem": "정지궤도 위성의 고도를 36,000km로 보고 지구국이 위성 바로 아래에 있다고 할 때, 신호가 지구국 → 위성 → 지구국으로 전달되는 데 걸리는 시간은? (전파 속도는 3×10^5 km/s)",
   "choices": [
    "약 0.012초",
    "약 0.12초",
    "약 0.24초",
    "약 0.48초"
   ],
   "answer": 2,
   "explanation": "이동 거리는 올라가는 36,000km와 내려오는 36,000km를 합한 72,000km이므로 72,000 ÷ 300,000 = 0.24초이다. 편도 한 번만 계산하면 0.12초, 통화 상대의 응답이 돌아오는 시간까지 계산하면 0.48초가 된다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u04-c02-q1",
   "conceptId": "cw3-u04-c02",
   "type": "mc",
   "stem": "위성 수신 안테나의 초점부(피드 혼)에 달려, 수신한 미약한 위성 신호를 저잡음 증폭한 뒤 약 950~2,150MHz의 중간 주파수로 낮추어 동축케이블로 수신기에 보내는 장치는?",
   "choices": [
    "LNB(저잡음 블록 하향 변환기)",
    "HPA(대전력 증폭기)",
    "OLT(광 회선 단말)",
    "EDFA(어븀 첨가 광섬유 증폭기)"
   ],
   "answer": 0,
   "explanation": "LNB는 저잡음 증폭과 하향 주파수 변환을 해서 값싼 동축케이블로 신호를 보낼 수 있게 한다. HPA는 지구국 송신용 대전력 증폭기, OLT는 PON의 국사 쪽 장치, EDFA는 광신호를 증폭하는 장치이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u04-c02-q2",
   "conceptId": "cw3-u04-c02",
   "type": "mc",
   "stem": "가정용 위성 방송 수신에 많이 쓰는 오프셋 파라볼라 안테나의 장점으로 옳은 것은?",
   "choices": [
    "볼록한 쌍곡면 부반사기를 써서 1차 복사기를 주반사기 쪽에 둘 수 있다",
    "1차 복사기(피드)가 빔 경로 밖에 있어 전파를 가리지 않으므로 효율이 높다",
    "모든 방향에서 오는 전파를 고르게 받는 무지향성이다",
    "포물면 정면 초점에 피드를 두어 구조가 좌우 대칭이다"
   ],
   "answer": 1,
   "explanation": "오프셋 파라볼라는 포물면의 한쪽 부분만 쓰고 피드를 빔 경로 밖에 두므로 피드와 지지대가 전파를 가리지 않아 효율이 높다. 쌍곡면 부반사기를 쓰는 것은 카세그레인, 정면 초점에 피드를 두는 것은 정초점 파라볼라이며, 파라볼라 안테나는 지향성이 강하다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u04-c02-q3",
   "conceptId": "cw3-u04-c02",
   "type": "mc",
   "stem": "위성 수신용 파라볼라 안테나의 지름만 2배로 늘리고 주파수와 개구 효율은 그대로 둘 때 안테나 이득의 변화는? (G = η(πD/λ)²)",
   "choices": [
    "2배(약 3dB 증가)",
    "4배(약 6dB 증가)",
    "8배(약 9dB 증가)",
    "변화 없음"
   ],
   "answer": 1,
   "explanation": "이득은 지름 D의 제곱에 비례하므로 지름이 2배가 되면 이득은 2² = 4배가 되고, 10log4 ≈ 6dB 증가한다. 지름에 그냥 비례한다고 보면 2배(3dB)라는 틀린 답이 나온다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u04-c02-q4",
   "conceptId": "cw3-u04-c02",
   "type": "mc",
   "stem": "디지털 위성 방송 규격 DVB-S2에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "오류 정정에 LDPC 부호와 BCH 부호를 함께 쓴다",
    "QPSK 외에 8PSK, 16APSK, 32APSK 변조를 쓸 수 있다",
    "같은 대역과 전력에서 DVB-S보다 전송 효율이 약 30% 높다",
    "변조 방식으로 QPSK 한 가지만 쓸 수 있다"
   ],
   "answer": 3,
   "explanation": "QPSK만 쓰는 것은 이전 규격인 DVB-S이고, DVB-S2는 QPSK, 8PSK, 16APSK, 32APSK를 쓸 수 있다. DVB-S2는 LDPC+BCH 부호와 고차 변조로 DVB-S보다 효율이 약 30% 높다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u04-c02-q5",
   "conceptId": "cw3-u04-c02",
   "type": "mc",
   "stem": "위성 방송 수신 환경에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "Ku 밴드(12GHz대) 위성 방송은 비의 영향을 거의 받지 않는다",
    "우리나라에서 정지위성 방송을 받는 안테나는 남쪽 하늘을 향한다",
    "안테나와 위성 사이에 건물·나무 같은 장애물이 없어야 한다",
    "춘분·추분 무렵에는 태양 간섭으로 잠시 수신이 나빠질 수 있다"
   ],
   "answer": 0,
   "explanation": "Ku 밴드는 주파수가 높아 폭우 때 강우 감쇠로 수신이 끊길 수 있다. 정지위성은 적도 상공에 있으므로 북반구에서는 남쪽 하늘을 향하고, 가시선이 확보되어야 하며, 춘분·추분 무렵에는 태양 간섭이 생긴다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u05-c01-q1",
   "conceptId": "cw3-u05-c01",
   "type": "mc",
   "stem": "IPv4 주소 172.30.5.10은 어느 클래스에 속하는가?",
   "choices": [
    "A 클래스",
    "B 클래스",
    "C 클래스",
    "D 클래스"
   ],
   "answer": 1,
   "explanation": "첫 옥텟 172는 128~191 범위이므로 B 클래스이다. 2진수로 바꾸면 10101100으로 앞 두 비트가 10이다. A는 0~127, C는 192~223, D는 224~239이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u05-c01-q2",
   "conceptId": "cw3-u05-c01",
   "type": "mc",
   "stem": "RFC 1918에서 정한 사설 IP 주소가 아닌 것은?",
   "choices": [
    "10.200.1.1",
    "172.20.5.5",
    "192.168.100.1",
    "172.32.1.1"
   ],
   "answer": 3,
   "explanation": "사설 IP는 10.0.0.0~10.255.255.255, 172.16.0.0~172.31.255.255, 192.168.0.0~192.168.255.255이다. 172.32.1.1은 172.16~172.31 범위를 벗어나므로 사설 주소가 아니다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u05-c01-q3",
   "conceptId": "cw3-u05-c01",
   "type": "mc",
   "stem": "자기 자신(로컬 호스트)을 가리켜 네트워크 기능 시험에 쓰는 루프백 주소를 IPv4와 IPv6 순서로 바르게 짝지은 것은?",
   "choices": [
    "127.0.0.1과 ::1",
    "0.0.0.0과 ::",
    "255.255.255.255와 ff02::1",
    "192.168.0.1과 fe80::1"
   ],
   "answer": 0,
   "explanation": "IPv4 루프백은 127.0.0.0/8 대역(보통 127.0.0.1)이고 IPv6 루프백은 ::1이다. ::는 IPv6의 미지정 주소, 255.255.255.255는 제한된 브로드캐스트, 192.168.0.1은 사설 주소이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u05-c01-q4",
   "conceptId": "cw3-u05-c01",
   "type": "mc",
   "stem": "IPv6에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "주소 길이는 128비트이다",
    "기본 헤더는 40바이트로 고정되고 옵션은 확장 헤더로 분리한다",
    "IPv4처럼 브로드캐스트 주소를 써서 같은 링크 전체에 전송한다",
    "상태 비저장 주소 자동 구성(SLAAC)을 지원한다"
   ],
   "answer": 2,
   "explanation": "IPv6에는 브로드캐스트 주소가 없고, 그 역할을 멀티캐스트가 대신한다(RFC 4291). 128비트 주소, 40바이트 고정 기본 헤더와 확장 헤더, 주소 자동 구성은 IPv6의 특징이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u05-c01-q5",
   "conceptId": "cw3-u05-c01",
   "type": "mc",
   "stem": "첫 옥텟이 224~239이고 앞 4비트가 1110으로 시작하는 IPv4 주소의 클래스와 용도를 바르게 짝지은 것은?",
   "choices": [
    "C 클래스 - 소규모 네트워크",
    "D 클래스 - 멀티캐스트",
    "E 클래스 - 실험용 예약",
    "B 클래스 - 중규모 네트워크"
   ],
   "answer": 1,
   "explanation": "앞 비트가 1110이고 첫 옥텟이 224~239인 주소는 D 클래스로 멀티캐스트에 쓴다. C는 110(192~223), E는 1111(240~255), B는 10(128~191)으로 시작한다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u05-c01-q6",
   "conceptId": "cw3-u05-c01",
   "type": "mc",
   "stem": "IPv6 주소 2001:0db8:0000:0000:0000:ff00:0042:8329를 생략 규칙에 맞게 가장 짧게 줄여 쓴 것은?",
   "choices": [
    "2001:db8::ff00:42:8329",
    "2001:db8:ff00:42:8329",
    "2001:db8::ff:42:8329",
    "21:db8::ff00:42:8329"
   ],
   "answer": 0,
   "explanation": "각 부분의 앞쪽 0만 생략할 수 있으므로 0db8은 db8, 0042는 42가 되고, 연속된 0000 세 부분은 ::로 줄인다. ff00의 뒤쪽 0이나 2001의 가운데 0은 생략할 수 없으며, ::를 빼고 부분을 5개만 쓰면 128비트를 나타낼 수 없다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u05-c02-q1",
   "conceptId": "cw3-u05-c02",
   "type": "mc",
   "stem": "C 클래스 IPv4 주소의 기본 서브넷 마스크는?",
   "choices": [
    "255.0.0.0",
    "255.255.0.0",
    "255.255.255.0",
    "255.255.255.255"
   ],
   "answer": 2,
   "explanation": "C 클래스는 네트워크부 24비트, 호스트부 8비트이므로 기본 마스크는 255.255.255.0(/24)이다. 255.0.0.0은 A 클래스, 255.255.0.0은 B 클래스의 기본 마스크이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u05-c02-q2",
   "conceptId": "cw3-u05-c02",
   "type": "mc",
   "stem": "프리픽스 /27을 점 10진 표기의 서브넷 마스크로 바꾼 것은?",
   "choices": [
    "255.255.255.192",
    "255.255.255.224",
    "255.255.255.240",
    "255.255.255.248"
   ],
   "answer": 1,
   "explanation": "/27은 앞 세 옥텟에 1이 24개, 넷째 옥텟에 1이 3개(11100000 = 224)이므로 255.255.255.224이다. 192는 /26, 240은 /28, 248은 /29에 해당한다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u05-c02-q3",
   "conceptId": "cw3-u05-c02",
   "type": "mc",
   "stem": "서브넷 마스크 255.255.248.0을 프리픽스(CIDR) 표기로 바꾼 것은?",
   "choices": [
    "/19",
    "/20",
    "/22",
    "/21"
   ],
   "answer": 3,
   "explanation": "255는 1이 8개, 248은 11111000으로 1이 5개, 0은 1이 0개이므로 8 + 8 + 5 + 0 = 21, 곧 /21이다. 셋째 옥텟이 240이면 /20, 252이면 /22이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u05-c02-q4",
   "conceptId": "cw3-u05-c02",
   "type": "mc",
   "stem": "서브넷 마스크로 사용할 수 없는 값은?",
   "choices": [
    "255.255.255.130",
    "255.255.255.252",
    "255.255.254.0",
    "255.224.0.0"
   ],
   "answer": 0,
   "explanation": "130은 2진수로 10000010이라 1 사이에 0이 끼어 있으므로 서브넷 마스크가 될 수 없다. 252(11111100), 254(11111110), 224(11100000)는 1이 왼쪽부터 연속되므로 올바른 마스크 값이다.",
   "difficulty": 2
  },
  {
   "id": "cw3-u05-c02-q5",
   "conceptId": "cw3-u05-c02",
   "type": "mc",
   "stem": "IP 주소 150.20.130.77에 서브넷 마스크 255.255.0.0을 AND 연산했을 때 얻는 네트워크 주소는?",
   "choices": [
    "150.20.130.0",
    "150.0.0.0",
    "0.0.130.77",
    "150.20.0.0"
   ],
   "answer": 3,
   "explanation": "마스크가 255인 앞 두 옥텟은 그대로 남고, 0인 뒤 두 옥텟은 0이 되므로 네트워크 주소는 150.20.0.0이다. 0.0.130.77은 호스트부만 남긴 값이고, 150.0.0.0은 마스크 255.0.0.0을 적용한 결과이다.",
   "difficulty": 1
  },
  {
   "id": "cw3-u05-c02-q6",
   "conceptId": "cw3-u05-c02",
   "type": "mc",
   "stem": "서브넷 마스크에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "IP 주소와 같은 32비트 길이이다",
    "IP 주소와 AND 연산하면 네트워크 주소를 얻는다",
    "호스트부 자리를 1로, 네트워크부 자리를 0으로 표시한다",
    "/24는 1이 앞에서부터 24개 연속인 255.255.255.0과 같다"
   ],
   "answer": 2,
   "explanation": "서브넷 마스크는 네트워크부 자리를 1, 호스트부 자리를 0으로 표시한다. 32비트 길이, AND 연산으로 네트워크 주소를 얻는 것, /24 = 255.255.255.0은 올바른 설명이다.",
   "difficulty": 1
  }
 ]
}
);
