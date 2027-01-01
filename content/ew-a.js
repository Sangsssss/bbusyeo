window.BB_CONTENT.push(
{
 "file": "ew-a",
 "concepts": [
  {
   "id": "ew1-u01-c01",
   "summary": "PC·모바일·프린터·IoT 같은 단말은 종류마다 위협과 대책이 다르다. 안드로이드와 iOS의 샌드박스·서명 차이, 복합기 저장장치의 잔류 정보, IoT의 기본 비밀번호와 MQTT·CoAP를 구분하는 것이 핵심이다.",
   "body": "## 단말 유형별 위협과 대책\n단말(Endpoint)은 사용자가 직접 쓰거나 현장에 놓인 기기다. 서버보다 수가 많고 흩어져 있어 공격자가 처음 발판으로 삼기 쉽다.\n\n| 단말 | 주요 위협 | 주요 대책 |\n|---|---|---|\n| PC | 악성코드, 미패치 취약점, 매체를 통한 정보 유출 | 패치, 백신·EDR, 디스크 암호화, USB 통제, 화면 잠금 |\n| 모바일 | 분실·도난, 악성 앱, 루팅·탈옥, 공용 무선랜 | 화면 잠금, 공식 마켓 이용, MDM, 원격 잠금·초기화 |\n| 프린터·복합기 | 저장장치 잔류 정보, 기본 관리자 비밀번호, 출력물 방치 | 저장 데이터 암호화·삭제, 비밀번호 변경, 인증 후 출력, 불필요한 서비스 중지 |\n| IoT·IIoT | 기본 비밀번호, 펌웨어 미갱신, 평문 통신 | 비밀번호 변경, 서명된 펌웨어 갱신, 암호화 통신, 망 분리 |\n\n## 모바일 운영체제의 보안 구조\n| 구분 | Android | iOS |\n|---|---|---|\n| 앱 격리 | 앱마다 고유한 리눅스 UID를 주고 커널이 프로세스를 격리하는 샌드박스. SELinux 강제 접근통제를 더한다 | 모든 서드파티 앱을 샌드박스에서 실행하고, 앱마다 무작위로 정한 홈 디렉터리를 준다 |\n| 앱 서명 | 서명이 없는 앱은 설치되지 않는다. 개발자가 만든 **자체 서명 인증서**도 쓸 수 있다 | 실행 코드는 모두 **Apple이 발급한 인증서**로 서명해야 한다 |\n| 권한 | 위험한 권한은 실행 중에 사용자에게 동의를 받는다 | 선언된 권한(entitlement)과 사용자 동의로 통제한다 |\n\n- **루팅(Rooting)**: 안드로이드에서 최고 관리자(root) 권한을 얻는 것이다.\n- **탈옥(Jailbreaking)**: iOS의 보안 제한을 무단으로 없애는 것이다.\n- 둘 다 샌드박스와 서명 검사 같은 보호 계층을 무너뜨리므로, 기업은 이런 단말의 업무망 접속을 막는다.\n\n## BYOD와 MDM\n**BYOD**(Bring Your Own Device)는 개인 소유 단말을 업무에 쓰도록 허용하는 방식이다. 비용과 편의성은 좋지만 업무 정보가 개인 단말에 남는다. **MDM**(Mobile Device Management)은 단말을 등록해 암호 정책 적용, 기능 제한, 원격 잠금·초기화를 하는 관리 솔루션이다. 업무 영역과 개인 영역을 나누는 방법(컨테이너화)을 함께 쓰면 업무 데이터만 지울 수 있다.\n\n## 복합기의 잔류 정보\n복합기는 복사·스캔·출력한 문서를 내부 저장장치에 남길 수 있다. 기기를 반납하거나 폐기할 때는 저장장치를 완전 삭제하거나 물리적으로 파기한다. 파일 목록만 지우는 것으로는 부족하다.\n\n## IoT와 경량 통신\nIoT 기기는 연산 능력·메모리·전력이 적고, 한번 설치하면 오래 쓰며, 펌웨어를 바꾸기 어렵다. 공장 설비에 쓰는 **IIoT**(산업용 IoT)는 멈추면 안전사고로 이어지므로 가용성을 특히 중시한다. **임베디드 OS**는 특정 기능만 하도록 작게 만든 운영체제로, 정해진 시간 안에 응답하는 실시간성이 필요한 경우가 많다.\n\n| 구분 | MQTT | CoAP |\n|---|---|---|\n| 방식 | 발행/구독(중간에 브로커를 둔다) | 요청/응답(HTTP와 비슷한 REST 방식) |\n| 전송 계층 | TCP | UDP |\n| 기본 포트 | 1883, TLS 사용 시 8883 | 5683, DTLS 사용 시 5684 |\n| 보안 | TLS | DTLS |\n\n> 암기: MQTT는 TCP라서 TLS, CoAP는 UDP라서 DTLS.",
   "keyPoints": [
    "안드로이드는 앱마다 고유한 UID를 부여해 커널 수준의 샌드박스로 격리한다.",
    "안드로이드 앱은 자체 서명 인증서로도 서명할 수 있지만, iOS의 실행 코드는 Apple이 발급한 인증서로 서명해야 한다.",
    "루팅과 탈옥은 샌드박스·서명 검사 같은 보호 계층을 무력화하므로 업무망 접속을 차단한다.",
    "복합기는 내부 저장장치에 문서가 남을 수 있어 반납·폐기 시 완전 삭제하거나 파기한다.",
    "MQTT는 TCP 기반 발행/구독 방식(1883, TLS 8883), CoAP는 UDP 기반 요청/응답 방식(5683, DTLS 5684)이다."
   ],
   "sources": [
    {
     "title": "Android Open Source Project - Application Sandbox",
     "url": "https://source.android.com/docs/security/app-sandbox"
    },
    {
     "title": "Apple 플랫폼 보안 - App code signing process",
     "url": "https://support.apple.com/guide/security/app-code-signing-process-sec7c917bf14/web"
    },
    {
     "title": "RFC 7252 - The Constrained Application Protocol (CoAP)",
     "url": "https://datatracker.ietf.org/doc/html/rfc7252"
    },
    {
     "title": "OASIS MQTT Version 5.0",
     "url": "https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html"
    },
    {
     "title": "NIST IR 8023 - Risk Management for Replication Devices",
     "url": "https://csrc.nist.gov/pubs/ir/8023/final"
    }
   ]
  },
  {
   "id": "ew1-u01-c03",
   "summary": "클라우드 보안은 사업자와 고객이 나누어 책임진다. 서비스 모델별 책임 경계, 인스턴스 메타데이터로 임시 자격 증명이 새는 위험과 토큰 방식 대응, API 호출을 남기는 감사 로그의 보존이 핵심이다.",
   "body": "## 공동 책임 모델\n공동 책임 모델(Shared Responsibility Model)은 클라우드 보안 책임을 사업자와 고객이 나누어 맡는다는 원칙이다. AWS는 사업자의 몫을 **클라우드 자체의 보안**(security of the cloud), 고객의 몫을 **클라우드 안에서의 보안**(security in the cloud)이라고 부른다.\n\n| 영역 | IaaS | PaaS | SaaS |\n|---|---|---|---|\n| 데이터, 계정, 접근 권한, 접속 단말 | 고객 | 고객 | 고객 |\n| 애플리케이션 | 고객 | 공동(배포한 앱의 코드·설정은 고객) | 공동(설정은 고객) |\n| 네트워크 통제(방화벽 규칙 등) | 고객 | 공동 | 사업자 |\n| 게스트 운영체제 패치 | 고객 | 사업자 | 사업자 |\n| 물리 서버·하이퍼바이저·데이터센터 | 사업자 | 사업자 | 사업자 |\n\n세부 구분은 사업자마다 조금씩 다르지만, **데이터와 계정·접근 권한은 어떤 모델에서도 고객 책임**이고 물리 시설은 언제나 사업자 책임이다.\n\n## VM 이미지와 스냅샷\n이미지(Image)는 서버를 찍어 내는 원판이고, 스냅샷(Snapshot)은 어느 시점의 디스크 복사본이다. 둘 다 디스크 내용을 그대로 담으므로 공개로 공유하면 안에 든 데이터가 통째로 노출된다.\n\n- 이미지를 만들기 전에 비밀번호, 접속 키, SSH 호스트 키, 명령어 기록을 지운다.\n- 공개 공유를 차단하고, 공유가 필요하면 상대 계정을 지정하며, 스냅샷을 암호화한다.\n- 오래된 이미지는 취약점이 남아 있으므로 주기적으로 다시 만든다.\n\n## 인스턴스 메타데이터 서비스\n인스턴스 메타데이터 서비스(IMDS)는 VM이 자기 자신의 정보(이름, 네트워크, 부여된 역할 등)를 조회하는 기능이다. 주소는 **169.254.169.254** 이며, 링크 로컬 주소라서 그 VM 안에서만 접근할 수 있다.\n\nVM에 역할을 부여하면 IMDS가 그 역할의 **임시 자격 증명**을 준다. 코드에 장기 키를 적지 않아도 되는 장점이 있다. 그러나 웹 서버에 SSRF(서버 측 요청 위조) 취약점이 있으면 외부인이 서버를 시켜 IMDS를 조회하게 만들어 자격 증명을 빼낼 수 있다.\n\n| 구분 | IMDSv1 | IMDSv2 |\n|---|---|---|\n| 방식 | 단순 요청/응답 | 세션 토큰 방식 |\n| 절차 | GET 요청 한 번 | PUT 요청으로 토큰을 받고, 이후 GET 요청의 헤더에 토큰을 넣는다 |\n| 방어 효과 | SSRF에 취약 | 메서드와 헤더를 마음대로 정하기 어려운 단순 SSRF를 막는다 |\n\nIMDSv2 토큰의 유효 시간은 최대 6시간이고, 토큰 응답의 홉 제한은 기본 1이라 VM 밖으로 나가기 어렵다. 대응은 IMDSv2만 허용하도록 강제하고, 역할에 **최소 권한**만 주며, 쓰지 않으면 IMDS를 끄는 것이다. Azure와 Google Cloud도 같은 주소를 쓰고, 전용 헤더가 없는 요청을 거부한다.\n\n## 설정 정보 관리\nVM 시작 스크립트나 환경 변수에 비밀번호·키를 평문으로 넣지 않는다. 비밀 정보는 전용 보관 서비스(시크릿 관리자)에 두고 실행할 때 가져온다.\n\n## 클라우드 감사 로그\n클라우드에서는 서버 생성, 권한 변경, 저장소 공개가 모두 **API 호출**로 이루어진다. 감사 로그는 누가, 언제, 어디서(IP), 어떤 API를 호출했는지 남긴다. 서버 안의 운영체제 로그와는 별개다.\n\n| 서비스 | 기본 제공 |\n|---|---|\n| AWS CloudTrail | 이벤트 기록에서 최근 90일의 관리 이벤트 조회 |\n| Azure 활동 로그 | 90일 보존 후 삭제 |\n| Google Cloud 관리자 활동 감사 로그 | 항상 기록되며 끌 수 없음, 400일 보존 |\n\n- 더 오래 보존하려면 별도 저장소로 내보내도록 설정한다.\n- 저장소 안의 파일을 읽고 쓴 것 같은 **데이터 이벤트**는 CloudTrail에서 기본으로 기록되지 않는다.\n- 로그는 운영 계정과 분리된 계정에 모으고, 삭제 방지와 무결성 검증(해시·전자서명)을 적용한다.\n\n> 암기: 데이터와 계정은 언제나 고객, 건물과 물리 서버는 언제나 사업자.",
   "keyPoints": [
    "데이터, 계정, 접근 권한 관리는 IaaS·PaaS·SaaS 어느 모델에서도 고객 책임이다.",
    "IaaS에서 게스트 운영체제의 패치는 고객 책임이고, PaaS와 SaaS에서는 사업자 책임이다.",
    "인스턴스 메타데이터 서비스의 주소는 링크 로컬 주소 169.254.169.254이며, SSRF로 임시 자격 증명이 노출될 수 있다.",
    "IMDSv2는 PUT 요청으로 세션 토큰을 먼저 받고, 이후 요청의 헤더에 토큰을 넣는 방식이다.",
    "클라우드 감사 로그는 API 호출을 기록하며, 기본 보존 기간이 지나면 사라지므로 별도 저장소로 내보낸다."
   ],
   "sources": [
    {
     "title": "AWS - Shared Responsibility Model",
     "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
    },
    {
     "title": "Microsoft Learn - Shared responsibility in the cloud",
     "url": "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility"
    },
    {
     "title": "AWS 문서 - Use the Instance Metadata Service",
     "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html"
    },
    {
     "title": "AWS 문서 - What Is AWS CloudTrail?",
     "url": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html"
    },
    {
     "title": "Google Cloud - Cloud Audit Logs overview",
     "url": "https://cloud.google.com/logging/docs/audit"
    }
   ]
  },
  {
   "id": "ew1-u02-c01",
   "summary": "Windows 인증은 Winlogon이 받은 자격 증명을 LSA가 검증하고, 로컬 계정은 SAM, 도메인 계정은 도메인 컨트롤러가 확인하는 구조다. 구성 요소의 역할, SID와 RID 해석, LM·NTLM·NTLMv2·커버로스 비교가 자주 출제된다.",
   "body": "## 인증 구성 요소\n| 구성 요소 | 역할 |\n|---|---|\n| Winlogon | 로그온 절차를 시작하고 로그온 화면에서 받은 자격 증명을 LSA에 넘긴다 |\n| LSA(Local Security Authority) | 사용자를 인증하고 로컬 보안 정책을 관리한다. 이름과 SID를 서로 변환한다. lsass.exe 프로세스로 동작한다 |\n| SAM(Security Accounts Manager) | 로컬 사용자·그룹 계정과 비밀번호 해시를 담은 데이터베이스다 |\n| SRM(Security Reference Monitor) | 커널 모드에서 동작하며, 객체에 접근할 때마다 권한을 검사하고 감사 메시지를 만든다 |\n| NTLM / Kerberos | LSA가 사용하는 인증 프로토콜이다 |\n\n**로컬 인증**은 Winlogon → LSA → NTLM → SAM 대조 순서다. **도메인 인증**은 LSA가 커버로스로 도메인 컨트롤러(DC)에 요청하고, DC가 액티브 디렉터리의 계정 정보로 확인한다. 인증에 성공하면 사용자 SID와 그룹 SID, 권한이 담긴 **액세스 토큰**이 만들어진다. 수험서에서는 SRM의 역할을 '인증된 사용자에게 SID를 부여하고 접근 허용 여부를 정하며 감사 메시지를 생성한다'로 쓰기도 한다.\n\n## SID와 RID\nSID(Security Identifier)는 사용자·그룹을 구별하는 고유 번호다. Windows는 이름이 아니라 SID로 계정을 구별한다.\n\n```\nS-1-5-21-1004336348-1177238915-682003330-500\n```\n\n| 부분 | 뜻 |\n|---|---|\n| S-1 | SID라는 표시와 개정 번호 1 |\n| 5 | 식별 기관 번호(NT Authority) |\n| 21-1004336348-1177238915-682003330 | 컴퓨터 또는 도메인 식별자 |\n| 500 | RID(상대 식별자), 그 안에서 계정을 구별하는 번호 |\n\n- RID **500**은 기본 관리자(Administrator), **501**은 손님(Guest), **1000 이상**은 나중에 만든 계정이다.\n- 관리자 계정의 이름을 바꿔도 RID 500은 그대로라서 SID를 보면 알 수 있다.\n- SID는 재사용되지 않는다. 계정을 지우고 같은 이름으로 다시 만들면 SID가 달라져 이전 권한을 쓸 수 없다.\n- S-1-5-18은 SYSTEM, S-1-5-32-544는 기본 그룹 Administrators이다.\n\n## 인증 프로토콜 비교\n| 구분 | 특징 |\n|---|---|\n| LM | 비밀번호를 대문자로 바꾸고 14자를 7자씩 둘로 나눠 DES로 처리한다. 매우 취약하다 |\n| NTLM(v1) | 시도-응답(Challenge-Response) 방식. MD4로 만든 NT 해시를 키로 DES 응답을 만든다 |\n| NTLMv2 | 시도-응답 방식. HMAC-MD5를 쓰고 클라이언트 쪽 난수와 시각을 더해 v1보다 강하다 |\n| Kerberos | 티켓 방식. 도메인 환경의 기본 인증이며 클라이언트와 서버가 서로 인증할 수 있다 |\n\nLAN Manager 인증 수준 정책은 'NTLMv2 응답만 보내기, LM 및 NTLM 거부'가 가장 강한 설정이다. NTLMv1은 Windows 11 24H2와 Windows Server 2025부터 제거됐고, NTLM 계열 전체가 사용 중단 예정(deprecated) 기능이다.\n\n## 기본 그룹\n| 그룹 | 권한 |\n|---|---|\n| Administrators | 컴퓨터의 모든 권한 |\n| Backup Operators | 파일 권한과 관계없이 모든 파일을 백업·복원, 로컬 로그온과 시스템 종료 |\n| Power Users | 로컬 계정 생성, 공유 생성 등 일부 관리 작업 |\n| Users / Guests | 일반 사용자 / 제한된 임시 사용자 |\n\nBackup Operators는 권한을 무시하고 파일을 읽을 수 있으므로 구성원을 최소로 둔다.\n\n## UAC\nUAC(User Account Control, 사용자 계정 컨트롤)는 관리자가 로그온해도 평소에는 표준 사용자 권한으로 실행하게 한다. 관리자에게는 **표준 토큰과 관리자 토큰** 두 개가 만들어진다. 관리자 권한이 필요하면 관리자에게는 **동의**를, 표준 사용자에게는 **관리자 자격 증명 입력**을 요구한다.\n\n> 암기: 계정 DB는 SAM, 인증 총괄은 LSA, 접근 검사는 SRM. RID는 관리자 500, 손님 501.",
   "keyPoints": [
    "LSA는 인증과 로컬 보안 정책을 맡고, SAM은 로컬 계정과 비밀번호 해시를 저장하며, SRM은 커널에서 접근 권한을 검사하고 감사 메시지를 만든다.",
    "로컬 계정은 SAM과 대조해 인증하고, 도메인 계정은 도메인 컨트롤러가 기본적으로 커버로스로 인증한다.",
    "SID의 마지막 값은 RID이며 500은 Administrator, 501은 Guest, 1000 이상은 나중에 만든 계정이다.",
    "LM은 비밀번호를 대문자로 바꾸고 7자씩 나누어 처리해 가장 취약하고, NTLMv2는 HMAC-MD5를 사용한다.",
    "Backup Operators 그룹은 파일의 접근 권한과 관계없이 모든 파일을 백업하고 복원할 수 있다.",
    "UAC는 관리자에게 표준 토큰과 관리자 토큰을 만들고, 필요할 때만 관리자 권한으로 올린다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn - Security identifiers",
     "url": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-identifiers"
    },
    {
     "title": "Microsoft Learn - Credentials Processes in Windows Authentication",
     "url": "https://learn.microsoft.com/en-us/windows-server/security/windows-authentication/credentials-processes-in-windows-authentication"
    },
    {
     "title": "Microsoft Learn - How User Account Control works",
     "url": "https://learn.microsoft.com/en-us/windows/security/application-security/application-control/user-account-control/how-it-works"
    },
    {
     "title": "Microsoft Learn - Windows Kernel-Mode Security Reference Monitor",
     "url": "https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/windows-kernel-mode-security-reference-monitor"
    },
    {
     "title": "Microsoft Learn - Deprecated features (NTLM)",
     "url": "https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features"
    }
   ]
  },
  {
   "id": "ew1-u02-c02",
   "summary": "NTFS는 파일마다 접근 권한과 암호화를 지원한다. 권한의 상속과 거부 우선, EFS와 BitLocker의 차이, 기본 공유와 널 세션 차단, 레지스트리 루트 키와 자동 실행 키의 위치가 단골 출제 내용이다.",
   "body": "## FAT32와 NTFS\n| 구분 | FAT32 | NTFS |\n|---|---|---|\n| 접근통제 목록(ACL) | 없음 | 있음(사용자·그룹별 권한) |\n| 파일 시스템 수준 암호화 | 없음 | 있음(EFS) |\n| 저널링, 압축, 디스크 할당량 | 없음 | 있음 |\n| 최대 파일 크기 | 4GB | 2의 64제곱 - 1바이트(이론상) |\n\n## NTFS 권한 규칙\n1. 여러 그룹에서 받은 허용 권한은 **누적**된다.\n2. 같은 단계에서는 **거부가 허용보다 우선**한다.\n3. 하위 폴더와 파일은 기본으로 상위 폴더의 권한을 **상속**한다.\n4. 직접 지정한(명시적) 권한은 상속받은 권한보다 먼저 적용된다.\n\n그래서 검사 순서는 명시적 거부 → 명시적 허용 → 상속된 거부 → 상속된 허용이다.\n\n예: 철수가 A 그룹(읽기·쓰기 허용)과 B 그룹(쓰기 거부)에 함께 속하고 두 권한이 같은 폴더에 직접 지정돼 있으면, 철수는 읽기만 할 수 있다. 공유 폴더에 네트워크로 접근하면 공유 권한과 NTFS 권한 중 더 제한적인 쪽이 적용된다.\n\n같은 볼륨 안에서 파일을 옮기면 원래 권한을 유지하고, 복사하거나 다른 볼륨으로 옮기면 대상 폴더의 권한을 상속받는다.\n\n## EFS와 BitLocker\n| 구분 | EFS | BitLocker |\n|---|---|---|\n| 대상 | NTFS의 개별 파일·폴더 | 볼륨(드라이브) 전체 |\n| 기반 | 사용자별 공개키 방식 | AES, TPM 칩과 연동(TPM이 없으면 USB의 시작 키 등으로 사용 가능) |\n| 막으려는 위협 | 같은 PC의 다른 사용자, 디스크 분리 열람 | PC·디스크의 분실과 도난 |\n\n## 기본 공유와 널 세션\nWindows는 관리 목적으로 숨은 공유를 자동으로 만든다. 이름 끝의 `$`는 네트워크 목록에 보이지 않는 숨김 공유라는 뜻이다.\n\n| 공유 | 용도 |\n|---|---|\n| `C$`, `D$` | 드라이브 전체의 원격 관리 |\n| `ADMIN$` | Windows 설치 폴더(`%SystemRoot%`)의 원격 관리 |\n| `IPC$` | 프로세스 간 통신(명명된 파이프). 널 세션이 이 공유를 이용한다 |\n\n- `net share C$ /delete` 로 지울 수 있지만 재시작하면 다시 생긴다. 자동 생성을 막으려면 레지스트리 `HKLM\\SYSTEM\\CurrentControlSet\\Services\\LanmanServer\\Parameters` 의 `AutoShareServer`(서버) 또는 `AutoShareWks`(PC) 값을 0으로 둔다. 이 설정은 `IPC$` 에는 적용되지 않는다. `IPC$` 는 지울 수 없으므로 아래처럼 익명 접근을 제한한다.\n- **널 세션(Null Session)** 은 사용자 이름과 비밀번호 없이 `IPC$` 에 맺는 익명 연결이다. 계정 이름과 공유 목록이 새어 나갈 수 있다.\n- 대응: 로컬 보안 정책에서 'SAM 계정과 공유의 익명 열거 허용 안 함'을 사용하고, 외부에서 들어오는 TCP 139·445 포트를 막는다.\n\n## 레지스트리 루트 키\n| 루트 키 | 내용 |\n|---|---|\n| HKEY_LOCAL_MACHINE (HKLM) | 컴퓨터 전체의 하드웨어·소프트웨어·보안 설정 |\n| HKEY_CURRENT_USER (HKCU) | 현재 로그온한 사용자의 설정. HKU에 있는 해당 사용자 부분을 가리킨다 |\n| HKEY_CLASSES_ROOT (HKCR) | 파일 확장자와 프로그램의 연결, COM 등록 정보 |\n| HKEY_USERS (HKU) | 기본 사용자와 로드된 사용자 프로필의 설정 |\n| HKEY_CURRENT_CONFIG (HKCC) | 현재 하드웨어 프로필 |\n\n**하이브(Hive)** 는 레지스트리를 저장한 파일 묶음이다. SAM, SECURITY, SOFTWARE, SYSTEM 하이브는 `%SystemRoot%\\System32\\config` 에 있고, 사용자별 설정은 프로필 폴더의 `NTUSER.DAT` 에 있다.\n\n## 자동 실행 키 점검\n악성코드는 재부팅해도 살아남으려고 자동 실행 키에 자신을 등록한다. 점검할 기본 위치는 네 곳이다.\n\n```\nHKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run\nHKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\RunOnce\nHKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run\nHKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\RunOnce\n```\n\nRun은 로그온할 때마다, RunOnce는 한 번만 실행하고 지워진다.\n\n## 점검에 쓰는 명령\n| 명령 | 용도 |\n|---|---|\n| `net user` | 로컬 계정 목록·정보, 계정 사용 중지(`/active:no`) |\n| `net localgroup administrators` | 관리자 그룹 구성원 확인 |\n| `net share` | 공유 목록 확인과 삭제 |\n| `sc query` | 서비스 상태 조회 |\n| `sc config 서비스명 start= disabled` | 서비스를 사용 안 함으로 변경 |\n| `icacls` | 파일·폴더의 ACL 조회와 변경 |\n\n> 암기: EFS는 파일, BitLocker는 볼륨. HKCR은 확장자 연결, HKCC는 하드웨어 프로필.",
   "keyPoints": [
    "NTFS는 ACL과 EFS 암호화를 지원하지만 FAT32는 지원하지 않는다.",
    "NTFS 권한은 누적되며, 같은 단계에서는 거부가 허용보다 우선한다.",
    "EFS는 파일·폴더 단위, BitLocker는 볼륨 단위로 암호화한다.",
    "기본 공유 C$, ADMIN$의 자동 생성을 막으려면 AutoShareServer 또는 AutoShareWks 값을 0으로 설정한다. IPC$에는 적용되지 않는다.",
    "HKCU는 현재 사용자, HKLM은 컴퓨터 전체, HKCR은 확장자 연결, HKU는 사용자 프로필, HKCC는 현재 하드웨어 프로필 정보를 담는다.",
    "Run 키는 로그온할 때마다, RunOnce 키는 한 번만 프로그램을 실행하므로 악성코드 점검 대상이다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn - File System Functionality Comparison",
     "url": "https://learn.microsoft.com/en-us/windows/win32/fileio/filesystem-functionality-comparison"
    },
    {
     "title": "Microsoft Learn - Order of ACEs in a DACL",
     "url": "https://learn.microsoft.com/en-us/windows/win32/secauthz/order-of-aces-in-a-dacl"
    },
    {
     "title": "Microsoft Learn - Remove administrative shares",
     "url": "https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/remove-administrative-shares"
    },
    {
     "title": "Microsoft Learn - Predefined Keys",
     "url": "https://learn.microsoft.com/en-us/windows/win32/sysinfo/predefined-keys"
    },
    {
     "title": "Microsoft Learn - Run and RunOnce Registry Keys",
     "url": "https://learn.microsoft.com/en-us/windows/win32/setupapi/run-and-runonce-registry-keys"
    }
   ]
  },
  {
   "id": "ew1-u02-c03",
   "summary": "감사 정책은 어떤 사건을 보안 로그에 남길지 정한다. '로그온 이벤트'와 '계정 로그온 이벤트'의 차이, 주요 이벤트 ID와 로그온 유형 번호, 암호·계정 잠금 정책을 묻는 문제가 많다.",
   "body": "## 감사 정책 항목\n감사 정책(Audit Policy)은 보안 로그에 남길 사건의 종류를 정하는 설정이다. 항목마다 **성공**과 **실패**를 따로 고른다. 기본 감사 정책은 9개 항목이다.\n\n| 항목 | 기록하는 것 |\n|---|---|\n| 계정 로그온 이벤트 | 이 컴퓨터가 계정을 **검증**한 사건. 도메인 계정이면 도메인 컨트롤러에 남는다 |\n| 로그온 이벤트 | 이 컴퓨터에 **로그온·로그오프**한 사건. 접속한 컴퓨터에 남는다 |\n| 계정 관리 | 계정·그룹의 생성, 변경, 삭제 |\n| 개체 액세스 | 파일, 폴더, 레지스트리 키, 프린터 접근 |\n| 권한 사용 | 사용자 권한(특권)의 행사 |\n| 정책 변경 | 감사 정책, 사용자 권한 할당 등의 변경 |\n| 프로세스 추적 | 프로세스의 생성과 종료 |\n| 시스템 이벤트 | 시스템 시작·종료, 보안 로그에 영향을 주는 사건 |\n| 디렉터리 서비스 액세스 | 액티브 디렉터리 개체 접근 |\n\n- 도메인 계정으로 PC에 로그온하면, 도메인 컨트롤러에는 계정 로그온 이벤트가, 그 PC에는 로그온 이벤트가 남는다.\n- **개체 액세스**는 정책만 켜서는 기록되지 않는다. 감시할 파일이나 폴더의 속성에서 감사 대상(SACL)도 지정해야 한다.\n\n## 주요 이벤트 ID\n| ID | 의미 |\n|---|---|\n| 4624 / 4625 | 로그온 성공 / 로그온 실패 |\n| 4634 | 로그오프(세션 종료) |\n| 4648 | 명시적 자격 증명으로 로그온 시도(예: runas) |\n| 4672 | 새 로그온에 특수 권한 할당(관리자급 로그온) |\n| 4720 / 4726 | 사용자 계정 생성 / 삭제 |\n| 4732 | 보안이 설정된 로컬 그룹에 구성원 추가 |\n| 4740 | 사용자 계정 잠김 |\n| 1102 | 감사 로그(보안 로그) 지움 |\n| 7045 | 서비스 설치. **시스템 로그**에 남는다 |\n\n## 로그온 유형\n4624와 4625에는 로그온 유형(Logon Type)이 함께 적힌다.\n\n| 유형 | 이름 | 예 |\n|---|---|---|\n| 2 | 대화형(Interactive) | 키보드 앞에서 직접 로그온 |\n| 3 | 네트워크(Network) | 공유 폴더 접속 |\n| 4 | 일괄(Batch) | 예약 작업 |\n| 5 | 서비스(Service) | 서비스 시작 |\n| 7 | 잠금 해제(Unlock) | 잠긴 화면 풀기 |\n| 10 | 원격 대화형(RemoteInteractive) | 원격 데스크톱 |\n| 11 | 캐시된 대화형(CachedInteractive) | 도메인 컨트롤러에 연결하지 못할 때 저장된 정보로 로그온 |\n\n해석 예: 짧은 시간에 한 IP에서 4625가 수백 건 나오고 이어서 같은 IP의 4624가 나타나면 비밀번호 추측이 성공했을 가능성이 있다. 그 뒤 4720과 4732가 이어지면 공격자가 계정을 만들어 그룹에 넣은 것으로 의심한다. 1102는 흔적을 지운 정황이다.\n\n## 로그 위치와 보존\n로그 파일은 `%SystemRoot%\\System32\\winevt\\Logs` 에 `.evtx` 형식으로 저장된다(예: `Security.evtx`). 이벤트 뷰어의 로그 속성에서 최대 크기와, 가득 찼을 때의 동작을 정한다.\n\n- 오래된 이벤트부터 덮어쓰기\n- 가득 차면 파일을 보관하고 새 파일에 기록\n- 덮어쓰지 않음(직접 지울 때까지 새 이벤트가 기록되지 않음)\n\n크기가 작으면 중요한 기록이 금방 사라지므로 충분히 늘리고, 별도 로그 서버로 모아 보존한다.\n\n## 암호 정책과 계정 잠금 정책\n| 정책 | 뜻 |\n|---|---|\n| 최근 암호 기억 | 이전에 쓴 암호를 다시 쓰지 못하게 한다 |\n| 최대 / 최소 암호 사용 기간 | 바꿔야 하는 기한 / 바꾼 뒤 다시 바꿀 수 있을 때까지의 기간 |\n| 암호는 복잡성을 만족해야 함 | 대문자, 소문자, 숫자, 특수문자 등의 범주 중 3가지 이상을 쓰고 계정 이름을 넣지 않는다 |\n| 해독 가능한 암호화를 사용하여 암호 저장 | 평문 저장과 비슷하므로 **사용 안 함**으로 둔다 |\n| 계정 잠금 임계값 | 잠그기까지의 로그온 실패 횟수. **0이면 잠그지 않는다** |\n| 계정 잠금 기간 | 잠긴 상태를 유지할 시간(분). **0이면 관리자가 풀 때까지** 잠긴다 |\n| 다음 시간 후 계정 잠금 수를 원래대로 설정 | 실패 횟수를 0으로 되돌리는 시간. 잠금 기간을 정해 두었다면 그보다 길 수 없다 |\n\n최근 암호 기억은 최소 암호 사용 기간을 1일 이상으로 함께 설정해야 효과가 있다. 0일이면 연달아 여러 번 바꿔 원래 암호로 돌아갈 수 있다.\n\n> 암기: 4624 성공, 4625 실패, 4720 생성, 4726 삭제, 1102 로그 지움. 유형 2는 직접, 3은 네트워크, 10은 원격 데스크톱.",
   "keyPoints": [
    "계정 로그온 이벤트는 계정을 검증한 컴퓨터(도메인 계정이면 도메인 컨트롤러)에, 로그온 이벤트는 실제로 접속한 컴퓨터에 기록된다.",
    "개체 액세스 감사는 정책을 켜고 대상 파일·폴더에 감사 설정(SACL)도 해야 기록된다.",
    "4624는 로그온 성공, 4625는 로그온 실패, 4672는 특수 권한 할당, 4720은 계정 생성, 4732는 로컬 그룹 구성원 추가, 1102는 보안 로그 지움이다.",
    "로그온 유형 2는 대화형, 3은 네트워크, 10은 원격 데스크톱이다.",
    "서비스 설치 이벤트 7045는 보안 로그가 아니라 시스템 로그에 기록된다.",
    "계정 잠금 임계값이 0이면 계정을 잠그지 않고, 계정 잠금 기간이 0이면 관리자가 풀 때까지 잠긴다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn - Audit account logon events",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/basic-audit-account-logon-events"
    },
    {
     "title": "Microsoft Learn - 4624(S) An account was successfully logged on",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624"
    },
    {
     "title": "Microsoft Learn - Appendix L: Events to Monitor",
     "url": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor"
    },
    {
     "title": "Microsoft Learn - Account lockout threshold",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/security-policy-settings/account-lockout-threshold"
    },
    {
     "title": "Microsoft - Using SCOM to Detect Service Creation (이벤트 7045)",
     "url": "https://learn.microsoft.com/en-nz/archive/blogs/nathangau/using-scom-to-detect-service-creation"
    }
   ]
  },
  {
   "id": "ew1-u03-c01",
   "summary": "리눅스 계정 정보는 /etc/passwd, 비밀번호 해시와 에이징 정보는 /etc/shadow에 있다. 필드 순서와 해시 식별자 해석, UID 0 점검, PAM 제어 플래그의 차이, su와 root 원격 접속 제한이 핵심이다.",
   "body": "## /etc/passwd\n누구나 읽을 수 있는 계정 목록이다. 콜론(`:`)으로 나뉜 7개 필드로 이루어진다.\n\n```\nkim:x:1001:1001:Kim:/home/kim:/bin/bash\n```\n\n| 순서 | 필드 | 예 |\n|---|---|---|\n| 1 | 로그인 이름 | kim |\n| 2 | 비밀번호. `x`는 해시를 /etc/shadow에 따로 저장한다는 뜻 | x |\n| 3 | UID(사용자 번호) | 1001 |\n| 4 | GID(기본 그룹 번호) | 1001 |\n| 5 | 설명 | Kim |\n| 6 | 홈 디렉터리 | /home/kim |\n| 7 | 로그인 셸 | /bin/bash |\n\n- **UID 0은 이름과 상관없이 root와 같은 권한**을 가진다. root 말고 UID 0인 계정이 있으면 백도어를 의심한다. 점검 명령은 `awk -F: '$3==0 {print $1}' /etc/passwd` 이다.\n- 로그인할 필요가 없는 서비스 계정의 셸은 `/sbin/nologin` 이나 `/bin/false` 로 둔다.\n- /etc/group은 그룹명, 비밀번호, GID, 구성원 목록의 4개 필드다.\n\n## /etc/shadow\n일반 사용자는 읽을 수 없는 파일로 9개 필드다.\n\n```\nkim:$6$Ab3...:20819:1:90:7:::\n```\n\n| 순서 | 필드 | 예의 뜻 |\n|---|---|---|\n| 1 | 로그인 이름 | kim |\n| 2 | 비밀번호 해시 | `$6$`이므로 SHA-512 |\n| 3 | 마지막 변경일(1970-01-01부터 지난 일수) | 20819 = 2027-01-01 |\n| 4 | 최소 사용 기간 | 1일 |\n| 5 | 최대 사용 기간 | 90일 |\n| 6 | 만료 경고 기간 | 7일 전부터 경고 |\n| 7 | 만료 후 유예 기간 | 없음 |\n| 8 | 계정 만료일 | 없음 |\n| 9 | 예약 | |\n\n2번 필드는 `$식별자$솔트$해시` 모양이다.\n\n| 식별자 | 방식 |\n|---|---|\n| `$1$` | MD5(취약) |\n| `$2b$` | bcrypt |\n| `$5$` | SHA-256 |\n| `$6$` | SHA-512 |\n| `$y$` | yescrypt |\n\n2번 필드가 비어 있으면 비밀번호 없이 로그인할 수 있으므로 위험하다. `!`나 `*`로 시작하면 비밀번호로 로그인할 수 없는 상태다.\n\n## 패스워드 에이징\n- `/etc/login.defs` 의 `PASS_MAX_DAYS`, `PASS_MIN_DAYS`, `PASS_WARN_AGE` 는 **계정을 새로 만들 때만** 적용된다.\n- 이미 있는 계정은 `chage` 로 바꾼다.\n\n| chage 옵션 | 뜻 |\n|---|---|\n| `-l` | 에이징 정보 보기 |\n| `-m` / `-M` | 최소 / 최대 사용 기간 |\n| `-W` | 만료 경고 기간 |\n| `-I` / `-E` | 만료 후 유예 기간 / 계정 만료일 |\n| `-d 0` | 다음 로그인 때 비밀번호를 바꾸게 함 |\n\n## PAM\nPAM(Pluggable Authentication Modules)은 프로그램을 고치지 않고 인증 방식을 바꿔 끼우는 구조다. 설정은 `/etc/pam.d/` 에 프로그램별로 있고, 한 줄은 `모듈유형  제어플래그  모듈  인자` 순서다.\n\n| 모듈 유형 | 하는 일 |\n|---|---|\n| auth | 본인 확인(비밀번호 등) |\n| account | 계정 사용 조건 확인(만료, 접속 시간 등) |\n| password | 비밀번호 변경 |\n| session | 로그인 전후 작업(기록, 디렉터리 연결 등) |\n\n| 제어 플래그 | 성공하면 | 실패하면 |\n|---|---|---|\n| required | 다음 모듈 계속 | 최종 실패. 단 **나머지 모듈을 끝까지 실행**한 뒤 알린다 |\n| requisite | 다음 모듈 계속 | **즉시** 실패를 돌려준다 |\n| sufficient | 앞선 required 실패가 없으면 **즉시** 성공 | 무시하고 다음 모듈 계속 |\n| optional | 다음 모듈 계속 | 그 유형에 이 모듈 하나뿐일 때만 결과에 영향 |\n\n계정 잠금은 `pam_faillock.so` 로 설정한다. `deny` 는 실패 허용 횟수, `unlock_time` 은 잠금 시간(초)이다.\n\n## root 접근 제한\n- SSH: `/etc/ssh/sshd_config` 에 `PermitRootLogin no` 를 설정한다. 일반 계정으로 접속한 뒤 전환하게 하면 누가 접속했는지 남는다.\n- su: `/etc/pam.d/su` 에 `auth required pam_wheel.so use_uid` 를 두면 **wheel 그룹**의 구성원만 su로 root가 될 수 있다.\n\n> 암기: required는 끝까지 가서 실패, requisite는 바로 실패, sufficient는 바로 성공.",
   "keyPoints": [
    "/etc/passwd는 이름:비밀번호(x):UID:GID:설명:홈 디렉터리:셸의 7개 필드다.",
    "UID가 0이면 계정 이름과 관계없이 root 권한을 가지므로 root 외의 UID 0 계정을 점검한다.",
    "해시 식별자 $1$은 MD5, $5$는 SHA-256, $6$는 SHA-512, $y$는 yescrypt이다.",
    "/etc/login.defs의 에이징 설정은 새로 만드는 계정에만 적용되고, 기존 계정은 chage로 바꾼다.",
    "PAM의 required는 실패해도 나머지 모듈을 실행한 뒤 실패를 알리고, requisite는 즉시 실패를 돌려준다.",
    "pam_wheel.so를 su에 required로 설정하면 wheel 그룹 구성원만 su로 root가 될 수 있다."
   ],
   "sources": [
    {
     "title": "man7.org - shadow(5)",
     "url": "https://man7.org/linux/man-pages/man5/shadow.5.html"
    },
    {
     "title": "Debian manpages - crypt(5)",
     "url": "https://manpages.debian.org/bookworm/libcrypt-dev/crypt.5.en.html"
    },
    {
     "title": "man7.org - login.defs(5)",
     "url": "https://man7.org/linux/man-pages/man5/login.defs.5.html"
    },
    {
     "title": "man7.org - pam.conf(5)",
     "url": "https://man7.org/linux/man-pages/man5/pam.conf.5.html"
    },
    {
     "title": "man7.org - pam_wheel(8)",
     "url": "https://man7.org/linux/man-pages/man8/pam_wheel.8.html"
    }
   ]
  },
  {
   "id": "ew1-u03-c02",
   "summary": "리눅스 파일 권한은 소유자·그룹·기타에 대한 rwx와 특수 권한으로 이루어진다. umask 계산, SetUID·SetGID·Sticky bit의 숫자와 표시, find -perm으로 위험 파일을 찾는 방법이 거의 매번 출제되는 유형이다.",
   "body": "## inode와 파일 유형\ninode는 파일의 정보를 담는 구조다. 유형과 권한, 소유자, 그룹, 크기, 시각, 링크 수, 데이터 위치가 들어 있다. **파일 이름은 inode가 아니라 디렉터리**에 저장된다. `ls -l` 의 첫 글자가 파일 유형이다.\n\n| 글자 | 유형 | 글자 | 유형 |\n|---|---|---|---|\n| `-` | 일반 파일 | `b` | 블록 장치 |\n| `d` | 디렉터리 | `c` | 문자 장치 |\n| `l` | 심볼릭 링크 | `p` / `s` | 파이프 / 소켓 |\n\n## 권한과 8진수\n권한은 소유자(u), 그룹(g), 기타(o) 순서이고 r=4, w=2, x=1을 더한다. `rwxr-x---` 는 7, 5, 0이므로 750이다.\n\n| 권한 | 파일 | 디렉터리 |\n|---|---|---|\n| r | 내용 읽기 | 목록 보기 |\n| w | 내용 수정 | 파일 생성·삭제·이름 변경(x도 필요) |\n| x | 실행 | 디렉터리 안으로 들어가기 |\n\n파일 삭제는 파일 자체의 권한이 아니라 **파일이 들어 있는 디렉터리의 쓰기 권한**으로 결정된다.\n\n## umask\numask는 새로 만드는 파일과 디렉터리에서 **빼 버릴 권한**이다. 최대 권한은 파일 666, 디렉터리 777이다.\n\n| umask | 파일 | 디렉터리 |\n|---|---|---|\n| 022 | 644 | 755 |\n| 027 | 640 | 750 |\n| 077 | 600 | 700 |\n\n풀이 예: umask 027이면 디렉터리는 777에서 그룹의 w(2)와 기타의 rwx(7)를 꺼서 750이다. 파일은 666에서 그룹의 w와 기타의 rw를 꺼서 640이다. 정확히는 뺄셈이 아니라 해당 비트를 끄는 계산이므로, 666에서 027을 산술로 빼지 않는다.\n\n## 권한 변경 명령\n| 명령 | 예 |\n|---|---|\n| `chmod` | `chmod 640 a.txt`, `chmod o-w a.txt`, `chmod u+s 파일` |\n| `chown` | `chown kim:dev a.txt` (소유자와 그룹 변경) |\n| `chattr` | `chattr +i 파일` (수정·삭제·이름 변경 금지), `chattr +a 로그` (덧붙이기만 가능) |\n\n`chattr +i` 를 건 파일은 root도 그 속성을 풀기 전에는 바꿀 수 없다. 속성은 `lsattr` 로 확인한다.\n\n## 특수 권한\n| 권한 | 숫자 | 표시 | 동작 |\n|---|---|---|---|\n| SetUID | 4000 | 소유자 x 자리에 `s` | 실행하는 동안 **파일 소유자**의 권한으로 동작 |\n| SetGID | 2000 | 그룹 x 자리에 `s` | 파일: 실행 중 **파일 그룹**의 권한. 디렉터리: 새 파일이 그 디렉터리의 그룹을 물려받음 |\n| Sticky bit | 1000 | 기타 x 자리에 `t` | 디렉터리 안의 파일은 **파일 소유자, 디렉터리 소유자, root**만 삭제·이름 변경 |\n\n- 실행 권한(x)이 없는 자리에 특수 권한만 있으면 대문자 `S`, `T`로 표시된다.\n- `/usr/bin/passwd` 는 root 소유에 SetUID(`-rwsr-xr-x`, 4755)가 있어 일반 사용자도 /etc/shadow의 자기 비밀번호를 바꿀 수 있다.\n- `/tmp` 는 누구나 쓸 수 있지만 Sticky bit(`drwxrwxrwt`, 1777) 덕분에 남의 파일을 지우지 못한다.\n- root 소유의 SetUID 프로그램에 취약점이 있으면 일반 사용자가 root 권한을 얻을 수 있다. 꼭 필요한 파일 외에는 `chmod u-s` 로 없애고, 외부 저장 영역은 `nosuid` 옵션으로 마운트한다.\n\n## find로 점검하기\n| 표현 | 뜻 |\n|---|---|\n| `-perm 4755` | 권한이 정확히 4755인 것 |\n| `-perm -4000` | SetUID 비트가 **포함된** 것 |\n| `-perm /6000` | SetUID나 SetGID 중 **하나라도** 있는 것 |\n\n```\nfind / -type f -perm -4000        SetUID 파일\nfind / -type f -perm /6000        SetUID 또는 SetGID 파일\nfind / -type f -perm -2           누구나 쓸 수 있는 파일\nfind / -nouser -o -nogroup        소유자나 그룹이 없는 파일\n```\n\n계정을 지운 뒤 남은 소유자 없는 파일은, 나중에 같은 UID를 받은 사용자의 것이 되므로 지우거나 소유자를 바꾼다.\n\n> 암기: 4는 SetUID, 2는 SetGID, 1은 Sticky. 하이픈은 '모두 포함', 슬래시는 '하나라도'.",
   "keyPoints": [
    "umask는 새 파일(최대 666)과 디렉터리(최대 777)에서 끌 권한 비트이며, umask 027이면 파일 640, 디렉터리 750이다.",
    "SetUID(4000) 파일은 실행하는 동안 파일 소유자의 권한으로 동작한다.",
    "SetGID(2000)를 디렉터리에 설정하면 새로 만드는 파일이 그 디렉터리의 그룹을 물려받는다.",
    "Sticky bit(1000)가 있는 디렉터리의 파일은 파일 소유자, 디렉터리 소유자, root만 지울 수 있다.",
    "find의 -perm -4000은 SetUID가 포함된 파일을, -perm /6000은 SetUID나 SetGID 중 하나라도 있는 파일을 찾는다.",
    "find의 -nouser, -nogroup으로 소유자나 그룹이 없는 파일을 점검한다."
   ],
   "sources": [
    {
     "title": "man7.org - inode(7)",
     "url": "https://man7.org/linux/man-pages/man7/inode.7.html"
    },
    {
     "title": "man7.org - umask(2)",
     "url": "https://man7.org/linux/man-pages/man2/umask.2.html"
    },
    {
     "title": "man7.org - find(1)",
     "url": "https://man7.org/linux/man-pages/man1/find.1.html"
    },
    {
     "title": "man7.org - chattr(1)",
     "url": "https://man7.org/linux/man-pages/man1/chattr.1.html"
    }
   ]
  },
  {
   "id": "ew1-u03-c03",
   "summary": "리눅스 서버는 필요한 서비스만 켜고, 켠 서비스는 접근을 제한해야 한다. systemd 대상과 런레벨의 대응, r 계열 서비스의 위험, NFS·SSH 설정, TCP Wrapper의 적용 순서를 묻는 문제가 나온다.",
   "body": "## 런레벨과 systemd 대상\n부팅하면 커널이 첫 프로세스(PID 1)를 실행하고, 이것이 나머지 서비스를 시작한다. 예전의 init은 **런레벨**로, 지금의 systemd는 **대상(target)** 으로 동작 상태를 나눈다.\n\n| 런레벨 | systemd 대상 | 상태 |\n|---|---|---|\n| 0 | poweroff.target | 종료 |\n| 1 | rescue.target | 단일 사용자(복구) |\n| 2, 3, 4 | multi-user.target | 다중 사용자(3은 텍스트 환경) |\n| 5 | graphical.target | 그래픽 환경 |\n| 6 | reboot.target | 재시작 |\n\n서버는 그래픽 환경이 필요 없으면 `systemctl set-default multi-user.target` 으로 둔다.\n\n## 주요 디렉터리\n| 디렉터리 | 내용 |\n|---|---|\n| /etc | 설정 파일 |\n| /var | 로그, 메일처럼 계속 바뀌는 데이터 |\n| /tmp | 누구나 쓰는 임시 파일 |\n| /dev | 장치 파일. 일반 파일이 있으면 숨긴 악성 파일을 의심한다 |\n| /proc | 커널과 프로세스 정보를 보여 주는 가상 파일 시스템 |\n| /boot | 커널과 부트로더 |\n\n## 불필요한 서비스 중지\n| 명령 | 효과 |\n|---|---|\n| `systemctl stop 서비스` | 지금 멈춘다(재부팅하면 다시 켜질 수 있다) |\n| `systemctl disable 서비스` | 부팅할 때 자동으로 시작하지 않는다 |\n| `systemctl mask 서비스` | 수동으로도 시작할 수 없게 막는다 |\n\n**inetd**는 여러 서비스의 접속을 대신 기다렸다가 필요할 때 실행하는 슈퍼 데몬이다. `/etc/inetd.conf` 에서 해당 줄을 주석(#) 처리해 끈다. 이를 개선한 **xinetd**는 `/etc/xinetd.d/` 의 서비스별 파일에 `disable = yes` 로 끄고, `only_from`(허용 주소), `no_access`(차단 주소), `access_times`(시간), `instances`(동시 실행 수)로 제한한다.\n\n## r 계열 서비스\nrlogin, rsh, rexec는 통신을 암호화하지 않는 오래된 원격 접속 서비스다. 특히 rlogin과 rsh는 `/etc/hosts.equiv` 와 홈 디렉터리의 `.rhosts` 에 적힌 호스트를 믿고 **비밀번호 없이** 접속시킨다. 파일에 `+` 만 적혀 있으면 모든 호스트를 신뢰한다. 서비스를 끄고 SSH로 바꾸며, 두 파일은 삭제한다.\n\n## cron 접근 제한\n- `/etc/cron.allow` 가 있으면 거기 적힌 사용자만 crontab을 쓸 수 있고, 이때 cron.deny는 무시된다.\n- cron.allow가 없고 `/etc/cron.deny` 만 있으면 거기 적힌 사용자만 못 쓴다.\n- 이 파일들은 crontab 명령의 사용만 제한한다. 이미 등록된 작업은 계속 실행되므로 따로 지운다.\n\n## NFS 공유 설정\n`/etc/exports` 에 공유할 디렉터리와 접근할 호스트, 옵션을 적는다.\n\n| 옵션 | 뜻 |\n|---|---|\n| `ro` / `rw` | 읽기 전용 / 읽기·쓰기 |\n| `root_squash` | 클라이언트의 root를 익명 사용자로 바꾼다(기본값) |\n| `no_root_squash` | 클라이언트의 root를 그대로 인정한다(위험) |\n| `all_squash` | 모든 사용자를 익명 사용자로 바꾼다 |\n\n호스트를 `*` 로 열지 말고 필요한 주소만 적는다.\n\n## SSH 설정\n설정 파일은 `/etc/ssh/sshd_config` 이다.\n\n| 항목 | 권장 |\n|---|---|\n| `PermitRootLogin` | `no` |\n| `PermitEmptyPasswords` | `no` |\n| `PasswordAuthentication` | 공개키 인증을 쓰면 `no` |\n| `MaxAuthTries` | 접속당 인증 시도 횟수 제한(기본 6) |\n| `AllowUsers` | 접속을 허용할 계정만 지정 |\n\n## TCP Wrapper\n서비스 이름과 접속 주소로 접근을 통제한다. 먼저 맞는 규칙에서 판정이 끝난다.\n\n1. `/etc/hosts.allow` 에 맞는 규칙이 있으면 **허용**한다.\n2. 없으면 `/etc/hosts.deny` 를 보고, 맞는 규칙이 있으면 **거부**한다.\n3. 둘 다 없으면 **허용**한다.\n\n그래서 hosts.deny에 `ALL: ALL` 을 적어 모두 막고, hosts.allow에 필요한 것만 여는 방식이 안전하다. RHEL 8부터는 TCP Wrapper가 빠졌으므로 방화벽(firewalld 등)으로 대신한다.\n\n> 암기: TCP Wrapper는 allow 먼저, deny 다음, 둘 다 없으면 허용.",
   "keyPoints": [
    "런레벨 3은 multi-user.target, 5는 graphical.target, 0은 poweroff.target, 6은 reboot.target에 해당한다.",
    "rlogin과 rsh는 /etc/hosts.equiv와 .rhosts에 적힌 호스트를 신뢰해 비밀번호 없이 접속시키므로 사용하지 않는다.",
    "/etc/cron.allow가 있으면 그 안의 사용자만 crontab을 쓸 수 있고 cron.deny는 무시된다.",
    "NFS의 root_squash는 클라이언트의 root를 익명 사용자로 바꾸며 기본값이다. no_root_squash는 위험하다.",
    "TCP Wrapper는 hosts.allow, hosts.deny 순서로 검사하고 어느 쪽에도 맞지 않으면 접근을 허용한다."
   ],
   "sources": [
    {
     "title": "man7.org - runlevel(8)",
     "url": "https://man7.org/linux/man-pages/man8/runlevel.8.html"
    },
    {
     "title": "Ubuntu manpages - hosts_access(5)",
     "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/hosts_access.5.html"
    },
    {
     "title": "man7.org - exports(5)",
     "url": "https://man7.org/linux/man-pages/man5/exports.5.html"
    },
    {
     "title": "man7.org - sshd_config(5)",
     "url": "https://man7.org/linux/man-pages/man5/sshd_config.5.html"
    },
    {
     "title": "man7.org - hosts.equiv(5)",
     "url": "https://man7.org/linux/man-pages/man5/hosts.equiv.5.html"
    }
   ]
  },
  {
   "id": "ew1-u03-c05",
   "summary": "기본 로그 외에도 su 사용, 실행한 명령, FTP 전송, 웹 접속 기록이 따로 남는다. sulog·pacct·xferlog·access_log의 내용을 해석하고, 로그 순환과 원격 로그 서버로 위변조를 막는 방법을 아는 것이 핵심이다.",
   "body": "## 사용자 행위 로그\n| 로그 | 내용 | 확인 방법 |\n|---|---|---|\n| sulog | su 명령의 성공과 실패. 솔라리스는 /var/adm/sulog | 텍스트 파일 |\n| loginlog | 연속으로 실패한 로그인 시도. 솔라리스 /var/adm/loginlog | 텍스트 파일 |\n| acct / pacct | 모든 사용자가 **실행한 명령**의 기록(프로세스 계정) | `lastcomm` |\n| .bash_history | 사용자가 셸에 입력한 명령 | `history` 또는 파일 열기 |\n\n- **sulog** 한 줄은 `SU 01/08 14:24 - pts/5 kim-root` 모양이다. `+`는 성공, `-`는 실패이고, 마지막은 '원래 사용자-바꾸려는 사용자'이다.\n- **loginlog**는 기본으로 있는 파일이 아니다. 관리자가 만들어 두면, 로그인을 연속으로 실패(기본 5회)했을 때 기록된다.\n- **pacct**는 기본으로 꺼져 있는 경우가 많아 `accton` 으로 켠다. 명령 이름, 사용자, 터미널, 시작 시각이 남지만 명령의 인자는 남지 않는다.\n- **.bash_history**는 입력한 명령을 인자까지 보여 주지만, 사용자가 직접 고치거나 지울 수 있어 증거로서 믿음이 떨어진다. 실행 시각은 `HISTTIMEFORMAT` 을 설정해야 함께 남는다.\n\n## FTP 전송 로그 xferlog\n```\nFri Jan  8 14:05:33 2027 3 203.0.113.9 524288 /home/kim/plan.pdf b _ o r kim ftp 0 * c\n```\n\n| 값 | 뜻 |\n|---|---|\n| Fri Jan 8 14:05:33 2027 | 전송 시각 |\n| 3 | 전송에 걸린 시간(초) |\n| 203.0.113.9 | 접속한 원격 호스트 |\n| 524288 | 파일 크기(바이트) |\n| /home/kim/plan.pdf | 파일 이름 |\n| b | 전송 형식. b는 바이너리, a는 아스키 |\n| _ | 특수 처리. _는 없음 |\n| o | 방향. **o는 내려받기(outgoing), i는 올리기(incoming)**, d는 삭제 |\n| r | 접속 방식. r은 실제 계정, a는 익명 |\n| kim, ftp | 사용자 이름, 서비스 이름 |\n| 0, * | 인증 방식(없음), 인증된 사용자 ID(없음) |\n| c | 전송 결과. c는 완료, i는 미완료 |\n\n방향은 **서버 기준**이다. o는 파일이 서버 밖으로 나간 것이므로 정보 유출을 조사할 때 본다.\n\n## 웹 access_log\n```\n198.51.100.23 - kim [08/Jan/2027:14:10:02 +0900] \"GET /admin/ HTTP/1.1\" 403 199\n```\n\n순서대로 클라이언트 IP, 식별 정보(보통 `-`), 인증된 사용자, 시각, 요청(메서드·경로·프로토콜), **상태 코드**, 응답 크기이다. 결합(combined) 형식은 뒤에 참조 주소(Referer)와 브라우저 정보(User-Agent)를 더한다. 한 IP가 없는 경로를 잇달아 요청해 404가 몰리면 취약점 스캔을 의심한다.\n\n## 시스템별 로그 위치\n| 내용 | RHEL 계열 | 데비안·우분투 계열 |\n|---|---|---|\n| 인증, su 기록 | /var/log/secure | /var/log/auth.log |\n| 메일 | /var/log/maillog | /var/log/mail.log |\n| cron | /var/log/cron | /var/log/syslog |\n| 웹 접속(아파치) | /var/log/httpd/access_log | /var/log/apache2/access.log |\n\n솔라리스는 로그가 주로 /var/adm에 있고, 로그인 기록 파일의 이름은 utmpx와 wtmpx이다.\n\n## logrotate\n로그가 디스크를 채우지 않게 주기적으로 새 파일로 바꾸고 오래된 것을 지운다. 설정은 `/etc/logrotate.conf` 와 `/etc/logrotate.d/` 에 있다.\n\n| 지시어 | 뜻 |\n|---|---|\n| `daily` / `weekly` / `monthly` | 바꾸는 주기 |\n| `rotate 12` | 옛 로그를 12개까지 보관 |\n| `compress` | 옛 로그를 압축 |\n| `create 0600 root root` | 새 로그의 권한과 소유자 지정 |\n\n보관 기간이 법규나 내부 정책에서 정한 기간보다 짧아지지 않게 주기와 개수를 맞춘다.\n\n## journalctl\nsystemd의 저널은 바이너리라서 `journalctl` 로 본다.\n\n| 명령 | 뜻 |\n|---|---|\n| `journalctl -u sshd` | 특정 서비스의 로그 |\n| `journalctl -p err` | err와 그보다 심각한 로그 |\n| `journalctl --since \"2027-01-08\"` | 지정한 날짜 이후 |\n| `journalctl -f` / `-b` | 실시간으로 보기 / 이번 부팅 이후 |\n\n## 원격 로그 서버와 위변조 방지\n침입자는 흔적을 지우려고 로그부터 고친다. 그래서 로그를 만들자마자 다른 서버로 보낸다.\n\n```\n*.*  @192.168.0.10       UDP로 전송 (기본 포트 514)\n*.*  @@192.168.0.10      TCP로 전송\n```\n\n- 로그 서버는 접근 계정을 최소로 하고, 전송 구간은 TLS로 암호화한다.\n- 한 번 쓰면 고칠 수 없는 WORM 저장장치를 쓰거나 `chattr +a` 로 덧붙이기만 허용한다.\n- 해시값을 따로 보관해 바뀌었는지 확인한다.\n- 모든 장비의 시각을 NTP로 맞춰야 여러 로그를 이어서 분석할 수 있다.\n\n> 암기: lastcomm은 pacct, xferlog의 o는 서버에서 나감, rsyslog의 골뱅이 하나는 UDP, 둘은 TCP.",
   "keyPoints": [
    "sulog는 su 명령의 사용 기록이며 +는 성공, -는 실패를 나타낸다.",
    "acct/pacct는 사용자가 실행한 명령을 기록하며 lastcomm으로 확인한다.",
    "xferlog의 방향 표시는 서버 기준이며 o는 내려받기(outgoing), i는 올리기(incoming)이다.",
    "웹 access_log에는 클라이언트 IP, 사용자, 시각, 요청, 상태 코드, 응답 크기가 남는다.",
    "rsyslog에서 @는 UDP, @@는 TCP로 원격 로그 서버에 전송한다는 뜻이다.",
    "로그 위변조를 막으려면 원격 로그 서버, WORM 저장장치, 해시 검증, 시각 동기화를 사용한다."
   ],
   "sources": [
    {
     "title": "Ubuntu manpages - xferlog(5)",
     "url": "https://manpages.ubuntu.com/manpages/noble/man5/xferlog.5.html"
    },
    {
     "title": "GNU Accounting Utilities Manual",
     "url": "https://www.gnu.org/software/acct/manual/accounting.html"
    },
    {
     "title": "Apache HTTP Server - Log Files",
     "url": "https://httpd.apache.org/docs/2.4/logs.html"
    },
    {
     "title": "Oracle Solaris - loginlog(5)",
     "url": "https://docs.oracle.com/cd/E88353_01/html/E37852/loginlog-5.html"
    },
    {
     "title": "rsyslog - Actions",
     "url": "https://www.rsyslog.com/doc/configuration/actions.html"
    }
   ]
  },
  {
   "id": "ew1-u04-c02",
   "summary": "시스템 보안위협은 설정·권한 관리 소홀 같은 관리적 위협과 도청·변조·비인가 접근 같은 기술적 위협으로 나눈다. 소극적·적극적 공격과 침해되는 보안 속성, 비밀번호 공격별 원리와 대응을 짝짓는 문제가 자주 나온다.",
   "body": "## 관리적 위협과 기술적 위협\n| 구분 | 내용 | 예 |\n|---|---|---|\n| 관리적 위협 | 사람과 운영 절차의 허점 | 기본 비밀번호 방치, 과도한 권한 부여, 퇴사자 계정 미삭제, 패치 지연, 내부자의 정보 유출 |\n| 기술적 위협 | 시스템과 통신을 직접 노리는 행위 | 도청, 정보 유출, 데이터 위조·변조, 비인가 접근, 서비스 거부 |\n\n내부자는 이미 정당한 계정과 업무 지식을 갖고 있어 탐지가 어렵다. 직무 분리, 최소 권한, 접근 기록 점검으로 대응한다.\n\n## 소극적 공격과 적극적 공격\n| 구분 | 소극적(수동적) 공격 | 적극적(능동적) 공격 |\n|---|---|---|\n| 특징 | 정보를 엿볼 뿐 시스템에 영향을 주지 않는다 | 데이터를 바꾸거나 동작에 영향을 준다 |\n| 예 | 도청, 트래픽 분석 | 변조, 위장, 재전송, 서비스 거부 |\n| 대응 초점 | 탐지가 어려우므로 암호화로 **예방** | 완전한 예방이 어려우므로 **탐지와 복구** |\n\n트래픽 분석은 내용이 암호화돼 있어도 통신 상대, 시각, 양으로 정보를 추측하는 것이다.\n\n## 공격 형태와 침해되는 속성\n| 형태 | 설명 | 침해되는 속성 |\n|---|---|---|\n| 차단(Interruption) | 전달을 막거나 자원을 못 쓰게 한다 | 가용성 |\n| 가로채기(Interception) | 중간에서 몰래 본다 | 기밀성 |\n| 변조(Modification) | 내용을 바꾼다 | 무결성 |\n| 위조(Fabrication) | 가짜 데이터를 만들어 정당한 것처럼 넣는다 | 인증(진짜 상대인지) |\n\n## 비밀번호 공격의 종류\n| 공격 | 원리 | 효과적인 대응 |\n|---|---|---|\n| 무차별 대입(Brute Force) | 가능한 모든 조합을 시도 | 긴 비밀번호, 시도 횟수 제한 |\n| 사전 대입(Dictionary) | 자주 쓰는 단어·비밀번호 목록을 시도 | 흔한 비밀번호 사용 금지 |\n| 레인보우 테이블(Rainbow Table) | 미리 계산해 둔 해시 표로 해시값에서 비밀번호를 찾음 | **솔트** |\n| 크리덴셜 스터핑(Credential Stuffing) | 다른 사이트에서 유출된 **아이디·비밀번호 쌍**을 그대로 시도 | 비밀번호 재사용 금지, 다중 인증 |\n| 패스워드 스프레이(Password Spraying) | 흔한 비밀번호 몇 개를 **많은 계정**에 돌아가며 시도 | 다중 인증, 전체 계정의 실패를 합쳐서 감시 |\n\n- **온라인 공격**은 로그인 화면에 시도하므로 잠금과 속도 제한으로 막을 수 있다.\n- **오프라인 공격**은 유출된 해시를 공격자의 컴퓨터에서 대조하므로 계정 잠금이 소용없다. 저장 방식이 중요하다.\n- 스프레이는 계정마다 한두 번만 실패하므로 계정별 잠금 임계값에 걸리지 않는다. 한 IP에서 여러 계정의 실패가 고르게 나타나는지 본다.\n\n## 비밀번호 저장 대책\n- **솔트(Salt)**: 사용자마다 다른 무작위 값을 비밀번호에 더해 해시한다. 같은 비밀번호라도 해시가 달라지고, 미리 만든 표를 쓸 수 없다. 솔트는 해시와 함께 저장하며 비밀일 필요는 없다.\n- **반복 해시(키 스트레칭)**: 해시를 많이 반복해 한 번 시도하는 데 드는 시간을 늘린다. PBKDF2, bcrypt, scrypt, Argon2가 대표적이다.\n- MD5나 SHA-256을 한 번만 적용한 저장은 계산이 너무 빨라 적합하지 않다.\n\n계산 예: 대문자·소문자·숫자 62종으로 만든 8자 비밀번호는 62의 8제곱으로 약 218조 개다. 1초에 100억 번 해시를 계산하면 약 6시간에 모두 시도한다. 4자를 늘려 12자가 되면 62의 4제곱, 약 1,478만 배의 시간이 더 든다. 반복 해시로 시도 한 번이 1만 배 느려지면 걸리는 시간도 1만 배가 된다.\n\n## 관리적 대응\n1. 보안 설정: 기본 계정과 비밀번호 변경, 불필요한 서비스 중지\n2. 패치 관리: 시험한 뒤 신속히 적용\n3. 인증 강화: 다중 인증(MFA), 로그인 실패 제한\n4. 권한 관리: 최소 권한, 퇴사·이동 시 즉시 회수\n5. 교육과 점검: 임직원 교육, 정기 취약점 점검\n\n> 암기: 스터핑은 유출된 쌍, 스프레이는 한 비밀번호를 여러 계정에. 레인보우 테이블에는 솔트.",
   "keyPoints": [
    "소극적 공격(도청, 트래픽 분석)은 기밀성을 침해하며 예방이 중요하고, 적극적 공격(변조, 위장, 재전송, 서비스 거부)은 탐지와 복구가 중요하다.",
    "차단은 가용성, 가로채기는 기밀성, 변조는 무결성, 위조는 인증을 침해한다.",
    "크리덴셜 스터핑은 다른 곳에서 유출된 아이디·비밀번호 쌍을 시도하고, 패스워드 스프레이는 흔한 비밀번호를 많은 계정에 시도한다.",
    "솔트는 사용자마다 다른 무작위 값을 더해 레인보우 테이블을 무력화하며 비밀로 할 필요는 없다.",
    "PBKDF2, bcrypt, scrypt, Argon2 같은 반복 해시는 시도 한 번의 비용을 늘려 오프라인 공격을 늦춘다.",
    "유출된 해시를 대조하는 오프라인 공격에는 계정 잠금이 효과가 없다."
   ],
   "sources": [
    {
     "title": "OWASP - Password Storage Cheat Sheet",
     "url": "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html"
    },
    {
     "title": "OWASP - Credential Stuffing Prevention Cheat Sheet",
     "url": "https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html"
    },
    {
     "title": "MITRE ATT&CK - T1110 Brute Force",
     "url": "https://attack.mitre.org/techniques/T1110/"
    },
    {
     "title": "RFC 4949 - Internet Security Glossary",
     "url": "https://www.rfc-editor.org/rfc/rfc4949.txt"
    }
   ]
  },
  {
   "id": "ew1-u04-c03",
   "summary": "사회공학은 사람을 속여 침입의 발판을 만들고, APT는 이를 이용해 특정 조직을 오랫동안 공격한다. 공격 이름의 구분, 사이버 킬체인 7단계의 순서와 단계별 대응, MITRE ATT&CK의 전술과 기술의 차이가 핵심이다.",
   "body": "## 사회공학 공격의 구분\n사회공학(Social Engineering)은 기술적 취약점이 아니라 사람의 신뢰, 두려움, 호기심을 이용한다.\n\n| 공격 | 핵심 특징 | 대응 |\n|---|---|---|\n| 스피어 피싱(Spear Phishing) | **특정인·특정 조직**에 맞춘 내용의 메일 | 첨부파일 격리 분석, 모의 훈련 |\n| 워터링 홀(Watering Hole) | 표적이 **자주 가는 웹사이트**를 미리 감염 | 브라우저 패치, 웹 격리 |\n| 공급망 공격(Supply Chain Attack) | 표적이 쓰는 **소프트웨어·업데이트·협력사**를 먼저 침해 | 서명 검증, SBOM 관리, 협력사 점검 |\n| BEC(Business Email Compromise) | 임원·거래처의 메일을 사칭하거나 탈취해 **송금**을 유도 | 계좌 변경은 전화 등 **다른 경로로 재확인** |\n| 파밍(Pharming) | DNS나 hosts 파일을 조작해 바른 주소를 쳐도 가짜 사이트로 이동 | DNS 보호, 인증서 확인 |\n| 스미싱(Smishing) | 문자(SMS)의 링크로 유도 | 출처 불명 앱 설치 차단 |\n| 큐싱(Qshing) | **QR코드**로 가짜 사이트나 악성 앱에 연결 | 연결되는 주소 확인 |\n\nSBOM(Software Bill of Materials)은 소프트웨어에 들어 있는 구성 요소의 목록이다. 문제가 된 부품이 어디에 쓰였는지 빨리 찾을 수 있다.\n\n워터링 홀은 표적이 **스스로 찾아오기를 기다리고**, 스피어 피싱은 표적에게 **직접 보낸다**. 공급망 공격은 정상 서명이 붙은 업데이트로 퍼지기도 해서 피해 조직이 알아채기 어렵다.\n\n## APT의 특징과 진행\nAPT(지능형 지속 위협)는 충분한 자원과 기술을 가진 공격자가 특정 목표를 오랜 기간 반복해서 공격하는 것이다. 이름처럼 세 가지 특징이 있다.\n\n- **지능형(Advanced)**: 사회공학, 제로데이, 맞춤형 악성코드를 함께 쓴다.\n- **지속(Persistent)**: 들키지 않게 천천히 움직이며 몇 달 이상 머문다.\n- **위협(Threat)**: 분명한 목적을 가진 조직적인 공격자가 있다.\n\n일반적인 진행은 사전 조사 → 초기 침투 → 외부 제어 서버(C2)와 통신 → 내부 이동과 권한 확대 → 중요 정보 탐색·수집 → 유출이다. 백신 하나로 막기 어려우므로 여러 단계에서 탐지하는 다층 방어가 필요하다.\n\n## 사이버 킬체인 7단계\n록히드 마틴이 정리한 모델이다. 공격은 단계를 차례로 거쳐야 하므로 **어느 한 단계만 끊어도 공격을 막을 수 있다**는 것이 핵심이다.\n\n| 순서 | 단계 | 공격자의 행동 | 탐지·차단 |\n|---|---|---|---|\n| 1 | 정찰(Reconnaissance) | 표적 조사 | 공개 정보 최소화, 스캔 탐지 |\n| 2 | 무기화(Weaponization) | 악성 파일 제작 | 공격자 쪽에서 일어나 직접 탐지하기 어렵다. 위협 정보 활용 |\n| 3 | 전달(Delivery) | 메일, 웹, USB로 보냄 | 메일·웹 필터, 매체 통제 |\n| 4 | 악용(Exploitation) | 취약점을 이용해 코드 실행 | 패치, 실행 방지 기능 |\n| 5 | 설치(Installation) | 악성코드·백도어 설치 | EDR, 허용 목록, 자동 실행 점검 |\n| 6 | 명령 및 제어(Command and Control) | 외부 서버와 통신 | 나가는 통신 감시, C2 주소 차단 |\n| 7 | 목표 달성(Actions on Objectives) | 정보 유출, 파괴 | DLP, 망 분리, 백업 |\n\n앞 단계에서 막을수록 피해가 작다.\n\n## MITRE ATT&CK\n실제 공격에서 관찰한 행동을 정리한 공개 지식베이스다.\n\n| 용어 | 뜻 | 예 |\n|---|---|---|\n| 전술(Tactic) | 공격자의 **목적**(왜) | 자격 증명 접근 |\n| 기술(Technique) | 목적을 이루는 **방법**(어떻게) | 무차별 대입 |\n| 하위 기술(Sub-technique) | 기술을 더 자세히 나눈 것 | 패스워드 스프레이 |\n| 절차(Procedure) | 특정 공격자가 실제로 쓴 구체적 방식 | 어떤 그룹의 실제 사례 |\n\n기업(Enterprise), 모바일(Mobile), 산업제어시스템(ICS) 매트릭스가 있다. 기업용 전술은 초기 접근, 실행, 지속성, 권한 상승, 내부 이동, 수집, 명령 및 제어, 유출, 영향 등이다. 전술의 수는 개정 때 바뀐다. v20(2026년 10월 공개) 기준으로 15개이며, 예전 자료에는 14개로 적혀 있다.\n\n킬체인은 공격을 **순서가 있는 단계**로 보여 주고, ATT&CK는 각 행동을 **세밀하게 분류**해 탐지 범위의 빈틈을 점검하는 데 쓴다. ATT&CK의 전술은 반드시 순서대로 일어나지는 않는다.\n\n> 암기: 킬체인은 정찰 - 무기화 - 전달 - 악용 - 설치 - 명령 및 제어 - 목표 달성. 전술은 왜, 기술은 어떻게.",
   "keyPoints": [
    "워터링 홀은 표적이 자주 방문하는 사이트를 감염시키고, 공급망 공격은 표적이 쓰는 소프트웨어나 협력사를 먼저 침해한다.",
    "BEC는 임원이나 거래처를 사칭한 메일로 송금을 유도하므로 계좌 변경 요청은 다른 경로로 재확인한다.",
    "APT는 특정 목표를 오랜 기간 은밀하게 공격하므로 여러 단계에서 탐지하는 다층 방어가 필요하다.",
    "사이버 킬체인은 정찰, 무기화, 전달, 악용, 설치, 명령 및 제어, 목표 달성의 7단계다.",
    "킬체인은 한 단계만 끊어도 공격을 막을 수 있다는 관점이며, 앞 단계에서 막을수록 피해가 작다.",
    "MITRE ATT&CK에서 전술은 공격자의 목적(왜), 기술은 그것을 이루는 방법(어떻게)이다."
   ],
   "sources": [
    {
     "title": "Lockheed Martin - Cyber Kill Chain",
     "url": "https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html"
    },
    {
     "title": "MITRE ATT&CK - Enterprise Tactics",
     "url": "https://attack.mitre.org/tactics/enterprise/"
    },
    {
     "title": "MITRE ATT&CK - FAQ",
     "url": "https://attack.mitre.org/resources/faq/"
    },
    {
     "title": "FBI IC3 - Business Email Compromise",
     "url": "https://www.ic3.gov/CrimeInfo/BEC"
    },
    {
     "title": "NIST CSRC Glossary - advanced persistent threat",
     "url": "https://csrc.nist.gov/glossary/term/advanced_persistent_threat"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "ew1-u01-c01-q1",
   "conceptId": "ew1-u01-c01",
   "type": "mc",
   "stem": "안드로이드가 앱을 서로 격리하는 방식에 대한 설명으로 옳은 것은?",
   "choices": [
    "모든 앱을 하나의 사용자 ID로 실행하고 앱 이름으로 구분한다",
    "앱마다 고유한 사용자 ID(UID)를 주고 커널이 프로세스를 격리한다",
    "앱마다 별도의 가상 머신과 운영체제를 부팅해 실행한다",
    "앱이 쓰는 파일의 확장자를 검사해 다른 앱의 접근을 막는다"
   ],
   "answer": 1,
   "explanation": "안드로이드는 앱마다 고유한 UID를 부여하고 별도 프로세스로 실행하며, 커널이 이 UID를 기준으로 샌드박스를 만든다. 모든 앱이 같은 ID로 실행되면 서로의 데이터를 읽을 수 있어 격리가 되지 않는다. 앱마다 운영체제를 따로 부팅하거나 확장자로 구분하는 방식은 아니다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u01-c01-q2",
   "conceptId": "ew1-u01-c01",
   "type": "mc",
   "stem": "모바일 운영체제의 보안에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "iOS에서 서드파티 앱은 샌드박스 안에서 실행된다",
    "루팅한 단말은 샌드박스 같은 보호 기능이 약해질 수 있다",
    "안드로이드 앱은 반드시 공인 인증기관이 발급한 인증서로 서명해야 한다",
    "안드로이드에서 위험한 권한은 실행 중에 사용자에게 동의를 받는다"
   ],
   "answer": 2,
   "explanation": "안드로이드는 개발자가 스스로 만든 자체 서명 인증서도 허용하며, 인증기관이 발급했는지를 검증하지 않는다. 실행 코드에 Apple이 발급한 인증서의 서명을 요구하는 것은 iOS이다. iOS 앱의 샌드박스 실행, 루팅의 위험, 실행 중 권한 요청은 모두 맞는 설명이다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u01-c01-q3",
   "conceptId": "ew1-u01-c01",
   "type": "mc",
   "stem": "IoT 통신 프로토콜 MQTT와 CoAP를 비교한 설명으로 옳은 것은?",
   "choices": [
    "MQTT는 UDP 위에서, CoAP는 TCP 위에서 동작한다",
    "MQTT는 요청/응답 방식이고 CoAP는 브로커를 쓰는 발행/구독 방식이다",
    "MQTT의 TLS 포트는 5684, CoAP의 DTLS 포트는 8883이다",
    "CoAP는 UDP를 쓰므로 통신 보호에 DTLS를 사용한다"
   ],
   "answer": 3,
   "explanation": "CoAP는 UDP 기반이라 TLS 대신 DTLS로 보호하고 기본 포트는 5683, DTLS를 쓰면 5684이다. MQTT는 TCP 기반의 발행/구독 방식이며 1883, TLS를 쓰면 8883을 사용한다. 나머지 설명은 두 프로토콜의 특징을 서로 바꾸어 적은 것이다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u01-c01-q4",
   "conceptId": "ew1-u01-c01",
   "type": "mc",
   "stem": "임차해 쓰던 복합기를 반납할 때 정보 유출을 막기 위한 조치로 가장 적절한 것은?",
   "choices": [
    "내부 저장장치의 데이터를 완전 삭제하거나 저장장치를 파기한다",
    "인쇄 대기 목록을 비우고 전원을 끈 뒤 포장한다",
    "관리자 비밀번호를 공장 초기값으로 되돌려 반납한다",
    "네트워크 케이블을 분리하고 토너를 교체한다"
   ],
   "answer": 0,
   "explanation": "복합기 내부 저장장치에는 복사·스캔·출력한 문서가 남아 있을 수 있으므로 완전 삭제나 파기가 필요하다. 대기 목록을 비우거나 네트워크를 분리해도 저장장치의 데이터는 그대로 남는다. 비밀번호를 초기값으로 되돌리면 오히려 다른 사람이 접근하기 쉬워진다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u01-c01-q5",
   "conceptId": "ew1-u01-c01",
   "type": "short",
   "stem": "다음 설명의 ①, ②에 들어갈 영문 약어를 쓰시오.",
   "code": "( ① ) : 직원이 개인 소유의 스마트폰·노트북을 업무에 쓰도록 허용하는 방식\n( ② ) : 단말을 등록해 암호 정책과 기능 제한을 적용하고,\n         분실하면 원격으로 잠그거나 초기화하는 단말 관리 솔루션",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "BYOD",
     "Bring Your Own Device"
    ],
    [
     "MDM",
     "Mobile Device Management"
    ]
   ],
   "explanation": "개인 소유 단말의 업무 이용을 허용하는 방식은 BYOD(Bring Your Own Device)이다. 단말을 등록해 정책을 적용하고 분실 시 원격으로 잠그거나 초기화하는 관리 솔루션은 MDM(Mobile Device Management)이다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u01-c03-q1",
   "conceptId": "ew1-u01-c03",
   "type": "mc",
   "stem": "IaaS로 가상 서버를 빌려 웹 서비스를 운영할 때 고객의 책임에 해당하는 것은?",
   "choices": [
    "데이터센터 출입 통제",
    "물리 서버의 장애 부품 교체",
    "하이퍼바이저의 취약점 패치",
    "게스트 운영체제의 보안 패치"
   ],
   "answer": 3,
   "explanation": "IaaS에서 고객은 게스트 운영체제부터 그 위의 애플리케이션과 데이터까지 관리하므로 운영체제 패치는 고객 책임이다. 데이터센터, 물리 서버, 하이퍼바이저는 사업자가 관리한다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u01-c03-q2",
   "conceptId": "ew1-u01-c03",
   "type": "mc",
   "stem": "IaaS, PaaS, SaaS 중 어떤 서비스 모델을 쓰더라도 항상 고객이 책임지는 것끼리 묶은 것은?",
   "choices": [
    "저장한 데이터와 사용자 계정·접근 권한 관리",
    "게스트 운영체제 패치와 런타임 관리",
    "방화벽 규칙과 하이퍼바이저 관리",
    "애플리케이션 서버 설치와 물리 네트워크 관리"
   ],
   "answer": 0,
   "explanation": "데이터와 계정·접근 권한은 서비스 모델과 관계없이 고객이 책임진다. 운영체제 패치는 PaaS부터 사업자의 몫이고, 네트워크 통제도 SaaS에서는 사업자가 맡는다. 하이퍼바이저와 물리 네트워크는 어느 모델에서도 사업자 책임이다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u01-c03-q3",
   "conceptId": "ew1-u01-c03",
   "type": "mc",
   "stem": "AWS의 인스턴스 메타데이터 서비스 버전 2(IMDSv2)에 대한 설명으로 옳은 것은?",
   "choices": [
    "메타데이터를 인터넷 어디서나 조회할 수 있게 공인 주소로 제공한다",
    "임시 자격 증명을 없애고 장기 접근 키를 발급하는 방식이다",
    "PUT 요청으로 세션 토큰을 받은 뒤 그 토큰을 헤더에 넣어 조회한다",
    "토큰을 한 번 받으면 인스턴스를 지울 때까지 계속 유효하다"
   ],
   "answer": 2,
   "explanation": "IMDSv2는 먼저 PUT 요청으로 토큰을 받고 이후 요청 헤더에 토큰을 넣어야 응답하므로 단순한 SSRF로 자격 증명을 빼내기 어렵다. 주소는 VM 안에서만 접근되는 링크 로컬 주소이고, 토큰 유효 시간은 최대 6시간이다. 역할의 자격 증명은 여전히 임시 자격 증명으로 제공된다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u01-c03-q4",
   "conceptId": "ew1-u01-c03",
   "type": "mc",
   "stem": "클라우드 감사 로그에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "누가 언제 어떤 API를 호출했는지 추적할 수 있다",
    "기본 제공 기록은 보존 기간의 제한 없이 영구히 남는다",
    "로그를 운영 계정과 분리된 계정에 모으면 훼손 위험이 줄어든다",
    "CloudTrail의 데이터 이벤트는 기본 설정으로는 기록되지 않는다"
   ],
   "answer": 1,
   "explanation": "기본 제공 기록에는 보존 기간이 있다. 예를 들어 CloudTrail의 이벤트 기록과 Azure 활동 로그는 90일이므로 더 오래 보관하려면 별도 저장소로 내보내야 한다. API 호출 추적, 분리 보관, 데이터 이벤트의 기본 미기록은 모두 맞는 설명이다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u01-c03-q5",
   "conceptId": "ew1-u01-c03",
   "type": "short",
   "stem": "주요 클라우드에서 가상 서버가 자신의 정보와 임시 자격 증명을 조회할 때 쓰는 인스턴스 메타데이터 서비스의 IPv4 주소를 쓰시오.",
   "answers": [
    [
     "169.254.169.254",
     "http://169.254.169.254",
     "http://169.254.169.254/"
    ]
   ],
   "explanation": "AWS, Azure, Google Cloud 모두 링크 로컬 주소인 169.254.169.254를 사용한다. 이 주소는 해당 가상 서버 안에서만 접근할 수 있지만, 웹 서버의 SSRF 취약점을 통해 간접적으로 조회될 수 있으므로 토큰 방식을 강제한다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u02-c01-q1",
   "conceptId": "ew1-u02-c01",
   "type": "mc",
   "stem": "다음은 한 Windows 서버의 로컬 계정 목록이다. 설치할 때 만들어진 기본 관리자 계정의 이름을 바꾼 것은?",
   "code": "계정      SID\nsvc_web   S-1-5-21-1004336348-1177238915-682003330-1001\nadmin     S-1-5-21-1004336348-1177238915-682003330-1002\nhelper    S-1-5-21-1004336348-1177238915-682003330-500\nkim       S-1-5-21-1004336348-1177238915-682003330-501",
   "choices": [
    "svc_web",
    "admin",
    "helper",
    "kim"
   ],
   "answer": 2,
   "explanation": "계정 이름을 바꿔도 RID는 바뀌지 않으므로 RID가 500인 helper가 원래의 기본 관리자(Administrator)이다. admin은 이름만 관리자처럼 보일 뿐 RID가 1002이므로 나중에 만든 계정이다. kim은 RID 501이므로 기본 Guest 계정의 이름을 바꾼 것이다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u02-c01-q2",
   "conceptId": "ew1-u02-c01",
   "type": "mc",
   "stem": "Windows 보안 구성 요소와 역할을 짝지은 것으로 옳지 않은 것은?",
   "choices": [
    "SRM - 로컬 계정의 비밀번호 해시를 저장하는 데이터베이스",
    "LSA - 사용자 인증과 로컬 보안 정책 관리",
    "Winlogon - 로그온 절차를 시작하고 자격 증명을 전달",
    "액세스 토큰 - 로그온한 사용자의 SID와 권한 정보를 담음"
   ],
   "answer": 0,
   "explanation": "로컬 계정과 비밀번호 해시를 저장하는 데이터베이스는 SAM이다. SRM은 커널 모드에서 객체 접근 권한을 검사하고 감사 메시지를 만드는 구성 요소다. LSA, Winlogon, 액세스 토큰의 설명은 맞다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u02-c01-q3",
   "conceptId": "ew1-u02-c01",
   "type": "mc",
   "stem": "Windows 인증 방식에 대한 설명으로 옳은 것은?",
   "choices": [
    "LM은 대소문자를 구분하고 비밀번호 전체를 한 번에 처리한다",
    "NTLM은 비밀번호를 평문으로 서버에 보내 확인받는다",
    "커버로스는 작업 그룹에 속한 PC의 로컬 로그온에 쓰는 기본 방식이다",
    "NTLMv2는 HMAC-MD5를 사용하며 NTLMv1보다 강하다"
   ],
   "answer": 3,
   "explanation": "NTLMv2는 HMAC-MD5로 응답을 만들고 클라이언트 쪽 난수와 시각을 더해 NTLMv1보다 강하다. LM은 비밀번호를 대문자로 바꾸고 7자씩 나누므로 취약하다. NTLM은 시도-응답 방식이라 비밀번호 자체를 보내지 않으며, 커버로스는 도메인 환경의 기본 방식이다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u02-c01-q4",
   "conceptId": "ew1-u02-c01",
   "type": "mc",
   "stem": "사용자 계정 컨트롤(UAC)이 켜진 상태에서 Administrators 그룹의 사용자가 로그온했을 때에 대한 설명으로 옳은 것은?",
   "choices": [
    "로그온한 뒤 실행하는 모든 프로그램이 관리자 권한으로 실행된다",
    "표준 사용자 토큰과 관리자 토큰이 만들어지고 평소에는 표준 토큰을 쓴다",
    "관리자 토큰만 만들어지고 프로그램마다 SID가 새로 발급된다",
    "관리자 작업을 할 때마다 로그오프하고 다시 로그온해야 한다"
   ],
   "answer": 1,
   "explanation": "UAC에서는 관리자에게 표준 사용자 토큰과 관리자 토큰이 따로 만들어지고, 바탕 화면과 일반 프로그램은 표준 토큰으로 실행된다. 관리자 권한이 필요한 작업에서 동의를 받은 뒤에만 관리자 토큰을 쓴다. 다시 로그온할 필요는 없다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u02-c01-q5",
   "conceptId": "ew1-u02-c01",
   "type": "mc",
   "stem": "다음 설명에 해당하는 Windows 기본 그룹은?",
   "code": "- 파일에 설정된 접근 권한과 관계없이 모든 파일을 백업하고 복원할 수 있다.\n- 컴퓨터에 로그온하고 시스템을 종료할 수 있다.\n- 기본 구성원은 없으며, 악용될 수 있어 구성원을 최소로 유지한다.",
   "choices": [
    "Guests",
    "Users",
    "Backup Operators",
    "Remote Desktop Users"
   ],
   "answer": 2,
   "explanation": "파일에 설정된 권한과 관계없이 모든 파일을 백업·복원할 수 있는 그룹은 Backup Operators이다. 이 권한으로 중요한 파일을 읽어 낼 수 있어 구성원을 최소화한다. Users와 Guests는 일반·임시 사용자 그룹이고, Remote Desktop Users는 원격 로그온을 허용하는 그룹이다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u02-c01-q6",
   "conceptId": "ew1-u02-c01",
   "type": "short",
   "stem": "SID의 마지막 부분으로 계정을 구별하는 상대 식별자(RID) 중, 기본 관리자(Administrator) 계정의 값 ①과 기본 손님(Guest) 계정의 값 ②를 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "500"
    ],
    [
     "501"
    ]
   ],
   "explanation": "기본 관리자 계정의 RID는 500, 손님 계정의 RID는 501로 모든 Windows에서 같다. 이후에 만든 일반 계정에는 1000 이상의 값이 붙는다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u02-c02-q1",
   "conceptId": "ew1-u02-c02",
   "type": "mc",
   "stem": "다음과 같이 NTFS 폴더에 권한이 직접 지정되어 있다. 영업팀과 계약직 그룹에 모두 속한 사용자가 이 PC에서 폴더를 열 때 실제로 갖는 권한은?",
   "code": "폴더: D:\\계약서 (상속받은 권한 없음, 모두 직접 지정)\n  영업팀 그룹  : 읽기 허용, 쓰기 허용\n  계약직 그룹  : 읽기 허용, 쓰기 거부",
   "choices": [
    "읽기와 쓰기 모두 가능",
    "읽기만 가능",
    "쓰기만 가능",
    "읽기와 쓰기 모두 불가"
   ],
   "answer": 1,
   "explanation": "두 그룹의 허용 권한은 누적되지만, 같은 단계에서는 거부가 허용보다 우선한다. 쓰기는 계약직 그룹에서 명시적으로 거부됐으므로 쓸 수 없고, 읽기는 두 그룹 모두 허용했으므로 가능하다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u02-c02-q2",
   "conceptId": "ew1-u02-c02",
   "type": "mc",
   "stem": "EFS와 BitLocker에 대한 설명으로 옳은 것은?",
   "choices": [
    "EFS는 FAT32 볼륨에서도 사용할 수 있다",
    "BitLocker는 선택한 파일 하나하나를 사용자별 키로 암호화한다",
    "BitLocker는 TPM이 없으면 어떤 방법으로도 사용할 수 없다",
    "BitLocker는 볼륨 전체를 암호화해 분실·도난 시 데이터 노출을 막는다"
   ],
   "answer": 3,
   "explanation": "BitLocker는 볼륨 전체를 암호화해 기기를 잃어버렸을 때 데이터가 읽히는 것을 막는다. TPM과 함께 쓸 때 보호 효과가 가장 크지만, 시작 키 등을 이용해 TPM 없이도 쓸 수 있다. 파일 단위 암호화는 EFS의 특징이며 EFS는 NTFS에서만 동작한다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u02-c02-q3",
   "conceptId": "ew1-u02-c02",
   "type": "mc",
   "stem": "Windows의 기본 공유와 널 세션에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "net share 명령으로 C$를 삭제하면 재시작한 뒤에도 다시 생기지 않는다",
    "공유 이름 끝의 $는 네트워크 목록에 보이지 않는 숨김 공유를 뜻한다",
    "널 세션은 계정 정보 없이 IPC$에 맺는 익명 연결이다",
    "ADMIN$는 Windows 설치 폴더를 원격으로 관리하기 위한 공유이다"
   ],
   "answer": 0,
   "explanation": "net share로 지운 기본 공유는 재시작하면 자동으로 다시 만들어진다. 계속 막으려면 LanmanServer의 Parameters 키에서 AutoShareServer(서버)나 AutoShareWks(PC) 값을 0으로 설정해야 한다. 숨김 공유의 의미, 널 세션, ADMIN$의 설명은 맞다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u02-c02-q4",
   "conceptId": "ew1-u02-c02",
   "type": "mc",
   "stem": "파일 확장자와 연결 프로그램에 대한 정보, COM 객체 등록 정보를 담고 있는 레지스트리 루트 키는?",
   "choices": [
    "HKEY_CURRENT_CONFIG",
    "HKEY_USERS",
    "HKEY_CLASSES_ROOT",
    "HKEY_CURRENT_USER"
   ],
   "answer": 2,
   "explanation": "HKEY_CLASSES_ROOT(HKCR)는 파일 형식(확장자)과 프로그램의 연결, COM 등록 정보를 담는다. HKEY_CURRENT_CONFIG는 현재 하드웨어 프로필, HKEY_USERS는 사용자 프로필들의 설정, HKEY_CURRENT_USER는 현재 로그온한 사용자의 설정이다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u02-c02-q5",
   "conceptId": "ew1-u02-c02",
   "type": "mc",
   "stem": "감염이 의심되는 PC에서, 사용자가 로그온할 때마다 자동으로 실행되는 프로그램을 확인하려고 한다. 가장 먼저 점검할 레지스트리 위치로 적절한 것은?",
   "choices": [
    "HKLM\\SAM",
    "HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run",
    "HKCC\\System\\CurrentControlSet",
    "HKCR\\.txt"
   ],
   "answer": 1,
   "explanation": "CurrentVersion 아래의 Run 키에 등록된 프로그램은 사용자가 로그온할 때마다 실행되므로 악성코드가 재부팅 후에도 살아남는 데 자주 이용한다. HKLM\\SAM은 로컬 계정 데이터베이스이고, HKCC는 하드웨어 프로필, HKCR의 확장자 키는 파일 연결 정보이다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u02-c02-q6",
   "conceptId": "ew1-u02-c02",
   "type": "short",
   "stem": "Windows 보안 점검에 쓰는 명령이다. 빈칸 ①, ②에 들어갈 말을 쓰시오.",
   "code": "net ( ① )          공유 폴더와 기본 공유 목록을 확인한다\nsc  ( ② )          서비스의 실행 상태를 조회한다",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "share"
    ],
    [
     "query",
     "queryex"
    ]
   ],
   "explanation": "net share는 현재 공유 중인 폴더와 기본 공유(C$, ADMIN$, IPC$)를 보여 준다. sc query는 서비스의 상태를 조회하는 명령이며, 서비스를 사용 안 함으로 바꿀 때는 sc config를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u02-c03-q1",
   "conceptId": "ew1-u02-c03",
   "type": "mc",
   "stem": "사용자가 도메인 계정으로 도메인에 가입된 업무용 PC에 로그온했다. '계정 로그온 이벤트' 감사 기록이 남는 곳은?",
   "choices": [
    "로그온한 업무용 PC의 시스템 로그",
    "계정을 검증한 도메인 컨트롤러의 보안 로그",
    "같은 네트워크에 있는 모든 PC의 보안 로그",
    "도메인 컨트롤러의 응용 프로그램 로그"
   ],
   "answer": 1,
   "explanation": "계정 로그온 이벤트는 계정을 검증한 컴퓨터에 기록되므로 도메인 계정이면 도메인 컨트롤러의 보안 로그에 남는다. 실제로 접속한 업무용 PC에는 '로그온 이벤트'가 보안 로그에 남는다. 시스템 로그나 응용 프로그램 로그는 감사 기록을 남기는 곳이 아니다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u02-c03-q2",
   "conceptId": "ew1-u02-c03",
   "type": "mc",
   "stem": "다음은 서버 보안 로그를 시간순으로 정리한 것이다. 가장 적절한 해석은?",
   "code": "02:10~02:14  4625  유형 3  203.0.113.7  administrator  (312건)\n02:14        4624  유형 3  203.0.113.7  administrator\n02:16        4720  새 계정 support1\n02:16        4732  support1 -> Administrators 그룹\n02:20        1102",
   "choices": [
    "원격 데스크톱으로 접속한 관리자가 비밀번호를 바꾸고 정기 점검을 마쳤다",
    "서버가 재시작되면서 서비스 계정들이 자동으로 로그온하고 로그가 보관됐다",
    "사용자가 화면 잠금을 풀다가 여러 번 틀린 뒤 공유 폴더를 만들었다",
    "비밀번호 추측이 성공한 뒤 새 계정이 만들어져 관리자 그룹에 추가되고 로그가 지워졌다"
   ],
   "answer": 3,
   "explanation": "같은 IP에서 로그온 실패(4625)가 반복되다가 성공(4624)했고, 이후 계정 생성(4720), 로컬 그룹 구성원 추가(4732), 감사 로그 지움(1102)이 이어졌다. 비밀번호 추측에 성공한 공격자가 계정을 만들어 권한을 확보하고 흔적을 지운 흐름이다. 유형 3은 네트워크 로그온이므로 원격 데스크톱(10), 서비스(5), 잠금 해제(7)와 맞지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u02-c03-q3",
   "conceptId": "ew1-u02-c03",
   "type": "mc",
   "stem": "원격 데스크톱(RDP)으로 서버에 접속해 성공했을 때 이벤트 4624에 기록되는 로그온 유형은?",
   "choices": [
    "2",
    "3",
    "10",
    "5"
   ],
   "answer": 2,
   "explanation": "원격 데스크톱 접속은 유형 10(RemoteInteractive)으로 기록된다. 유형 2는 키보드 앞에서 직접 하는 대화형 로그온, 유형 3은 공유 폴더 접속 같은 네트워크 로그온, 유형 5는 서비스 시작이다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u02-c03-q4",
   "conceptId": "ew1-u02-c03",
   "type": "mc",
   "stem": "Windows 이벤트 로그와 감사에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "새 서비스가 설치될 때 남는 이벤트 7045는 보안 로그에서 확인한다",
    "특정 폴더의 접근을 감사하려면 개체 액세스 정책과 함께 그 폴더에도 감사 설정을 해야 한다",
    "이벤트 4672는 새 로그온에 특수 권한이 할당됐다는 뜻이다",
    "이벤트 로그 파일은 기본적으로 winevt\\Logs 폴더에 evtx 형식으로 저장된다"
   ],
   "answer": 0,
   "explanation": "이벤트 7045는 시스템 로그에 기록된다. 개체 액세스 감사에 대상 개체의 감사 설정(SACL)이 필요하다는 점, 4672가 관리자급 로그온을 나타낸다는 점, 로그 파일의 위치와 형식은 모두 맞다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u02-c03-q5",
   "conceptId": "ew1-u02-c03",
   "type": "mc",
   "stem": "계정 잠금 정책을 다음과 같이 설정했다. 이 설정에 대한 설명으로 옳은 것은?",
   "code": "계정 잠금 임계값                         : 5번의 잘못된 로그온 시도\n계정 잠금 기간                           : 0분\n다음 시간 후 계정 잠금 수를 원래대로 설정 : 30분",
   "choices": [
    "로그온에 실패해도 계정이 잠기지 않는다",
    "5번 실패하면 계정이 잠기고 30분 뒤 자동으로 풀린다",
    "5번 실패하면 계정이 잠기고 관리자가 풀어 줄 때까지 잠긴다",
    "계정이 잠기는 즉시 비밀번호가 초기화된다"
   ],
   "answer": 2,
   "explanation": "임계값이 5이므로 로그온에 5번 실패하면 계정이 잠긴다. 잠금 기간이 0이면 시간이 지나도 풀리지 않고 관리자가 직접 풀어야 한다. 30분은 잠기기 전에 실패 횟수를 0으로 되돌리는 시간이며, 계정을 잠그지 않으려면 임계값을 0으로 해야 한다.",
   "difficulty": 3
  },
  {
   "id": "ew1-u02-c03-q6",
   "conceptId": "ew1-u02-c03",
   "type": "short",
   "stem": "Windows 보안 로그의 이벤트 ID를 숫자로 쓰시오.",
   "code": "① 계정 로그온에 실패했다\n② 사용자 계정이 만들어졌다\n③ 감사 로그(보안 로그)가 지워졌다",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "4625"
    ],
    [
     "4720"
    ],
    [
     "1102"
    ]
   ],
   "explanation": "로그온 실패는 4625, 사용자 계정 생성은 4720, 감사 로그를 지운 사건은 1102이다. 로그온 성공은 4624, 계정 삭제는 4726이므로 헷갈리지 않도록 짝지어 외운다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u03-c01-q1",
   "conceptId": "ew1-u03-c01",
   "type": "mc",
   "stem": "다음 /etc/passwd 내용에서 보안상 가장 먼저 조사해야 할 계정은?",
   "code": "root:x:0:0:root:/root:/bin/bash\nbin:x:1:1:bin:/bin:/sbin/nologin\napache:x:48:48:Apache:/usr/share/httpd:/sbin/nologin\nbackup:x:0:1002::/home/backup:/bin/bash\nlee:x:1003:1003::/home/lee:/bin/bash",
   "choices": [
    "bin",
    "backup",
    "apache",
    "lee"
   ],
   "answer": 1,
   "explanation": "backup 계정은 세 번째 필드인 UID가 0이므로 이름과 상관없이 root와 같은 권한을 가진다. 공격자가 몰래 만들어 둔 백도어 계정일 수 있어 먼저 조사한다. bin과 apache는 로그인할 수 없는 셸을 쓰는 시스템 계정이고, lee는 평범한 일반 계정이다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u03-c01-q2",
   "conceptId": "ew1-u03-c01",
   "type": "mc",
   "stem": "다음 /etc/shadow 항목에 대한 설명으로 옳은 것은? (20819는 2027년 1월 1일이다)",
   "code": "kim:$6$Ab3dEf$k9...:20819:1:90:7:::",
   "choices": [
    "비밀번호 해시는 MD5 방식으로 만들어졌다",
    "비밀번호를 바꾼 뒤 7일이 지나야 다시 바꿀 수 있다",
    "비밀번호의 최대 사용 기간은 90일이다",
    "계정이 2027년 1월 1일에 만료된다"
   ],
   "answer": 2,
   "explanation": "다섯 번째 필드가 최대 사용 기간이므로 90일이다. 해시 식별자 $6$는 SHA-512이고, 다시 바꿀 수 있을 때까지의 최소 기간은 네 번째 필드인 1일이며 7은 만료 경고 기간이다. 20819는 마지막으로 비밀번호를 바꾼 날이고, 계정 만료일 필드는 비어 있다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u03-c01-q3",
   "conceptId": "ew1-u03-c01",
   "type": "mc",
   "stem": "PAM 제어 플래그에 대한 설명으로 옳은 것은?",
   "choices": [
    "required 모듈이 실패하면 나머지 모듈을 실행하지 않고 즉시 실패를 돌려준다",
    "sufficient 모듈이 실패하면 인증 전체가 즉시 실패한다",
    "optional 모듈이 실패하면 다른 모듈의 결과와 관계없이 인증이 실패한다",
    "requisite 모듈이 실패하면 나머지 모듈을 실행하지 않고 즉시 실패를 돌려준다"
   ],
   "answer": 3,
   "explanation": "requisite는 실패하는 순간 바로 실패를 돌려준다. required는 실패해도 나머지 모듈을 끝까지 실행한 뒤 최종 실패로 처리하므로 어느 단계에서 실패했는지 드러나지 않는다. sufficient의 실패는 무시하고 다음 모듈로 넘어가며, optional은 그 유형에 모듈이 하나뿐일 때만 결과에 영향을 준다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u03-c01-q4",
   "conceptId": "ew1-u03-c01",
   "type": "mc",
   "stem": "/etc/pam.d/su의 auth 설정이 다음과 같다. wheel 그룹에 속하지 않은 일반 사용자 park이 su를 실행하고 root 비밀번호를 정확히 입력했을 때의 결과는?",
   "code": "auth  sufficient  pam_rootok.so\nauth  required    pam_wheel.so use_uid\nauth  required    pam_unix.so",
   "choices": [
    "pam_wheel.so가 실패했으므로 나머지 모듈을 실행한 뒤 거부된다",
    "비밀번호가 맞으므로 root로 전환된다",
    "pam_rootok.so가 실패하는 즉시 비밀번호를 묻지 않고 거부된다",
    "pam_rootok.so가 성공해 비밀번호 없이 root로 전환된다"
   ],
   "answer": 0,
   "explanation": "park은 root가 아니므로 sufficient인 pam_rootok.so는 실패하지만 이 실패는 무시된다. 다음 pam_wheel.so는 wheel 그룹이 아니어서 실패하고, required이므로 pam_unix.so까지 실행한 뒤 최종적으로 거부된다. 비밀번호가 맞아도 앞선 required 실패는 되돌릴 수 없다.",
   "difficulty": 3
  },
  {
   "id": "ew1-u03-c01-q5",
   "conceptId": "ew1-u03-c01",
   "type": "mc",
   "stem": "이미 사용 중인 계정 kim의 비밀번호 최대 사용 기간을 60일로 바꾸는 방법으로 옳은 것은?",
   "choices": [
    "/etc/login.defs의 PASS_MAX_DAYS를 60으로 고친다",
    "chage -M 60 kim을 실행한다",
    "chage -m 60 kim을 실행한다",
    "chage -W 60 kim을 실행한다"
   ],
   "answer": 1,
   "explanation": "기존 계정의 최대 사용 기간은 chage의 -M 옵션으로 바꾼다. /etc/login.defs의 값은 계정을 새로 만들 때만 적용되어 이미 있는 계정에는 영향을 주지 않는다. -m은 최소 사용 기간, -W는 만료 경고 기간이다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u03-c01-q6",
   "conceptId": "ew1-u03-c01",
   "type": "short",
   "stem": "/etc/shadow의 비밀번호 해시 앞부분으로 알 수 있는 해시 방식을 쓰시오.",
   "code": "$1$Xy12ab$...   →  ( ① )\n$6$Qw34cd$...   →  ( ② )",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "MD5",
     "MD-5",
     "md5crypt"
    ],
    [
     "SHA-512",
     "SHA512",
     "SHA2-512",
     "sha512crypt"
    ]
   ],
   "explanation": "식별자 $1$은 MD5, $6$는 SHA-512를 뜻한다. $5$는 SHA-256, $y$는 yescrypt이다. MD5는 빠르고 오래된 방식이라 무차별 대입에 약하므로 더 강한 방식으로 바꾼다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u03-c02-q1",
   "conceptId": "ew1-u03-c02",
   "type": "mc",
   "stem": "umask 값이 027일 때 새로 만든 일반 파일과 디렉터리의 권한을 순서대로 나열한 것은?",
   "choices": [
    "644, 755",
    "650, 750",
    "640, 750",
    "750, 640"
   ],
   "answer": 2,
   "explanation": "파일은 666에서, 디렉터리는 777에서 umask에 켜진 비트를 끈다. 027은 그룹의 쓰기와 기타의 모든 권한을 끄므로 파일은 640, 디렉터리는 750이 된다. 644와 755는 umask 022일 때의 결과이다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u03-c02-q2",
   "conceptId": "ew1-u03-c02",
   "type": "mc",
   "stem": "ls -l로 본 권한이 다음과 같은 파일에 대한 설명으로 옳은 것은?",
   "code": "-rwsr-xr-x 1 root root 32656 May 14  2022 /usr/bin/passwd",
   "choices": [
    "일반 사용자가 실행하면 실행하는 동안 root의 권한으로 동작한다",
    "root 그룹의 구성원만 실행할 수 있다",
    "파일 소유자만 이 파일을 지울 수 있게 보호된다",
    "8진수로 나타내면 2755이다"
   ],
   "answer": 0,
   "explanation": "소유자의 실행 자리에 s가 있으므로 SetUID가 설정된 파일이고, 소유자인 root의 권한으로 동작한다. 기타 사용자에게도 실행 권한(x)이 있어 누구나 실행할 수 있다. 8진수로는 4755이며, 삭제를 제한하는 것은 디렉터리에 설정하는 Sticky bit이다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u03-c02-q3",
   "conceptId": "ew1-u03-c02",
   "type": "mc",
   "stem": "모든 사용자가 쓸 수 있는 /tmp 디렉터리의 권한은 drwxrwxrwt이다. 일반 사용자 kim이 만든 /tmp/a.txt에 대한 설명으로 옳은 것은?",
   "choices": [
    "누구나 디렉터리에 쓸 수 있으므로 다른 일반 사용자도 지울 수 있다",
    "root도 지울 수 없고 kim만 지울 수 있다",
    "파일의 기타 권한에 w가 있으면 누구나 지울 수 있다",
    "root와 kim은 지울 수 있지만 다른 일반 사용자는 지울 수 없다"
   ],
   "answer": 3,
   "explanation": "맨 끝의 t는 Sticky bit로, 이 디렉터리의 파일은 파일 소유자, 디렉터리 소유자, root만 지우거나 이름을 바꿀 수 있다. /tmp의 소유자는 root이므로 kim과 root만 지울 수 있다. 파일 자체의 w 권한은 내용 수정에 관한 것이며 삭제 여부를 정하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u03-c02-q4",
   "conceptId": "ew1-u03-c02",
   "type": "mc",
   "stem": "시스템 전체에서 SetUID 비트가 포함된 일반 파일을 빠짐없이 찾는 명령은?",
   "choices": [
    "find / -type f -perm 4000",
    "find / -type f -perm -4000",
    "find / -type f -perm -2000",
    "find / -type f -perm -1000"
   ],
   "answer": 1,
   "explanation": "-perm -4000은 다른 권한이 무엇이든 SetUID 비트가 켜진 파일을 모두 찾는다. 앞에 기호가 없는 -perm 4000은 권한이 정확히 4000인 파일만 찾으므로 4755 같은 파일을 놓친다. 2000은 SetGID, 1000은 Sticky bit이다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u03-c02-q5",
   "conceptId": "ew1-u03-c02",
   "type": "mc",
   "stem": "개발팀(dev 그룹)이 함께 쓰는 /project 디렉터리에서, 누가 파일을 만들더라도 파일의 그룹이 dev가 되게 하려고 한다. /project의 그룹이 dev일 때 추가로 할 설정은?",
   "choices": [
    "chmod u+s /project",
    "chmod o+t /project",
    "chmod g+s /project",
    "chattr +a /project"
   ],
   "answer": 2,
   "explanation": "디렉터리에 SetGID를 설정하면 그 안에 새로 만드는 파일이 디렉터리의 그룹(dev)을 물려받는다. u+s는 SetUID, o+t는 삭제를 제한하는 Sticky bit이다. chattr +a는 덧붙이기만 허용하는 속성이라 그룹 상속과 관계가 없다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u03-c02-q6",
   "conceptId": "ew1-u03-c02",
   "type": "short",
   "stem": "다음 권한을 특수 권한까지 포함한 4자리 8진수로 쓰시오.",
   "code": "-rwsr-x---   →  ( ① )\ndrwxrwxrwt   →  ( ② )",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "4750"
    ],
    [
     "1777"
    ]
   ],
   "explanation": "소유자 자리의 s는 SetUID(4)와 실행 권한이 모두 있다는 뜻이므로 rwx=7, 그룹 r-x=5, 기타 없음=0을 더해 4750이다. 기타 자리의 t는 Sticky bit(1)와 실행 권한이 모두 있다는 뜻이므로 1777이다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u03-c03-q1",
   "conceptId": "ew1-u03-c03",
   "type": "mc",
   "stem": "TCP Wrapper가 다음과 같이 설정되어 있다. TCP Wrapper의 적용을 받는 서비스에 접속할 때의 결과로 옳은 것은?",
   "code": "# /etc/hosts.allow\nsshd: 192.168.10. EXCEPT 192.168.10.5\n\n# /etc/hosts.deny\nsshd: ALL",
   "choices": [
    "192.168.10.5에서 sshd로 접속하면 허용된다",
    "10.0.0.7에서 sshd로 접속하면 허용된다",
    "192.168.10.20에서 sshd로 접속하면 거부된다",
    "10.0.0.7에서 vsftpd로 접속하면 허용된다"
   ],
   "answer": 3,
   "explanation": "vsftpd는 hosts.allow와 hosts.deny 어느 쪽에도 맞는 규칙이 없으므로 허용된다. 192.168.10.5는 EXCEPT로 허용 규칙에서 빠져 hosts.deny의 sshd: ALL에 걸려 거부되고, 10.0.0.7의 sshd 접속도 같은 규칙으로 거부된다. 192.168.10.20은 hosts.allow에 맞으므로 sshd 접속이 허용된다.",
   "difficulty": 3
  },
  {
   "id": "ew1-u03-c03-q2",
   "conceptId": "ew1-u03-c03",
   "type": "mc",
   "stem": "rlogin, rsh 같은 r 계열 서비스를 사용하지 말아야 하는 이유로 가장 적절한 것은?",
   "choices": [
    "접속할 때마다 인증서를 새로 발급받아야 해서 속도가 느리기 때문이다",
    "신뢰하는 호스트로 등록되면 비밀번호 없이 접속되고 통신이 암호화되지 않기 때문이다",
    "root 계정이 없는 시스템에서는 동작하지 않기 때문이다",
    "방화벽이 있는 환경에서는 서비스를 설치하거나 시작할 수 없기 때문이다"
   ],
   "answer": 1,
   "explanation": "rlogin과 rsh는 hosts.equiv와 .rhosts에 적힌 호스트를 믿고 비밀번호 없이 접속시키며 통신 내용도 평문으로 흐른다. 공격자가 신뢰 호스트로 위장하거나 이 파일을 고치면 쉽게 침입할 수 있다. 그래서 서비스를 끄고 SSH를 사용한다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u03-c03-q3",
   "conceptId": "ew1-u03-c03",
   "type": "mc",
   "stem": "NFS 서버의 /etc/exports 설정 중 클라이언트의 root 사용자를 서버의 익명 사용자로 바꾸어 권한을 제한하는 옵션은?",
   "choices": [
    "root_squash",
    "no_root_squash",
    "rw",
    "sync"
   ],
   "answer": 0,
   "explanation": "root_squash는 클라이언트 root(UID 0)의 요청을 익명 사용자로 바꾸며 기본값이다. no_root_squash는 클라이언트의 root를 서버에서도 root로 인정하므로 위험하다. rw는 읽기·쓰기 허용, sync는 변경 내용을 저장한 뒤 응답하는 옵션이다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u03-c03-q4",
   "conceptId": "ew1-u03-c03",
   "type": "mc",
   "stem": "리눅스 서비스 관리와 보안 설정에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "systemctl mask로 막은 서비스는 수동으로도 시작할 수 없다",
    "sshd_config의 PermitRootLogin no는 root의 SSH 직접 로그인을 막는다",
    "xinetd에서 서비스를 끄려면 해당 서비스 파일에 disable = no를 적는다",
    "그래픽 환경에 해당하는 systemd 대상은 graphical.target이다"
   ],
   "answer": 2,
   "explanation": "xinetd에서 서비스를 끄려면 disable = yes로 설정해야 한다. disable = no는 서비스를 사용한다는 뜻이다. mask는 disable보다 강하게 서비스의 시작 자체를 막고, PermitRootLogin no와 graphical.target의 설명도 맞다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u03-c03-q5",
   "conceptId": "ew1-u03-c03",
   "type": "short",
   "stem": "crontab 명령의 사용을 제한하는 파일에 대한 설명이다. 빈칸에 들어갈 파일 이름을 쓰시오.",
   "code": "- ( ① ) 파일이 있으면, 이 파일에 적힌 사용자만 crontab을 쓸 수 있다.\n- ( ① ) 파일이 없고 ( ② ) 파일만 있으면, ( ② )에 적힌 사용자는 쓸 수 없다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "/etc/cron.allow",
     "cron.allow"
    ],
    [
     "/etc/cron.deny",
     "cron.deny"
    ]
   ],
   "explanation": "cron.allow가 있으면 거기 적힌 사용자만 crontab을 쓸 수 있고 cron.deny는 보지 않는다. cron.allow가 없고 cron.deny만 있으면 cron.deny에 적힌 사용자만 쓰지 못한다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u03-c05-q1",
   "conceptId": "ew1-u03-c05",
   "type": "mc",
   "stem": "리눅스에서 프로세스 계정(acct/pacct) 기능으로 남긴, 사용자들이 실행한 명령의 기록을 확인하는 명령은?",
   "choices": [
    "lastb",
    "lastcomm",
    "lastlog",
    "who"
   ],
   "answer": 1,
   "explanation": "lastcomm은 acct나 pacct 파일을 읽어 누가 어떤 명령을 실행했는지 보여 준다. lastb는 로그인 실패 기록(btmp), lastlog는 사용자별 마지막 로그인, who는 현재 로그인한 사용자를 보여 준다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u03-c05-q2",
   "conceptId": "ew1-u03-c05",
   "type": "mc",
   "stem": "다음 xferlog 기록에 대한 해석으로 옳은 것은?",
   "code": "Fri Jan  8 14:05:33 2027 3 203.0.113.9 524288 /home/kim/plan.pdf b _ o r kim ftp 0 * c",
   "choices": [
    "익명 사용자가 서버에 파일을 올렸다",
    "kim 계정으로 서버에 파일을 올렸고 전송이 완료됐다",
    "kim 계정으로 서버에서 파일을 내려받았지만 전송이 중단됐다",
    "kim 계정으로 서버에서 파일을 내려받았고 전송이 완료됐다"
   ],
   "answer": 3,
   "explanation": "방향을 나타내는 o는 서버에서 밖으로 나간 전송, 즉 내려받기이다. 접속 방식 r은 실제 계정이고, 맨 끝의 c는 전송 완료를 뜻한다. 올리기라면 i, 익명 접속이라면 a, 미완료라면 맨 끝이 i로 표시된다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u03-c05-q3",
   "conceptId": "ew1-u03-c05",
   "type": "mc",
   "stem": "웹 서버의 access_log에 다음과 같은 기록이 1초 안에 수십 줄 이어졌다. 가장 적절한 해석은?",
   "code": "198.51.100.23 - - [08/Jan/2027:14:10:02 +0900] \"GET /backup.zip HTTP/1.1\" 404 196\n198.51.100.23 - - [08/Jan/2027:14:10:02 +0900] \"GET /phpmyadmin/ HTTP/1.1\" 404 196\n198.51.100.23 - - [08/Jan/2027:14:10:02 +0900] \"GET /old/admin.bak HTTP/1.1\" 404 196",
   "choices": [
    "정상 사용자가 로그인해 관리자 화면을 이용했다",
    "웹 서버 내부 오류로 서비스가 중단됐다",
    "존재하지 않는 경로를 차례로 요청하는 취약점 스캔으로 의심된다",
    "웹 서버가 외부로 대량의 파일을 전송했다"
   ],
   "answer": 2,
   "explanation": "한 IP가 짧은 시간에 백업 파일이나 관리 도구의 경로를 잇달아 요청해 404(찾을 수 없음)가 몰렸으므로 취약한 경로를 찾는 자동 스캔으로 본다. 내부 오류라면 500번대 코드가 나타나고, 대량 전송이라면 200 코드와 큰 응답 크기가 보인다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u03-c05-q4",
   "conceptId": "ew1-u03-c05",
   "type": "mc",
   "stem": "침입자가 로그를 지우거나 고치는 것에 대비하는 방법으로 적절하지 않은 것은?",
   "choices": [
    "모든 사용자가 로그 파일을 수정할 수 있게 하여 서로 감시하게 한다",
    "로그를 생성 즉시 별도의 원격 로그 서버로 전송한다",
    "한 번 쓰면 수정할 수 없는 WORM 저장장치에 보관한다",
    "로그의 해시값을 따로 보관해 변조 여부를 확인한다"
   ],
   "answer": 0,
   "explanation": "누구나 로그를 수정할 수 있으면 변조가 쉬워지고 증거로서의 가치도 사라진다. 로그의 쓰기 권한은 최소로 제한해야 한다. 원격 전송, WORM 저장, 해시 검증은 모두 로그의 무결성을 지키는 방법이다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u03-c05-q5",
   "conceptId": "ew1-u03-c05",
   "type": "short",
   "stem": "빈칸에 들어갈 옵션과 기호를 쓰시오.",
   "code": "journalctl ( ① ) sshd        sshd 서비스의 로그만 본다\n*.*  ( ② )192.168.0.10       모든 로그를 TCP로 원격 로그 서버에 보낸다",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "-u",
     "u",
     "--unit"
    ],
    [
     "@@"
    ]
   ],
   "explanation": "journalctl의 -u 옵션은 특정 서비스(유닛)의 로그만 보여 준다. rsyslog 설정에서 @@는 TCP, @ 하나는 UDP로 원격 서버에 보낸다는 뜻이다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u04-c02-q1",
   "conceptId": "ew1-u04-c02",
   "type": "mc",
   "stem": "소극적(수동적) 공격에 해당하는 것은?",
   "choices": [
    "전송 중인 송금 금액을 바꾸어 전달한다",
    "이전에 가로챈 인증 메시지를 다시 보낸다",
    "서버에 대량의 요청을 보내 서비스를 멈춘다",
    "암호화된 통신의 시각과 양을 관찰해 정보를 추측한다"
   ],
   "answer": 3,
   "explanation": "통신의 시각과 양을 관찰하는 트래픽 분석은 시스템에 영향을 주지 않고 정보만 얻으므로 소극적 공격이다. 변조, 재전송, 서비스 거부는 데이터나 동작에 영향을 주는 적극적 공격이다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u04-c02-q2",
   "conceptId": "ew1-u04-c02",
   "type": "mc",
   "stem": "비밀번호를 해시로 저장할 때 사용자마다 다른 솔트(Salt)를 더하는 이유로 가장 적절한 것은?",
   "choices": [
    "해시값에서 원래 비밀번호를 복원할 수 있게 하기 위해",
    "미리 계산해 둔 해시 표(레인보우 테이블)를 쓸 수 없게 하기 위해",
    "로그인 화면에서 시도 횟수를 제한하기 위해",
    "비밀번호의 길이를 줄여 저장 공간을 아끼기 위해"
   ],
   "answer": 1,
   "explanation": "솔트가 다르면 같은 비밀번호도 해시값이 달라지므로, 미리 만든 표 하나로 여러 사용자의 비밀번호를 찾을 수 없다. 해시는 원래 값을 복원하지 않는 단방향 함수이며, 시도 횟수 제한은 계정 잠금이나 속도 제한의 역할이다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u04-c02-q3",
   "conceptId": "ew1-u04-c02",
   "type": "mc",
   "stem": "다음은 한 시간 동안 같은 IP에서 발생한 로그인 시도를 요약한 것이다. 가장 의심되는 공격은?",
   "code": "접속 IP               : 203.0.113.50\n시도한 계정 수        : 850개\n계정당 시도 횟수      : 1회\n로그인 실패 / 성공    : 847건 / 3건\n계정 잠금 임계값      : 5회 (잠긴 계정 없음)",
   "choices": [
    "한 계정을 노린 무차별 대입 공격",
    "레인보우 테이블 공격",
    "패스워드 스프레이 공격",
    "트래픽 분석 공격"
   ],
   "answer": 2,
   "explanation": "많은 계정에 한 번씩만 시도하고 계정별 실패 횟수가 잠금 임계값보다 적으므로 패스워드 스프레이로 의심한다. 한 계정을 노린 무차별 대입이라면 특정 계정에 실패가 몰려 곧 잠긴다. 레인보우 테이블은 유출된 해시를 오프라인에서 대조하는 공격이라 로그인 기록이 남지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u04-c02-q4",
   "conceptId": "ew1-u04-c02",
   "type": "mc",
   "stem": "다른 쇼핑몰에서 유출된 아이디와 비밀번호 목록으로 우리 사이트에 로그인을 시도하는 공격이 늘었다. 가장 효과적인 대응은?",
   "choices": [
    "로그인할 때 다중 인증(MFA)을 요구한다",
    "비밀번호를 저장할 때 솔트를 더해 해시한다",
    "비밀번호에 특수문자를 반드시 넣게 한다",
    "비밀번호를 데이터베이스에서 암호화해 보관한다"
   ],
   "answer": 0,
   "explanation": "크리덴셜 스터핑은 이미 알고 있는 올바른 비밀번호로 로그인하므로, 비밀번호 외의 추가 인증을 요구하는 다중 인증이 가장 효과적이다. 솔트나 암호화 저장은 우리 데이터베이스가 유출됐을 때의 대책이다. 특수문자를 넣은 비밀번호라도 다른 곳에서 이미 유출됐다면 소용이 없다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u04-c02-q5",
   "conceptId": "ew1-u04-c02",
   "type": "mc",
   "stem": "영문 소문자 26종만 쓰는 비밀번호의 길이를 6자에서 8자로 늘렸다. 가능한 모든 조합의 수는 몇 배가 되는가?",
   "choices": [
    "2배",
    "52배",
    "1,352배",
    "676배"
   ],
   "answer": 3,
   "explanation": "조합의 수는 26의 6제곱에서 26의 8제곱으로 늘어나므로 26의 2제곱인 676배가 된다. 한 자를 늘릴 때마다 문자 종류의 수(26)만큼 곱해지기 때문이다. 52는 26에 2를 곱한 값이고, 1,352는 676을 다시 두 배 한 값이다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u04-c02-q6",
   "conceptId": "ew1-u04-c02",
   "type": "short",
   "stem": "다음 공격 형태가 침해하는 정보보호 속성을 쓰시오.",
   "code": "차단(Interruption)      →  ( ① )\n가로채기(Interception)  →  ( ② )\n변조(Modification)      →  ( ③ )",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "가용성",
     "availability"
    ],
    [
     "기밀성",
     "confidentiality",
     "비밀성"
    ],
    [
     "무결성",
     "integrity"
    ]
   ],
   "explanation": "차단은 정당한 사용자가 자원을 쓰지 못하게 하므로 가용성을, 가로채기는 허락 없이 내용을 보므로 기밀성을, 변조는 내용을 바꾸므로 무결성을 침해한다. 가짜 데이터를 만들어 넣는 위조는 인증을 침해하는 것으로 분류한다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u04-c03-q1",
   "conceptId": "ew1-u04-c03",
   "type": "mc",
   "stem": "방위산업체 직원들이 자주 방문하는 학회 웹사이트를 공격자가 미리 감염시켜, 접속한 직원의 PC에 악성코드가 설치되게 했다. 이 공격은?",
   "choices": [
    "스피어 피싱",
    "파밍",
    "워터링 홀",
    "큐싱"
   ],
   "answer": 2,
   "explanation": "표적 집단이 자주 가는 정상 웹사이트를 감염시켜 놓고 방문을 기다리는 공격은 워터링 홀이다. 스피어 피싱은 표적에게 맞춤형 메일을 직접 보내고, 파밍은 DNS나 hosts 파일을 조작해 가짜 사이트로 보낸다. 큐싱은 QR코드를 이용한다.",
   "difficulty": 1
  },
  {
   "id": "ew1-u04-c03-q2",
   "conceptId": "ew1-u04-c03",
   "type": "mc",
   "stem": "거래처 담당자의 메일 주소로 '입금 계좌가 바뀌었으니 오늘 안에 송금해 달라'는 메일이 왔다. 피해를 막는 방법으로 가장 적절한 것은?",
   "choices": [
    "메일에 적힌 전화번호로 전화해 계좌를 확인한다",
    "기존에 알고 있던 거래처 연락처로 직접 전화해 확인한다",
    "그 메일에 답장을 보내 사실인지 다시 물어본다",
    "보낸 사람의 메일 주소가 평소와 같으면 바로 송금한다"
   ],
   "answer": 1,
   "explanation": "임원이나 거래처를 사칭해 송금을 유도하는 BEC로 의심되므로, 메일이 아닌 별도의 믿을 수 있는 경로로 확인해야 한다. 메일 계정 자체가 탈취됐을 수 있어 주소가 같아도 안심할 수 없고, 답장하거나 메일에 적힌 번호로 전화하면 공격자와 연락하게 될 수 있다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u04-c03-q3",
   "conceptId": "ew1-u04-c03",
   "type": "mc",
   "stem": "사이버 킬체인 7단계 중 일부를 순서대로 바르게 나열한 것은?",
   "choices": [
    "전달 → 악용 → 설치 → 명령 및 제어",
    "정찰 → 전달 → 무기화 → 악용",
    "악용 → 전달 → 설치 → 명령 및 제어",
    "무기화 → 전달 → 명령 및 제어 → 설치"
   ],
   "answer": 0,
   "explanation": "전체 순서는 정찰, 무기화, 전달, 악용, 설치, 명령 및 제어, 목표 달성이다. 무기화는 전달보다 먼저이고, 악성 파일이 전달된 뒤에 취약점 악용이 일어난다. 악성코드가 설치된 다음에 외부 서버와 명령 및 제어 통신을 한다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u04-c03-q4",
   "conceptId": "ew1-u04-c03",
   "type": "mc",
   "stem": "내부 PC가 평소 접속하지 않던 해외 주소로 일정한 간격마다 작은 데이터를 보내는 것이 탐지되었다. 이미 악성코드가 설치된 상황이라면, 사이버 킬체인의 어느 단계에 해당하며 적절한 대응은?",
   "choices": [
    "정찰 단계 - 홈페이지에 공개된 직원 정보와 조직도를 줄인다",
    "전달 단계 - 메일 첨부파일 필터를 강화하고 USB 사용을 막는다",
    "무기화 단계 - 사용자에게 의심 메일 신고 교육을 실시한다",
    "명령 및 제어 단계 - 해당 주소로 나가는 통신을 차단하고 PC를 격리한다"
   ],
   "answer": 3,
   "explanation": "감염된 PC가 외부 서버와 주기적으로 통신하는 것은 명령 및 제어(C2) 단계의 전형적인 징후다. 나가는 통신을 차단하고 PC를 격리해 명령 수신과 정보 유출을 막는다. 공개 정보 축소나 첨부파일 필터는 앞 단계의 예방책이라 이미 감염된 상황의 대응으로는 맞지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u04-c03-q5",
   "conceptId": "ew1-u04-c03",
   "type": "mc",
   "stem": "MITRE ATT&CK에 대한 설명으로 옳은 것은?",
   "choices": [
    "전술(Tactic)은 특정 공격 그룹이 실제로 쓴 명령어를 뜻한다",
    "기술(Technique)은 공격자의 목적을, 전술은 그 방법을 뜻한다",
    "전술은 공격자의 목적을, 기술은 그 목적을 이루는 방법을 뜻한다",
    "모든 공격이 전술의 순서대로 진행된다고 가정한 7단계 모델이다"
   ],
   "answer": 2,
   "explanation": "ATT&CK에서 전술은 공격자가 그 행동을 하는 이유(목적)이고, 기술은 목적을 이루는 방법이다. 특정 공격자가 실제로 사용한 구체적 방식은 절차(Procedure)라고 한다. 순서가 있는 7단계 모델은 사이버 킬체인이다.",
   "difficulty": 2
  },
  {
   "id": "ew1-u04-c03-q6",
   "conceptId": "ew1-u04-c03",
   "type": "short",
   "stem": "다음 설명에 해당하는 공격의 이름을 쓰시오.",
   "code": "① QR코드를 찍게 해 가짜 사이트나 악성 앱으로 연결하는 피싱\n② 소프트웨어 개발사나 업데이트 서버를 먼저 침해해,\n   정상 업데이트를 통해 여러 고객사로 악성코드를 퍼뜨리는 공격",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "큐싱",
     "Qshing",
     "Quishing",
     "퀴싱",
     "QR 피싱",
     "QR코드 피싱"
    ],
    [
     "공급망 공격",
     "공급망공격",
     "공급망",
     "소프트웨어 공급망 공격",
     "SW 공급망 공격",
     "Supply Chain Attack"
    ]
   ],
   "explanation": "QR코드와 피싱을 합친 말은 큐싱이다. 개발사나 배포 서버를 먼저 침해해 정상 업데이트에 악성코드를 넣는 것은 공급망 공격이며, 사용자가 신뢰하는 경로로 퍼지므로 탐지가 어렵다.",
   "difficulty": 1
  }
 ]
}
);
