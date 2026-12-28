window.BB_CONTENT.push(
{
 "file": "gw4-b",
 "concepts": [
  {
   "id": "gw4-u02-c05",
   "summary": "소프트웨어 개발보안 가이드의 구현 단계 보안약점 중 코드오류(널 포인터 역참조, 자원 해제 등), 캡슐화(디버그 코드, Private 배열 등), API 오용(DNS lookup 의존, 취약한 API) 유형이다. 항목이 어느 유형에 속하는지와 대응 방법을 묻는 문제가 자주 나온다.",
   "body": "## 구현 단계 보안약점 7개 유형\n\n한국인터넷진흥원(KISA)이 배포하는 「소프트웨어 개발보안 가이드」(2021)는 구현 단계에서 제거해야 할 보안약점 49개를 7개 유형으로 나눈다. 이 개념은 그중 **코드오류, 캡슐화, API 오용** 세 유형을 다룬다. 문제에서는 \"어느 유형에 속하는가\"를 자주 묻기 때문에 유형별 대표 항목을 함께 알아 둔다.\n\n| 유형 | 대표 항목 |\n|---|---|\n| 입력데이터 검증 및 표현 | SQL 삽입, XSS, 경로 조작, 운영체제 명령어 삽입 |\n| 보안기능 | 적절한 인증 없는 중요 기능 허용, 하드코드된 중요정보 |\n| 시간 및 상태 | 경쟁조건(TOCTOU), 종료되지 않는 반복문·재귀함수 |\n| 에러처리 | 오류 메시지 정보노출, 오류상황 대응 부재, 부적절한 예외 처리 |\n| 코드오류 | 아래 표 참고 (5개) |\n| 캡슐화 | 아래 표 참고 (4개) |\n| API 오용 | 아래 표 참고 (2개) |\n\n## 코드오류 (Code Error)\n\n타입 변환 오류, 자원(메모리 등)의 부적절한 반환처럼 개발자가 범하기 쉬운 코딩 실수 때문에 생기는 보안약점이다.\n\n| 보안약점 | 내용 | 대응 |\n|---|---|---|\n| 널 포인터(Null Pointer) 역참조 | 값이 널(Null)인 객체를 참조해 예외·중단이 발생한다. 공격자가 일부러 일으켜 예외 상황을 악용할 수 있다 | 참조 전에 널 여부를 검사한다 |\n| 부적절한 자원 해제 | 파일 핸들, 소켓, 힙 메모리처럼 유한한 자원을 다 쓰고도 반환하지 않아 자원이 고갈된다 | 예외가 나도 항상 실행되는 `finally` 블록 등에서 반드시 해제한다 |\n| 해제된 자원 사용 | 이미 해제한 메모리 등을 다시 참조해 예기치 않은 오류가 난다 | 해제 후 포인터에 NULL을 넣어 둔다 |\n| 초기화되지 않은 변수 사용 | 초기화하지 않은 변수의 값(쓰레기 값)을 사용한다 | 변수를 선언할 때 초기화한다 |\n| 신뢰할 수 없는 데이터의 역직렬화 | 악의적으로 삽입·수정된 직렬화 데이터를 검증 없이 객체로 복원한다 | 서명·무결성 검사 후 복원하고, 허용한 클래스만 역직렬화한다 |\n\n직렬화는 객체를 전송 가능한 데이터 형식으로 바꾸는 것이고, 역직렬화는 그 데이터를 다시 객체로 복원하는 것이다.\n\n## 캡슐화 (Encapsulation)\n\n중요한 데이터나 기능을 충분히 감추지 못하거나 잘못 사용해서 정보노출, 권한 문제가 생기는 보안약점이다.\n\n| 보안약점 | 내용 | 대응 |\n|---|---|---|\n| 잘못된 세션에 의한 데이터 정보노출 | 다중 스레드 환경에서 싱글톤 객체의 필드(클래스 변수)를 여러 세션이 공유해 다른 사용자의 정보가 노출된다 | 공유되는 필드 대신 인스턴스 변수·지역 변수를 쓴다 |\n| 제거되지 않고 남은 디버그 코드 | 개발 중 넣은 디버그 코드가 배포 후에도 남아 민감한 정보 노출이나 인증 우회로 이어진다 | 배포 전에 디버그 코드를 확인해 삭제한다 |\n| Public 메서드로부터 반환된 Private 배열 | public 메서드가 private 배열을 그대로 반환하면 배열의 주소(참조)가 외부에 노출되어 외부에서 값을 바꿀 수 있다 | 배열의 복사본을 반환한다 |\n| Private 배열에 Public 데이터 할당 | public 메서드의 인자를 private 배열에 그대로 저장하면 외부에서 그 배열을 수정할 수 있다 | 인자를 직접 저장하지 않고, 필요하면 복사·검증 후 저장한다 |\n\n## API 오용 (API Misuse)\n\nAPI를 의도와 다르게 사용하거나, 보안에 취약한 API를 사용해서 생기는 보안약점이다.\n\n| 보안약점 | 내용 | 대응 |\n|---|---|---|\n| DNS lookup에 의존한 보안결정 | 도메인명 확인(DNS lookup) 결과로 인증·접근통제를 결정하면, 공격자가 DNS 캐시를 오염시켜 우회할 수 있다 | 보안결정에 도메인명을 쓰지 않고 IP 주소로 비교한다 |\n| 취약한 API 사용 | 보안상 취약하다고 알려진 함수를 사용한다. 예: C의 `gets()`는 입력 길이를 검사하지 않아 버퍼 오버플로를 일으킬 수 있다 | 길이를 제한하는 안전한 대체 함수(`fgets()` 등)를 쓴다 |\n\n## 헷갈리는 것 구분\n\n- **디버그 코드**는 코드오류가 아니라 **캡슐화**이다. 이름만 보고 코드오류로 고르기 쉽다.\n- **오류 메시지 정보노출**은 에러처리 유형이다. 같은 \"정보노출\"이라도 디버그 코드·잘못된 세션은 캡슐화이다.\n- **잘못된 세션에 의한 데이터 정보노출**은 이름에 '세션'이 있지만 가이드에서는 캡슐화로 분류한다.\n\n> 암기 팁: 코드오류는 \"널·자원 해제·해제 자원·초기화·역직렬화\", 캡슐화는 \"세션·디버그·Private 배열 2개\", API 오용은 \"DNS·취약 API\".",
   "keyPoints": [
    "구현 단계 보안약점은 49개, 7개 유형(입력데이터 검증 및 표현, 보안기능, 시간 및 상태, 에러처리, 코드오류, 캡슐화, API 오용)이다.",
    "코드오류: 널 포인터 역참조, 부적절한 자원 해제, 해제된 자원 사용, 초기화되지 않은 변수 사용, 신뢰할 수 없는 데이터의 역직렬화.",
    "캡슐화: 잘못된 세션에 의한 데이터 정보노출, 제거되지 않고 남은 디버그 코드, Public 메서드로부터 반환된 Private 배열, Private 배열에 Public 데이터 할당.",
    "API 오용: DNS lookup에 의존한 보안결정(대응: IP 주소로 비교), 취약한 API 사용(예: gets 대신 fgets).",
    "Private 배열을 public 메서드로 반환하면 참조가 노출되므로 복사본을 반환한다.",
    "사용한 자원은 예외가 나도 실행되는 finally 블록 등에서 반드시 해제한다."
   ],
   "sources": [
    {
     "title": "KISA 소프트웨어 개발보안 가이드(2021) 게시 페이지",
     "url": "https://www.kisa.or.kr/2060204/form?postSeq=5"
    },
    {
     "title": "JavaScript 시큐어코딩 가이드(2022) - 구현단계 보안약점 제거 기준 49개 부록",
     "url": "https://ciip.kait.or.kr/upload/JavaScript_시큐어코딩_가이드2022년.pdf"
    },
    {
     "title": "MITRE CWE-242 Use of Inherently Dangerous Function",
     "url": "https://cwe.mitre.org/data/definitions/242.html"
    }
   ]
  },
  {
   "id": "gw4-u02-c06",
   "summary": "암호화와 복호화에 같은 키를 쓰는 대칭키(개인키) 암호의 특징, 필요한 키 개수 n(n-1)/2, 블록 암호(DES·3DES·AES·SEED·ARIA·IDEA)와 스트림 암호(RC4·LFSR)의 블록 크기·키 길이를 정리한다. 알고리즘별 수치와 분류를 묻는 문제가 매회 나온다.",
   "body": "## 대칭키 암호란\n\n대칭키 암호(Symmetric Key Cryptography)는 **암호화 키와 복호화 키가 같은** 암호 방식이다. 송신자와 수신자가 같은 비밀키를 나눠 가지므로 비밀키 암호, 개인키 암호, 관용 암호라고도 부른다.\n\n| 장점 | 단점 |\n|---|---|\n| 알고리즘이 단순하고 암·복호화 속도가 빠르다 | 통신 전에 키를 안전하게 나눠 가져야 한다 (키 분배 문제) |\n| 대용량 데이터 암호화에 적합하다 | 사용자가 늘면 관리할 키가 급격히 많아진다 |\n| 같은 안전성을 공개키보다 짧은 키로 얻는다 | 양쪽이 같은 키를 가지므로 전자서명(부인방지)에 쓰기 어렵다 |\n\n### 필요한 키 개수\n\nn명이 서로 1:1로 비밀 통신하려면 두 사람마다 키가 하나씩 필요하므로 **n(n-1)/2개**이다. 예를 들어 10명이면 10×9/2 = **45개**이다. (공개키 방식은 1인당 공개키·개인키 한 쌍이므로 2n개이다.)\n\n## 블록 암호와 스트림 암호\n\n| 구분 | 블록 암호 (Block Cipher) | 스트림 암호 (Stream Cipher) |\n|---|---|---|\n| 처리 단위 | 정해진 길이의 블록(64비트, 128비트 등) | 비트 또는 바이트 단위 |\n| 방법 | 블록마다 여러 라운드의 치환·전치를 반복 | 키로 만든 의사난수 키스트림을 평문과 XOR |\n| 예 | DES, 3DES, AES, SEED, ARIA, IDEA | RC4, LFSR 기반 암호 |\n\n```fig 블록 암호는 블록째로 여러 라운드를 거치고, 스트림 암호는 키로 만든 키스트림을 평문과 XOR한다\n<svg viewBox=\"0 0 400 374\">\n  <text class=\"t-l t-b\" x=\"8\" y=\"14\">블록 암호: 정해진 길이의 블록 단위로</text>\n  <text class=\"t-sm t-blue\" x=\"200\" y=\"38\">키</text>\n  <line class=\"s-blue\" x1=\"200\" y1=\"46\" x2=\"200\" y2=\"62\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect class=\"f-soft\" x=\"8\" y=\"84\" width=\"68\" height=\"42\"/>\n  <text class=\"t-sm\" x=\"42\" y=\"97\">평문</text>\n  <text class=\"t-sm\" x=\"42\" y=\"113\">블록</text>\n  <line x1=\"76\" y1=\"105\" x2=\"96\" y2=\"105\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-blue\" x=\"96\" y=\"62\" width=\"208\" height=\"74\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"76\">치환·전치를 여러 라운드 반복</text>\n  <rect class=\"f-paper\" x=\"104\" y=\"90\" width=\"52\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"130\" y=\"105\">1라운드</text>\n  <line x1=\"156\" y1=\"105\" x2=\"172\" y2=\"105\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-paper\" x=\"172\" y=\"90\" width=\"52\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"198\" y=\"105\">2라운드</text>\n  <line x1=\"224\" y1=\"105\" x2=\"240\" y2=\"105\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-b\" x=\"268\" y=\"105\">· · ·</text>\n  <line x1=\"304\" y1=\"105\" x2=\"324\" y2=\"105\" marker-end=\"url(#bb-ar)\"/>\n  <rect x=\"324\" y=\"84\" width=\"68\" height=\"42\"/>\n  <text class=\"t-sm\" x=\"358\" y=\"97\">암호문</text>\n  <text class=\"t-sm\" x=\"358\" y=\"113\">블록</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"160\">(블록 하나를 암호화하는 과정)</text>\n  <line class=\"s-rule\" x1=\"8\" y1=\"184\" x2=\"392\" y2=\"184\"/>\n  <text class=\"t-l t-b\" x=\"8\" y=\"204\">스트림 암호: 비트 또는 바이트 단위로</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"235\">평문</text>\n  <rect class=\"f-soft\" x=\"110\" y=\"222\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"123\" y=\"235\">1</text>\n  <rect class=\"f-soft\" x=\"136\" y=\"222\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"149\" y=\"235\">0</text>\n  <rect class=\"f-soft\" x=\"162\" y=\"222\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"175\" y=\"235\">1</text>\n  <rect class=\"f-soft\" x=\"188\" y=\"222\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"201\" y=\"235\">1</text>\n  <rect class=\"f-soft\" x=\"214\" y=\"222\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"227\" y=\"235\">0</text>\n  <rect class=\"f-soft\" x=\"240\" y=\"222\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"253\" y=\"235\">0</text>\n  <rect class=\"f-soft\" x=\"266\" y=\"222\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"279\" y=\"235\">1</text>\n  <rect class=\"f-soft\" x=\"292\" y=\"222\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"305\" y=\"235\">0</text>\n  <text class=\"t-sm\" x=\"214\" y=\"261\">같은 자리끼리 XOR</text>\n  <text class=\"t-l t-sm t-blue\" x=\"8\" y=\"287\">키 → 키스트림</text>\n  <rect class=\"f-blue\" x=\"110\" y=\"274\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"123\" y=\"287\">0</text>\n  <rect class=\"f-blue\" x=\"136\" y=\"274\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"149\" y=\"287\">1</text>\n  <rect class=\"f-blue\" x=\"162\" y=\"274\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"175\" y=\"287\">1</text>\n  <rect class=\"f-blue\" x=\"188\" y=\"274\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"201\" y=\"287\">0</text>\n  <rect class=\"f-blue\" x=\"214\" y=\"274\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"227\" y=\"287\">1</text>\n  <rect class=\"f-blue\" x=\"240\" y=\"274\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"253\" y=\"287\">0</text>\n  <rect class=\"f-blue\" x=\"266\" y=\"274\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"279\" y=\"287\">1</text>\n  <rect class=\"f-blue\" x=\"292\" y=\"274\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"305\" y=\"287\">1</text>\n  <line x1=\"214\" y1=\"300\" x2=\"214\" y2=\"320\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"333\">암호문</text>\n  <rect x=\"110\" y=\"320\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"123\" y=\"333\">1</text>\n  <rect x=\"136\" y=\"320\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"149\" y=\"333\">1</text>\n  <rect x=\"162\" y=\"320\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"175\" y=\"333\">0</text>\n  <rect x=\"188\" y=\"320\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"201\" y=\"333\">1</text>\n  <rect x=\"214\" y=\"320\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"227\" y=\"333\">1</text>\n  <rect x=\"240\" y=\"320\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"253\" y=\"333\">0</text>\n  <rect x=\"266\" y=\"320\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"279\" y=\"333\">0</text>\n  <rect x=\"292\" y=\"320\" width=\"26\" height=\"26\"/>\n  <text class=\"t-mono\" x=\"305\" y=\"333\">1</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"362\">(비트 값은 예시. XOR은 두 비트가 다르면 1, 같으면 0)</text>\n</svg>\n```\n\n## 주요 블록 암호 (표준 문서 기준)\n\n| 알고리즘 | 개발·표준 | 블록 | 키 길이 | 라운드 | 구조 |\n|---|---|---|---|---|---|\n| DES | IBM 설계, 1975년 미국 NBS(현 NIST)가 초안 공개, 1977년 미국 표준(FIPS 46) | 64비트 | 64비트 중 **56비트** 사용(8비트는 패리티) | 16 | 페이스텔(Feistel) |\n| 3DES (TDEA) | DES를 세 번 적용(암호화-복호화-암호화) | 64비트 | 독립 키 3개 168비트, 2개(K1=K3) 112비트 | DES×3 | Feistel |\n| AES | 2001년 미국 표준(FIPS 197), 원래 이름 Rijndael | **128비트** | 128/192/256비트 | 10/12/14 | SPN |\n| SEED | 1999년 한국인터넷진흥원(KISA) 등 국내 개발 | 128비트 | 128비트 (2009년 256비트 키의 SEED 256 추가) | 16 (SEED 256은 24) | Feistel |\n| ARIA | 2003년 국내 연구진 개발, 2004년 국가 표준(KS X 1213) | 128비트 | 128/192/256비트 | 12/14/16 | SPN |\n| IDEA | 1991년 스위스 라이(Lai)·매시(Massey) | 64비트 | 128비트 | 8 + 출력 변환 | 라이-매시 구조, PGP에 사용 |\n\n- **DES**는 수험서에서 \"1975년 미국 NBS가 발표한 알고리즘\"으로 소개하기도 한다. 56비트 키가 너무 짧아 전수 조사(brute force)로 깨질 수 있어 AES로 대체되었다. 3DES는 DES를 세 번 적용해 키 길이 문제를 보완한 방식이다.\n- **AES**의 라운드 수는 키 길이에 따라 128비트 10라운드, 192비트 12라운드, 256비트 14라운드이다.\n- **SEED**의 원래 표준(RFC 4269)은 128비트 키·16라운드이고, 2009년 256비트 키·24라운드의 SEED 256이 추가되었다. 그래서 수험서에서는 SEED의 키 길이를 \"128·256비트\"로 쓰기도 한다.\n- 페이스텔 구조는 블록을 좌우 절반으로 나눠 라운드 함수를 적용하고, SPN(Substitution-Permutation Network)은 치환(S-box)과 전치를 반복하는 구조이다.\n\n## 스트림 암호\n\n- **RC4**: 1987년 로널드 리베스트(Ron Rivest)가 설계한 바이트 단위 스트림 암호이다. 키 길이가 가변(40~2048비트)이다. 무선랜 WEP와 SSL/TLS에 널리 쓰였지만 여러 취약점이 발견되어 2015년 RFC 7465로 TLS에서 사용이 금지되었다.\n- **LFSR**(Linear Feedback Shift Register, 선형 피드백 시프트 레지스터): 이전 상태의 일부 비트를 XOR해 새 비트를 만드는 시프트 레지스터로, 키스트림(의사난수열) 생성에 쓰인다. 회로가 간단하지만 선형이라 단독으로는 해독에 취약해 비선형 요소를 더해 쓴다. GSM 휴대전화의 A5/1이 LFSR 기반이다.\n\n## 헷갈리는 것 구분\n\n- 블록 **64비트**: DES, 3DES, IDEA / 블록 **128비트**: AES, SEED, ARIA\n- 키 **128/192/256** 세 가지 지원: AES, ARIA\n- **Feistel**: DES, SEED / **SPN**: AES, ARIA\n- 국산 알고리즘: SEED, ARIA. IDEA는 스위스에서 개발되었다.\n\n> 암기 팁: \"64비트 블록은 옛날 것(DES·3DES·IDEA), 128비트 블록은 요즘 것(AES·SEED·ARIA)\". 대칭키 개수는 n(n-1)/2, 공개키 개수는 2n.",
   "keyPoints": [
    "대칭키 암호는 암호화 키와 복호화 키가 같고, 속도가 빠르지만 키 분배 문제가 있다.",
    "n명이 1:1 통신에 필요한 대칭키 개수는 n(n-1)/2개이다 (10명이면 45개).",
    "DES: 64비트 블록, 64비트 키 중 56비트 사용, 16라운드, Feistel 구조.",
    "AES: 128비트 블록, 키 128/192/256비트, 라운드 10/12/14, SPN 구조(FIPS 197).",
    "SEED(KISA, 128비트 블록·128비트 키·16라운드, 256비트 키의 SEED 256도 있음)와 ARIA(128비트 블록, 키 128/192/256)는 국산 블록 암호이다.",
    "IDEA는 64비트 블록·128비트 키, RC4는 바이트 단위 스트림 암호, LFSR은 키스트림 생성에 쓰인다."
   ],
   "sources": [
    {
     "title": "NIST FIPS 197 Advanced Encryption Standard (AES)",
     "url": "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.197-upd1.pdf"
    },
    {
     "title": "NIST FIPS 46-3 Data Encryption Standard (DES, TDEA)",
     "url": "https://csrc.nist.gov/files/pubs/fips/46-3/final/docs/fips46-3.pdf"
    },
    {
     "title": "RFC 4269 The SEED Encryption Algorithm / RFC 5794 ARIA",
     "url": "https://www.rfc-editor.org/rfc/rfc5794"
    }
   ]
  },
  {
   "id": "gw4-u02-c07",
   "summary": "암호화 키와 복호화 키가 다른 공개키 암호(RSA·디피-헬만·ElGamal·ECC)와, 고정 길이 값을 만드는 해시 함수(SHA·MD5·HAS-160 등), 솔트와 전자서명을 정리한다. 알고리즘의 수학적 근거, 키 개수 2n, 서명에 쓰는 키를 묻는 문제가 자주 나온다.",
   "body": "## 공개키 암호란\n\n공개키 암호(Public Key Cryptography)는 **암호화 키와 복호화 키가 서로 다른** 비대칭키 암호이다. 사용자마다 누구에게나 알려도 되는 **공개키**와 본인만 보관하는 **개인키**를 한 쌍씩 가진다. 1976년 디피(Diffie)와 헬만(Hellman)의 논문에서 개념이 제시되었다.\n\n| 목적 | 암호화(잠그는) 키 | 복호화·검증 키 |\n|---|---|---|\n| 기밀성 (비밀 메시지 보내기) | **수신자의 공개키**로 암호화 | 수신자의 개인키로 복호화 |\n| 전자서명 (보낸 사람 증명) | **송신자의 개인키**로 서명 | 송신자의 공개키로 검증 |\n\n```fig 기밀성은 수신자의 키 쌍을, 전자서명은 송신자의 키 쌍을 쓴다\n<svg viewBox=\"0 0 400 152\">\n  <text class=\"t-l t-b\" x=\"10\" y=\"14\">기밀성 (비밀 메시지 보내기)</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"30\" width=\"60\" height=\"32\"/><text x=\"40\" y=\"46\">송신자</text>\n  <line x1=\"70\" y1=\"46\" x2=\"163\" y2=\"46\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm t-b t-blue\" x=\"117\" y=\"34\">수신자 공개키</text><text class=\"t-sm t-pencil\" x=\"117\" y=\"58\">암호화</text>\n  <rect x=\"164\" y=\"30\" width=\"72\" height=\"32\"/><text x=\"200\" y=\"46\">암호문</text>\n  <line x1=\"236\" y1=\"46\" x2=\"329\" y2=\"46\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm t-b t-blue\" x=\"283\" y=\"34\">수신자 개인키</text><text class=\"t-sm t-pencil\" x=\"283\" y=\"58\">복호화</text>\n  <rect class=\"f-blue\" x=\"330\" y=\"30\" width=\"60\" height=\"32\"/><text x=\"360\" y=\"46\">수신자</text>\n  <text class=\"t-l t-b\" x=\"10\" y=\"92\">전자서명 (보낸 사람 증명)</text>\n  <rect class=\"f-ok\" x=\"10\" y=\"108\" width=\"60\" height=\"32\"/><text x=\"40\" y=\"124\">송신자</text>\n  <line x1=\"70\" y1=\"124\" x2=\"163\" y2=\"124\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm t-b t-ok\" x=\"117\" y=\"112\">송신자 개인키</text><text class=\"t-sm t-pencil\" x=\"117\" y=\"136\">서명</text>\n  <rect x=\"164\" y=\"108\" width=\"72\" height=\"32\"/><text x=\"200\" y=\"124\">서명</text>\n  <line x1=\"236\" y1=\"124\" x2=\"329\" y2=\"124\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm t-b t-ok\" x=\"283\" y=\"112\">송신자 공개키</text><text class=\"t-sm t-pencil\" x=\"283\" y=\"136\">검증</text>\n  <rect class=\"f-soft\" x=\"330\" y=\"108\" width=\"60\" height=\"32\"/><text x=\"360\" y=\"124\">수신자</text>\n</svg>\n```\n\n- **키 개수**: 1인당 한 쌍이므로 n명이면 **2n개**이다 (10명이면 20개).\n- **장점**: 키 분배 문제를 해결하고, 전자서명·부인방지가 가능하다.\n- **단점**: 대칭키보다 연산이 느리고 키가 길다. 그래서 실제로는 데이터는 대칭키로 암호화하고, 그 대칭키를 공개키로 전달하는 방식을 함께 쓴다.\n\n## 주요 공개키 알고리즘\n\n| 알고리즘 | 개발 | 안전성의 근거 | 특징 |\n|---|---|---|---|\n| RSA | 1977년 MIT의 리베스트·샤미르·애들먼이 고안(논문은 1978년 발표, 수험서에서는 1978년으로 쓰기도 한다) | 큰 두 소수의 곱을 **소인수분해**하기 어려움 | 암호화와 전자서명에 모두 쓰인다 |\n| 디피-헬만 (Diffie-Hellman) | 1976년 | **이산대수** 문제 | 공개된 통신로에서 두 사람이 공유 비밀키를 합의하는 **키 교환** 방식. 인증이 없으면 중간자 공격에 취약하다 |\n| ElGamal | 1985년 엘가말(Elgamal) | 이산대수 문제 (디피-헬만 기반) | 같은 평문도 매번 다른 암호문이 나오며, 암호문 길이가 평문의 약 2배가 된다 |\n| ECC (타원곡선 암호) | 1985년 코블리츠·밀러가 각각 제안 | 타원곡선 이산대수 문제 | **짧은 키**로 같은 안전성을 얻는다 (256비트 ECC ≈ 3072비트 RSA) |\n\n## 해시 함수\n\n해시 함수(Hash Function)는 임의 길이의 입력을 **고정 길이의 값**(해시값, 메시지 다이제스트)으로 바꾸는 함수이다. 해시값으로 원래 입력을 되돌릴 수 없는 **일방향성**이 있고, 입력이 조금만 달라도 해시값이 크게 달라진다. 무결성 검사, 비밀번호 저장, 전자서명에 쓰인다. 키를 쓰지 않으므로 암호화·복호화 알고리즘과 구분한다.\n\n| 해시 | 출력 길이 | 비고 |\n|---|---|---|\n| MD5 | 128비트 | 1991년 리베스트가 MD4를 대체하려고 설계, 1992년 RFC 1321로 공개. 충돌에 취약해 전자서명처럼 충돌 저항성이 필요한 곳에는 쓰지 않는다(RFC 6151) |\n| SHA-1 | 160비트 | 미국 표준(FIPS 180-4) |\n| SHA-2 (SHA-224/256/384/512) | 224/256/384/512비트 | 미국 표준(FIPS 180-4) |\n| HAS-160 | 160비트 | 국내 표준. 전자서명 KCDSA용으로 SHA-1을 바탕으로 설계 |\n| N-Hash | 128비트 | 1990년 일본 NTT의 미야구치(Miyaguchi) 등이 제안 (교재에 따라 N-NASH로 표기하고, \"1989년 일본 NTT가 발표\"로 쓰기도 한다) |\n| SNEFRU | 128 또는 256비트 | 1990년 머클(Merkle) 설계 |\n\n## 솔트 (Salt)\n\n솔트는 비밀번호를 해시할 때 **사용자마다 다른 무작위 값**을 덧붙이는 것이다.\n\n- 같은 비밀번호라도 솔트가 다르면 해시값이 달라져, 누가 같은 비밀번호를 쓰는지 드러나지 않는다.\n- 미리 계산해 둔 해시표(레인보우 테이블)로 비밀번호를 알아내는 공격을 어렵게 한다.\n- 솔트는 비밀이 아니어서 해시값과 함께 저장한다.\n\n## 전자서명 (Digital Signature)\n\n송신자가 메시지의 해시값을 **자신의 개인키**로 서명하고, 수신자는 **송신자의 공개키**로 검증한다. 개인키는 본인만 가지므로 다음을 보장한다.\n\n- **인증**: 누가 작성했는지 확인한다.\n- **무결성**: 내용이 한 글자라도 바뀌면 검증에 실패한다.\n- **부인방지**: 서명한 사람이 나중에 보낸 사실을 부인할 수 없다.\n\n> 암기 팁: \"비밀은 받는 사람 공개키로, 서명은 보내는 사람 개인키로\". RSA는 소인수분해, 디피-헬만·ElGamal은 이산대수, ECC는 타원곡선. 공개키 키 개수는 2n.",
   "keyPoints": [
    "공개키 암호는 공개키와 개인키 한 쌍을 쓰며, n명에게 필요한 키는 2n개이다.",
    "기밀성은 수신자의 공개키로 암호화하고, 전자서명은 송신자의 개인키로 서명해 송신자의 공개키로 검증한다.",
    "RSA는 소인수분해, 디피-헬만과 ElGamal은 이산대수, ECC는 타원곡선 이산대수 문제에 기반한다.",
    "ECC는 RSA보다 짧은 키로 같은 안전성을 얻는다.",
    "해시 함수는 임의 길이 입력을 고정 길이로 바꾸는 일방향 함수이다: MD5(128비트), SHA-1(160비트), HAS-160(160비트, 국내), SNEFRU, N-Hash.",
    "솔트는 비밀번호마다 다른 무작위 값을 붙여 해시해 레인보우 테이블 공격을 막는다."
   ],
   "sources": [
    {
     "title": "NIST FIPS 180-4 Secure Hash Standard",
     "url": "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf"
    },
    {
     "title": "RFC 1321 The MD5 Message-Digest Algorithm",
     "url": "https://www.rfc-editor.org/rfc/rfc1321"
    },
    {
     "title": "Wikipedia - Diffie-Hellman key exchange",
     "url": "https://en.wikipedia.org/wiki/Diffie%E2%80%93Hellman_key_exchange"
    }
   ]
  },
  {
   "id": "gw4-u03-c01",
   "summary": "자원을 고갈시켜 정상 서비스를 막는 DoS 공격 기법(Ping of Death, 스머핑, SYN 플러딩, 티어드롭, 랜드 어택)과 다수의 좀비 PC를 쓰는 DDoS의 구성·도구(Trin00, TFN, Stacheldraht), 봇넷과 대응 방법을 정리한다. 공격 설명을 주고 이름을 고르는 문제가 자주 나온다.",
   "body": "## DoS와 DDoS\n\n- **DoS**(Denial of Service, 서비스 거부) 공격은 시스템이나 네트워크의 자원을 고갈시키거나 오동작을 일으켜 정상 사용자가 서비스를 이용하지 못하게 하는 공격이다. 정보를 훔치는 것이 아니라 보안 3요소 중 **가용성**을 해친다.\n- **DDoS**(Distributed DoS, 분산 서비스 거부) 공격은 악성코드에 감염된 여러 대의 컴퓨터를 동시에 동원해 한 대상을 공격하는 것이다.\n\n## 주요 DoS 공격 기법\n\n| 공격 | 원리 | 대응 |\n|---|---|---|\n| Ping of Death | ICMP 에코 요청(ping) 패킷을 IP 패킷 최대 크기(65,535바이트)보다 크게 만들어 보낸다. 패킷은 조각(fragment)으로 나뉘어 전달되고, 수신 측이 다시 합칠 때 버퍼가 넘쳐 시스템이 멈춘다 | 재조립 시 크기 검사(운영체제 패치), 비정상 ICMP 차단 |\n| 스머핑 (Smurfing) | 출발지 IP를 **공격 대상의 IP로 위조**한 ICMP 에코 요청을 네트워크의 **브로드캐스트 주소**로 보낸다. 그 네트워크의 모든 호스트가 공격 대상에게 응답해 트래픽이 증폭된다 | 라우터가 브로드캐스트 주소로 가는 패킷을 전달하지 않게 하고, 호스트가 브로드캐스트 ping에 응답하지 않게 설정 |\n| SYN 플러딩 (SYN Flooding) | TCP 3-way 핸드셰이크에서 SYN 패킷만 대량으로 보내고(주로 위조 IP) 마지막 ACK를 보내지 않는다. 서버의 **반열림(half-open) 연결** 대기열이 가득 차 정상 접속을 받지 못한다 | SYN 쿠키, 대기열(backlog) 확대, 대기 시간 단축, 방화벽 |\n| 티어드롭 (TearDrop) | IP 조각의 **오프셋(fragment offset)** 값을 겹치거나 어긋나게 조작해 보낸다. 수신 측이 재조립하지 못해 시스템이 멈춘다 | 운영체제 패치로 재조립 오류 처리 |\n| 랜드 어택 (Land Attack) | 출발지 IP를 **목적지(공격 대상) IP와 같게** 위조한 SYN 패킷을 보낸다. 대상이 자기 자신에게 계속 응답하는 루프에 빠진다 | 출발지와 목적지 주소가 같은 패킷을 방화벽에서 차단 |\n\n스머핑을 ICMP 대신 UDP(에코 7번, chargen 19번 포트)로 하는 변형을 **프래글(Fraggle)** 공격이라고 한다.\n\n## DDoS의 구성과 공격 도구\n\nDDoS는 보통 **공격자 → 마스터(핸들러) → 에이전트(데몬, 좀비) → 공격 대상** 구조로 이루어진다. 공격자가 소수의 마스터에 명령하면, 마스터가 다수의 에이전트에게 공격을 지시한다.\n\n```fig DDoS 구성: 공격자가 소수의 마스터에 명령하고, 마스터가 다수의 에이전트에게 공격을 지시한다\n<svg viewBox=\"0 0 400 300\">\n  <rect class=\"f-soft\" x=\"160\" y=\"10\" width=\"80\" height=\"30\"/><text class=\"t-b\" x=\"200\" y=\"25\">공격자</text>\n  <line x1=\"190\" y1=\"40\" x2=\"110\" y2=\"79\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"210\" y1=\"40\" x2=\"290\" y2=\"79\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"64\">명령</text>\n  <rect class=\"f-blue\" x=\"69\" y=\"80\" width=\"70\" height=\"30\"/><text x=\"104\" y=\"95\">마스터</text>\n  <rect class=\"f-blue\" x=\"261\" y=\"80\" width=\"70\" height=\"30\"/><text x=\"296\" y=\"95\">마스터</text>\n  <line x1=\"96\" y1=\"110\" x2=\"44\" y2=\"149\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"104\" y1=\"110\" x2=\"104\" y2=\"149\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"112\" y1=\"110\" x2=\"164\" y2=\"149\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"288\" y1=\"110\" x2=\"236\" y2=\"149\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"296\" y1=\"110\" x2=\"296\" y2=\"149\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"304\" y1=\"110\" x2=\"356\" y2=\"149\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"130\">공격 지시</text>\n  <rect class=\"f-soft\" x=\"12\" y=\"150\" width=\"56\" height=\"30\"/><text class=\"t-sm\" x=\"40\" y=\"165\">에이전트</text>\n  <rect class=\"f-soft\" x=\"76\" y=\"150\" width=\"56\" height=\"30\"/><text class=\"t-sm\" x=\"104\" y=\"165\">에이전트</text>\n  <rect class=\"f-soft\" x=\"140\" y=\"150\" width=\"56\" height=\"30\"/><text class=\"t-sm\" x=\"168\" y=\"165\">에이전트</text>\n  <rect class=\"f-soft\" x=\"204\" y=\"150\" width=\"56\" height=\"30\"/><text class=\"t-sm\" x=\"232\" y=\"165\">에이전트</text>\n  <rect class=\"f-soft\" x=\"268\" y=\"150\" width=\"56\" height=\"30\"/><text class=\"t-sm\" x=\"296\" y=\"165\">에이전트</text>\n  <rect class=\"f-soft\" x=\"332\" y=\"150\" width=\"56\" height=\"30\"/><text class=\"t-sm\" x=\"360\" y=\"165\">에이전트</text>\n  <line class=\"s-red\" x1=\"40\" y1=\"180\" x2=\"150\" y2=\"239\" marker-end=\"url(#bb-ar-r)\"/>\n  <line class=\"s-red\" x1=\"104\" y1=\"180\" x2=\"170\" y2=\"239\" marker-end=\"url(#bb-ar-r)\"/>\n  <line class=\"s-red\" x1=\"168\" y1=\"180\" x2=\"190\" y2=\"239\" marker-end=\"url(#bb-ar-r)\"/>\n  <line class=\"s-red\" x1=\"232\" y1=\"180\" x2=\"210\" y2=\"239\" marker-end=\"url(#bb-ar-r)\"/>\n  <line class=\"s-red\" x1=\"296\" y1=\"180\" x2=\"230\" y2=\"239\" marker-end=\"url(#bb-ar-r)\"/>\n  <line class=\"s-red\" x1=\"360\" y1=\"180\" x2=\"250\" y2=\"239\" marker-end=\"url(#bb-ar-r)\"/>\n  <text class=\"t-l t-sm t-red\" x=\"318\" y=\"226\">공격</text>\n  <rect class=\"f-red\" x=\"140\" y=\"240\" width=\"120\" height=\"32\"/><text class=\"t-b\" x=\"200\" y=\"256\">공격 대상</text>\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"290\">마스터 = 핸들러, 에이전트 = 데몬·좀비</text>\n</svg>\n```\n\n| 도구 | 특징 |\n|---|---|\n| Trin00 | 1999년 등장. 마스터-데몬 구조로 **UDP 플러딩** 공격을 한다 |\n| TFN (Tribe Flood Network) | ICMP·SYN·UDP 플러딩과 스머프 공격을 할 수 있다. 같은 작성자의 TFN2K도 있다 |\n| Stacheldraht | 독일어로 '철조망'. Trin00과 TFN의 기능을 결합했고 암호화 기능을 추가했다. ICMP·UDP·SYN 플러딩, 스머프 공격을 한다 |\n\n## 봇넷과 반사 공격\n\n- **봇넷(Botnet)**: 악성코드에 감염된 다수의 컴퓨터(봇, 좀비 PC)를 공격자가 명령·제어(C&C) 서버를 통해 원격으로 조종하는 네트워크이다. DDoS 공격에 주로 이용된다.\n- **DRDoS**(Distributed Reflection DoS, 분산 반사 서비스 거부): 출발지 IP를 공격 대상으로 위조한 요청을 여러 정상 서버에 보내, 그 응답이 공격 대상에게 몰리게 하는 공격이다. 작은 요청으로 큰 응답을 받는 **증폭**을 이용한다.\n\n## 공통 대응 방법\n\n- 방화벽·침입방지시스템(IPS)으로 비정상 트래픽을 차단하고, 출발지가 위조된 패킷을 걸러낸다.\n- 운영체제와 네트워크 장비에 보안 패치를 적용한다.\n- 백신·패치로 PC가 좀비(봇)가 되지 않게 예방한다.\n\n## 헷갈리는 것 구분\n\n- **스머핑 vs 랜드 어택**: 스머핑은 \"브로드캐스트 주소로 보내고 출발지는 피해자\", 랜드 어택은 \"출발지 = 목적지\".\n- **Ping of Death vs 티어드롭**: 둘 다 조각화를 악용하지만, Ping of Death는 **크기 초과**, 티어드롭은 **오프셋 조작**이다.\n\n> 암기 팁: SYN 플러딩은 \"SYN만 보내고 ACK 안 보내기\", 대응은 \"SYN 쿠키\". DDoS 도구는 Trin00·TFN·Stacheldraht.",
   "keyPoints": [
    "DoS는 가용성을 해치는 공격이고, DDoS는 다수의 감염 PC(좀비)를 동원한 분산 공격이다.",
    "Ping of Death: 65,535바이트를 넘는 ICMP 패킷을 조각내 보내 재조립 시 시스템을 멈춘다.",
    "스머핑: 출발지를 피해자 IP로 위조한 ICMP 에코 요청을 브로드캐스트 주소로 보내 응답을 증폭시킨다.",
    "SYN 플러딩: SYN만 보내고 ACK를 보내지 않아 반열림 연결 대기열을 가득 채운다 (대응: SYN 쿠키).",
    "티어드롭은 IP 조각 오프셋 조작, 랜드 어택은 출발지 IP와 목적지 IP를 같게 위조한다.",
    "DDoS 도구: Trin00(UDP 플러딩), TFN, Stacheldraht(Trin00+TFN, 암호화). 봇넷은 C&C 서버로 좀비 PC를 조종한다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Denial-of-service attack",
     "url": "https://en.wikipedia.org/wiki/Denial-of-service_attack"
    },
    {
     "title": "Wikipedia - Smurf attack",
     "url": "https://en.wikipedia.org/wiki/Smurf_attack"
    },
    {
     "title": "Wikipedia - SYN flood",
     "url": "https://en.wikipedia.org/wiki/SYN_flood"
    }
   ]
  },
  {
   "id": "gw4-u03-c02",
   "summary": "스니핑·스푸핑·세션 하이재킹 같은 네트워크 침해 공격, 피싱·스미싱·파밍·사회공학·워터링 홀 같은 속임수 공격, 웜·트로이 목마·루트킷·랜섬웨어 등 악성코드, APT·제로데이·무작위 대입 공격을 구별한다. 설명을 주고 공격 이름을 고르는 문제가 매회 나온다.",
   "body": "## 네트워크 침해 공격\n\n| 공격 | 설명 |\n|---|---|\n| 스니핑 (Sniffing) | 네트워크를 지나가는 패킷을 몰래 엿보는(도청) **수동적** 공격이다. 랜카드를 무차별 모드(promiscuous mode)로 두어 자기에게 오지 않은 패킷까지 수신한다. 대응은 통신 암호화(SSH, HTTPS 등)이다 |\n| 스푸핑 (Spoofing) | 다른 호스트나 사용자로 **위장(속이기)** 하는 공격이다. IP 스푸핑은 출발지 IP를 위조하고, DNS 스푸핑은 위조한 DNS 응답으로 가짜 사이트에 접속시킨다 |\n| ARP 스푸핑 | 위조한 ARP 메시지를 보내 **공격자의 MAC 주소**를 다른 호스트(주로 기본 게이트웨이)의 IP 주소에 대응시킨다. 그 호스트로 가야 할 트래픽이 공격자에게 오므로 도청·변조에 쓰인다. 대응은 중요한 호스트의 정적(static) ARP 항목 등록이다 |\n| 세션 하이재킹 (Session Hijacking) | 이미 인증을 마친 정상 사용자의 **세션**(세션 ID, 쿠키, TCP 연결)을 가로채 그 사용자인 것처럼 시스템에 접근한다 |\n\n```fig 네 가지 네트워크 공격에서 공격자가 끼어드는 자리와 하는 일\n<svg viewBox=\"0 0 400 506\">\n  <text class=\"t-l t-b\" x=\"8\" y=\"14\">스니핑</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"392\" y=\"14\">엿보기 (수동적)</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"30\" width=\"82\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"49\" y=\"45\">사용자</text>\n  <rect class=\"f-soft\" x=\"310\" y=\"30\" width=\"82\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"351\" y=\"45\">서버</text>\n  <rect class=\"f-red\" x=\"159\" y=\"82\" width=\"82\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"97\">공격자</text>\n  <line x1=\"90\" y1=\"45\" x2=\"309\" y2=\"45\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"34\">패킷</text>\n  <line class=\"s-red dash\" x1=\"200\" y1=\"45\" x2=\"200\" y2=\"81\" marker-end=\"url(#bb-ar-r)\"/>\n  <text class=\"t-l t-sm t-red\" x=\"250\" y=\"90\">지나가는 패킷을</text>\n  <text class=\"t-l t-sm t-red\" x=\"250\" y=\"106\">몰래 수신</text>\n  <line class=\"s-rule\" x1=\"8\" y1=\"124\" x2=\"392\" y2=\"124\"/>\n  <text class=\"t-l t-b\" x=\"8\" y=\"142\">IP 스푸핑</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"392\" y=\"142\">위장 (속이기)</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"158\" width=\"82\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"49\" y=\"173\">사용자</text>\n  <rect class=\"f-soft\" x=\"310\" y=\"158\" width=\"82\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"351\" y=\"173\">서버</text>\n  <rect class=\"f-red\" x=\"159\" y=\"210\" width=\"82\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"225\">공격자</text>\n  <line class=\"s-red\" x1=\"241\" y1=\"225\" x2=\"351\" y2=\"189\" marker-end=\"url(#bb-ar-r)\"/>\n  <text class=\"t-l t-sm t-red\" x=\"8\" y=\"218\">출발지 IP를</text>\n  <text class=\"t-l t-sm t-red\" x=\"8\" y=\"234\">사용자 IP로 위조</text>\n  <text class=\"t-l t-sm t-red\" x=\"322\" y=\"224\">서버를 속인다</text>\n  <line class=\"s-rule\" x1=\"8\" y1=\"252\" x2=\"392\" y2=\"252\"/>\n  <text class=\"t-l t-b\" x=\"8\" y=\"270\">ARP 스푸핑</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"392\" y=\"270\">트래픽이 공격자에게 온다</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"286\" width=\"82\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"49\" y=\"301\">호스트</text>\n  <rect class=\"f-soft\" x=\"310\" y=\"286\" width=\"82\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"351\" y=\"301\">게이트웨이</text>\n  <rect class=\"f-red\" x=\"159\" y=\"338\" width=\"82\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"353\">공격자</text>\n  <line class=\"s-pencil dash\" x1=\"90\" y1=\"301\" x2=\"309\" y2=\"301\" marker-end=\"url(#bb-ar-p)\"/>\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"290\">원래 가야 할 길</text>\n  <line class=\"s-red\" x1=\"49\" y1=\"316\" x2=\"158\" y2=\"353\" marker-end=\"url(#bb-ar-r)\"/>\n  <text class=\"t-l t-sm t-red\" x=\"250\" y=\"346\">게이트웨이 IP에</text>\n  <text class=\"t-l t-sm t-red\" x=\"250\" y=\"362\">공격자 MAC을 대응시킴</text>\n  <line class=\"s-rule\" x1=\"8\" y1=\"380\" x2=\"392\" y2=\"380\"/>\n  <text class=\"t-l t-b\" x=\"8\" y=\"398\">세션 하이재킹</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"392\" y=\"398\">인증이 끝난 세션을 가로챈다</text>\n  <rect class=\"f-soft\" x=\"8\" y=\"414\" width=\"82\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"49\" y=\"429\">사용자</text>\n  <rect class=\"f-soft\" x=\"310\" y=\"414\" width=\"82\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"351\" y=\"429\">서버</text>\n  <rect class=\"f-red\" x=\"159\" y=\"466\" width=\"82\" height=\"30\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"481\">공격자</text>\n  <line x1=\"90\" y1=\"429\" x2=\"309\" y2=\"429\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"418\">인증을 마친 세션</text>\n  <line class=\"s-red dash\" x1=\"200\" y1=\"429\" x2=\"200\" y2=\"465\" marker-end=\"url(#bb-ar-r)\"/>\n  <text class=\"t-r t-sm t-red\" x=\"192\" y=\"448\">세션 가로채기</text>\n  <line class=\"s-red\" x1=\"241\" y1=\"481\" x2=\"351\" y2=\"445\" marker-end=\"url(#bb-ar-r)\"/>\n  <text class=\"t-l t-sm t-red\" x=\"302\" y=\"476\">그 사용자인</text>\n  <text class=\"t-l t-sm t-red\" x=\"302\" y=\"492\">것처럼 접근</text>\n</svg>\n```\n\n## 사람을 속이는 공격\n\n| 공격 | 설명 |\n|---|---|\n| 피싱 (Phishing) | 금융기관 등을 사칭한 메일·메시지로 가짜 사이트에 접속하게 해 개인정보·금융정보를 빼낸다. 특정 개인·조직을 노린 맞춤형 피싱은 스피어 피싱(Spear Phishing)이다 |\n| 스미싱 (Smishing) | 문자 메시지(SMS)와 피싱의 합성어. 문자 속 링크를 누르게 해 악성 앱을 설치하거나 정보를 빼낸다 |\n| 파밍 (Pharming) | 사용자 PC의 hosts 파일을 바꾸거나 DNS 서버를 오염시켜, 사용자가 **올바른 주소를 직접 입력해도** 가짜 사이트로 접속되게 한다 |\n| 사회공학 (Social Engineering) | 기술이 아니라 사람의 심리와 신뢰를 이용해 비밀 정보를 얻는다. 예: 관리자를 사칭한 전화로 비밀번호를 묻는다 |\n| 워터링 홀 (Watering Hole) | 공격 대상 집단이 **자주 방문하는 웹사이트**를 미리 감염시켜 두고, 방문한 사람이 악성코드에 감염되게 한다. 맹수가 물웅덩이 근처에서 먹잇감을 기다리는 데서 이름이 왔다 |\n\n## 악성코드\n\n| 종류 | 설명 |\n|---|---|\n| 웜 (Worm) | 다른 프로그램에 붙지 않고 **스스로 복제**해 네트워크로 퍼진다. 다른 파일(숙주)에 기생해 감염시키는 바이러스와 구분된다 |\n| 트로이 목마 (Trojan Horse) | 정상 프로그램으로 **위장**해 설치된 뒤 숨은 악의적 기능을 실행한다. 스스로 복제하지 않는다 |\n| 백도어 (Back Door) | 정상적인 인증 절차를 거치지 않고 시스템에 들어올 수 있게 몰래 만든 통로(뒷문)이다 |\n| 루트킷 (Rootkit) | 시스템에 침입한 뒤 관리자(root) 권한을 유지하고, 침입 흔적과 악성 프로세스를 **숨기는** 도구 모음이다 |\n| 키로거 (Key Logger) | 키보드 입력을 몰래 기록해 ID·비밀번호·카드 번호를 빼낸다 |\n| 랜섬웨어 (Ransomware) | 파일을 암호화해 쓸 수 없게 만든 뒤 복구 대가(몸값, ransom)를 요구한다 |\n\n## 표적형·지능형 공격\n\n- **APT**(Advanced Persistent Threat, 지능형 지속 위협): 특정 조직을 목표로 정해 오랜 기간 은밀하게 침투·잠복하면서 정보를 빼내는 공격이다. 스피어 피싱으로 첫 발판을 마련하는 경우가 많다.\n- **제로데이 공격**(Zero-Day Attack): 취약점이 알려지지 않았거나 보안 패치가 나오기 **전에** 그 취약점을 악용하는 공격이다.\n- **무작위 대입 공격**(Brute Force Attack): 가능한 모든 비밀번호·키 조합을 하나씩 대입한다. 자주 쓰는 단어 목록만 대입하면 사전 대입 공격(Dictionary Attack)이다. 대응은 로그인 실패 횟수 제한, 길고 복잡한 비밀번호이다.\n\n## 헷갈리는 것 구분\n\n- **스니핑 vs 스푸핑**: 스니핑은 \"엿듣기\"(수동), 스푸핑은 \"속이기\"(위장).\n- **피싱 vs 파밍**: 피싱은 가짜 링크를 누르게 속이고, 파밍은 주소를 정확히 입력해도 DNS·hosts 조작으로 가짜 사이트로 보낸다.\n- **웜 vs 바이러스 vs 트로이 목마**: 웜은 독립 실행·자기 복제, 바이러스는 숙주 파일에 기생, 트로이 목마는 위장하지만 복제하지 않는다.\n\n> 암기 팁: 스미싱은 SMS, 파밍은 DNS, 워터링 홀은 \"자주 가는 사이트\", 제로데이는 \"패치 전\".",
   "keyPoints": [
    "스니핑은 패킷을 몰래 엿보는 수동적 공격, 스푸핑은 IP·ARP·DNS 등을 위조해 다른 대상으로 위장하는 공격이다.",
    "ARP 스푸핑은 공격자의 MAC 주소를 게이트웨이 등 다른 호스트의 IP에 대응시켜 트래픽을 가로챈다.",
    "파밍은 hosts 파일·DNS 조작으로 올바른 주소를 입력해도 가짜 사이트로 보내고, 스미싱은 문자 메시지(SMS)를 이용한 피싱이다.",
    "워터링 홀은 대상 집단이 자주 방문하는 웹사이트를 감염시켜 두는 공격이다.",
    "웜은 스스로 복제해 퍼지고, 트로이 목마는 정상 프로그램으로 위장하지만 복제하지 않으며, 루트킷은 침입 흔적을 숨긴다.",
    "APT는 특정 조직을 노린 장기·지속 공격, 제로데이 공격은 보안 패치가 나오기 전에 취약점을 악용하는 공격이다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Pharming",
     "url": "https://en.wikipedia.org/wiki/Pharming"
    },
    {
     "title": "Wikipedia - ARP spoofing",
     "url": "https://en.wikipedia.org/wiki/ARP_spoofing"
    },
    {
     "title": "Wikipedia - Advanced persistent threat",
     "url": "https://en.wikipedia.org/wiki/Advanced_persistent_threat"
    }
   ]
  },
  {
   "id": "gw4-u03-c03",
   "summary": "사용자가 본인이 맞는지 확인하는 인증의 유형(지식·소유·생체·행위·위치 기반)과 다중 인증, OTP, SSO, 티켓 기반의 커버로스, 인증·인가·계정관리를 뜻하는 AAA를 정리한다. 인증 수단을 유형별로 분류하거나 커버로스 구성 요소를 묻는 문제가 자주 나온다.",
   "body": "## 인증이란\n\n인증(Authentication)은 시스템에 접근하려는 사용자가 **자신이 주장하는 그 사람이 맞는지 확인**하는 절차이다. 서버는 인증을 통과한 사용자에게만 자원 사용을 허락한다.\n\n## 인증 유형\n\n| 유형 | 의미 | 예 |\n|---|---|---|\n| 지식 기반 (Something You Know) | 사용자가 **알고 있는 것** | 비밀번호, PIN, 비밀 질문의 답 |\n| 소유 기반 (Something You Have) | 사용자가 **가지고 있는 것** | OTP 생성기, 스마트카드, 보안카드, 휴대폰 |\n| 생체 기반 (Something You Are) | 사용자의 **신체 특징** | 지문, 홍채, 얼굴, 정맥 |\n| 행위 기반 (Something You Do) | 사용자의 **행동 특징** | 서명, 키보드 입력 패턴 |\n| 위치 기반 (Somewhere You Are) | 사용자의 **접속 위치** | GPS 위치, 접속 IP 주소 |\n\n행위 특징은 교재에 따라 생체 기반(행동 생체 인식)에 포함하기도 한다.\n\n## 다중 인증 (MFA)\n\n다중 인증(Multi-Factor Authentication)은 **서로 다른 유형**의 인증 수단을 두 가지 이상 함께 쓰는 방식이다. 정확히 두 가지면 2단계 인증(2FA)이라고 한다.\n\n- 비밀번호 + OTP → 지식 + 소유 → 다중 인증이다.\n- 비밀번호 + PIN → 둘 다 지식 기반 → **다중 인증이 아니다**. 같은 유형을 여러 개 써도 다중 인증으로 보지 않는다.\n\n## OTP (One-Time Password)\n\nOTP는 **한 번만 쓸 수 있는 비밀번호**이다. 매번 값이 바뀌므로 비밀번호가 유출되거나 도청되어도 다시 쓸 수 없다. OTP 생성기는 소유 기반 인증 수단이다.\n\n| 방식 | 생성 기준 |\n|---|---|\n| 시간 동기화 방식 (TOTP, RFC 6238) | 현재 시각을 기준으로 일정 간격(기본 30초)마다 새 값을 만든다 |\n| 이벤트(카운터) 동기화 방식 (HOTP, RFC 4226) | 버튼을 누르는 등 생성할 때마다 증가하는 카운터 값으로 만든다 |\n\n## SSO (Single Sign-On)\n\nSSO는 **한 번의 로그인으로 여러 시스템을 추가 인증 없이** 이용하게 하는 방식이다. 예를 들어 사내 포털에 한 번 로그인하면 메일·결재·인사 시스템을 다시 로그인하지 않고 쓴다. 사용자 편의가 크고 비밀번호 관리 부담이 줄지만, 그 한 번의 인증 정보가 유출되면 연결된 모든 시스템이 위험해진다.\n\n## 커버로스 (Kerberos)\n\n커버로스는 MIT의 아테나(Athena) 프로젝트에서 만든 네트워크 인증 프로토콜로, 신뢰할 수 있는 제3자인 **KDC**(Key Distribution Center, 키 분배 센터)가 **티켓**을 발급해 인증한다.\n\n- **대칭키(공유 비밀키) 암호**를 사용한다.\n- KDC는 **AS**(Authentication Service, 인증 서비스)와 **TGS**(Ticket Granting Service, 티켓 발급 서비스)로 이루어진다.\n- 절차: 사용자가 AS에서 인증받아 **TGT**(Ticket Granting Ticket)를 받는다 → TGT를 TGS에 제시해 원하는 서버용 **서비스 티켓**을 받는다 → 서비스 티켓으로 서버에 접근한다. TGT가 있는 동안은 비밀번호를 다시 입력하지 않고 여러 서비스 티켓을 받을 수 있다.\n- 각 호스트의 시계가 대략 맞춰져(동기화) 있어야 한다. 타임스탬프로 재전송(replay) 공격을 탐지하기 때문이다.\n\n```fig 커버로스 인증 순서: AS에서 TGT를, TGS에서 서비스 티켓을 받아 서버에 접근한다\n<svg viewBox=\"0 0 400 358\">\n  <rect class=\"f-soft\" x=\"122\" y=\"6\" width=\"188\" height=\"56\"/>\n  <text class=\"t-sm t-b\" x=\"216\" y=\"18\">KDC (키 분배 센터)</text>\n  <rect x=\"8\" y=\"30\" width=\"72\" height=\"28\"/>\n  <text class=\"t-sm\" x=\"44\" y=\"44\">사용자</text>\n  <rect class=\"f-paper\" x=\"134\" y=\"30\" width=\"72\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"170\" y=\"43\">AS</text>\n  <rect class=\"f-paper\" x=\"226\" y=\"30\" width=\"72\" height=\"26\"/>\n  <text class=\"t-sm\" x=\"262\" y=\"43\">TGS</text>\n  <rect x=\"320\" y=\"30\" width=\"72\" height=\"28\"/>\n  <text class=\"t-sm\" x=\"356\" y=\"44\">서버</text>\n  <line class=\"s-pencil dash\" x1=\"44\" y1=\"58\" x2=\"44\" y2=\"310\"/>\n  <line class=\"s-pencil dash\" x1=\"170\" y1=\"62\" x2=\"170\" y2=\"310\"/>\n  <line class=\"s-pencil dash\" x1=\"262\" y1=\"62\" x2=\"262\" y2=\"310\"/>\n  <line class=\"s-pencil dash\" x1=\"356\" y1=\"58\" x2=\"356\" y2=\"310\"/>\n  <rect class=\"f-paper s-none\" x=\"70\" y=\"73\" width=\"74\" height=\"18\"/>\n  <text class=\"t-sm\" x=\"107\" y=\"82\">① 인증 요청</text>\n  <line x1=\"44\" y1=\"96\" x2=\"170\" y2=\"96\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-paper s-none\" x=\"70\" y=\"113\" width=\"74\" height=\"18\"/>\n  <text class=\"t-sm t-b\" x=\"107\" y=\"122\">② TGT 발급</text>\n  <line class=\"s-blue\" x1=\"170\" y1=\"136\" x2=\"44\" y2=\"136\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect class=\"f-paper s-none\" x=\"67\" y=\"157\" width=\"74\" height=\"18\"/>\n  <text class=\"t-sm\" x=\"104\" y=\"166\">③ TGT 제시</text>\n  <line x1=\"44\" y1=\"180\" x2=\"262\" y2=\"180\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-paper s-none\" x=\"55\" y=\"197\" width=\"104\" height=\"18\"/>\n  <text class=\"t-sm t-b\" x=\"107\" y=\"206\">④ 서비스 티켓 발급</text>\n  <line class=\"s-ok\" x1=\"262\" y1=\"220\" x2=\"44\" y2=\"220\" marker-end=\"url(#bb-ar-g)\"/>\n  <text class=\"t-sm\" x=\"107\" y=\"254\">⑤ 서비스 티켓으로 접근</text>\n  <line x1=\"44\" y1=\"268\" x2=\"356\" y2=\"268\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"328\">다른 서버를 쓸 때는 ③부터 다시 한다</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"346\">(TGT가 있는 동안 비밀번호를 다시 입력하지 않는다)</text>\n</svg>\n```\n\n## AAA\n\n| 요소 | 의미 |\n|---|---|\n| Authentication (인증) | 사용자의 신원을 확인한다 |\n| Authorization (인가, 권한 부여) | 인증된 사용자가 무엇을 할 수 있는지 권한을 정한다 |\n| Accounting (계정 관리) | 누가 언제 무엇을 얼마나 사용했는지 기록한다 (감사·과금 자료) |\n\nAAA 기능을 제공하는 대표 프로토콜은 **RADIUS, TACACS+, Diameter**이다.\n\n## 헷갈리는 것 구분\n\n- OTP는 소유 기반이고, PIN은 지식 기반이다.\n- Authentication(누구인가 확인)과 Authorization(무엇을 해도 되는가 결정)은 다르다.\n- 커버로스는 공개키가 아니라 **대칭키** 기반이다.\n\n> 암기 팁: 지식은 Know, 소유는 Have, 생체는 Are. 커버로스는 \"KDC = AS + TGS, TGT로 티켓을 받는다\".",
   "keyPoints": [
    "지식 기반은 비밀번호·PIN, 소유 기반은 OTP·스마트카드, 생체 기반은 지문·홍채, 위치 기반은 GPS·IP 주소이다.",
    "다중 인증은 서로 다른 유형을 2가지 이상 결합해야 하며, 비밀번호+PIN처럼 같은 유형끼리는 다중 인증이 아니다.",
    "OTP는 한 번만 쓰는 비밀번호로, 시간 동기화 방식(TOTP)과 이벤트(카운터) 동기화 방식(HOTP)이 있다.",
    "SSO는 한 번의 로그인으로 여러 시스템을 이용하게 하는 방식이다.",
    "커버로스는 대칭키 기반 티켓 인증 프로토콜로, KDC(AS+TGS)가 TGT와 서비스 티켓을 발급하며 시간 동기화가 필요하다.",
    "AAA는 Authentication(인증)·Authorization(인가)·Accounting(계정 관리)이며, RADIUS·TACACS+·Diameter가 대표 프로토콜이다."
   ],
   "sources": [
    {
     "title": "RFC 4120 The Kerberos Network Authentication Service (V5)",
     "url": "https://www.rfc-editor.org/rfc/rfc4120"
    },
    {
     "title": "RFC 6238 TOTP: Time-Based One-Time Password Algorithm",
     "url": "https://www.rfc-editor.org/rfc/rfc6238"
    },
    {
     "title": "Wikipedia - Multi-factor authentication",
     "url": "https://en.wikipedia.org/wiki/Multi-factor_authentication"
    }
   ]
  },
  {
   "id": "gw4-u03-c04",
   "summary": "주체가 객체에 접근하는 것을 통제하는 요소(식별·인증·인가), 정책(DAC·MAC·RBAC), 보안 모델(벨-라파둘라·비바·클락-윌슨·만리장성)을 정리한다. 모델별 목적(기밀성·무결성)과 No Read Up 같은 규칙을 묻는 문제가 자주 나온다.",
   "body": "## 접근통제란\n\n접근통제(Access Control)는 **주체**(사용자, 프로세스)가 **객체**(파일, 데이터베이스, 프로그램 같은 자원)에 접근하는 것을 정책에 따라 허용하거나 막는 것이다.\n\n## 접근통제 요소\n\n접근은 다음 순서로 통제된다.\n\n| 단계 | 의미 | 예 |\n|---|---|---|\n| 식별 (Identification) | 주체가 자신이 누구인지 밝힌다 | 사용자 ID 입력 |\n| 인증 (Authentication) | 밝힌 신원이 맞는지 확인한다 | 비밀번호, OTP, 지문 확인 |\n| 인가 (Authorization) | 인증된 주체에게 어떤 객체에 어떤 작업을 할 수 있는지 권한을 준다 | 파일 읽기만 허용 |\n\n> 순서: 식별 → 인증 → 인가. \"ID를 대고, 증명하고, 권한을 받는다.\"\n\n## 접근통제 정책\n\n| 구분 | DAC (임의적 접근통제) | MAC (강제적 접근통제) | RBAC (역할 기반 접근통제) |\n|---|---|---|---|\n| 영문 | Discretionary Access Control | Mandatory Access Control | Role-Based Access Control |\n| 판단 기준 | 주체의 **신분(ID)** 이나 소속 그룹 | 주체의 **보안 등급**과 객체의 **보안 레이블** 비교 | 주체의 **역할(직무)** |\n| 권한 결정자 | 객체의 **소유자** | **시스템**(관리자가 정한 규칙) | **중앙 관리자** |\n| 특징 | 유연하다. 권한을 가진 주체가 다른 사람에게 권한을 넘겨줄 수 있다 | 엄격하다. 소유자라도 마음대로 바꿀 수 없다 | 사람이 아닌 역할에 권한을 주므로 인사이동 때 역할만 바꾸면 된다 |\n| 쓰이는 곳 | 일반 운영체제의 파일 권한, 접근통제 목록(ACL) | 군·정부의 기밀 등급 관리 | 직무가 정해진 기업 조직 |\n\nRBAC는 한 사람이 충돌하는 역할을 동시에 갖지 못하게 하는 **직무 분리**를 적용하기 쉽다.\n\n## 접근통제 보안 모델\n\n| 모델 | 목적 | 핵심 규칙 |\n|---|---|---|\n| 벨-라파둘라 (Bell-LaPadula, BLP) | **기밀성** | **No Read Up**: 자기보다 높은 등급의 객체를 읽을 수 없다 (단순 보안 속성) / **No Write Down**: 자기보다 낮은 등급의 객체에 쓸 수 없다 (*-속성) |\n| 비바 (Biba) | **무결성** | **No Read Down**: 자기보다 낮은 무결성 등급의 객체를 읽을 수 없다 / **No Write Up**: 자기보다 높은 무결성 등급의 객체에 쓸 수 없다 |\n| 클락-윌슨 (Clark-Wilson) | **무결성** (상업 환경) | 사용자는 데이터에 직접 접근하지 못하고 **검증된 프로그램(트랜잭션)** 을 통해서만 바꾼다. 잘 구성된 트랜잭션(well-formed transaction)과 **직무 분리**를 강조한다 |\n| 만리장성 (Chinese Wall, 브루어-내시) | **이해 충돌 방지** | 한 회사의 정보에 접근한 사람은 그 **경쟁 회사**의 정보에 접근할 수 없다. 이전 접근 기록에 따라 권한이 동적으로 바뀐다 |\n\n```fig 벨-라파둘라와 비바는 금지하는 읽기·쓰기 방향이 정반대이다\n<svg viewBox=\"0 0 400 316\">\n  <text class=\"t-b\" x=\"100\" y=\"14\">벨-라파둘라 (BLP)</text>\n  <text class=\"t-sm t-pencil\" x=\"100\" y=\"33\">기밀성</text>\n  <rect x=\"6\" y=\"46\" width=\"188\" height=\"62\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"14\" y=\"60\">극비</text>\n  <rect class=\"f-soft\" x=\"6\" y=\"116\" width=\"188\" height=\"62\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"14\" y=\"147\">비밀</text>\n  <rect x=\"6\" y=\"186\" width=\"188\" height=\"62\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"14\" y=\"234\">공개</text>\n  <rect class=\"f-paper\" x=\"82\" y=\"133\" width=\"100\" height=\"28\"/>\n  <text class=\"t-b\" x=\"132\" y=\"147\">주체</text>\n  <line class=\"s-red dash\" x1=\"104\" y1=\"133\" x2=\"104\" y2=\"92\" marker-end=\"url(#bb-ar-r)\"/>\n  <text class=\"t-sm t-b t-red\" x=\"104\" y=\"80\">읽기 금지</text>\n  <line class=\"s-ok\" x1=\"160\" y1=\"133\" x2=\"160\" y2=\"92\" marker-end=\"url(#bb-ar-g)\"/>\n  <text class=\"t-sm t-b t-ok\" x=\"160\" y=\"80\">쓰기 가능</text>\n  <line class=\"s-ok\" x1=\"104\" y1=\"161\" x2=\"104\" y2=\"202\" marker-end=\"url(#bb-ar-g)\"/>\n  <text class=\"t-sm t-b t-ok\" x=\"104\" y=\"214\">읽기 가능</text>\n  <line class=\"s-red dash\" x1=\"160\" y1=\"161\" x2=\"160\" y2=\"202\" marker-end=\"url(#bb-ar-r)\"/>\n  <text class=\"t-sm t-b t-red\" x=\"160\" y=\"214\">쓰기 금지</text>\n  <text class=\"t-b\" x=\"300\" y=\"14\">비바 (Biba)</text>\n  <text class=\"t-sm t-pencil\" x=\"300\" y=\"33\">무결성</text>\n  <rect x=\"206\" y=\"46\" width=\"188\" height=\"62\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"214\" y=\"60\">높은 등급</text>\n  <rect class=\"f-soft\" x=\"206\" y=\"116\" width=\"188\" height=\"62\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"214\" y=\"147\">같은 등급</text>\n  <rect x=\"206\" y=\"186\" width=\"188\" height=\"62\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"214\" y=\"234\">낮은 등급</text>\n  <rect class=\"f-paper\" x=\"282\" y=\"133\" width=\"100\" height=\"28\"/>\n  <text class=\"t-b\" x=\"332\" y=\"147\">주체</text>\n  <line class=\"s-ok\" x1=\"304\" y1=\"133\" x2=\"304\" y2=\"92\" marker-end=\"url(#bb-ar-g)\"/>\n  <text class=\"t-sm t-b t-ok\" x=\"304\" y=\"80\">읽기 가능</text>\n  <line class=\"s-red dash\" x1=\"360\" y1=\"133\" x2=\"360\" y2=\"92\" marker-end=\"url(#bb-ar-r)\"/>\n  <text class=\"t-sm t-b t-red\" x=\"360\" y=\"80\">쓰기 금지</text>\n  <line class=\"s-red dash\" x1=\"304\" y1=\"161\" x2=\"304\" y2=\"202\" marker-end=\"url(#bb-ar-r)\"/>\n  <text class=\"t-sm t-b t-red\" x=\"304\" y=\"214\">읽기 금지</text>\n  <line class=\"s-ok\" x1=\"360\" y1=\"161\" x2=\"360\" y2=\"202\" marker-end=\"url(#bb-ar-g)\"/>\n  <text class=\"t-sm t-b t-ok\" x=\"360\" y=\"214\">쓰기 가능</text>\n  <text class=\"t-sm\" x=\"100\" y=\"264\">위로 못 읽고 아래로 못 쓴다</text>\n  <text class=\"t-sm\" x=\"300\" y=\"264\">아래로 못 읽고 위로 못 쓴다</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"288\">화살표: 주체가 접근하는 객체의 등급 방향</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"305\">가능 = 두 규칙이 금지하지 않는 방향</text>\n</svg>\n```\n\n### 예시\n\n- BLP: '비밀' 등급 사용자는 '극비' 문서를 읽을 수 없고(No Read Up), 자신이 아는 내용을 '공개' 문서에 적을 수도 없다(No Write Down). 기밀이 아래로 새는 것을 막는다.\n- Biba: 신뢰도가 낮은 데이터를 읽어 오염되지 않고(No Read Down), 낮은 등급 사용자가 높은 등급 데이터를 고쳐 놓지 못한다(No Write Up).\n- 만리장성: 회계법인 컨설턴트가 A은행 자료를 보면, 경쟁사인 B은행 자료에는 접근할 수 없다.\n\n## 헷갈리는 것 구분\n\n- BLP와 Biba는 규칙이 **정반대**이다. BLP는 기밀성(위로 못 읽고 아래로 못 씀), Biba는 무결성(아래로 못 읽고 위로 못 씀).\n- 무결성 모델은 **Biba와 클락-윌슨**, 기밀성 모델은 **BLP**이다.\n- DAC는 \"소유자 재량\", MAC는 \"등급·레이블, 시스템이 강제\", RBAC는 \"역할\".\n\n> 암기 팁: \"BLP는 비밀(기밀성), Biba는 바르게(무결성)\". 만리장성은 \"경쟁사 사이에 벽을 친다\".",
   "keyPoints": [
    "접근통제는 식별 → 인증 → 인가 순서로 이루어진다.",
    "DAC는 주체의 신분에 따라 객체 소유자가 권한을 정하고, MAC는 보안 등급과 레이블을 비교해 시스템이 강제하며, RBAC는 역할에 권한을 준다.",
    "벨-라파둘라(BLP)는 기밀성 모델로 No Read Up, No Write Down 규칙을 쓴다.",
    "비바(Biba)는 무결성 모델로 No Read Down, No Write Up 규칙을 쓴다 (BLP와 반대).",
    "클락-윌슨은 상업 환경의 무결성 모델로, 잘 구성된 트랜잭션과 직무 분리를 강조한다.",
    "만리장성(Chinese Wall, 브루어-내시) 모델은 경쟁 관계 회사 간 이해 충돌을 막는다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Bell-LaPadula model",
     "url": "https://en.wikipedia.org/wiki/Bell%E2%80%93LaPadula_model"
    },
    {
     "title": "Wikipedia - Biba Model",
     "url": "https://en.wikipedia.org/wiki/Biba_Model"
    },
    {
     "title": "Wikipedia - Role-based access control",
     "url": "https://en.wikipedia.org/wiki/Role-based_access_control"
    }
   ]
  },
  {
   "id": "gw4-u03-c05",
   "summary": "보안 대책을 관리적·물리적·기술적 측면으로 나누어 설계하는 보안 아키텍처와, 정보보호 관리체계의 기준이 되는 보안 프레임워크(국제 표준 ISO/IEC 27001, 국내 인증 ISMS-P)를 정리한다. 대책의 분류와 각 프레임워크의 성격을 묻는 문제가 나온다.",
   "body": "## 보안 아키텍처\n\n보안 아키텍처(Security Architecture)는 정보시스템의 기밀성·무결성·가용성을 지키기 위해 필요한 보안 요소와 그 관계를 체계적으로 설계한 **보안 구조(틀)** 이다. 보안 대책 하나만으로는 빈틈이 생기므로, 대책을 관리적·물리적·기술적 측면으로 나누어 함께 적용한다.\n\n| 구분 | 의미 | 예 |\n|---|---|---|\n| 관리적 보안 | 정책·절차·조직·사람을 관리하는 대책 | 보안 정책 수립, 임직원 보안 교육, 위험 관리, 보안 감사 |\n| 물리적 보안 | 시설과 장비를 물리적 접근·재해로부터 보호하는 대책 | 출입 통제, CCTV, 잠금장치, 전산실 항온항습 |\n| 기술적 보안 | 시스템과 네트워크에 기술로 적용하는 대책 | 방화벽, 침입탐지시스템, 암호화, 접근통제, 인증 |\n\n## 보안 프레임워크\n\n보안 프레임워크는 조직이 정보보안을 **체계적으로 관리**하기 위해 따르는 표준·기준의 틀이다. 정보보호 정책을 세우고, 위험을 평가하고, 대책을 실행하고, 점검·개선하는 관리 과정을 정보보호 관리체계(ISMS, Information Security Management System)라고 한다. 대표적인 것이 국제 표준 ISO/IEC 27001과 국내 인증 ISMS-P이다.\n\n### ISO/IEC 27001\n\n- ISO와 IEC가 공동으로 정한 **정보보호 관리체계(ISMS) 국제 표준**이다. 영국 표준 BS 7799-2를 바탕으로 2005년에 제정되었고 2013년, 2022년에 개정되었다.\n- ISMS를 수립·구현·유지하고 지속적으로 개선하기 위한 **요구사항**과 위험 평가·처리 방법을 정한다.\n- 독립된 인증기관의 심사를 거쳐 **인증**을 받을 수 있다. 통제 항목의 구체적 지침은 ISO/IEC 27002가 제공하며, 27002는 인증 기준이 아니다.\n- 2022년판 부속서 A의 통제 항목은 93개이며 조직·사람·물리·기술 4개 주제로 묶인다 (2013년판은 114개).\n\n### ISMS-P (정보보호 및 개인정보보호 관리체계 인증)\n\n- 정보보호 관리체계 인증(ISMS)과 개인정보보호 관리체계 인증(PIMS)을 하나로 합친 **국내 통합 인증 제도**로, 2018년 11월부터 시행되었다.\n- 정책기관은 과학기술정보통신부와 개인정보보호위원회이고, 인증기관은 한국인터넷진흥원(KISA)과 금융보안원이다.\n\n| 인증기준 분야 | 항목 수 (2023년 개정 기준) | 적용 |\n|---|---|---|\n| 1. 관리체계 수립 및 운영 | 16개 | ISMS, ISMS-P 공통 |\n| 2. 보호대책 요구사항 | 64개 | ISMS, ISMS-P 공통 |\n| 3. 개인정보 처리 단계별 요구사항 | 21개 | **ISMS-P에만** 적용 |\n\nISMS는 1·2 분야(80개)로, ISMS-P는 1·2·3 분야(101개)로 심사한다. 2023년 개정 전 자료에는 ISMS-P가 102개로 나온다.\n\n## 헷갈리는 것 구분\n\n- 방화벽·암호화는 **기술적**, 출입 통제·CCTV는 **물리적**, 정책·교육은 **관리적** 보안이다.\n- ISO/IEC **27001**은 인증 기준이 되는 요구사항 표준이고, ISO/IEC **27002**는 통제 항목 실천 지침이다.\n- ISMS와 ISMS-P의 차이는 **개인정보 처리 단계별 요구사항**의 포함 여부이다.\n\n> 암기 팁: 보안 대책은 \"관·물·기(관리적·물리적·기술적)\". ISMS-P = ISMS + 개인정보(P, Privacy).",
   "keyPoints": [
    "보안 대책은 관리적(정책·교육), 물리적(출입 통제·CCTV), 기술적(방화벽·암호화) 보안으로 나뉜다.",
    "ISO/IEC 27001은 정보보호 관리체계(ISMS)의 요구사항을 정한 국제 표준으로, 인증을 받을 수 있다.",
    "ISO/IEC 27002는 통제 항목의 실천 지침이며 인증 기준이 아니다.",
    "ISMS-P는 ISMS와 개인정보보호 관리체계(PIMS)를 통합한 국내 인증으로 2018년 11월 시행되었다.",
    "ISMS-P 인증기준은 관리체계 수립 및 운영, 보호대책 요구사항, 개인정보 처리 단계별 요구사항 3개 분야이며, 마지막 분야는 ISMS-P에만 적용된다."
   ],
   "sources": [
    {
     "title": "개인정보보호위원회 - ISMS-P 인증제도 안내",
     "url": "https://pipc.go.kr/np/default/page.do?mCode=D040020000"
    },
    {
     "title": "Wikipedia - ISO/IEC 27001",
     "url": "https://en.wikipedia.org/wiki/ISO/IEC_27001"
    }
   ]
  },
  {
   "id": "gw4-u03-c06",
   "summary": "침해 사고 추적에 쓰는 리눅스 로그 파일(utmp·wtmp·btmp·lastlog·secure·messages)과 확인 명령, syslog의 facility·심각도 체계, Windows 이벤트 로그(응용 프로그램·보안·시스템)를 정리한다. 로그 파일과 기록 내용을 짝짓는 문제가 자주 나온다.",
   "body": "## 로그란\n\n로그(Log)는 시스템과 프로그램에서 일어난 사건(이벤트)을 시간 순서로 남긴 기록이다. 침해 사고가 나면 누가 언제 접속했고 무엇을 했는지 로그로 추적하므로, 로그 분석은 사고 대응과 보안 감사의 기본이다.\n\n## 리눅스(유닉스) 주요 로그 파일\n\n| 로그 | 기본 위치 | 기록 내용 | 확인 명령 |\n|---|---|---|---|\n| utmp | /var/run/utmp | **현재 로그인해 있는** 사용자 정보 | `who`, `w` |\n| wtmp | /var/log/wtmp | 사용자의 **로그인·로그아웃 이력** 전체 | `last` |\n| btmp | /var/log/btmp | **로그인 실패** 기록 | `lastb` |\n| lastlog | /var/log/lastlog | 사용자별 **마지막 로그인** 시간과 접속 포트 | `lastlog` |\n| secure | /var/log/secure | 보안·**인증** 관련 메시지와 오류 | 텍스트 파일 |\n| messages | /var/log/messages | 시스템 전반의 일반 메시지 (secure 등에 따로 남는 것 제외) | 텍스트 파일 |\n\n- utmp·wtmp·btmp·lastlog는 구조체 형식의 바이너리 파일이라 전용 명령으로 본다.\n- secure와 messages라는 파일 이름은 레드햇(RHEL) 계열 리눅스 기준이다.\n- 무작위 대입 공격이 의심되면 btmp(`lastb`)와 secure에서 로그인 실패가 몰린 계정·IP를 확인한다.\n\n## syslog\n\nsyslog는 유닉스·리눅스의 표준 로그 체계이다. 커널과 각종 데몬이 보낸 메시지를 로그 데몬(rsyslogd 등)이 받아 설정에 따라 파일에 나눠 저장한다. 레드햇 계열에서는 systemd-journald가 메시지를 모아 rsyslog로 넘기며, 설정 파일은 `/etc/rsyslog.conf`(예전에는 `/etc/syslog.conf`)이다.\n\n설정 한 줄은 `facility.priority  저장 위치` 형식이다.\n\n```\nauthpriv.*                                    /var/log/secure\n*.info;mail.none;authpriv.none;cron.none      /var/log/messages\n```\n\n- **facility**: 메시지를 보낸 곳의 종류이다. 예: kern(커널), mail, authpriv(인증), cron, daemon, local0~local7(사용자 정의).\n- **priority(심각도)**: 8단계이며 숫자가 작을수록 심각하다. 설정에 `info`라고 쓰면 info와 그보다 심각한 메시지를 모두 기록한다.\n\n| 번호 | 심각도 | 의미 |\n|---|---|---|\n| 0 | emerg | 시스템을 쓸 수 없음 |\n| 1 | alert | 즉시 조치 필요 |\n| 2 | crit | 치명적 상황 |\n| 3 | err | 오류 |\n| 4 | warning | 경고 |\n| 5 | notice | 정상이지만 중요한 상황 |\n| 6 | info | 정보 |\n| 7 | debug | 디버깅용 |\n\n## Windows 이벤트 로그\n\nWindows는 이벤트 로그를 **이벤트 뷰어**(Event Viewer)로 확인한다. 기본 로그는 다음 세 가지이다.\n\n| 로그 | 기록 내용 |\n|---|---|\n| 응용 프로그램 (Application) | 응용 프로그램이 남긴 이벤트 (예: DB 프로그램의 파일 오류) |\n| 보안 (Security) | **로그온 성공·실패**, 파일 생성·열기·삭제 같은 자원 사용 감사 이벤트. 관리자가 감사(auditing)를 설정해야 기록된다 |\n| 시스템 (System) | 시스템 구성 요소가 남긴 이벤트 (예: 부팅 때 드라이버 로드 실패) |\n\n## 헷갈리는 것 구분\n\n- **utmp**는 \"지금 접속 중\", **wtmp**는 \"접속 이력\", **btmp**는 \"실패(bad)\", **lastlog**는 \"사용자별 마지막 접속\".\n- `last`는 wtmp를, `lastb`는 btmp를 읽는다.\n- Windows에서 로그온 실패를 찾으려면 **보안(Security)** 로그를 본다.\n\n> 암기 팁: u(now, 지금) - w(whole, 전체 이력) - b(bad, 실패). syslog 심각도는 \"emerg가 0번, debug가 7번\".",
   "keyPoints": [
    "utmp는 현재 로그인한 사용자(who, w), wtmp는 로그인·로그아웃 이력(last)을 기록한다.",
    "btmp는 로그인 실패 기록(lastb), lastlog는 사용자별 마지막 로그인 정보(lastlog)를 기록한다.",
    "레드햇 계열에서 /var/log/secure는 인증·보안 관련 메시지, /var/log/messages는 일반 시스템 메시지를 담는다.",
    "syslog 설정은 facility.priority 형식이며, 심각도는 emerg(0)부터 debug(7)까지 8단계이다.",
    "Windows 이벤트 로그의 기본 로그는 응용 프로그램, 보안, 시스템이며 로그온 성공·실패는 보안 로그에 남는다."
   ],
   "sources": [
    {
     "title": "man7.org - utmp(5) / last(1) util-linux (lastb 포함)",
     "url": "https://man7.org/linux/man-pages/man1/last.1%40%40util-linux.html"
    },
    {
     "title": "RFC 5424 The Syslog Protocol (심각도 표)",
     "url": "https://www.rfc-editor.org/rfc/rfc5424"
    },
    {
     "title": "Microsoft Learn - Eventlog Key (Application, Security, System)",
     "url": "https://learn.microsoft.com/en-us/windows/win32/eventlog/eventlog-key"
    }
   ]
  },
  {
   "id": "gw4-u03-c07",
   "summary": "방화벽, 침입 탐지 시스템(IDS: 오용 탐지·이상 탐지), 침입 방지 시스템(IPS), 웹 방화벽(WAF), VPN, NAC, ESM, SIEM, DLP의 기능을 서로 구별한다. 기능 설명을 주고 해당 솔루션을 고르는 문제가 매회 나온다.",
   "body": "## 방화벽 (Firewall)\n\n방화벽은 내부망과 외부망 사이에서 미리 정한 규칙(정책)에 따라 트래픽을 **허용하거나 차단**하는 시스템이다.\n\n| 방식 | 검사 내용 |\n|---|---|\n| 패킷 필터링 (Packet Filtering) | 패킷의 출발지·목적지 IP 주소, 포트, 프로토콜을 접근 목록과 비교한다 |\n| 상태 검사 (Stateful Inspection) | 패킷 하나하나가 아니라 연결(세션)의 상태를 추적해 판단한다 |\n| 애플리케이션 게이트웨이 (프록시) | HTTP·FTP·DNS 같은 응용 계층 프로토콜의 내용까지 이해하고 검사한다 |\n\n방화벽은 허용된 서비스(예: 웹 서비스 포트)로 들어오는 공격까지 가려내기는 어려워 IDS·IPS·WAF를 함께 쓴다.\n\n## IDS (침입 탐지 시스템)\n\nIDS(Intrusion Detection System)는 침입 시도를 **탐지해 관리자에게 알리는** 시스템이다. 탐지가 목적이며 공격을 직접 막는 것은 기본 역할이 아니다.\n\n| 구분 | 오용 탐지 (Misuse Detection) | 이상 탐지 (Anomaly Detection) |\n|---|---|---|\n| 다른 이름 | 시그니처 기반, 지식 기반 | 행위 기반, 통계 기반 |\n| 원리 | **알려진 공격 패턴(시그니처)** 과 일치하면 탐지 | 미리 파악한 **정상 행위**에서 벗어나면 탐지 |\n| 장점 | 알려진 공격은 정확히 잡아 오탐이 적다 | 새로운(알려지지 않은) 공격도 탐지할 수 있다 |\n| 단점 | **새로운 공격**은 패턴이 없어 탐지하지 못한다 | 정상 행위를 공격으로 잘못 판단하는 **오탐**(False Positive)이 많다 |\n\n설치 위치에 따라 네트워크 구간의 트래픽을 감시하는 **NIDS**와, 개별 호스트에 설치해 그 호스트의 활동과 시스템 파일 변경을 감시하는 **HIDS**로 나눈다.\n\n## IPS (침입 방지 시스템)\n\nIPS(Intrusion Prevention System)는 네트워크 경로 안(인라인)에 놓여 침입을 탐지하고 **실시간으로 차단**한다. 악성 패킷을 버리거나 연결을 끊는다. IDS가 \"탐지·경보\"라면 IPS는 \"탐지·차단\"이다.\n\n```fig IPS는 트래픽 경로 안(인라인)에 놓여 직접 차단하고, IDS는 트래픽을 감시해 관리자에게 알린다\n<svg viewBox=\"0 0 400 228\">\n  <text class=\"t-l t-b\" x=\"10\" y=\"14\">IPS: 경로 안(인라인)에서 탐지·차단</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"32\" width=\"70\" height=\"32\"/><text x=\"45\" y=\"48\">외부망</text>\n  <line x1=\"80\" y1=\"48\" x2=\"164\" y2=\"48\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-blue\" x=\"165\" y=\"32\" width=\"70\" height=\"32\"/><text class=\"t-b\" x=\"200\" y=\"48\">IPS</text>\n  <line x1=\"235\" y1=\"48\" x2=\"319\" y2=\"48\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-soft\" x=\"320\" y=\"32\" width=\"70\" height=\"32\"/><text x=\"355\" y=\"48\">내부망</text>\n  <text class=\"t-sm t-red\" x=\"200\" y=\"82\">× 악성 패킷 차단</text>\n  <text class=\"t-l t-b\" x=\"10\" y=\"112\">IDS: 탐지해 관리자에게 경보</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"128\" width=\"70\" height=\"32\"/><text x=\"45\" y=\"144\">외부망</text>\n  <line x1=\"80\" y1=\"144\" x2=\"319\" y2=\"144\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-soft\" x=\"320\" y=\"128\" width=\"70\" height=\"32\"/><text x=\"355\" y=\"144\">내부망</text>\n  <circle class=\"f-ink\" cx=\"200\" cy=\"144\" r=\"2.5\"/>\n  <line class=\"dash\" x1=\"200\" y1=\"146\" x2=\"200\" y2=\"184\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"208\" y=\"166\">감시</text>\n  <rect class=\"f-blue\" x=\"165\" y=\"184\" width=\"70\" height=\"32\"/><text class=\"t-b\" x=\"200\" y=\"200\">IDS</text>\n  <line x1=\"235\" y1=\"200\" x2=\"319\" y2=\"200\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm\" x=\"277\" y=\"189\">경보</text>\n  <rect class=\"f-soft\" x=\"320\" y=\"184\" width=\"70\" height=\"32\"/><text x=\"355\" y=\"200\">관리자</text>\n</svg>\n```\n\n## 그 밖의 보안 솔루션\n\n| 솔루션 | 기능 |\n|---|---|\n| WAF (Web Application Firewall, 웹 방화벽) | 웹 서버 앞에서 **HTTP 트래픽**을 검사해 SQL 삽입, XSS, 파일 삽입 같은 웹 공격을 막는다 |\n| VPN (Virtual Private Network, 가상 사설망) | 인터넷 같은 공중망 위에 **암호화된 터널**을 만들어 사설망처럼 안전하게 통신한다. IPSec(네트워크 계층), SSL/TLS VPN, L2TP, PPTP 등을 쓴다 |\n| NAC (Network Access Control, 네트워크 접근 제어) | 네트워크에 접속하려는 단말이 보안 정책(백신 설치·업데이트, 패치 등)을 지키는지 **접속 전에 검사**하고, 지키지 않은 단말은 격리하거나 접속을 막는다. 사용자·기기 인증도 한다 |\n| ESM (Enterprise Security Management, 통합 보안 관리) | 방화벽, IDS, IPS, VPN 등 서로 다른 **보안 장비의 로그와 이벤트를 한곳에 모아** 통합 관리하고 연관 분석한다 |\n| SIEM (Security Information and Event Management) | 보안 장비뿐 아니라 서버, 네트워크 장비, DB, 애플리케이션의 로그까지 수집해 **상관 분석과 실시간 경보**를 하고, 장기 보관된 데이터로 사고 조사(포렌식)와 규정 준수 보고를 지원한다 |\n| DLP (Data Loss Prevention, 데이터 유출 방지) | 중요 데이터가 허가 없이 **외부로 나가는 것**을 탐지·차단한다. 사용 중, 전송 중, 저장된 데이터를 모두 감시한다 |\n\n## 헷갈리는 것 구분\n\n- **IDS vs IPS**: IDS는 탐지·경보, IPS는 인라인에서 탐지·차단.\n- **방화벽 vs WAF**: 일반 방화벽은 IP·포트 중심, WAF는 웹(HTTP) 요청 내용을 보고 웹 공격을 막는다.\n- **NAC vs DLP**: NAC는 \"들어오는 단말 검사\", DLP는 \"나가는 데이터 차단\".\n- **오용 탐지 vs 이상 탐지**: 오용은 \"알려진 패턴\", 이상은 \"정상에서 벗어남\".\n\n> 암기 팁: 방화벽은 문지기, IDS는 경보기, IPS는 경비원, ESM·SIEM은 관제실, DLP는 출구 검색대.",
   "keyPoints": [
    "방화벽은 규칙에 따라 트래픽을 허용·차단하며, 패킷 필터링은 IP 주소·포트·프로토콜을 검사한다.",
    "IDS의 오용 탐지는 알려진 공격 패턴(시그니처)과 비교해 새로운 공격을 못 잡고, 이상 탐지는 정상 행위에서 벗어난 것을 잡아 새로운 공격도 탐지하지만 오탐이 많다.",
    "IPS는 인라인에 위치해 침입을 실시간으로 차단하고, WAF는 HTTP 트래픽을 검사해 SQL 삽입·XSS 같은 웹 공격을 막는다.",
    "VPN은 공중망 위에 암호화 터널을 만들고, NAC는 접속하려는 단말의 보안 정책 준수 여부를 검사해 격리·차단한다.",
    "ESM은 여러 보안 장비의 로그를 통합 관리하고, SIEM은 서버·네트워크·애플리케이션 로그까지 수집해 상관 분석과 실시간 경보를 한다.",
    "DLP는 중요 데이터가 허가 없이 외부로 유출되는 것을 탐지·차단한다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Intrusion detection system",
     "url": "https://en.wikipedia.org/wiki/Intrusion_detection_system"
    },
    {
     "title": "Wikipedia - Security information and event management",
     "url": "https://en.wikipedia.org/wiki/Security_information_and_event_management"
    },
    {
     "title": "Wikipedia - Network access control",
     "url": "https://en.wikipedia.org/wiki/Network_access_control"
    }
   ]
  },
  {
   "id": "gw4-u03-c08",
   "summary": "정보시스템의 취약점을 찾아 위험을 평가하고 보호대책을 세우는 취약점 분석·평가의 흐름과, 대표 도구인 nmap(포트 스캔), Nessus·SATAN(취약점 점검), Tripwire(파일 무결성 검사), tcp wrapper(호스트 기반 접근통제)를 정리한다. 도구의 용도를 구별하는 문제가 자주 나온다.",
   "body": "## 취약점 분석·평가란\n\n취약점 분석·평가는 정보시스템에 있는 보안상 약점(취약점)을 찾아내고(**분석**), 그 약점이 얼마나 위험한지 판단해(**평가**) 보호대책을 세우는 활동이다. 「정보통신기반보호법」에 따라 주요정보통신기반시설을 관리하는 기관은 취약점 분석·평가를 실시해야 한다.\n\n### 수행 흐름\n\n주요정보통신기반시설의 취약점 분석·평가는 대체로 다음 흐름으로 진행된다. 교재에 따라 단계 이름과 구분은 조금씩 다르다.\n\n1. **전담반 구성과 계획 수립**: 수행 조직(자체 전담반 또는 외부 전문기관)을 정하고 일정·범위를 계획한다.\n2. **대상 선별**: 분석·평가할 정보시스템 자산(서버, 네트워크 장비, DB, 웹 등)을 정한다.\n3. **취약점 분석**: 대상의 위협 요인과 취약점을 기술적·관리적·물리적 측면에서 찾아낸다.\n4. **위험 평가**: 찾아낸 취약점의 위험 수준을 평가해 조치 우선순위를 정한다.\n5. **보호대책 수립**: 평가 결과를 바탕으로 보호대책을 세운다.\n\n한국인터넷진흥원(KISA)은 기반시설 보호를 \"취약점 분석·평가 → 보호대책 수립·시행 → 보호대책 이행점검 → 후속조치\"의 순환 관리체계로 운영한다고 안내한다.\n\n## 취약점 분석 도구\n\n| 도구 | 기능 |\n|---|---|\n| nmap | 1997년 고든 라이언(Fyodor)이 공개한 무료 **네트워크 스캐너**이다. 호스트 탐색, **포트 스캔**(열린 포트 확인), 서비스 버전 탐지, 운영체제 탐지를 한다 |\n| Nessus | 1998년 시작되어 현재 Tenable사가 개발하는 **취약점 스캐너**이다. 플러그인 방식으로 시스템의 알려진 취약점을 점검한다. 2005년 비공개 라이선스로 바뀌자 공개 버전에서 OpenVAS가 갈라져 나왔다 |\n| SATAN | Security Administrator Tool for Analyzing Networks. 1995년 댄 파머와 비체 베네마가 공개했다. 네트워크로 연결된 호스트의 **알려진 취약점을 원격으로 점검**하며 웹 브라우저로 조작한다. 지금은 개발이 중단되었고 nmap, Nessus 등이 그 역할을 대신한다 |\n| Tripwire | 1992년 퍼듀 대학의 유진 스패퍼드와 진 킴이 만든 **파일 무결성 검사** 도구이다. 파일의 속성과 해시값으로 기준 데이터베이스를 만든 뒤, 주기적으로 현재 상태와 비교해 추가·변경된 파일을 보고한다. 침입자가 시스템 파일을 바꾸거나 백도어를 심은 흔적을 찾는 데 쓴다 |\n| tcp wrapper | 비체 베네마가 만든 **호스트 기반 접근통제** 도구이다. inetd 등으로 실행되는 서비스에 접속하는 클라이언트의 IP 주소·호스트명을 검사해 접속을 허용하거나 거부하고, 접속 기록을 남긴다 |\n\n### tcp wrapper의 접근 규칙\n\n규칙은 `데몬 목록 : 클라이언트 목록` 형식이며, 다음 순서로 판단하고 처음 일치한 곳에서 멈춘다.\n\n1. `/etc/hosts.allow`에 일치하는 항목이 있으면 **허용**한다.\n2. 없으면 `/etc/hosts.deny`에 일치하는 항목이 있을 때 **거부**한다.\n3. 두 파일 모두 일치하지 않으면 **허용**한다.\n\n```\n# /etc/hosts.allow\nsshd : 192.168.1.\n\n# /etc/hosts.deny\nALL : ALL\n```\n\n위 설정이면 192.168.1.로 시작하는 주소에서 sshd로 접속하는 것만 허용되고, 나머지 접속은 hosts.deny의 `ALL : ALL`에 걸려 거부된다.\n\n## 헷갈리는 것 구분\n\n- **nmap**은 열린 포트를 찾는 스캐너, **Nessus·SATAN**은 알려진 취약점을 점검하는 스캐너이다.\n- **Tripwire**는 공격을 막는 도구가 아니라 파일이 **바뀌었는지** 확인하는 무결성 검사 도구이다.\n- **tcp wrapper**는 hosts.allow를 먼저 보고, 그다음 hosts.deny를 본다.\n\n> 암기 팁: nmap = 포트, Nessus·SATAN = 취약점 점검, Tripwire = 무결성(해시 비교), tcp wrapper = 접속 허용·거부.",
   "keyPoints": [
    "취약점 분석·평가는 계획 수립 → 대상 선별 → 취약점 분석 → 위험 평가 → 보호대책 수립의 흐름으로 진행된다.",
    "nmap은 호스트 탐색, 포트 스캔, 서비스 버전·운영체제 탐지를 하는 네트워크 스캐너이다.",
    "Nessus와 SATAN은 네트워크로 연결된 시스템의 알려진 취약점을 점검하는 스캐너이다.",
    "Tripwire는 파일 속성·해시값의 기준 데이터베이스와 현재 상태를 비교해 파일 변경을 찾아내는 무결성 검사 도구이다.",
    "tcp wrapper는 /etc/hosts.allow를 먼저, /etc/hosts.deny를 다음에 검사하고, 둘 다 일치하지 않으면 접속을 허용한다."
   ],
   "sources": [
    {
     "title": "KISA - 주요정보통신기반시설 보호 제도 안내",
     "url": "https://www.kisa.or.kr/1051204"
    },
    {
     "title": "Wikipedia - Open Source Tripwire",
     "url": "https://en.wikipedia.org/wiki/Open_Source_Tripwire"
    },
    {
     "title": "hosts_access(5) man page (tcp wrapper 접근 규칙)",
     "url": "https://linux.die.net/man/5/hosts_access"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "gw4-u02-c05-q1",
   "conceptId": "gw4-u02-c05",
   "type": "mc",
   "stem": "소프트웨어 개발보안 가이드의 구현 단계 보안약점 중 '코드오류' 유형에 속하지 않는 것은?",
   "choices": [
    "널 포인터(Null Pointer) 역참조",
    "초기화되지 않은 변수 사용",
    "제거되지 않고 남은 디버그 코드",
    "부적절한 자원 해제"
   ],
   "answer": 2,
   "explanation": "제거되지 않고 남은 디버그 코드는 캡슐화 유형에 속한다. 널 포인터 역참조, 초기화되지 않은 변수 사용, 부적절한 자원 해제는 모두 코드오류 유형이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c05-q2",
   "conceptId": "gw4-u02-c05",
   "type": "mc",
   "stem": "다음 Java 코드에 대한 설명으로 옳은 것은?",
   "code": "public class Member {\n    private String[] roles = {\"USER\"};\n\n    public String[] getRoles() {\n        return roles;\n    }\n}",
   "choices": [
    "private 배열의 참조가 그대로 반환되어 외부에서 배열 값을 바꿀 수 있으므로, 배열의 복사본을 반환해야 한다",
    "private 배열은 외부에서 접근할 수 없으므로 보안약점이 없다",
    "API 오용 유형의 보안약점이며, 메서드를 static으로 바꾸면 해결된다",
    "널 포인터 역참조 보안약점이므로, 반환 전에 null 검사만 추가하면 된다"
   ],
   "answer": 0,
   "explanation": "Public 메서드로부터 반환된 Private 배열(캡슐화 유형)이다. 배열의 주소가 외부로 넘어가므로 호출한 쪽에서 roles[0]을 바꾸면 객체 내부 값도 바뀐다. 대응은 복사본(clone 등)을 반환하는 것이며, null 검사나 static 선언으로는 해결되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c05-q3",
   "conceptId": "gw4-u02-c05",
   "type": "mc",
   "stem": "웹 서버가 접속한 클라이언트의 IP 주소를 역조회해 얻은 도메인명이 'admin.example.com'이면 관리자 기능을 허용하도록 구현되어 있다. 이 보안약점의 유형과 대응으로 옳은 것은?",
   "choices": [
    "캡슐화 - 도메인명을 private 변수에 저장한다",
    "에러처리 - DNS 조회 실패 시 오류 메시지를 숨긴다",
    "코드오류 - 도메인명 변수를 선언할 때 초기화한다",
    "API 오용 - 보안결정에 도메인명 대신 IP 주소를 비교한다"
   ],
   "answer": 3,
   "explanation": "DNS lookup에 의존한 보안결정으로, API 오용 유형이다. 공격자가 DNS 정보를 변조(캐시 오염 등)하면 검사를 우회할 수 있으므로 보안결정에는 도메인명을 쓰지 않고 IP 주소로 비교한다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c05-q4",
   "conceptId": "gw4-u02-c05",
   "type": "mc",
   "stem": "try 블록 안에서 파일을 열고 같은 try 블록의 마지막 줄에서 close()를 호출한다. 파일을 읽는 도중 예외가 발생하면 close()가 실행되지 않는다. 이 보안약점과 올바른 대응을 짝지은 것은?",
   "choices": [
    "해제된 자원 사용 - 파일을 닫은 뒤 다시 연다",
    "부적절한 자원 해제 - finally 블록에서 자원을 해제한다",
    "초기화되지 않은 변수 사용 - 파일 변수를 null로 초기화한다",
    "오류상황 대응 부재 - catch 블록에서 오류 메시지를 출력한다"
   ],
   "answer": 1,
   "explanation": "사용한 자원이 반환되지 않아 자원이 고갈될 수 있는 부적절한 자원 해제(코드오류)이다. 예외 발생 여부와 관계없이 항상 실행되는 finally 블록에서 자원을 해제해야 한다. 오류 메시지를 출력하는 것만으로는 자원이 반환되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c05-q5",
   "conceptId": "gw4-u02-c05",
   "type": "mc",
   "stem": "C 프로그램에서 입력 길이를 검사하지 않아 버퍼 오버플로를 일으킬 수 있는 gets() 함수를 사용한 경우, 소프트웨어 개발보안 가이드의 어느 유형 보안약점에 해당하는가?",
   "choices": [
    "캡슐화",
    "코드오류",
    "API 오용",
    "시간 및 상태"
   ],
   "answer": 2,
   "explanation": "보안상 취약하다고 알려진 함수를 쓰는 것은 API 오용 유형의 '취약한 API 사용'이다. 길이를 제한하는 fgets() 같은 안전한 대체 함수를 써야 한다. 시간 및 상태는 경쟁조건이나 종료되지 않는 반복문을 다루는 유형이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c06-q1",
   "conceptId": "gw4-u02-c06",
   "type": "mc",
   "stem": "AES(Advanced Encryption Standard)의 블록 크기와 지원하는 키 길이를 바르게 짝지은 것은?",
   "choices": [
    "블록 64비트, 키 56비트",
    "블록 128비트, 키 128·192·256비트",
    "블록 64비트, 키 128비트",
    "블록 128비트, 키 128비트만 지원"
   ],
   "answer": 1,
   "explanation": "AES는 128비트 블록을 128·192·256비트 키로 암호화하며 라운드 수는 각각 10·12·14이다. 블록 64비트·키 56비트는 DES, 블록 64비트·키 128비트는 IDEA의 특징이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c06-q2",
   "conceptId": "gw4-u02-c06",
   "type": "mc",
   "stem": "10명의 사용자가 대칭키 암호로 서로 1:1 비밀 통신을 하려고 한다. 필요한 비밀키의 최소 개수는?",
   "choices": [
    "10개",
    "20개",
    "45개",
    "90개"
   ],
   "answer": 2,
   "explanation": "대칭키 방식은 두 사람마다 키가 하나씩 필요하므로 n(n-1)/2 = 10×9/2 = 45개이다. 20개는 공개키 방식(2n)의 키 개수이고, 90개는 2로 나누지 않은 값이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c06-q3",
   "conceptId": "gw4-u02-c06",
   "type": "mc",
   "stem": "다음 블록 암호 알고리즘 중 블록 크기가 64비트인 것은?",
   "choices": [
    "AES",
    "SEED",
    "ARIA",
    "IDEA"
   ],
   "answer": 3,
   "explanation": "IDEA는 64비트 블록과 128비트 키를 사용한다. AES, SEED, ARIA는 모두 128비트 블록 암호이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c06-q4",
   "conceptId": "gw4-u02-c06",
   "type": "mc",
   "stem": "대칭키(개인키) 암호 방식에 대한 설명으로 옳은 것은?",
   "choices": [
    "알고리즘이 단순하고 속도가 빨라 대용량 데이터 암호화에 적합하다",
    "암호화 키와 복호화 키가 서로 다르다",
    "필요한 키의 개수는 사용자 수의 2배이다",
    "통신 전에 키를 미리 나눠 가질 필요가 없어 키 분배 문제가 없다"
   ],
   "answer": 0,
   "explanation": "대칭키 암호는 같은 키로 암·복호화하며 빠르기 때문에 대용량 데이터 암호화에 쓰인다. 키가 서로 다르고 2n개가 필요한 것은 공개키 방식의 특징이며, 대칭키는 키를 미리 안전하게 나눠 가져야 하는 키 분배 문제가 있다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c06-q5",
   "conceptId": "gw4-u02-c06",
   "type": "mc",
   "stem": "대칭키 암호 알고리즘에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "SEED는 한국인터넷진흥원(KISA) 등이 국내에서 개발한 128비트 블록 암호이다",
    "ARIA는 128비트 블록을 사용하며 128·192·256비트 키를 지원한다",
    "RC4는 128비트 블록 단위로 암호화하는 블록 암호이다",
    "3DES는 DES를 세 번 적용해 DES의 짧은 키 길이 문제를 보완한 방식이다"
   ],
   "answer": 2,
   "explanation": "RC4는 바이트 단위로 키스트림을 만들어 평문과 XOR하는 스트림 암호이다. SEED와 ARIA는 128비트 블록의 국산 블록 암호이고, 3DES는 DES를 암호화-복호화-암호화 순으로 세 번 적용한다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c06-q6",
   "conceptId": "gw4-u02-c06",
   "type": "short",
   "stem": "DES는 64비트 키를 입력받지만 그중 8비트는 패리티 검사용이다. DES 알고리즘이 실제로 사용하는 키 길이는 몇 비트인가? (숫자로 쓰시오)",
   "answers": [
    [
     "56",
     "56비트",
     "56bit",
     "56bits"
    ]
   ],
   "explanation": "DES 키 64비트 중 56비트가 알고리즘에 쓰이고 나머지 8비트는 패리티 비트이다. 56비트 키는 전수 조사에 취약해 DES는 AES로 대체되었다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c07-q1",
   "conceptId": "gw4-u02-c07",
   "type": "mc",
   "stem": "RSA 암호 알고리즘의 안전성이 근거로 삼는 수학적 문제는?",
   "choices": [
    "이산대수 문제",
    "타원곡선 위의 이산대수 문제",
    "해시값이 같은 두 입력을 찾는 문제",
    "큰 두 소수의 곱을 소인수분해하는 문제"
   ],
   "answer": 3,
   "explanation": "RSA는 큰 두 소수를 곱한 수를 다시 소인수분해하기 어렵다는 점에 기반한다. 이산대수 문제는 디피-헬만과 ElGamal, 타원곡선 이산대수 문제는 ECC의 근거이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c07-q2",
   "conceptId": "gw4-u02-c07",
   "type": "mc",
   "stem": "10명의 사용자가 공개키 암호 방식으로 서로 통신할 때 필요한 키(공개키와 개인키)의 총 개수는?",
   "choices": [
    "10개",
    "20개",
    "45개",
    "90개"
   ],
   "answer": 1,
   "explanation": "공개키 방식은 사용자마다 공개키와 개인키 한 쌍을 가지므로 2n = 20개이다. 45개는 대칭키 방식의 키 개수 n(n-1)/2이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c07-q3",
   "conceptId": "gw4-u02-c07",
   "type": "mc",
   "stem": "A가 B에게 문서를 보내면서 A가 작성했다는 사실을 증명하는 전자서명을 붙이려 한다. 서명과 검증에 쓰는 키로 옳은 것은?",
   "choices": [
    "A의 개인키로 서명하고, B는 A의 공개키로 검증한다",
    "A의 공개키로 서명하고, B는 A의 개인키로 검증한다",
    "B의 공개키로 서명하고, B는 B의 개인키로 검증한다",
    "A와 B가 공유한 비밀키로 서명하고, 같은 비밀키로 검증한다"
   ],
   "answer": 0,
   "explanation": "전자서명은 서명자만 가진 개인키로 만들고, 누구나 가진 서명자의 공개키로 검증한다. 수신자(B)의 공개키로 암호화하는 것은 기밀성을 위한 방법이며, 공유 비밀키로는 누가 서명했는지 구별할 수 없어 부인방지가 되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c07-q4",
   "conceptId": "gw4-u02-c07",
   "type": "mc",
   "stem": "다음 중 해시 함수에 해당하지 않는 것은?",
   "choices": [
    "SHA-256",
    "HAS-160",
    "SNEFRU",
    "ECC"
   ],
   "answer": 3,
   "explanation": "ECC는 타원곡선 이산대수 문제에 기반한 공개키 암호이다. SHA-256(256비트), HAS-160(160비트, 국내 표준), SNEFRU(128 또는 256비트)는 모두 고정 길이 해시값을 만드는 해시 함수이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u02-c07-q5",
   "conceptId": "gw4-u02-c07",
   "type": "mc",
   "stem": "비밀번호를 해시하여 저장할 때 솔트(Salt)를 사용하는 주된 목적으로 옳은 것은?",
   "choices": [
    "해시값을 다시 원래 비밀번호로 복호화할 수 있게 한다",
    "같은 비밀번호라도 다른 해시값이 나오게 하여 미리 계산된 해시표(레인보우 테이블) 공격을 어렵게 한다",
    "해시값의 길이를 짧게 줄여 저장 공간을 절약한다",
    "솔트 값을 비밀로 숨겨 두어 해시 함수 대신 암호화 키로 사용한다"
   ],
   "answer": 1,
   "explanation": "솔트는 사용자마다 다른 무작위 값을 붙여 해시하므로 같은 비밀번호도 해시값이 달라지고, 레인보우 테이블 공격이 어려워진다. 해시는 일방향이라 복호화할 수 없으며, 솔트는 비밀이 아니어서 해시값과 함께 저장한다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u02-c07-q6",
   "conceptId": "gw4-u02-c07",
   "type": "mc",
   "stem": "공개키 암호 알고리즘에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "디피-헬만(Diffie-Hellman)은 이산대수 문제에 기반한 키 교환 방식이다",
    "ElGamal은 이산대수 문제에 기반한 공개키 암호이다",
    "ECC는 같은 안전성을 얻기 위해 RSA보다 긴 키가 필요하다",
    "RSA는 암호화와 전자서명에 모두 사용할 수 있다"
   ],
   "answer": 2,
   "explanation": "ECC는 RSA보다 짧은 키로 같은 안전성을 얻는 것이 장점이다(예: 256비트 ECC가 3072비트 RSA와 비슷한 수준). 디피-헬만과 ElGamal은 이산대수 문제에 기반하고, RSA는 암호화와 서명에 모두 쓰인다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u03-c01-q1",
   "conceptId": "gw4-u03-c01",
   "type": "mc",
   "stem": "공격자가 출발지 IP 주소를 공격 대상의 IP 주소로 위조한 ICMP 에코 요청 패킷을 특정 네트워크의 브로드캐스트 주소로 보내, 그 네트워크의 모든 호스트가 공격 대상에게 응답하도록 만드는 공격은?",
   "choices": [
    "Ping of Death",
    "스머핑(Smurfing)",
    "랜드 어택(Land Attack)",
    "티어드롭(TearDrop)"
   ],
   "answer": 1,
   "explanation": "브로드캐스트 주소와 출발지 위조를 이용해 응답을 증폭시키는 공격은 스머핑이다. Ping of Death는 최대 크기를 넘는 ICMP 패킷, 랜드 어택은 출발지와 목적지 IP를 같게 만든 패킷, 티어드롭은 조각 오프셋 조작을 이용한다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c01-q2",
   "conceptId": "gw4-u03-c01",
   "type": "mc",
   "stem": "출발지 IP 주소를 목적지 IP 주소와 같게 위조한 SYN 패킷을 보내, 공격 대상이 자기 자신에게 계속 응답하게 만드는 공격은?",
   "choices": [
    "SYN 플러딩",
    "스머핑",
    "티어드롭",
    "랜드 어택"
   ],
   "answer": 3,
   "explanation": "출발지와 목적지 주소가 같은 패킷으로 대상을 자기 응답 루프에 빠뜨리는 공격은 랜드 어택이다. SYN 플러딩은 ACK를 보내지 않아 반열림 연결을 쌓는 공격으로, 출발지를 목적지와 같게 만드는 것이 핵심이 아니다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c01-q3",
   "conceptId": "gw4-u03-c01",
   "type": "mc",
   "stem": "TCP 3-way 핸드셰이크에서 SYN 패킷만 대량으로 보내고 마지막 ACK를 보내지 않아 서버의 연결 대기열을 가득 채우는 공격에 대한 대응으로 가장 적절한 것은?",
   "choices": [
    "SYN 쿠키(SYN Cookie)를 사용한다",
    "라우터에서 브로드캐스트 주소로 가는 패킷 전달을 막는다",
    "Tripwire로 파일 무결성을 주기적으로 검사한다",
    "배포 전에 디버그 코드를 삭제한다"
   ],
   "answer": 0,
   "explanation": "SYN 플러딩은 반열림 연결이 대기열을 채우는 공격이므로, 반열림 상태를 저장하지 않고 SYN-ACK의 순서 번호에 연결 정보를 담는 SYN 쿠키가 대표적 대응이다. 브로드캐스트 차단은 스머핑 대응이고, Tripwire는 파일 무결성 검사 도구이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u03-c01-q4",
   "conceptId": "gw4-u03-c01",
   "type": "mc",
   "stem": "다음 중 DDoS 공격 도구가 아닌 것은?",
   "choices": [
    "Trin00",
    "TFN(Tribe Flood Network)",
    "Tripwire",
    "Stacheldraht"
   ],
   "answer": 2,
   "explanation": "Tripwire는 파일의 해시값 등을 기준값과 비교해 변경을 찾아내는 무결성 검사 도구이다. Trin00, TFN, Stacheldraht는 마스터와 에이전트(좀비)를 이용하는 DDoS 공격 도구이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c01-q5",
   "conceptId": "gw4-u03-c01",
   "type": "mc",
   "stem": "서비스 거부(DoS) 공격에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "티어드롭은 IP 조각의 오프셋 값을 겹치게 조작해 재조립을 방해한다",
    "SYN 플러딩은 반열림(half-open) 연결을 대량으로 만들어 정상 접속을 막는다",
    "랜드 어택은 매우 큰 ICMP 패킷을 조각내 보내 재조립할 때 버퍼를 넘치게 한다",
    "스머핑을 막으려면 호스트가 브로드캐스트 주소로 온 ping에 응답하지 않도록 설정한다"
   ],
   "answer": 2,
   "explanation": "65,535바이트를 넘는 ICMP 패킷을 조각내 보내 재조립 시 버퍼를 넘치게 하는 것은 Ping of Death이다. 랜드 어택은 출발지 IP를 목적지 IP와 같게 위조한 패킷을 이용한다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u03-c01-q6",
   "conceptId": "gw4-u03-c01",
   "type": "short",
   "stem": "ICMP 에코 요청 패킷을 IP 패킷의 최대 크기(65,535바이트)보다 크게 만들어 보내, 수신 측이 조각을 재조립할 때 시스템이 멈추게 하는 서비스 거부 공격의 이름을 쓰시오.",
   "answers": [
    [
     "Ping of Death",
     "PingofDeath",
     "Ping of Death 공격",
     "죽음의 핑",
     "핑 오브 데스",
     "PoD",
     "Ping-of-Death"
    ]
   ],
   "explanation": "Ping of Death는 최대 크기를 넘는 ICMP 패킷이 조각으로 나뉘어 전달된 뒤 재조립될 때 버퍼가 넘치는 점을 이용한다. 최신 운영체제는 재조립 시 크기를 검사해 막는다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c02-q1",
   "conceptId": "gw4-u03-c02",
   "type": "mc",
   "stem": "사용자가 인터넷 뱅킹 주소를 주소창에 정확히 입력했는데도, PC의 hosts 파일이 변조되어 있어 겉모습이 똑같은 가짜 은행 사이트로 접속되었다. 이 공격은?",
   "choices": [
    "피싱(Phishing)",
    "스미싱(Smishing)",
    "스니핑(Sniffing)",
    "파밍(Pharming)"
   ],
   "answer": 3,
   "explanation": "hosts 파일 변조나 DNS 오염으로 올바른 주소를 입력해도 가짜 사이트로 보내는 공격은 파밍이다. 피싱은 사칭 메일 등의 가짜 링크를 누르게 속이는 방식이고, 스미싱은 문자 메시지를 이용한 피싱이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c02-q2",
   "conceptId": "gw4-u03-c02",
   "type": "mc",
   "stem": "공격자가 특정 방산업체 직원들이 자주 방문하는 업계 커뮤니티 웹사이트를 미리 악성코드로 감염시켜 두고, 직원들이 그 사이트에 접속할 때 감염되도록 하는 공격은?",
   "choices": [
    "워터링 홀(Watering Hole)",
    "스미싱(Smishing)",
    "랜드 어택(Land Attack)",
    "무작위 대입 공격(Brute Force)"
   ],
   "answer": 0,
   "explanation": "공격 대상 집단이 자주 찾는 웹사이트를 감염시켜 놓고 기다리는 방식은 워터링 홀이다. 맹수가 물웅덩이 근처에서 먹잇감을 기다리는 모습에서 이름이 왔다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c02-q3",
   "conceptId": "gw4-u03-c02",
   "type": "mc",
   "stem": "정상적인 유틸리티 프로그램으로 위장해 사용자가 직접 설치하게 만든 뒤 숨겨진 악의적 기능을 실행하며, 스스로 복제하여 퍼지지는 않는 악성코드는?",
   "choices": [
    "웜(Worm)",
    "트로이 목마(Trojan Horse)",
    "랜섬웨어(Ransomware)",
    "키로거(Key Logger)"
   ],
   "answer": 1,
   "explanation": "정상 프로그램으로 위장하고 자기 복제를 하지 않는 것은 트로이 목마이다. 웜은 다른 프로그램 없이 스스로 복제해 네트워크로 퍼진다는 점이 다르다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c02-q4",
   "conceptId": "gw4-u03-c02",
   "type": "mc",
   "stem": "공격자가 같은 LAN에서 위조한 ARP 응답을 반복해 보내, 다른 PC들의 ARP 캐시에 기본 게이트웨이의 IP 주소가 공격자의 MAC 주소로 기록되게 만들었다. 이 공격은?",
   "choices": [
    "DNS 스푸핑",
    "ARP 스푸핑",
    "스머핑",
    "세션 하이재킹"
   ],
   "answer": 1,
   "explanation": "IP 주소와 MAC 주소의 대응을 위조하는 것은 ARP 스푸핑이다. 그 결과 게이트웨이로 가야 할 트래픽이 공격자에게 전달된다. DNS 스푸핑은 도메인명과 IP 주소의 대응을 위조한다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u03-c02-q5",
   "conceptId": "gw4-u03-c02",
   "type": "mc",
   "stem": "소프트웨어 제조사가 아직 알지 못하거나 보안 패치를 배포하기 전인 취약점을 악용하는 공격은?",
   "choices": [
    "APT 공격",
    "사회공학 공격",
    "제로데이(Zero-Day) 공격",
    "사전 대입 공격"
   ],
   "answer": 2,
   "explanation": "패치가 나오기 전의 취약점을 노리는 공격은 제로데이 공격이다. APT는 특정 조직을 장기간 은밀하게 노리는 공격 방식이고, 사회공학은 사람의 심리를 이용한다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c02-q6",
   "conceptId": "gw4-u03-c02",
   "type": "mc",
   "stem": "정보보안 침해 공격에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "랜섬웨어는 파일을 암호화한 뒤 복구 대가를 요구한다",
    "루트킷은 침입 후 관리자 권한을 유지하고 침입 흔적을 숨기는 도구 모음이다",
    "키로거는 키보드 입력을 몰래 기록해 비밀번호 등을 빼낸다",
    "스니핑은 다른 호스트의 IP 주소로 위장해 패킷을 보내는 능동적 공격이다"
   ],
   "answer": 3,
   "explanation": "스니핑은 네트워크 패킷을 몰래 엿보는 수동적 공격이다. 다른 호스트로 위장해 패킷을 보내는 것은 스푸핑(IP 스푸핑)이다. 나머지 설명은 랜섬웨어, 루트킷, 키로거의 특징으로 옳다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u03-c03-q1",
   "conceptId": "gw4-u03-c03",
   "type": "mc",
   "stem": "다음 중 소유 기반(Something You Have) 인증 수단에 해당하는 것은?",
   "choices": [
    "비밀번호",
    "지문",
    "PIN 번호",
    "스마트카드"
   ],
   "answer": 3,
   "explanation": "스마트카드는 사용자가 가지고 있는 물건이므로 소유 기반이다. 비밀번호와 PIN은 알고 있는 것(지식 기반), 지문은 신체 특징(생체 기반)이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c03-q2",
   "conceptId": "gw4-u03-c03",
   "type": "mc",
   "stem": "다음 인증 수단 조합 중 다중 인증(MFA)에 해당하지 않는 것은?",
   "choices": [
    "비밀번호 + OTP",
    "지문 + 스마트카드",
    "비밀번호 + PIN",
    "PIN + 홍채"
   ],
   "answer": 2,
   "explanation": "비밀번호와 PIN은 둘 다 지식 기반이라 유형이 하나뿐이므로 다중 인증이 아니다. 나머지는 지식+소유, 생체+소유, 지식+생체로 서로 다른 유형을 결합했다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u03-c03-q3",
   "conceptId": "gw4-u03-c03",
   "type": "mc",
   "stem": "커버로스(Kerberos)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "KDC는 인증 서비스(AS)와 티켓 발급 서비스(TGS)로 구성된다",
    "공개키 인증서만으로 인증하므로 호스트 간 시간 동기화가 필요 없다",
    "사용자는 AS에서 받은 TGT를 TGS에 제시해 서비스 티켓을 받는다",
    "MIT의 아테나(Athena) 프로젝트에서 개발되었다"
   ],
   "answer": 1,
   "explanation": "커버로스는 대칭키(공유 비밀키) 암호를 사용하며, 타임스탬프로 재전송 공격을 탐지하므로 호스트들의 시계가 대략 동기화되어 있어야 한다. 나머지는 KDC 구성, TGT 사용 절차, 개발 배경에 대한 옳은 설명이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u03-c03-q4",
   "conceptId": "gw4-u03-c03",
   "type": "mc",
   "stem": "AAA 중 사용자가 언제 접속해 어떤 자원을 얼마나 사용했는지 기록하여 감사나 과금 자료로 쓰는 기능은?",
   "choices": [
    "Authentication",
    "Authorization",
    "Accounting",
    "Availability"
   ],
   "answer": 2,
   "explanation": "사용 기록을 수집하는 것은 Accounting(계정 관리)이다. Authentication은 신원 확인, Authorization은 인증된 사용자에게 권한을 정하는 것이며, Availability(가용성)는 AAA의 요소가 아니라 보안 3요소의 하나이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c03-q5",
   "conceptId": "gw4-u03-c03",
   "type": "mc",
   "stem": "직원이 사내 포털에 한 번 로그인하면 메일, 전자결재, 인사 시스템을 다시 로그인하지 않고 이용할 수 있도록 하는 인증 방식은?",
   "choices": [
    "SSO(Single Sign-On)",
    "OTP(One-Time Password)",
    "다중 인증(MFA)",
    "위치 기반 인증"
   ],
   "answer": 0,
   "explanation": "한 번의 인증으로 여러 시스템을 추가 로그인 없이 이용하게 하는 것은 SSO이다. OTP는 한 번만 쓰는 비밀번호이고, 다중 인증은 서로 다른 유형의 인증 수단을 함께 쓰는 방식이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c03-q6",
   "conceptId": "gw4-u03-c03",
   "type": "mc",
   "stem": "OTP 생성기가 현재 시각을 기준으로 일정 간격(예: 30초)마다 새 비밀번호를 만들고, 서버도 같은 시각 정보로 값을 계산해 비교하는 방식은?",
   "choices": [
    "이벤트(카운터) 동기화 방식",
    "지식 기반 방식",
    "시간 동기화 방식",
    "고정 비밀번호 방식"
   ],
   "answer": 2,
   "explanation": "시각을 기준으로 값을 만드는 것은 시간 동기화 방식(TOTP)이다. 이벤트(카운터) 동기화 방식(HOTP)은 생성할 때마다 증가하는 카운터 값을 기준으로 한다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u03-c04-q1",
   "conceptId": "gw4-u03-c04",
   "type": "mc",
   "stem": "벨-라파둘라(Bell-LaPadula) 모델에 대한 설명으로 옳은 것은?",
   "choices": [
    "기밀성을 위한 모델로, 주체는 자기보다 낮은 보안 등급의 객체에 쓸 수 없다",
    "무결성을 위한 모델로, 주체는 자기보다 낮은 등급의 객체를 읽을 수 없다",
    "이해 충돌을 막기 위해 경쟁 회사의 정보 접근을 차단한다",
    "사용자가 데이터를 직접 고치지 못하고 검증된 트랜잭션으로만 바꾸게 한다"
   ],
   "answer": 0,
   "explanation": "BLP는 기밀성 모델로 No Read Up(상위 등급 읽기 금지)과 No Write Down(하위 등급 쓰기 금지) 규칙을 쓴다. 낮은 등급 읽기 금지는 무결성 모델인 비바, 경쟁사 차단은 만리장성, 트랜잭션을 통한 변경은 클락-윌슨 모델의 특징이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u03-c04-q2",
   "conceptId": "gw4-u03-c04",
   "type": "mc",
   "stem": "무결성을 보장하기 위해 '자기보다 낮은 무결성 등급의 객체는 읽을 수 없고(No Read Down), 높은 무결성 등급의 객체에는 쓸 수 없다(No Write Up)'는 규칙을 적용하는 모델은?",
   "choices": [
    "벨-라파둘라 모델",
    "비바(Biba) 모델",
    "만리장성 모델",
    "역할 기반 접근통제(RBAC)"
   ],
   "answer": 1,
   "explanation": "No Read Down, No Write Up은 비바 모델의 무결성 규칙이다. 벨-라파둘라 모델은 반대로 No Read Up, No Write Down 규칙으로 기밀성을 지킨다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c04-q3",
   "conceptId": "gw4-u03-c04",
   "type": "mc",
   "stem": "회계법인의 컨설턴트가 A은행의 내부 자료를 열람한 뒤에는 A은행과 경쟁 관계인 B은행의 자료에 접근할 수 없도록 통제하는 보안 모델은?",
   "choices": [
    "클락-윌슨 모델",
    "벨-라파둘라 모델",
    "비바 모델",
    "만리장성(Chinese Wall) 모델"
   ],
   "answer": 3,
   "explanation": "이전 접근 기록에 따라 경쟁 회사 정보 접근을 막아 이해 충돌을 방지하는 것은 만리장성(브루어-내시) 모델이다. 벨-라파둘라는 기밀성, 비바와 클락-윌슨은 무결성을 위한 모델이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c04-q4",
   "conceptId": "gw4-u03-c04",
   "type": "mc",
   "stem": "주체의 보안 등급과 객체의 보안 레이블을 비교하여 시스템이 접근 허용 여부를 결정하며, 객체의 소유자라도 임의로 권한을 바꿀 수 없는 접근통제 정책은?",
   "choices": [
    "임의적 접근통제(DAC)",
    "강제적 접근통제(MAC)",
    "역할 기반 접근통제(RBAC)",
    "싱글 사인온(SSO)"
   ],
   "answer": 1,
   "explanation": "보안 등급과 레이블을 비교해 시스템이 강제로 결정하는 것은 MAC이다. DAC는 주체의 신분에 따라 객체 소유자가 재량으로 권한을 정하고, RBAC는 직무(역할)에 권한을 준다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c04-q5",
   "conceptId": "gw4-u03-c04",
   "type": "mc",
   "stem": "인사이동이 잦은 회사에서 '영업 담당', '회계 담당' 같은 직무에 권한을 미리 정해 두고, 직원이 부서를 옮기면 직무만 바꿔 주는 방식으로 권한을 관리하려 한다. 가장 적합한 접근통제 정책은?",
   "choices": [
    "임의적 접근통제(DAC)",
    "강제적 접근통제(MAC)",
    "벨-라파둘라 모델",
    "역할 기반 접근통제(RBAC)"
   ],
   "answer": 3,
   "explanation": "권한을 사람이 아닌 역할(직무)에 주고 사용자에게 역할을 배정하는 것은 RBAC이다. 인사이동 시 역할 배정만 바꾸면 되므로 관리가 쉽고 직무 분리를 적용하기 좋다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c04-q6",
   "conceptId": "gw4-u03-c04",
   "type": "mc",
   "stem": "접근통제 요소를 수행되는 순서대로 바르게 나열한 것은?",
   "choices": [
    "인증 → 식별 → 인가",
    "식별 → 인증 → 인가",
    "인가 → 식별 → 인증",
    "식별 → 인가 → 인증"
   ],
   "answer": 1,
   "explanation": "먼저 ID 등으로 자신이 누구인지 밝히고(식별), 그 신원이 맞는지 확인받은 뒤(인증), 인증된 주체에게 접근 권한을 준다(인가).",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c05-q1",
   "conceptId": "gw4-u03-c05",
   "type": "mc",
   "stem": "다음 보안 대책 중 물리적 보안에 해당하는 것은?",
   "choices": [
    "전산실 출입 통제 시스템과 CCTV 설치",
    "정보보호 정책 수립",
    "방화벽 도입",
    "임직원 정기 보안 교육"
   ],
   "answer": 0,
   "explanation": "시설과 장비에 대한 물리적 접근을 막는 출입 통제와 CCTV는 물리적 보안이다. 정책 수립과 보안 교육은 관리적 보안, 방화벽 도입은 기술적 보안에 해당한다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c05-q2",
   "conceptId": "gw4-u03-c05",
   "type": "mc",
   "stem": "ISO/IEC 27001에 대한 설명으로 옳은 것은?",
   "choices": [
    "정보보호 관리체계(ISMS)의 수립·운영·개선 요구사항을 정한 국제 표준으로, 인증을 받을 수 있다",
    "미국 NIST가 정한 대칭키 암호 알고리즘 표준이다",
    "개인정보 처리 단계별 요구사항만 다루는 국내 인증 제도이다",
    "통제 항목의 실천 지침만 제공하므로 인증 기준으로 쓸 수 없다"
   ],
   "answer": 0,
   "explanation": "ISO/IEC 27001은 ISO와 IEC가 정한 ISMS 요구사항 국제 표준이며 인증기관의 심사를 거쳐 인증을 받을 수 있다. 실천 지침만 제공하고 인증 기준이 아닌 것은 ISO/IEC 27002이고, 국내 통합 인증은 ISMS-P이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u03-c05-q3",
   "conceptId": "gw4-u03-c05",
   "type": "mc",
   "stem": "ISMS-P 인증기준의 분야 중 ISMS 인증에는 포함되지 않고 ISMS-P 인증에만 적용되는 분야는?",
   "choices": [
    "관리체계 수립 및 운영",
    "보호대책 요구사항",
    "개인정보 처리 단계별 요구사항",
    "기술적 취약점 진단 요구사항"
   ],
   "answer": 2,
   "explanation": "관리체계 수립 및 운영과 보호대책 요구사항은 ISMS와 ISMS-P에 공통으로 적용되고, 개인정보 처리 단계별 요구사항은 ISMS-P에만 적용된다. 기술적 취약점 진단 요구사항이라는 별도 분야는 없다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u03-c05-q4",
   "conceptId": "gw4-u03-c05",
   "type": "mc",
   "stem": "보안 대책과 그 분류를 짝지은 것으로 옳지 않은 것은?",
   "choices": [
    "침입탐지시스템(IDS) 도입 - 관리적 보안",
    "보안 정책 수립과 보안 교육 - 관리적 보안",
    "출입 통제와 잠금장치 - 물리적 보안",
    "중요 데이터 암호화 - 기술적 보안"
   ],
   "answer": 0,
   "explanation": "침입탐지시스템은 시스템과 네트워크에 기술로 적용하는 대책이므로 기술적 보안이다. 정책·교육은 관리적, 출입 통제·잠금장치는 물리적, 암호화는 기술적 보안으로 옳게 짝지어졌다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c06-q1",
   "conceptId": "gw4-u03-c06",
   "type": "mc",
   "stem": "리눅스에서 로그인에 실패한 기록이 저장되며, lastb 명령으로 확인하는 로그 파일은?",
   "choices": [
    "btmp",
    "utmp",
    "wtmp",
    "lastlog"
   ],
   "answer": 0,
   "explanation": "btmp는 로그인 실패(bad login) 기록을 담고 lastb 명령으로 본다. utmp는 현재 로그인한 사용자, wtmp는 로그인·로그아웃 이력, lastlog는 사용자별 마지막 로그인 정보를 기록한다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c06-q2",
   "conceptId": "gw4-u03-c06",
   "type": "mc",
   "stem": "리눅스 시스템에 지금 로그인해 있는 사용자의 정보를 담고 있어 who 명령이 참조하는 로그 파일은?",
   "choices": [
    "wtmp",
    "utmp",
    "btmp",
    "secure"
   ],
   "answer": 1,
   "explanation": "utmp는 현재 시스템을 사용 중인 사용자 정보를 담으며 who, w 명령이 이를 읽는다. 과거의 로그인·로그아웃 이력은 wtmp에 쌓이고 last 명령으로 본다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c06-q3",
   "conceptId": "gw4-u03-c06",
   "type": "mc",
   "stem": "리눅스 로그 파일과 기록 내용을 짝지은 것으로 옳지 않은 것은?",
   "choices": [
    "wtmp - 현재 로그인해 있는 사용자 정보만 기록",
    "lastlog - 사용자별 마지막 로그인 시간과 접속 포트",
    "btmp - 로그인 실패 기록",
    "secure(레드햇 계열) - 인증 등 보안 관련 메시지"
   ],
   "answer": 0,
   "explanation": "wtmp는 모든 로그인·로그아웃 이력을 기록하며 last 명령으로 본다. 현재 로그인한 사용자 정보만 담는 것은 utmp이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u03-c06-q4",
   "conceptId": "gw4-u03-c06",
   "type": "mc",
   "stem": "syslog의 심각도(priority) 중 가장 심각한 수준, 즉 시스템을 사용할 수 없는 상태를 나타내는 것은?",
   "choices": [
    "debug",
    "warning",
    "err",
    "emerg"
   ],
   "answer": 3,
   "explanation": "syslog 심각도는 숫자가 작을수록 심각하며 0번 emerg가 '시스템을 쓸 수 없음'을 뜻한다. err는 3번(오류), warning은 4번(경고), debug는 7번으로 가장 낮은 수준이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c06-q5",
   "conceptId": "gw4-u03-c06",
   "type": "mc",
   "stem": "Windows 서버에서 특정 계정의 로그온 실패가 반복되었는지 확인하려고 한다. 이벤트 뷰어에서 우선 확인해야 할 로그는?",
   "choices": [
    "응용 프로그램(Application) 로그",
    "시스템(System) 로그",
    "/var/log/messages",
    "보안(Security) 로그"
   ],
   "answer": 3,
   "explanation": "로그온 성공·실패와 자원 사용 감사 이벤트는 보안(Security) 로그에 기록된다. 응용 프로그램 로그는 프로그램이 남긴 이벤트, 시스템 로그는 드라이버 등 시스템 구성 요소의 이벤트이며, /var/log/messages는 리눅스 로그 파일이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c07-q1",
   "conceptId": "gw4-u03-c07",
   "type": "mc",
   "stem": "침입 탐지 시스템(IDS)의 탐지 방식 중, 알려진 공격의 패턴(시그니처)을 데이터베이스에 저장해 두고 일치하는 트래픽을 탐지하므로 새로운 유형의 공격은 탐지하기 어려운 방식은?",
   "choices": [
    "오용 탐지(Misuse Detection)",
    "이상 탐지(Anomaly Detection)",
    "상태 검사(Stateful Inspection)",
    "애플리케이션 게이트웨이"
   ],
   "answer": 0,
   "explanation": "알려진 공격 패턴과 비교하는 방식은 오용(시그니처 기반) 탐지로, 패턴이 없는 새로운 공격은 잡지 못한다. 이상 탐지는 정상 행위에서 벗어난 것을 탐지해 새로운 공격도 잡을 수 있지만 오탐이 많다. 상태 검사와 애플리케이션 게이트웨이는 방화벽의 방식이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c07-q2",
   "conceptId": "gw4-u03-c07",
   "type": "mc",
   "stem": "사내 네트워크에 접속하려는 PC가 백신을 설치하고 최신 보안 패치를 적용했는지 접속 전에 검사하여, 정책을 지키지 않은 PC는 격리된 네트워크로 보내는 보안 솔루션은?",
   "choices": [
    "DLP",
    "NAC",
    "WAF",
    "VPN"
   ],
   "answer": 1,
   "explanation": "접속하려는 단말의 보안 정책 준수 여부를 검사해 격리하거나 차단하는 것은 NAC(네트워크 접근 제어)이다. DLP는 데이터 외부 유출 방지, WAF는 웹 공격 차단, VPN은 공중망 위의 암호화 통신을 담당한다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c07-q3",
   "conceptId": "gw4-u03-c07",
   "type": "mc",
   "stem": "웹 서버 앞에 설치되어 HTTP 요청 내용을 검사하고 SQL 삽입, 크로스사이트 스크립팅(XSS) 같은 웹 애플리케이션 공격을 차단하는 보안 솔루션은?",
   "choices": [
    "VPN",
    "NAC",
    "WAF(웹 방화벽)",
    "ESM"
   ],
   "answer": 2,
   "explanation": "HTTP 트래픽을 검사해 웹 공격을 막는 것은 WAF이다. 일반 방화벽이 IP 주소와 포트 중심으로 통제하는 것과 달리 WAF는 웹 요청의 내용을 본다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c07-q4",
   "conceptId": "gw4-u03-c07",
   "type": "mc",
   "stem": "네트워크 경로 안(인라인)에 설치되어 공격을 탐지하면 해당 패킷을 버리거나 연결을 끊어 실시간으로 차단하는 시스템은?",
   "choices": [
    "IDS(침입 탐지 시스템)",
    "IPS(침입 방지 시스템)",
    "DLP(데이터 유출 방지)",
    "SIEM"
   ],
   "answer": 1,
   "explanation": "인라인에서 탐지와 차단을 함께 하는 것은 IPS이다. IDS는 침입을 탐지해 관리자에게 알리는 것이 기본 역할이며 직접 차단하는 것이 목적이 아니다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c07-q5",
   "conceptId": "gw4-u03-c07",
   "type": "mc",
   "stem": "방화벽·IDS 같은 보안 장비뿐 아니라 서버, 네트워크 장비, 데이터베이스, 애플리케이션의 로그까지 수집해 상관 분석하고 실시간 경보를 내며, 장기 보관한 데이터로 사고 조사를 지원하는 솔루션은?",
   "choices": [
    "DLP",
    "NAC",
    "VPN",
    "SIEM"
   ],
   "answer": 3,
   "explanation": "다양한 출처의 로그를 수집해 상관 분석·실시간 경보·장기 보관을 하는 것은 SIEM이다. DLP는 데이터 유출 차단, NAC는 단말 접속 통제, VPN은 암호화된 터널 통신을 담당한다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u03-c07-q6",
   "conceptId": "gw4-u03-c07",
   "type": "mc",
   "stem": "보안 솔루션에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "이상 탐지 방식의 IDS는 새로운 공격도 탐지할 수 있지만 오탐이 많을 수 있다",
    "VPN은 공중망 위에 암호화된 터널을 만들어 사설망처럼 통신하게 한다",
    "DLP는 네트워크에 접속하려는 단말의 백신 설치 여부를 검사해 격리한다",
    "패킷 필터링 방화벽은 출발지·목적지 IP 주소, 포트, 프로토콜을 검사한다"
   ],
   "answer": 2,
   "explanation": "단말의 보안 정책 준수 여부를 검사해 격리하는 것은 NAC이다. DLP는 중요 데이터가 허가 없이 외부로 나가는 것을 탐지·차단하는 솔루션이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u03-c08-q1",
   "conceptId": "gw4-u03-c08",
   "type": "mc",
   "stem": "파일의 속성과 해시값으로 기준 데이터베이스를 만들어 두고, 주기적으로 현재 파일 상태와 비교해 추가·변경된 파일을 보고하는 무결성 검사 도구는?",
   "choices": [
    "nmap",
    "SATAN",
    "tcp wrapper",
    "Tripwire"
   ],
   "answer": 3,
   "explanation": "기준값과 비교해 파일 변경을 찾아내는 무결성 검사 도구는 Tripwire이다. nmap은 포트 스캐너, SATAN은 원격 취약점 점검 도구, tcp wrapper는 호스트 기반 접근통제 도구이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c08-q2",
   "conceptId": "gw4-u03-c08",
   "type": "mc",
   "stem": "대상 호스트가 살아 있는지 확인하고, 어떤 포트가 열려 있는지와 서비스 버전, 운영체제 종류를 알아내는 데 주로 쓰는 네트워크 스캐너는?",
   "choices": [
    "nmap",
    "Tripwire",
    "tcp wrapper",
    "lastb"
   ],
   "answer": 0,
   "explanation": "호스트 탐색, 포트 스캔, 서비스 버전·운영체제 탐지는 nmap의 주요 기능이다. Tripwire는 파일 무결성 검사, tcp wrapper는 접속 허용·거부, lastb는 로그인 실패 기록을 보는 명령이다.",
   "difficulty": 1
  },
  {
   "id": "gw4-u03-c08-q3",
   "conceptId": "gw4-u03-c08",
   "type": "mc",
   "stem": "tcp wrapper가 설치된 서버의 설정이 다음과 같다. 이에 대한 설명으로 옳은 것은?",
   "code": "# /etc/hosts.allow\nsshd : 192.168.1.\n\n# /etc/hosts.deny\nALL : ALL",
   "choices": [
    "192.168.1.20에서 sshd로 접속하면 hosts.deny의 ALL : ALL에 걸려 거부된다",
    "10.0.0.5에서 sshd로 접속하면 hosts.allow에 없으므로 hosts.deny를 확인해 거부된다",
    "hosts.deny를 먼저 검사하므로 모든 접속이 거부된다",
    "두 파일에 모두 일치하는 항목이 없으면 접속이 거부된다"
   ],
   "answer": 1,
   "explanation": "tcp wrapper는 hosts.allow를 먼저 보고 일치하면 허용, 아니면 hosts.deny를 보고 일치하면 거부한다. 10.0.0.5는 hosts.allow에 일치하지 않고 hosts.deny의 ALL : ALL에 일치하므로 거부된다. 192.168.1.20은 hosts.allow에서 먼저 일치해 허용되며, 두 파일 모두 일치하지 않으면 기본적으로 허용된다.",
   "difficulty": 3
  },
  {
   "id": "gw4-u03-c08-q4",
   "conceptId": "gw4-u03-c08",
   "type": "mc",
   "stem": "보안 도구와 그 용도를 짝지은 것으로 옳지 않은 것은?",
   "choices": [
    "Nessus - 플러그인 방식으로 알려진 취약점을 점검하는 취약점 스캐너",
    "SATAN - 네트워크로 연결된 호스트의 알려진 취약점을 원격으로 점검",
    "nmap - 열린 포트와 서비스, 운영체제를 탐지하는 스캐너",
    "tcp wrapper - 파일 해시값을 비교해 시스템 파일 변조를 탐지"
   ],
   "answer": 3,
   "explanation": "tcp wrapper는 서비스에 접속하는 클라이언트의 IP 주소·호스트명을 검사해 접속을 허용하거나 거부하는 호스트 기반 접근통제 도구이다. 파일 해시값을 비교해 변조를 탐지하는 것은 Tripwire이다.",
   "difficulty": 2
  },
  {
   "id": "gw4-u03-c08-q5",
   "conceptId": "gw4-u03-c08",
   "type": "mc",
   "stem": "취약점 분석·평가에 대한 설명으로 가장 적절한 것은?",
   "choices": [
    "분석·평가할 대상을 선별하고 취약점을 분석한 뒤, 위험 수준을 평가해 그 결과로 보호대책을 수립한다",
    "보호대책을 먼저 시행한 뒤 마지막에 분석·평가할 대상 자산을 선별한다",
    "취약점 분석은 기술적 측면만 다루며 관리적·물리적 측면은 다루지 않는다",
    "취약점 분석이 끝나면 위험 평가 없이 발견한 모든 취약점을 같은 순서로 조치한다"
   ],
   "answer": 0,
   "explanation": "취약점 분석·평가는 계획 수립과 대상 선별 후 취약점을 분석하고, 위험 수준을 평가해 조치 우선순위를 정한 뒤 보호대책을 세우는 순서로 진행된다. 취약점은 기술적·관리적·물리적 측면을 모두 분석한다.",
   "difficulty": 2
  }
 ]
}
);
