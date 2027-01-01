window.BB_CONTENT.push(
{
 "file": "ly-d",
 "concepts": [
  {
   "id": "la3-u02-c04",
   "summary": "KVM은 커널 모듈, QEMU는 장치 에뮬레이터, libvirt는 이를 다루는 관리 도구 모음이다. virsh 하위 명령의 차이(shutdown과 destroy, destroy와 undefine)와 CPU 지원 확인, Xen·Docker 명령의 짝짓기가 출제된다.",
   "body": "## KVM을 이루는 것\n| 구성 요소 | 하는 일 |\n|---|---|\n| KVM | 리눅스 커널을 하이퍼바이저로 만드는 커널 모듈(kvm, kvm_intel, kvm_amd). CPU의 가상화 기능이 있어야 한다 |\n| QEMU | 디스크, 네트워크 카드 같은 가상 장치를 흉내 내는 프로그램 |\n| libvirt | KVM, Xen 등을 같은 방법으로 다루게 하는 라이브러리와 데몬 |\n\nlibvirt의 데몬은 전통적으로 **libvirtd** 하나였다. RHEL 9 계열을 새로 설치하면 기능별로 나눈 데몬을 쓰고, 그 가운데 virtqemud가 QEMU/KVM을 맡는다.\n\n## CPU 지원 확인\n```\ngrep -E 'vmx|svm' /proc/cpuinfo\nlsmod | grep kvm\n```\n첫 명령의 결과에 **vmx**가 있으면 인텔(VT-x), **svm**이 있으면 AMD(AMD-V)의 가상화 기능이 있는 것이다. 아무것도 나오지 않으면 CPU가 지원하지 않거나 펌웨어 설정에서 꺼져 있는 것이다.\n\n## 관리 도구\n| 도구 | 용도 |\n|---|---|\n| virt-manager | 그래픽 화면에서 만들고 관리 |\n| virt-install | 명령줄에서 새 가상 머신 만들기 |\n| virsh | 명령줄에서 가상 머신 관리 |\n| virt-top | 가상 머신별 CPU·메모리 사용량을 top처럼 보기 |\n| virt-clone | 가상 머신 복제 |\n\n```\nvirt-install --name web01 --memory 2048 --vcpus 2 \\\n  --disk size=20 --cdrom /iso/rocky9.iso --os-variant rocky9\n```\n메모리는 MiB, 디스크 크기는 GiB 단위다.\n\n## virsh 하위 명령\n| 명령 | 뜻 |\n|---|---|\n| `virsh list` | 실행 중인 가상 머신 (`--all`은 꺼진 것까지) |\n| `virsh start web01` | 켜기 |\n| `virsh shutdown web01` | 게스트 운영체제에 요청해 **정상 종료** |\n| `virsh destroy web01` | 전원 코드를 뽑듯 **강제 종료**. 설정과 디스크는 남는다 |\n| `virsh reboot web01` | 다시 시작 |\n| `virsh suspend` / `resume` | 메모리에 둔 채 일시 정지 / 계속 |\n| `virsh autostart web01` | 호스트가 부팅될 때 자동으로 켜기 (`--disable`로 해제) |\n| `virsh undefine web01` | 등록된 **설정 삭제**. 디스크 이미지는 따로 지정하지 않으면 남는다 |\n| `virsh dumpxml` / `edit` | 설정(XML)을 출력 / 편집 |\n| `virsh console web01` | 직렬 콘솔에 연결 |\n\n설정은 `/etc/libvirt/qemu/이름.xml` 에 저장된다.\n\n## 네트워크 연결\n| 방식 | 특징 |\n|---|---|\n| NAT | libvirt의 기본(default) 네트워크. 게스트는 호스트 주소로 바깥에 나가며, 바깥에서 게스트로 바로 들어오지 못한다 |\n| 브리지 | 게스트가 호스트와 같은 네트워크에 직접 붙은 것처럼 자기 IP를 갖는다. 외부에 서비스할 때 쓴다 |\n\n## Xen과 Docker\nXen에서는 하이퍼바이저가 먼저 켜지고 그 위에서 도메인이 돈다. **Dom0**은 하드웨어와 다른 도메인을 관리하는 특별한 도메인이고, 나머지 일반 가상 머신은 **DomU**다. 관리 명령은 `xl`이다 (`xl list`, `xl create 설정파일`, `xl shutdown`, `xl destroy`, `xl console`).\n\n| Docker 명령 | 뜻 | Docker 명령 | 뜻 |\n|---|---|---|---|\n| `pull` | 이미지 내려받기 | `stop` | 컨테이너 멈추기 |\n| `images` | 이미지 목록 | `rm` | 컨테이너 삭제 |\n| `run` | 컨테이너를 만들어 실행 | `rmi` | 이미지 삭제 |\n| `ps` | 실행 중인 컨테이너 (`-a`는 모두) | `exec` | 실행 중인 컨테이너에서 명령 실행 |\n\n> shutdown은 부탁, destroy는 강제 종료, undefine은 설정 삭제. destroy라는 이름 때문에 가상 머신이 지워진다고 생각하기 쉽다.",
   "keyPoints": [
    "CPU 플래그는 인텔이 vmx, AMD가 svm이며 /proc/cpuinfo에서 확인한다",
    "virsh shutdown은 정상 종료 요청, virsh destroy는 강제 종료이고 destroy를 해도 설정과 디스크는 남는다",
    "virsh undefine은 가상 머신의 설정을 지우고, virsh autostart는 호스트 부팅 때 자동으로 켠다",
    "virsh list는 실행 중인 것만, virsh list --all은 꺼진 것까지 보여 준다",
    "Xen의 Dom0은 관리용 도메인, DomU는 일반 가상 머신이며 xl 명령으로 다룬다"
   ],
   "sources": [
    {
     "title": "libvirt: virsh 매뉴얼",
     "url": "https://libvirt.org/manpages/virsh.html"
    },
    {
     "title": "Xen: xl 매뉴얼",
     "url": "https://xenbits.xen.org/docs/unstable/man/xl.1.html"
    },
    {
     "title": "Docker CLI 문서",
     "url": "https://docs.docker.com/reference/cli/docker/"
    }
   ]
  },
  {
   "id": "la3-u02-c06",
   "summary": "DHCP 서버는 클라이언트에게 IP 주소와 게이트웨이, DNS 같은 설정을 자동으로 나누어 준다. 네 단계의 순서와 67·68번 포트, dhcpd.conf의 항목을 묻는 문제와 빈칸 채우기가 자주 출제된다.",
   "body": "## 주소를 받는 네 단계\nDHCP(Dynamic Host Configuration Protocol)는 UDP를 쓰며 서버는 **67번**, 클라이언트는 **68번** 포트를 쓴다.\n\n| 순서 | 메시지 | 방향 | 뜻 |\n|---|---|---|---|\n| 1 | Discover | 클라이언트 → 서버 | 브로드캐스트로 서버를 찾는다 |\n| 2 | Offer | 서버 → 클라이언트 | 쓸 수 있는 주소를 제안한다 |\n| 3 | Request | 클라이언트 → 서버 | 제안받은 주소를 쓰겠다고 요청한다 |\n| 4 | Ack | 서버 → 클라이언트 | 임대를 확정하고 설정을 보낸다 |\n\n서버가 요청을 거절할 때는 Nak을, 클라이언트가 주소를 돌려줄 때는 Release를 보낸다.\n\n주소는 영구히 주는 것이 아니라 기간을 정해 **임대(lease)**한다. 클라이언트는 기본값으로 임대 기간의 절반이 지나면 갱신을 요청한다.\n\n## 서버 설정: /etc/dhcp/dhcpd.conf\nRocky Linux 9의 패키지 이름은 dhcp-server, 서비스 이름은 dhcpd다.\n\n```\ndefault-lease-time 600;\nmax-lease-time 7200;\noption domain-name \"example.com\";\noption domain-name-servers 192.168.10.2, 8.8.8.8;\n\nsubnet 192.168.10.0 netmask 255.255.255.0 {\n    range 192.168.10.100 192.168.10.200;\n    option routers 192.168.10.1;\n    option broadcast-address 192.168.10.255;\n}\n\nhost printer {\n    hardware ethernet 00:1a:2b:3c:4d:5e;\n    fixed-address 192.168.10.50;\n}\n```\n\n| 항목 | 뜻 |\n|---|---|\n| `subnet 주소 netmask 마스크 { }` | 주소를 나누어 줄 네트워크 |\n| `range 시작 끝;` | 나누어 줄 주소의 범위 |\n| `option routers` | 게이트웨이 |\n| `option domain-name` | 도메인 이름 (큰따옴표로 감싼다) |\n| `option domain-name-servers` | DNS 서버. 여러 개는 쉼표로 잇는다 |\n| `option subnet-mask` | 서브넷 마스크 |\n| `option broadcast-address` | 브로드캐스트 주소 |\n| `default-lease-time` | 클라이언트가 기간을 요청하지 않을 때의 임대 시간(초) |\n| `max-lease-time` | 줄 수 있는 가장 긴 임대 시간(초) |\n| `host 이름 { }` | 특정 기기용 설정 |\n| `hardware ethernet` | 그 기기의 MAC 주소 |\n| `fixed-address` | 그 기기에 늘 줄 IP 주소 |\n\n## 문법 규칙\n- 값을 적는 줄은 **세미콜론(;)**으로 끝낸다. `subnet`과 `host`는 중괄호로 묶고 닫는 중괄호 뒤에는 세미콜론을 쓰지 않는다.\n- `range`의 두 주소는 쉼표 없이 공백으로 나눈다.\n- `dhcpd -t` 로 문법을 검사한 뒤 `systemctl restart dhcpd` 로 적용한다.\n\n## 임대 기록과 중계\n- 나누어 준 주소는 서버의 `/var/lib/dhcpd/dhcpd.leases` 에 기록된다.\n- Discover는 브로드캐스트라서 라우터를 넘지 못한다. 서버가 다른 네트워크에 있으면 **DHCP 중계 에이전트(relay agent)**가 요청을 서버에 전달한다. 리눅스에서는 `dhcrelay 서버주소` 로 실행한다.\n\n## 클라이언트 설정\n| 방법 | 예 |\n|---|---|\n| nmcli | `nmcli connection modify eth0 ipv4.method auto` 뒤에 `nmcli connection up eth0` |\n| dhclient | `dhclient eth0` 은 주소 받기, `dhclient -r eth0` 은 반납 |\n\n> 순서는 앞 글자를 따서 DORA. 서버 67, 클라이언트 68.",
   "keyPoints": [
    "DHCP는 Discover → Offer → Request → Ack 순서로 주소를 준다",
    "UDP를 쓰고 서버는 67번, 클라이언트는 68번 포트를 쓴다",
    "range는 나누어 줄 주소 범위, option routers는 게이트웨이, option domain-name-servers는 DNS 서버다",
    "특정 기기에 늘 같은 주소를 주려면 host 블록에 hardware ethernet과 fixed-address를 적는다",
    "임대 기록은 /var/lib/dhcpd/dhcpd.leases에 남고, 다른 네트워크의 서버에는 중계 에이전트로 요청을 전달한다"
   ],
   "sources": [
    {
     "title": "RFC 2131: Dynamic Host Configuration Protocol",
     "url": "https://www.rfc-editor.org/rfc/rfc2131.txt"
    },
    {
     "title": "dhcpd.conf 매뉴얼",
     "url": "https://linux.die.net/man/5/dhcpd.conf"
    }
   ]
  },
  {
   "id": "la3-u02-c07",
   "summary": "Squid는 클라이언트 대신 웹 서버에 접속하고 받은 내용을 저장해 두는 프록시 캐시 서버다. squid.conf 지시자의 뜻, acl의 유형, http_access 규칙을 위에서부터 적용하는 순서가 출제된다.",
   "body": "## 프록시 서버의 종류\n프록시(proxy)는 클라이언트와 서버 사이에서 요청을 대신 전달하는 서버다. 프록시 캐시는 한 번 받은 내용을 저장해 두었다가 같은 요청이 오면 바로 돌려주어 속도를 높이고 회선 사용량을 줄인다.\n\n| 종류 | 위치와 쓰임 |\n|---|---|\n| 정방향(forward) | 내부 사용자 앞에 둔다. 사용자가 프록시 주소를 설정해 인터넷에 나간다 |\n| 역방향(reverse) | 웹 서버 앞에 둔다. 외부 요청을 대신 받아 뒤쪽 서버로 넘긴다 |\n| 투명(transparent) | 사용자가 설정하지 않아도 방화벽이 웹 요청을 프록시로 돌린다 |\n\n## 주요 지시자: /etc/squid/squid.conf\n| 지시자 | 뜻 |\n|---|---|\n| `http_port 3128` | 요청을 받을 포트. **기본값 3128** |\n| `cache_dir ufs /var/spool/squid 100 16 256` | 디스크 캐시. 저장 방식, 위치, 크기(MB), 1단계 디렉터리 수, 2단계 디렉터리 수 |\n| `cache_mem 256 MB` | 캐시에 쓸 메모리 크기 |\n| `maximum_object_size 4 MB` | 디스크에 저장할 파일의 최대 크기 |\n| `cache_mgr 메일주소` | 관리자 메일 주소 |\n| `visible_hostname 이름` | 오류 화면 등에 보일 서버 이름 |\n| `acl`, `http_access` | 조건 정의, 허용과 거부 |\n\n## acl: 조건에 이름 붙이기\n형식은 `acl 이름 유형 값` 이다.\n\n| 유형 | 비교하는 것 | 예 |\n|---|---|---|\n| `src` | 클라이언트 IP | `acl office src 192.168.10.0/24` |\n| `dst` | 목적지 IP | `acl srv dst 203.0.113.10` |\n| `srcdomain` | 클라이언트 도메인 | `acl my srcdomain .example.com` |\n| `dstdomain` | 목적지 도메인 | `acl bad dstdomain .game.com` |\n| `port` | 목적지 포트 | `acl Safe_ports port 80 443` |\n| `time` | 요일과 시각 | `acl work time MTWHF 09:00-18:00` |\n| `url_regex` | URL 전체를 정규식으로 | `acl mov url_regex -i \\.mp4$` |\n\n`.game.com` 처럼 점으로 시작하면 하위 도메인까지 포함한다. 요일은 S 일, M 월, T 화, W 수, **H 목**, F 금, A 토다.\n\n## http_access: 위에서부터 첫 번째로 맞는 규칙\n```\nacl office src 192.168.10.0/24\nacl bad dstdomain .game.com\n\nhttp_access deny bad\nhttp_access allow office\nhttp_access deny all\n```\n- 규칙은 **적힌 순서대로** 비교하고, 처음 맞은 규칙에서 끝난다.\n- 위의 예에서 사무실 PC는 game.com에 접속하지 못하고 다른 사이트에는 접속한다. `allow office` 를 맨 위로 옮기면 사무실 PC는 game.com에도 접속하게 된다.\n- 한 줄에 조건을 여러 개 쓰면 **모두 맞아야** 한다(그리고). 하나의 acl에 값을 여러 개 쓰면 **하나만 맞아도** 된다(또는). `!`는 반대를 뜻한다.\n- 맞는 규칙이 하나도 없으면 **마지막 줄의 반대**로 처리한다. 헷갈리지 않도록 끝에 `http_access deny all` 을 둔다.\n\n## 명령과 로그\n| 명령·파일 | 뜻 |\n|---|---|\n| `squid -z` | cache_dir에 캐시 디렉터리를 만든다 (처음 시작하기 전에) |\n| `squid -k parse` | 설정 파일 문법 검사 |\n| `squid -k reconfigure` | 멈추지 않고 설정을 다시 읽는다 |\n| `/var/log/squid/access.log` | 클라이언트 요청 기록 |\n| `/var/log/squid/cache.log` | Squid의 동작과 오류 기록 |\n\n> http_access 문제는 줄을 위에서부터 하나씩 대조하고, 처음 맞는 줄의 allow·deny를 답으로 고른다.",
   "keyPoints": [
    "Squid의 기본 포트는 3128번이고 설정 파일은 /etc/squid/squid.conf다",
    "http_access 규칙은 위에서부터 비교해 처음 맞은 규칙이 적용된다",
    "cache_dir의 세 숫자는 캐시 크기(MB), 1단계 디렉터리 수, 2단계 디렉터리 수다",
    "src는 클라이언트 IP, dst는 목적지 IP, dstdomain은 목적지 도메인을 비교한다",
    "squid -z는 캐시 디렉터리 만들기, squid -k reconfigure는 설정 다시 읽기다"
   ],
   "sources": [
    {
     "title": "Squid: http_access",
     "url": "https://www.squid-cache.org/Doc/config/http_access/"
    },
    {
     "title": "Squid: acl",
     "url": "https://www.squid-cache.org/Doc/config/acl/"
    },
    {
     "title": "Squid: cache_dir",
     "url": "https://www.squid-cache.org/Doc/config/cache_dir/"
    }
   ]
  },
  {
   "id": "la3-u02-c08",
   "summary": "NTP로 서버의 시각을 맞추는 chronyd의 설정과 확인 명령, 시각을 다루는 timedatectl과 hwclock, 옛 슈퍼 데몬 xinetd의 접근 제어 항목, 원격 화면 서비스 VNC를 다룬다. Rocky 9에서 빠진 옛 서비스도 구별한다.",
   "body": "## NTP와 stratum\nNTP(Network Time Protocol)는 네트워크로 시각을 맞추는 프로토콜이며 **UDP 123번** 포트를 쓴다. **stratum**은 기준 시계에서 몇 단계 떨어져 있는지를 나타내는 수다.\n\n| stratum | 뜻 |\n|---|---|\n| 0 | GPS 수신기, 원자시계 같은 기준 시계 자체 |\n| 1 | 기준 시계에 바로 연결된 서버 |\n| 2~15 | 바로 위 단계의 서버에서 시각을 받은 서버 |\n| 16 | 시각이 맞추어지지 않은 상태 |\n\n수가 **작을수록** 기준 시계에 가깝다. stratum 2 서버에서 시각을 받으면 자신은 stratum 3이 된다.\n\n## chrony: 지금의 NTP 서비스\n서비스는 chronyd, 확인 명령은 chronyc, 설정 파일은 `/etc/chrony.conf` 다.\n\n| 항목 | 뜻 |\n|---|---|\n| `server 주소 iburst` | 시각을 받을 서버 하나 |\n| `pool 이름 iburst` | 여러 서버로 이어지는 이름 |\n| `iburst` | 시작할 때 요청을 연달아 보내 빨리 맞춘다 |\n| `allow 192.168.10.0/24` | 이 대역의 클라이언트에게 **시각을 제공한다**. 없으면 클라이언트로만 동작한다 |\n| `driftfile 경로` | 시스템 시계가 빨라지거나 느려지는 비율을 적어 두는 파일 |\n| `makestep 1.0 3` | 처음 세 번의 갱신에서 차이가 1초보다 크면 한 번에 맞춘다 |\n\n| 명령 | 뜻 |\n|---|---|\n| `chronyc sources` | 시각을 받는 서버 목록. `^*`는 지금 기준으로 삼은 서버, `^+`는 함께 쓰는 서버, `^?`는 쓸 수 없는 서버 |\n| `chronyc tracking` | 현재 stratum과 시각 차이 |\n\n예전에는 ntpd를 썼다. 설정은 `/etc/ntp.conf`, 서버 확인은 `ntpq -p`, 한 번만 맞추기는 `ntpdate 서버주소` 였다.\n\n## 시각 확인과 설정\n| 명령 | 뜻 |\n|---|---|\n| `timedatectl` | 시각, 시간대, NTP 사용 여부 보기 |\n| `timedatectl set-timezone Asia/Seoul` | 시간대 바꾸기 |\n| `timedatectl set-ntp true` | 자동 동기화 켜기 |\n| `hwclock -r` | 하드웨어 시계(RTC) 읽기 |\n| `hwclock -w` | 시스템 시각을 하드웨어 시계에 **쓰기** (`--systohc`) |\n| `hwclock -s` | 하드웨어 시계로 시스템 시각을 **맞추기** (`--hctosys`) |\n\n## xinetd: 옛 슈퍼 데몬\n요청이 올 때 해당 서비스를 대신 띄우던 데몬이다. 전체 설정은 `/etc/xinetd.conf`, 서비스별 설정은 `/etc/xinetd.d/` 아래에 둔다.\n\n| 항목 | 뜻 |\n|---|---|\n| `disable` | yes면 서비스를 쓰지 않는다 |\n| `only_from` / `no_access` | 접속을 허용할 / 막을 호스트 |\n| `access_times` | 서비스를 쓸 수 있는 시간대 (`09:00-18:00`) |\n| `instances` | 동시에 띄울 수 있는 서버 프로세스 수 |\n| `per_source` | 출발지 IP 하나가 쓸 수 있는 수 |\n| `cps = 25 30` | 초당 연결이 25개를 넘으면 30초 동안 서비스를 멈춘다 |\n\n같은 주소가 only_from과 no_access에 모두 걸리면 더 구체적으로 적은 쪽이 적용된다.\n\n## VNC\n다른 컴퓨터의 그래픽 화면을 원격으로 쓰는 서비스이며 RFB(Remote Framebuffer) 프로토콜을 쓴다. 포트는 **5900 + 디스플레이 번호**다. 디스플레이 :1은 5901번이다. 암호는 `vncpasswd` 로 정한다.\n\n## Rocky 9 기본 저장소에 없는 것\n| 옛 서비스 | 지금 쓰는 것 |\n|---|---|\n| ntpd, ntpdate | chrony |\n| xinetd | systemd 소켓 유닛 |\n| NIS 서버 ypserv | LDAP 계열 |\n| TCP Wrapper | 방화벽(firewalld) |\n\n시험에는 옛 이름도 나오므로 역할은 알아 둔다.\n\n> hwclock의 w는 하드웨어 시계에 쓰기(write), s는 시스템 시각 맞추기(set).",
   "keyPoints": [
    "NTP는 UDP 123번을 쓰고 stratum 수가 작을수록 기준 시계에 가깝다",
    "chrony.conf에서 server·pool은 시각을 받을 곳, allow는 시각을 나누어 줄 대상이다",
    "chronyc sources에서 ^*는 지금 기준으로 삼은 서버를 뜻한다",
    "hwclock -w는 시스템 시각을 하드웨어 시계에 쓰고 -s는 그 반대다",
    "xinetd의 only_from은 허용할 호스트, no_access는 막을 호스트, cps는 초당 연결 수 제한이다"
   ],
   "sources": [
    {
     "title": "chrony.conf 매뉴얼",
     "url": "https://chrony-project.org/doc/4.6/chrony.conf.html"
    },
    {
     "title": "RFC 5905: Network Time Protocol Version 4",
     "url": "https://www.rfc-editor.org/rfc/rfc5905.txt"
    },
    {
     "title": "xinetd.conf 매뉴얼",
     "url": "https://linux.die.net/man/5/xinetd.conf"
    }
   ]
  },
  {
   "id": "la3-u03-c05",
   "summary": "iptables는 커널의 넷필터에 패킷 필터링 규칙을 넣는 명령이다. 테이블과 사슬, 규칙을 다루는 옵션, 위에서부터 처음 맞는 규칙을 적용하는 순서, 규칙 읽기와 쓰기가 해마다 출제된다.",
   "body": "## 넷필터, 테이블, 사슬\n**넷필터(Netfilter)**는 커널 안의 패킷 처리 기능이고, **iptables**는 거기에 규칙을 넣는 명령이다. 규칙은 사슬(chain, 체인이라고도 한다)에 순서대로 쌓이고, 사슬은 용도별 테이블에 들어 있다.\n\n| 테이블 | 용도 |\n|---|---|\n| filter | 통과와 차단. `-t`를 생략하면 이 테이블이다 |\n| nat | 주소와 포트 바꾸기 |\n| mangle | 패킷 헤더의 값 바꾸기 |\n| raw | 연결 추적에서 빼기 |\n\n| 사슬 | 거치는 패킷 |\n|---|---|\n| INPUT | 이 서버가 목적지인 패킷 |\n| OUTPUT | 이 서버가 만들어 내보내는 패킷 |\n| FORWARD | 이 서버를 거쳐 다른 곳으로 가는 패킷 |\n| PREROUTING | 들어온 직후, 경로를 정하기 전 |\n| POSTROUTING | 경로를 정한 뒤, 나가기 직전 |\n\nfilter 테이블에는 INPUT, OUTPUT, FORWARD가 있다.\n\n## 명령 옵션\n| 옵션 | 뜻 | 옵션 | 뜻 |\n|---|---|---|---|\n| `-A` | 사슬의 **맨 끝**에 추가 | `-L` | 목록 보기 (`-n` 숫자로, `-v` 자세히) |\n| `-I` | 번호 자리에 끼워 넣기. 생략하면 **맨 앞** | `-F` | 규칙 모두 지우기 |\n| `-D` | 삭제 (번호 또는 규칙 내용) | `-P` | 기본 정책 (ACCEPT, DROP만) |\n| `-R` | 번호의 규칙 바꾸기 | `-Z` | 패킷 수를 0으로 |\n| `-N` | 사용자 사슬 만들기 | `-X` | 빈 사용자 사슬 삭제 |\n\n## 조건과 대상\n| 조건 | 뜻 |\n|---|---|\n| `-s`, `-d` | 출발지, 목적지 주소 |\n| `-p tcp` | 프로토콜 (tcp, udp, icmp) |\n| `-i`, `-o` | 들어오는, 나가는 인터페이스 |\n| `--sport`, `--dport` | 출발지, 목적지 포트. `-p tcp`나 `-p udp`가 먼저 있어야 한다 |\n| `-m multiport --dports 80,443` | 떨어진 포트 여러 개 |\n| `-m state --state NEW` | 연결 상태 (NEW, ESTABLISHED, RELATED, INVALID). 지금은 `-m conntrack --ctstate` |\n| `-m limit --limit 5/second` | 평균 횟수 제한 |\n| `-m connlimit --connlimit-above 20` | 한 IP의 동시 연결이 20개를 넘으면 |\n| `!` | 조건의 반대. `! -s 10.0.0.5` |\n\n대상은 `-j` 뒤에 쓴다. **ACCEPT**는 허용, **DROP**은 말없이 버림, **REJECT**는 거부 사실을 알리며 버림, **LOG**는 기록만 하고 다음 규칙으로 넘어간다.\n\n## 위에서부터 처음 맞는 규칙\n```\niptables -P INPUT DROP\niptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT\niptables -A INPUT -s 10.0.0.5 -p tcp --dport 22 -j DROP\niptables -A INPUT -s 10.0.0.0/24 -p tcp --dport 22 -j ACCEPT\niptables -A INPUT -p tcp --dport 80 -j ACCEPT\n```\n- 10.0.0.5의 새 SSH 접속: 셋째 줄에 맞아 버려진다. 넷째 줄은 보지 않는다.\n- 10.0.0.7의 새 SSH 접속: 넷째 줄에 맞아 허용된다.\n- 192.168.1.9의 새 SSH 접속: 맞는 규칙이 없어 기본 정책 DROP이 적용된다.\n\n이미 있는 허용 규칙보다 먼저 막고 싶으면 `-A`가 아니라 `-I`를 쓴다.\n\n## 저장과 복원\n명령으로 넣은 규칙은 재부팅하면 사라진다.\n\n```\niptables-save > /etc/sysconfig/iptables\niptables-restore < /etc/sysconfig/iptables\n```\nRHEL 계열의 iptables 서비스는 시작할 때 이 파일을 읽는다.\n\n## nftables와의 관계\n**nftables**는 iptables의 뒤를 잇는 도구이며 명령은 `nft`다. Rocky 9의 iptables 명령은 옛 문법을 받아 커널의 nftables에 규칙을 넣는다(iptables-nft). 레드햇은 새 환경에는 nft를 쓰도록 권한다.\n\n> DROP과 REJECT: DROP은 응답이 없어 상대가 시간이 다 될 때까지 기다리고, REJECT는 바로 거부를 안다.",
   "keyPoints": [
    "INPUT은 서버로 들어오는, OUTPUT은 서버에서 나가는, FORWARD는 서버를 거쳐 가는 패킷을 다룬다",
    "규칙은 위에서부터 비교해 처음 맞은 것이 적용되고, 맞는 규칙이 없으면 기본 정책(-P)을 따른다",
    "-A는 맨 끝에 추가, -I는 번호를 생략하면 맨 앞에 추가, -F는 모두 삭제다",
    "DROP은 말없이 버리고 REJECT는 거부를 알리며, LOG는 기록한 뒤 다음 규칙으로 넘어간다",
    "iptables-save로 저장하고 iptables-restore로 복원하며, RHEL 계열의 저장 파일은 /etc/sysconfig/iptables다"
   ],
   "sources": [
    {
     "title": "iptables 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man8/iptables.8.html"
    },
    {
     "title": "iptables-extensions 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man8/iptables-extensions.8.html"
    }
   ]
  },
  {
   "id": "la3-u03-c06",
   "summary": "NAT는 패킷의 주소나 포트를 바꾸는 기능으로 SNAT·MASQUERADE·DNAT·REDIRECT와 쓰는 사슬을 짝짓는다. firewalld는 영역 단위로 규칙을 관리하며, 임시 규칙과 --permanent 규칙의 차이가 자주 출제된다.",
   "body": "## NAT의 종류와 사슬\n| 대상 | 바꾸는 것 | 주로 쓰는 사슬 | 쓰임 |\n|---|---|---|---|\n| SNAT | 출발지 주소 | POSTROUTING | 사설 IP를 쓰는 PC들이 공인 IP 하나로 인터넷에 나가기. 공인 IP가 **고정**일 때 |\n| MASQUERADE | 출발지 주소 | POSTROUTING | SNAT와 같으나 나가는 인터페이스의 주소를 그때그때 쓴다. 공인 IP가 **바뀔** 때 |\n| DNAT | 목적지 주소·포트 | PREROUTING | 바깥의 요청을 내부 서버로 보내기 (포트 포워딩) |\n| REDIRECT | 목적지 포트 | PREROUTING | 이 서버의 다른 포트로 돌리기 |\n\n목적지는 경로를 정하기 **전**에 바꿔야 하므로 PREROUTING, 출발지는 나가기 **직전**에 바꾸므로 POSTROUTING이다.\n\n```\n# 내부 대역이 고정 공인 IP로 나간다\niptables -t nat -A POSTROUTING -s 192.168.0.0/24 -o eth0 -j SNAT --to-source 203.0.113.5\n# 공인 IP가 바뀌는 환경\niptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE\n# 80번으로 온 요청을 내부 서버의 8080번으로\niptables -t nat -A PREROUTING -i eth0 -p tcp --dport 80 -j DNAT --to-destination 192.168.0.10:8080\n# 80번으로 온 요청을 이 서버의 3128번으로\niptables -t nat -A PREROUTING -p tcp --dport 80 -j REDIRECT --to-ports 3128\n```\n\n다른 기기로 패킷을 전달하려면 커널의 전달 기능도 켜야 한다. `sysctl -w net.ipv4.ip_forward=1` 은 바로 적용되고, `/etc/sysctl.conf` 에 적으면 재부팅 뒤에도 유지된다. FORWARD 사슬에서도 그 패킷을 허용해야 한다.\n\n## firewalld의 영역(zone)\nfirewalld는 인터페이스나 출발지 주소를 영역에 묶고, 영역마다 허용할 것을 정한다. 기본 영역은 **public**이다.\n\n| 영역 | 들어오는 연결 |\n|---|---|\n| drop | 모두 응답 없이 버린다 |\n| block | 모두 거부 응답을 보내며 막는다 |\n| public | 신뢰하지 않는 곳. 고른 서비스만 허용 |\n| external | 라우터의 바깥쪽. 마스커레이드가 켜져 있다 |\n| dmz | 외부에 공개하는 서버용 |\n| work, home, internal | 대체로 신뢰하는 곳. 고른 서비스만 허용 |\n| trusted | 모두 허용 |\n\n## firewall-cmd\n| 옵션 | 뜻 |\n|---|---|\n| `--get-default-zone`, `--set-default-zone=home` | 기본 영역 보기, 바꾸기 |\n| `--get-active-zones` | 쓰고 있는 영역 |\n| `--list-all` | 영역의 설정 모두 보기 |\n| `--add-service=http` | 서비스 이름으로 허용 |\n| `--add-port=8080/tcp` | 포트로 허용. **프로토콜을 꼭 적는다** |\n| `--remove-service=`, `--remove-port=` | 허용한 것 빼기 |\n| `--add-source=192.168.10.0/24` | 출발지를 영역에 묶기 |\n| `--add-masquerade` | 마스커레이드 켜기 |\n| `--add-forward-port=port=80:proto=tcp:toport=8080:toaddr=192.168.0.10` | 포트 포워딩 |\n| `--add-rich-rule='규칙'` | 출발지와 서비스를 함께 지정하는 등 자세한 규칙 |\n\n`--zone=`을 생략하면 기본 영역에 적용한다.\n\n```\nfirewall-cmd --permanent --zone=public --add-rich-rule='rule family=\"ipv4\" source address=\"10.0.0.5\" service name=\"ssh\" reject'\n```\n\n## 임시 규칙과 영구 규칙\n| 방법 | 지금 적용 | 재부팅 뒤 |\n|---|---|---|\n| 옵션 없이 추가 | 바로 적용 | 사라진다 |\n| `--permanent` 로 추가 | **적용되지 않는다** | 적용된다 |\n| `--permanent` 로 추가한 뒤 `--reload` | 적용된다 | 적용된다 |\n\n`--reload`는 영구 설정을 다시 읽으므로 임시로만 넣은 규칙은 사라진다. 지금의 임시 설정을 영구 설정으로 저장하려면 `--runtime-to-permanent` 를 쓴다.\n\n## nft 기본 명령\nfirewalld는 내부에서 nftables를 쓴다. 직접 다룰 때는 테이블 → 사슬 → 규칙 순서로 만든다.\n\n```\nnft add table inet my\nnft add chain inet my input '{ type filter hook input priority 0 ; policy accept ; }'\nnft add rule inet my input tcp dport 22 accept\nnft list ruleset\n```\ninet은 IPv4와 IPv6를 함께 다루는 종류다. `nft list ruleset` 은 모든 규칙을 보여 준다.\n\n> 밖에서 안으로 들여보낼 때는 DNAT와 PREROUTING, 안에서 밖으로 나갈 때는 SNAT와 POSTROUTING.",
   "keyPoints": [
    "SNAT와 MASQUERADE는 POSTROUTING에서 출발지를, DNAT와 REDIRECT는 PREROUTING에서 목적지를 바꾼다",
    "공인 IP가 고정이면 SNAT, 바뀌면 MASQUERADE를 쓴다",
    "패킷을 전달하려면 net.ipv4.ip_forward를 1로 켜야 한다",
    "firewalld의 기본 영역은 public이고, drop은 응답 없이 버리고 trusted는 모두 허용한다",
    "--permanent로 넣은 규칙은 --reload를 해야 지금 적용되고, 옵션 없이 넣은 규칙은 재부팅하면 사라진다"
   ],
   "sources": [
    {
     "title": "iptables-extensions 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man8/iptables-extensions.8.html"
    },
    {
     "title": "Rocky Linux: firewalld 입문",
     "url": "https://docs.rockylinux.org/guides/security/firewalld-beginners/"
    },
    {
     "title": "firewalld: firewall-cmd 매뉴얼",
     "url": "https://firewalld.org/documentation/man-pages/firewall-cmd.html"
    }
   ]
  },
  {
   "id": "la3-u03-c07",
   "summary": "TCP Wrapper는 hosts.allow와 hosts.deny로 서비스별 접속을 허용하거나 막는 옛 방식이다. 규칙의 키워드와 함께 tcpdump 조건식, nmap 스캔 옵션, Snort 규칙의 구조, 무결성·루트킷 점검 도구의 명령을 다룬다.",
   "body": "## TCP Wrapper의 규칙 쓰기\n`/etc/hosts.allow`를 먼저 보고 맞으면 허용, 없으면 `/etc/hosts.deny`를 보고 맞으면 거부한다. 두 파일 어디에도 맞지 않으면 허용한다. 한 줄의 형식은 `데몬 : 클라이언트 [: 명령]` 이다.\n\n| 표기 | 뜻 |\n|---|---|\n| `ALL` | 모든 데몬 또는 모든 호스트 |\n| `LOCAL` | 이름에 점이 없는 호스트 |\n| `KNOWN` / `UNKNOWN` | 이름과 주소를 알 수 있는 / 알 수 없는 호스트 |\n| `PARANOID` | 이름과 주소가 서로 맞지 않는 호스트 |\n| `192.168.10.` | 이 숫자로 시작하는 주소 (끝에 점) |\n| `.example.com` | 이 도메인에 속한 호스트 (앞에 점) |\n| `A EXCEPT B` | A에 맞지만 B는 뺀다 |\n\n```\n# /etc/hosts.allow\nsshd : 192.168.10. EXCEPT 192.168.10.5\n# /etc/hosts.deny\nALL : ALL\n```\n192.168.10.7은 sshd에 접속하지만 192.168.10.5는 allow에 맞지 않아 deny의 ALL에 걸린다.\n\n- `spawn 명령` : 자식 프로세스로 명령을 실행한다. 기록을 남기거나 메일을 보낼 때 쓰며, 접속 처리는 그대로 이어진다.\n- `twist 명령` : 원래 서비스 **대신** 명령을 실행하고 그 결과를 클라이언트에 보낸다. 규칙의 맨 끝에 쓴다.\n\n**RHEL 8부터는 TCP Wrapper가 빠졌다.** Rocky 9의 sshd도 이 두 파일을 보지 않으므로 firewalld 같은 방화벽으로 막는다.\n\n## tcpdump와 Wireshark\n둘 다 패킷을 잡아 분석하는 도구다. tcpdump는 명령줄, Wireshark는 그래픽 화면에서 쓴다.\n\n| 옵션 | 뜻 | 조건식 | 뜻 |\n|---|---|---|---|\n| `-i eth0` | 인터페이스 | `host 10.0.0.5` | 출발지나 목적지가 이 주소 |\n| `-c 10` | 10개만 | `src host`, `dst host` | 출발지만, 목적지만 |\n| `-w a.pcap` | 파일로 저장 | `port 80`, `tcp port 80` | 포트 |\n| `-r a.pcap` | 저장한 파일 읽기 | `net 10.0.0.0/8` | 네트워크 대역 |\n| `-nn` | 이름으로 바꾸지 않기 | `and`, `or`, `not` | 조건 잇기 |\n\n예: `tcpdump -i eth0 -nn src host 10.0.0.5 and tcp port 22`\n\n## nmap 옵션\n허가받은 시스템에서 열린 포트를 점검할 때 쓴다.\n\n| 옵션 | 뜻 |\n|---|---|\n| `-sT` | TCP 연결을 끝까지 맺는 스캔 |\n| `-sS` | SYN만 보내고 연결을 끝맺지 않는 스캔 (root 필요) |\n| `-sU` | UDP 스캔 |\n| `-sn` (옛 `-sP`) | 포트는 보지 않고 켜진 호스트만 찾기 |\n| `-O` | 운영체제 추정 |\n| `-p 1-1024` | 포트 지정 |\n\n## Snort 규칙\nSnort는 규칙으로 침입을 찾는 도구다. 규칙은 머리(header)와 괄호 안의 옵션으로 나뉜다.\n\n```\nalert tcp any any -> 192.168.10.0/24 80 (msg:\"web test\"; content:\"test\"; sid:1000001;)\n```\n머리는 **동작, 프로토콜, 출발지 주소, 출발지 포트, 방향, 목적지 주소, 목적지 포트** 순서다. 옵션의 `msg`는 경보에 쓸 문구, `content`는 패킷에서 찾을 내용, `sid`는 규칙 번호다.\n\n## 점검과 차단 도구\n| 도구 | 하는 일 |\n|---|---|\n| fail2ban | 로그에서 로그인 실패가 잦은 IP를 찾아 방화벽으로 일정 시간 차단. 횟수 maxretry, 차단 시간 bantime |\n| AIDE | 파일 무결성 검사. `aide --init` 으로 기준을 만들고 `aide --check` 로 비교 |\n| Tripwire | 파일 무결성 검사. `tripwire --init`, `tripwire --check` |\n| chkrootkit, rkhunter | 루트킷 흔적 검사. `rkhunter --check` |\n| John the Ripper | 약한 암호가 있는지 점검 |\n| Nessus / Nikto | 시스템 전반의 취약점 점검 / 웹 서버 취약점 점검 |\n\n> 무결성 도구는 시스템이 깨끗할 때 기준 데이터베이스를 만들어 두어야 쓸모가 있다.",
   "keyPoints": [
    "TCP Wrapper는 hosts.allow, hosts.deny 순서로 보며 둘 다 맞지 않으면 허용한다",
    "spawn은 명령을 따로 실행하고 접속을 이어 가며, twist는 서비스 대신 명령을 실행한다",
    "TCP Wrapper는 RHEL 8부터 빠져 방화벽으로 대신한다",
    "nmap의 -sS는 SYN 스캔, -sT는 TCP 연결 스캔, -sU는 UDP 스캔, -O는 운영체제 추정이다",
    "Snort 규칙의 머리는 동작, 프로토콜, 출발지 주소·포트, 방향, 목적지 주소·포트 순서다"
   ],
   "sources": [
    {
     "title": "hosts_access 매뉴얼",
     "url": "https://linux.die.net/man/5/hosts_access"
    },
    {
     "title": "Nmap 참조 가이드",
     "url": "https://nmap.org/book/man-briefoptions.html"
    },
    {
     "title": "Snort 3 Rule Writing Guide: Rule Headers",
     "url": "https://docs.snort.org/rules/headers/"
    }
   ]
  },
  {
   "id": "ld1-u01-c01",
   "summary": "조건문을 읽고 useradd, usermod, chage, chown, chmod, setfacl, chattr 명령을 그대로 써 내는 연습이다. 답이 명령과 경로이므로 대소문자, 띄어쓰기, 옵션의 짝을 정확히 써야 점수를 받는다.",
   "body": "## 조건의 말을 옵션으로 바꾸기\n| 조건문의 말 | useradd | usermod |\n|---|---|---|\n| UID를 1500으로 | `-u 1500` | `-u 1500` |\n| 주 그룹을 dev로 | `-g dev` | `-g dev` |\n| 보조 그룹을 web으로 | `-G web` | `-G web` (기존 보조 그룹은 빠진다) |\n| 기존 그룹을 유지하며 web을 추가 | | `-aG web` |\n| 홈 디렉터리를 /data/kim으로 | `-d /data/kim -m` | `-d /data/kim -m` (내용까지 옮긴다) |\n| 셸을 /bin/bash로 | `-s /bin/bash` | `-s /bin/bash` |\n| 계정 만료일을 지정 | `-e 2027-12-31` | `-e 2027-12-31` |\n| 로그인 이름을 바꾼다 | | `-l 새이름 옛이름` |\n\n### 풀이 예\n\"UID 1500, 주 그룹 dev, 보조 그룹 web, 셸 /bin/bash인 사용자 kim을 만드시오.\"\n\n1. 새로 만들므로 `useradd`, 사용자 이름은 맨 끝에 둔다.\n2. 조건을 차례로 옮긴다: `-u 1500`, `-g dev`, `-G web`, `-s /bin/bash`.\n3. 이어 쓴다.\n\n```\nuseradd -u 1500 -g dev -G web -s /bin/bash kim\n```\n\n## 암호 기간: chage\n| 조건문의 말 | 옵션 |\n|---|---|\n| 최소 사용 일수 | `-m` |\n| 최대 사용 일수 | `-M` |\n| 만료 전 경고 일수 | `-W` |\n| 만료 뒤 잠글 때까지의 일수 | `-I` |\n| 계정 만료일 | `-E 2027-12-31` |\n| 다음 로그인 때 암호를 바꾸게 | `-d 0` |\n| 현재 설정 보기 | `-l` |\n\n계정 만료일은 usermod에서는 소문자 `-e`, chage에서는 대문자 `-E`다.\n\n## 소유권과 권한\n| 조건 | 명령 |\n|---|---|\n| 하위까지 소유자 kim, 그룹 dev | `chown -R kim:dev /project` |\n| SetGID를 더한 rwxrwxr-x | `chmod 2775 /project` |\n| 스티키 비트를 더한 rwxrwxrwx | `chmod 1777 /share` |\n| SetUID를 더한 rwxr-xr-x | `chmod 4755 /usr/local/bin/tool` |\n\n## ACL과 확장 속성\n| 조건 | 명령 |\n|---|---|\n| lee에게만 읽기와 쓰기 | `setfacl -m u:lee:rw /data/plan.txt` |\n| dev 그룹에 읽기 | `setfacl -m g:dev:r /data/plan.txt` |\n| 앞으로 만들 파일에도 적용 | `setfacl -m d:u:lee:rw /data` |\n| lee의 항목만 삭제 | `setfacl -x u:lee /data/plan.txt` |\n| ACL 모두 삭제 | `setfacl -b /data/plan.txt` |\n| 설정 확인 | `getfacl /data/plan.txt` |\n| 고치거나 지울 수 없게 | `chattr +i /etc/app.conf` (해제는 `-i`) |\n| 내용 추가만 되게 | `chattr +a /var/log/app.log` |\n| 속성 확인 | `lsattr /etc/app.conf` |\n\n`setfacl -x` 에는 권한을 쓰지 않는다. `u:lee` 까지만 적는다.\n\n## 경로 쓰기\n| 내용 | 경로 |\n|---|---|\n| useradd의 기본 셸, 홈 위치 | `/etc/default/useradd` |\n| 새 홈 디렉터리에 복사할 파일 | `/etc/skel` |\n| UID 범위, 암호 기간의 기본값 | `/etc/login.defs` |\n| 계정 정보 / 암호 정보 | `/etc/passwd` / `/etc/shadow` |\n\n`/etc/default/useradd` 의 기본 셸은 `SHELL=/bin/bash` 로 적고, 명령으로는 `useradd -D -s 셸` 로 바꾼다.\n\n> 대소문자가 뜻을 바꾼다. useradd의 -g와 -G, chage의 -m과 -M, usermod -e와 chage -E를 짝지어 외운다.",
   "keyPoints": [
    "useradd의 -u는 UID, -g는 주 그룹, -G는 보조 그룹, -d는 홈 디렉터리, -s는 셸, -e는 계정 만료일이다",
    "기존 보조 그룹을 유지하며 추가할 때는 usermod -aG 그룹 사용자로 쓴다",
    "chage의 -m은 최소, -M은 최대 사용 일수, -W는 경고 일수, -E는 계정 만료일이다",
    "setfacl -m u:사용자:권한 파일로 더하고 -x u:사용자 파일로 지우며 getfacl로 확인한다",
    "기본값 파일은 /etc/default/useradd와 /etc/login.defs, 홈 디렉터리의 본은 /etc/skel이다"
   ],
   "sources": [
    {
     "title": "useradd 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man8/useradd.8.html"
    },
    {
     "title": "chage 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man1/chage.1.html"
    },
    {
     "title": "setfacl 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man1/setfacl.1.html"
    }
   ]
  },
  {
   "id": "ld1-u01-c02",
   "summary": "nice와 renice, kill 계열 명령, crontab과 at을 조건에 맞게 직접 쓰는 연습이다. 특히 crontab의 다섯 시간 필드를 조건문에 맞추어 쓰는 문제가 거의 빠지지 않는다.",
   "body": "## 우선순위: 더하는 값과 정하는 값\n| 조건 | 명령 |\n|---|---|\n| NI를 5 늘려 실행 | `nice -n 5 ./job.sh` = `nice -5 ./job.sh` |\n| NI를 5 줄여 실행 (root) | `nice -n -5 ./job.sh` = `nice --5 ./job.sh` |\n| 실행 중인 1234의 NI를 10으로 | `renice 10 1234` = `renice -n 10 -p 1234` |\n| kim의 모든 프로세스를 15로 | `renice 15 -u kim` |\n\n- nice의 값은 지금 셸의 NI에 **더하는** 값이고, renice의 값은 그 프로세스가 **갖게 될** 값이다.\n- renice는 **값을 먼저**, 대상을 나중에 쓴다. 값 앞에 `-n`을 쓰지 않아도 된다.\n\n## 시그널과 프로세스 찾기\n| 조건 | 명령 |\n|---|---|\n| 1234에 HUP 보내기 | `kill -1 1234` = `kill -HUP 1234` |\n| 1234 강제 종료 | `kill -9 1234` = `kill -KILL 1234` |\n| 이름이 httpd인 것 모두 강제 종료 | `killall -9 httpd` |\n| kim의 프로세스 모두 종료 | `pkill -u kim` |\n| kim의 프로세스 PID 보기 | `pgrep -u kim` |\n| 이름과 함께 PID 보기 | `pgrep -l httpd` |\n| 1번 작업을 백그라운드에서 계속 | `bg %1` |\n| 1번 작업을 포그라운드로 | `fg %1` |\n\n## crontab 시간 필드 쓰기\n순서는 **분 시 일 월 요일 명령**이다. 조건문에서 말하지 않은 필드는 `*`로 두되, \"정각\"이면 분은 `0`이다.\n\n| 조건 | 시간 필드 | 같은 뜻 |\n|---|---|---|\n| 30분마다 | `*/30 * * * *` | `0,30 * * * *` |\n| 두 시간마다 정각 | `0 */2 * * *` | `0 0-23/2 * * *` |\n| 평일 9시부터 18시까지 매시 정각 | `0 9-18 * * 1-5` | `0 9-18 * * mon-fri` |\n| 매월 1일 4시 30분 | `30 4 1 * *` | |\n| 매주 일요일 3시 10분 | `10 3 * * 0` | `10 3 * * 7`, `10 3 * * sun` |\n| 1월과 7월의 1일 0시 | `0 0 1 1,7 *` | |\n| 월·수·금 22시 | `0 22 * * 1,3,5` | |\n\n### 풀이 예\n\"평일 오전 9시부터 오후 6시까지 매시 정각에 /root/chk.sh 실행\"\n\n1. 정각이므로 분은 `0`.\n2. 9시부터 18시까지이므로 시는 `9-18`. 오후 시각은 24시간제로 바꾼다.\n3. 일과 월은 조건이 없으므로 `*`.\n4. 평일은 월요일(1)부터 금요일(5)이므로 `1-5`.\n\n```\n0 9-18 * * 1-5 /root/chk.sh\n```\n\n### 자주 틀리는 것\n- `* 9-18 * * 1-5`: 분을 `*`로 두어 매분 실행된다.\n- `2 * * * *`: 두 시간마다가 아니라 매시 2분이다.\n- 일과 요일을 둘 다 적으면 둘 중 하나만 맞아도 실행된다.\n\n## crontab과 at 명령\n| 조건 | 명령 |\n|---|---|\n| root가 kim의 crontab 편집 | `crontab -u kim -e` |\n| root가 kim의 crontab 보기 / 삭제 | `crontab -u kim -l` / `crontab -u kim -r` |\n| 23시에 job.sh의 내용을 한 번 실행 | `at -f /root/job.sh 23:00` |\n| at 예약 목록 | `atq` = `at -l` |\n| at 3번 작업 삭제 | `atrm 3` = `at -d 3` |\n\nRocky Linux에서 사용자별 crontab은 `/var/spool/cron/사용자이름` 에 저장된다.\n\n> 시간 필드를 다 쓴 뒤 거꾸로 읽어 본다. \"1-5요일, 모든 월, 모든 일, 9~18시, 0분\"처럼 읽어 조건문과 맞추면 실수가 준다.",
   "keyPoints": [
    "nice는 NI에 더할 값을, renice는 새로 정할 값을 쓴다",
    "renice는 값을 먼저 쓰고 대상은 PID(-p 생략 가능)나 -u 사용자로 지정한다",
    "crontab 필드는 분 시 일 월 요일 순서이고 정각이면 분을 0으로 쓴다",
    "30분마다는 */30 * * * *, 두 시간마다 정각은 0 */2 * * *, 평일은 요일 필드에 1-5를 쓴다",
    "root는 crontab -u 사용자에 -e, -l, -r을 붙여 다른 사용자의 예약을 다룬다"
   ],
   "sources": [
    {
     "title": "crontab(5) 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man5/crontab.5.html"
    },
    {
     "title": "renice 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man1/renice.1.html"
    },
    {
     "title": "nice 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man1/nice.1.html"
    }
   ]
  },
  {
   "id": "ld1-u01-c03",
   "summary": "dnf와 rpm, tar, gcc, 커널 컴파일 단계, 모듈 명령을 조건에 맞게 직접 쓰는 연습이다. 옵션 글자 하나로 답이 갈리므로 \"무엇을 알고 싶은가\"와 옵션을 짝지어 외운다.",
   "body": "## dnf: 조건과 하위 명령\n| 조건 | 명령 |\n|---|---|\n| 묻지 않고 httpd 설치 | `dnf -y install httpd` |\n| httpd 삭제 | `dnf remove httpd` |\n| 이 **파일을 제공하는 패키지** 찾기 | `dnf provides /usr/sbin/httpd` |\n| 설치·삭제한 **작업 이력** | `dnf history` |\n| 5번 작업을 되돌리기 | `dnf history undo 5` |\n| 내려받은 캐시 모두 지우기 | `dnf clean all` |\n| 꺼져 있는 저장소만 보기 | `dnf repolist disabled` |\n| 켜진 것과 꺼진 것 모두 보기 | `dnf repolist all` |\n\nRocky 9에서는 dnf 자리에 yum을 써도 같은 프로그램이 실행된다.\n\n## rpm 질의: -q에 글자 더하기\n| 알고 싶은 것 | 명령 |\n|---|---|\n| 이 파일이 속한 패키지 | `rpm -qf /usr/sbin/httpd` |\n| 패키지의 상세 정보 | `rpm -qi httpd` |\n| 패키지가 설치한 파일 목록 | `rpm -ql httpd` |\n| 설정 파일만 | `rpm -qc httpd` |\n| 문서 파일만 | `rpm -qd httpd` |\n| 필요한 것(의존성) | `rpm -qR httpd` |\n| **설치하지 않은** rpm 파일의 정보 | `rpm -qip 파일.rpm` |\n\n`p`가 붙으면 설치된 패키지가 아니라 rpm 파일을 본다. 뒤에 패키지 이름이 아닌 파일 이름을 적는다.\n\n## tar 옵션 조합\n동작 하나, 압축 형식, `v`(과정 표시), `f`(파일 이름)를 합친다. **f는 맨 뒤**에 두고 바로 다음에 파일 이름을 쓴다.\n\n| 조건 | 명령 |\n|---|---|\n| gzip으로 묶기 | `tar zcvf src.tar.gz src` |\n| bzip2로 묶기 | `tar jcvf src.tar.bz2 src` |\n| xz로 묶기 | `tar Jcvf src.tar.xz src` |\n| bzip2로 묶인 것을 다른 곳에 풀기 | `tar jxvf src.tar.bz2 -C /usr/local/src` |\n| 풀지 않고 목록 보기 | `tar ztvf src.tar.gz` |\n\nc는 묶기, x는 풀기, t는 목록이다. 대문자 `-C`는 작업할 디렉터리를 정한다.\n\n## gcc\n| 조건 | 명령 |\n|---|---|\n| 컴파일만 해서 main.o 만들기 | `gcc -c main.c` |\n| 목적 파일을 묶어 실행 파일 calc 만들기 | `gcc -o calc main.o add.o` |\n| 소스에서 바로 실행 파일 만들기 | `gcc -o calc main.c add.c` |\n\n`-o`로 이름을 정하지 않으면 실행 파일은 `a.out`이 된다.\n\n## 커널 컴파일 단계\n| 순서 | 명령 | 하는 일 |\n|---|---|---|\n| 1 | `make mrproper` | 이전에 만든 파일과 설정(.config)까지 지우기 |\n| 2 | `make menuconfig` | 텍스트 메뉴 화면에서 기능을 골라 .config 만들기 |\n| 3 | `make bzImage` | 압축된 커널 이미지 만들기 |\n| 4 | `make modules` | 모듈 컴파일 |\n| 5 | `make modules_install` | 모듈을 /lib/modules/커널버전 아래에 설치 |\n| 6 | `make install` | 커널 이미지를 /boot에 설치하고 부팅 메뉴에 등록 |\n\n`make clean`은 만든 파일을 지우되 설정은 남긴다.\n\n## 커널 모듈\n| 조건 | 명령 |\n|---|---|\n| 올라와 있는 모듈 목록 | `lsmod` |\n| 모듈의 파일 위치, 설명, 의존성 | `modinfo xfs` |\n| 의존하는 모듈까지 함께 올리기 | `modprobe xfs` |\n| 모듈 내리기 (쓰지 않게 된 의존 모듈도) | `modprobe -r xfs` |\n| 의존성 파일 modules.dep 다시 만들기 | `depmod -a` |\n\n> \"이 파일은 어느 패키지 것인가\"는 설치된 것이면 rpm -qf, 아직 설치하지 않은 것까지 찾으려면 dnf provides.",
   "keyPoints": [
    "dnf provides는 파일을 제공하는 패키지, dnf history는 작업 이력, dnf clean all은 캐시 삭제다",
    "rpm -qf는 파일이 속한 패키지, -ql은 파일 목록, -qc는 설정 파일, -qip는 설치 전 rpm 파일의 정보를 본다",
    "tar는 z(gzip), j(bzip2), J(xz)에 c(묶기)나 x(풀기)를 더하고 f를 맨 뒤에 쓰며, 풀 위치는 -C로 정한다",
    "gcc -c는 목적 파일(.o)만 만들고 -o는 결과 파일의 이름을 정한다",
    "커널 컴파일은 mrproper → menuconfig → bzImage → modules → modules_install → install 순서다"
   ],
   "sources": [
    {
     "title": "DNF 명령 참조",
     "url": "https://dnf.readthedocs.io/en/latest/command_ref.html"
    },
    {
     "title": "rpm 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man8/rpm.8.html"
    },
    {
     "title": "리눅스 커널 문서: 설치 안내",
     "url": "https://docs.kernel.org/admin-guide/README.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "la3-u02-c04-q1",
   "conceptId": "la3-u02-c04",
   "type": "mc",
   "stem": "가상 머신 web01이 멈춰서 종료 요청에 응답하지 않는다. 설정과 디스크는 그대로 둔 채 강제로 끄려고 할 때 알맞은 명령은?",
   "choices": [
    "virsh undefine web01",
    "virsh shutdown web01",
    "virsh destroy web01",
    "virsh suspend web01"
   ],
   "answer": 2,
   "explanation": "destroy는 전원 코드를 뽑듯 곧바로 끄는 명령이며, 설정과 디스크를 지우지 않으므로 나중에 다시 켤 수 있다. shutdown은 게스트 운영체제에 종료를 요청하므로 응답이 없으면 꺼지지 않는다. undefine은 설정을 지우는 명령이고, suspend는 메모리에 둔 채 일시 정지한다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c04-q2",
   "conceptId": "la3-u02-c04",
   "type": "mc",
   "stem": "KVM을 쓰려고 AMD CPU를 단 서버에서 하드웨어 가상화 지원 여부를 확인하고 있다. /proc/cpuinfo의 flags 항목에서 찾아야 할 것은?",
   "choices": [
    "svm",
    "vmx",
    "kvm_intel",
    "xen"
   ],
   "answer": 0,
   "explanation": "AMD의 가상화 기능(AMD-V)은 flags에 svm으로 나타난다. vmx는 인텔 VT-x를 나타내는 플래그다. kvm_intel은 인텔 CPU에서 쓰는 커널 모듈 이름이고 CPU 플래그가 아니다.",
   "difficulty": 1
  },
  {
   "id": "la3-u02-c04-q3",
   "conceptId": "la3-u02-c04",
   "type": "short",
   "stem": "현재 켜져 있는 가상 머신뿐 아니라 꺼져 있는 가상 머신까지 모두 목록으로 보려고 한다. 빈칸에 들어갈 옵션을 쓰시오.",
   "code": "virsh list (    )",
   "answers": [
    [
     "--all",
     "virsh list --all"
    ]
   ],
   "explanation": "virsh list는 실행 중인 가상 머신만 보여 준다. --all을 붙이면 shut off 상태인 것까지 나온다.",
   "difficulty": 1
  },
  {
   "id": "la3-u02-c04-q4",
   "conceptId": "la3-u02-c04",
   "type": "mc",
   "stem": "호스트 서버가 다시 부팅될 때마다 가상 머신 db01이 자동으로 켜지게 하는 명령은?",
   "choices": [
    "virsh start db01 --boot",
    "virsh enable db01",
    "virsh resume db01",
    "virsh autostart db01"
   ],
   "answer": 3,
   "explanation": "virsh autostart는 호스트가 부팅될 때 가상 머신을 자동으로 시작하도록 등록한다. 해제할 때는 --disable을 붙인다. enable은 virsh가 아니라 systemctl의 하위 명령이고, resume은 일시 정지한 가상 머신을 이어서 실행한다.",
   "difficulty": 1
  },
  {
   "id": "la3-u02-c04-q5",
   "conceptId": "la3-u02-c04",
   "type": "mc",
   "stem": "libvirt로 KVM 가상 머신을 관리하는 방법에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "virsh suspend로 멈춘 가상 머신은 메모리에 남아 있으며 resume으로 이어서 실행한다",
    "virsh undefine을 실행하면 옵션을 주지 않아도 디스크 이미지 파일까지 함께 지워진다",
    "virsh dumpxml은 가상 머신의 설정을 XML로 출력한다",
    "virt-install은 명령줄에서 새 가상 머신을 만들 때 쓴다"
   ],
   "answer": 1,
   "explanation": "undefine은 등록된 설정을 지우는 명령이다. 디스크 이미지는 저장소 삭제 옵션을 따로 주지 않으면 남는다. suspend와 resume은 일시 정지와 재개, dumpxml은 설정 출력, virt-install은 생성에 쓴다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c04-q6",
   "conceptId": "la3-u02-c04",
   "type": "mc",
   "stem": "Xen을 설치한 서버에서 `xl list` 를 실행하니 Domain-0이 보였다. 이 도메인에 대한 설명으로 알맞은 것은?",
   "choices": [
    "하드웨어에 접근하며 다른 도메인을 만들고 관리하는 특별한 도메인이다",
    "설치만 하고 한 번도 켜지 않은 가상 머신이다",
    "컨테이너 이미지를 보관하는 저장소이다",
    "다른 도메인과 똑같은 일반 가상 머신으로, 언제든 지워도 된다"
   ],
   "answer": 0,
   "explanation": "Domain-0(Dom0)은 Xen 하이퍼바이저 위에서 가장 먼저 실행되어 하드웨어를 다루고 다른 도메인을 관리한다. 일반 가상 머신은 DomU라고 부른다. 관리 도메인이므로 일반 가상 머신처럼 지울 대상이 아니다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c06-q1",
   "conceptId": "la3-u02-c06",
   "type": "mc",
   "stem": "클라이언트가 DHCP 서버에서 처음으로 IP 주소를 받을 때 오가는 메시지의 순서로 알맞은 것은?",
   "choices": [
    "Request → Offer → Discover → Ack",
    "Discover → Request → Offer → Ack",
    "Offer → Discover → Ack → Request",
    "Discover → Offer → Request → Ack"
   ],
   "answer": 3,
   "explanation": "클라이언트가 Discover로 서버를 찾으면 서버가 Offer로 주소를 제안한다. 클라이언트가 Request로 그 주소를 요청하고 서버가 Ack로 확정한다. 제안을 받기 전에는 요청할 주소가 없으므로 Request가 Offer보다 앞설 수 없다.",
   "difficulty": 1
  },
  {
   "id": "la3-u02-c06-q2",
   "conceptId": "la3-u02-c06",
   "type": "mc",
   "stem": "다음 dhcpd.conf 설정에 대한 설명으로 옳은 것은?",
   "code": "default-lease-time 600;\nmax-lease-time 7200;\n\nsubnet 192.168.10.0 netmask 255.255.255.0 {\n    range 192.168.10.100 192.168.10.200;\n    option routers 192.168.10.1;\n    option domain-name-servers 192.168.10.2;\n}\n\nhost printer {\n    hardware ethernet 00:1a:2b:3c:4d:5e;\n    fixed-address 192.168.10.50;\n}",
   "choices": [
    "클라이언트는 기본 게이트웨이로 192.168.10.2를 쓰게 된다",
    "주소를 임대받은 클라이언트는 192.168.10.100과 192.168.10.200 두 주소만 쓸 수 있다",
    "MAC 주소가 00:1a:2b:3c:4d:5e인 기기는 192.168.10.50을 받는다",
    "클라이언트가 임대 기간을 요청하지 않으면 7200초 동안 임대한다"
   ],
   "answer": 2,
   "explanation": "host 블록의 hardware ethernet은 기기의 MAC 주소, fixed-address는 그 기기에 줄 주소다. 게이트웨이는 option routers에 적힌 192.168.10.1이고 192.168.10.2는 DNS 서버다. range는 두 주소만이 아니라 100부터 200까지의 범위를 뜻한다. 기간을 요청하지 않으면 default-lease-time인 600초가 적용된다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c06-q3",
   "conceptId": "la3-u02-c06",
   "type": "mc",
   "stem": "다음 dhcpd.conf의 subnet 블록에서 문법이 틀린 부분은?",
   "code": "subnet 10.1.1.0 netmask 255.255.255.0 {\n    range 10.1.1.10 10.1.1.90\n    option routers 10.1.1.1;\n}",
   "choices": [
    "subnet 줄 끝에 세미콜론이 없다",
    "range 줄 끝에 세미콜론이 없다",
    "range의 두 주소 사이에 쉼표가 없다",
    "닫는 중괄호 뒤에 세미콜론이 없다"
   ],
   "answer": 1,
   "explanation": "값을 적는 줄은 세미콜론으로 끝나야 하는데 range 줄에 빠져 있다. subnet은 중괄호로 여는 블록이라 그 줄과 닫는 중괄호 뒤에는 세미콜론을 쓰지 않는다. range의 시작 주소와 끝 주소는 공백으로 나눈다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c06-q4",
   "conceptId": "la3-u02-c06",
   "type": "mc",
   "stem": "본사 네트워크에 있는 DHCP 서버 한 대로, 라우터 너머 지점 네트워크의 PC에도 주소를 나누어 주려고 한다. 지점 네트워크에 필요한 것은?",
   "choices": [
    "DHCP 중계 에이전트(relay agent)",
    "max-lease-time을 늘린 설정",
    "option broadcast-address 항목",
    "클라이언트마다 지정한 fixed-address"
   ],
   "answer": 0,
   "explanation": "Discover는 브로드캐스트로 보내므로 라우터를 넘지 못한다. 중계 에이전트가 지점의 요청을 받아 본사 서버로 전달하고 응답을 돌려준다. 임대 시간이나 브로드캐스트 주소, 고정 주소를 바꾸어도 요청이 서버에 닿지 않는 문제는 풀리지 않는다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c06-q5",
   "conceptId": "la3-u02-c06",
   "type": "mc",
   "stem": "DHCP 서버와 클라이언트가 쓰는 전송 프로토콜과 포트 번호로 알맞은 것은?",
   "choices": [
    "TCP, 서버 67번과 클라이언트 68번",
    "UDP, 서버 68번과 클라이언트 67번",
    "UDP, 서버 67번과 클라이언트 68번",
    "TCP, 서버 53번과 클라이언트 68번"
   ],
   "answer": 2,
   "explanation": "DHCP는 UDP를 쓰며 서버는 67번, 클라이언트는 68번 포트를 쓴다. 주소를 아직 받지 못한 클라이언트가 브로드캐스트로 통신을 시작해야 하므로 연결을 먼저 맺는 TCP는 알맞지 않다. 53번은 DNS가 쓰는 포트다.",
   "difficulty": 1
  },
  {
   "id": "la3-u02-c06-q6",
   "conceptId": "la3-u02-c06",
   "type": "short",
   "stem": "DHCP 클라이언트에게 기본 게이트웨이 주소를 알려 주는 설정이다. 빈칸에 들어갈 옵션 이름을 쓰시오.",
   "code": "option (    ) 192.168.10.1;",
   "answers": [
    [
     "routers",
     "option routers"
    ]
   ],
   "explanation": "게이트웨이는 option routers로 지정한다. 단수형 router가 아니라 routers라고 써야 한다. DNS 서버를 알려 주는 option domain-name-servers와 구별한다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c07-q1",
   "conceptId": "la3-u02-c07",
   "type": "mc",
   "stem": "squid.conf가 다음과 같을 때 192.168.10.7에서 www.game.com에 접속하면 어떻게 되는가?",
   "code": "acl office src 192.168.10.0/24\nacl bad dstdomain .game.com\n\nhttp_access allow office\nhttp_access deny bad\nhttp_access deny all",
   "choices": [
    "deny bad 규칙이 나중에 적혀 있으므로 거부된다",
    "첫 번째 규칙에 맞아 허용된다",
    "허용과 거부가 겹치므로 거부가 우선한다",
    "마지막 deny all에 맞아 거부된다"
   ],
   "answer": 1,
   "explanation": "http_access는 위에서부터 비교해 처음 맞은 규칙에서 끝난다. 192.168.10.7은 office에 속하므로 첫 줄에서 허용되고 아래 규칙은 보지 않는다. game.com을 막으려면 deny bad를 allow office보다 위에 적어야 한다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c07-q2",
   "conceptId": "la3-u02-c07",
   "type": "mc",
   "stem": "`cache_dir ufs /var/spool/squid 2000 16 256` 에서 2000이 뜻하는 것은?",
   "choices": [
    "동시에 접속할 수 있는 클라이언트 수",
    "저장할 수 있는 파일의 최대 개수",
    "1단계 하위 디렉터리의 수",
    "캐시에 쓸 디스크 공간의 크기(MB)"
   ],
   "answer": 3,
   "explanation": "cache_dir은 저장 방식, 위치, 크기(MB), 1단계 디렉터리 수, 2단계 디렉터리 수 순서로 적는다. 따라서 2000은 2000MB이다. 1단계 디렉터리는 16개, 그 안의 2단계 디렉터리는 256개씩 만들어진다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c07-q3",
   "conceptId": "la3-u02-c07",
   "type": "mc",
   "stem": "내부 사용자가 example.net과 그 하위 도메인에 접속하지 못하게 하려고 한다. 이 목적지를 가리키는 acl로 알맞은 것은?",
   "choices": [
    "acl block dstdomain .example.net",
    "acl block srcdomain .example.net",
    "acl block src .example.net",
    "acl block port example.net"
   ],
   "answer": 0,
   "explanation": "접속하려는 곳의 도메인은 dstdomain으로 비교한다. 앞에 점을 붙이면 하위 도메인까지 포함한다. srcdomain은 클라이언트 쪽 도메인, src는 클라이언트의 IP 주소, port는 목적지 포트 번호를 비교하는 유형이다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c07-q4",
   "conceptId": "la3-u02-c07",
   "type": "mc",
   "stem": "squid.conf를 고친 뒤 실행 중인 Squid를 멈추지 않고 새 설정을 적용하는 명령은?",
   "choices": [
    "squid -z",
    "squid -k parse",
    "squid -k reconfigure",
    "squid -k shutdown"
   ],
   "answer": 2,
   "explanation": "-k reconfigure는 실행 중인 Squid에 신호를 보내 설정을 다시 읽게 한다. -k parse는 문법만 검사하고, -k shutdown은 서버를 끝낸다. -z는 캐시 디렉터리를 만드는 옵션이다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c07-q5",
   "conceptId": "la3-u02-c07",
   "type": "short",
   "stem": "클라이언트의 웹 브라우저에 Squid 프록시 서버의 주소와 포트를 입력하려고 한다. 서버의 http_port를 바꾸지 않았다면 포트 번호는 몇 번인지 쓰시오.",
   "answers": [
    [
     "3128",
     "3128번",
     "3128/tcp",
     "tcp 3128"
    ]
   ],
   "explanation": "Squid의 http_port 기본값은 3128이다. 다른 포트를 쓰려면 squid.conf에서 http_port 8080처럼 바꾼다.",
   "difficulty": 1
  },
  {
   "id": "la3-u02-c08-q1",
   "conceptId": "la3-u02-c08",
   "type": "mc",
   "stem": "NTP의 stratum에 대한 설명으로 옳은 것은?",
   "choices": [
    "stratum 1 서버는 기준 시계에 바로 연결된 서버다",
    "수가 클수록 기준 시계에 가까워 더 정확하다",
    "stratum 16은 가장 정확한 원자시계를 뜻한다",
    "stratum 2 서버에서 시각을 받은 서버는 stratum 1이 된다"
   ],
   "answer": 0,
   "explanation": "stratum은 기준 시계에서 떨어진 단계 수라서 작을수록 기준 시계에 가깝고, 1은 기준 시계에 바로 연결된 서버다. stratum 2에서 시각을 받으면 한 단계 늘어 3이 된다. 16은 시각이 맞추어지지 않은 상태를 뜻한다.",
   "difficulty": 1
  },
  {
   "id": "la3-u02-c08-q2",
   "conceptId": "la3-u02-c08",
   "type": "mc",
   "stem": "chronyd를 실행하는 서버가 192.168.10.0/24 대역의 PC에 시각을 나누어 주게 하려고 한다. /etc/chrony.conf에 추가할 항목은?",
   "choices": [
    "server 192.168.10.0/24 iburst",
    "pool 192.168.10.0/24",
    "allow 192.168.10.0/24",
    "driftfile 192.168.10.0/24"
   ],
   "answer": 2,
   "explanation": "chronyd는 기본적으로 시각을 받기만 하고, allow에 적은 대역의 클라이언트에게만 시각을 제공한다. server와 pool은 자신이 시각을 받아 올 서버를 적는 항목이다. driftfile은 시계 오차 비율을 저장할 파일의 경로다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c08-q3",
   "conceptId": "la3-u02-c08",
   "type": "mc",
   "stem": "`chronyc sources` 를 실행한 결과가 다음과 같을 때, 현재 시각 동기화의 기준으로 선택된 서버는?",
   "code": "MS Name/IP address         Stratum Poll Reach LastRx Last sample\n===============================================================================\n^? ntp1.example.net              0   6     0     -     +0ns[   +0ns] +/-    0ns\n^* ntp2.example.net              2   6   377    21   -312us[ -405us] +/-   18ms\n^+ ntp3.example.net              2   6   377    23   +523us[ +523us] +/-   31ms",
   "choices": [
    "ntp1.example.net",
    "ntp2.example.net",
    "ntp3.example.net",
    "아직 선택된 서버가 없다"
   ],
   "answer": 1,
   "explanation": "두 번째 글자가 *인 줄이 지금 기준으로 삼은 서버다. +는 기준 서버와 함께 쓰는 서버이고, ?는 동기화에 쓸 수 없는 서버다. 앞의 ^는 상대가 서버라는 표시다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c08-q4",
   "conceptId": "la3-u02-c08",
   "type": "mc",
   "stem": "xinetd로 실행하는 서비스의 설정이 다음과 같을 때 옳은 설명은?",
   "code": "service telnet\n{\n    disable      = no\n    only_from    = 192.168.10.0/24\n    access_times = 09:00-18:00\n    cps          = 10 30\n}",
   "choices": [
    "이 서비스는 사용하지 않도록 꺼져 있다",
    "초당 연결이 30개를 넘으면 10초 동안 서비스를 멈춘다",
    "192.168.10.0/24 대역의 접속만 거부한다",
    "오후 8시에는 접속할 수 없다"
   ],
   "answer": 3,
   "explanation": "access_times가 09:00-18:00이므로 오후 8시(20:00)에는 접속할 수 없다. disable이 no이므로 서비스는 켜져 있다. cps는 초당 연결 수, 멈추는 초의 순서라서 10개를 넘으면 30초 동안 멈춘다. only_from은 거부가 아니라 허용할 호스트다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c08-q5",
   "conceptId": "la3-u02-c08",
   "type": "short",
   "stem": "서버에서 디스플레이 번호 :2로 VNC 서버를 띄웠다. 기본 설정대로라면 클라이언트가 접속할 TCP 포트 번호를 쓰시오.",
   "answers": [
    [
     "5902",
     "5902번",
     "5902/tcp",
     "tcp 5902"
    ]
   ],
   "explanation": "VNC의 포트는 5900에 디스플레이 번호를 더한 값이다. :2이면 5900 + 2 = 5902번이고, 방화벽에서도 이 포트를 열어야 한다.",
   "difficulty": 2
  },
  {
   "id": "la3-u03-c05-q1",
   "conceptId": "la3-u03-c05",
   "type": "mc",
   "stem": "다음 순서로 iptables 규칙을 넣었다. 새로 접속을 시도할 때의 결과로 옳은 것은?",
   "code": "iptables -P INPUT DROP\niptables -A INPUT -s 172.16.0.9 -p tcp --dport 22 -j DROP\niptables -A INPUT -s 172.16.0.0/24 -p tcp --dport 22 -j ACCEPT\niptables -A INPUT -p tcp --dport 443 -j ACCEPT",
   "choices": [
    "172.16.0.9에서 22번 포트로 접속하면 허용된다",
    "192.168.5.3에서 22번 포트로 접속하면 허용된다",
    "172.16.0.20에서 22번 포트로 접속하면 허용된다",
    "172.16.0.9에서 443번 포트로 접속하면 차단된다"
   ],
   "answer": 2,
   "explanation": "172.16.0.20은 22번을 막는 첫 추가 규칙에 해당하지 않고 그다음 대역 허용 규칙에 맞아 허용된다. 172.16.0.9의 22번 접속은 먼저 나온 DROP에 걸린다. 192.168.5.3은 맞는 규칙이 없어 기본 정책 DROP을 따른다. 443번은 출발지 조건이 없는 허용 규칙에 맞으므로 172.16.0.9도 접속된다.",
   "difficulty": 2
  },
  {
   "id": "la3-u03-c05-q2",
   "conceptId": "la3-u03-c05",
   "type": "mc",
   "stem": "203.0.113.7에서 오는 웹(TCP 80번) 접속을 막으려고 한다. INPUT 사슬의 맨 위에 이미 80번 포트를 모두 허용하는 규칙이 있을 때 알맞은 명령은?",
   "choices": [
    "iptables -I INPUT -s 203.0.113.7 -p tcp --dport 80 -j DROP",
    "iptables -A INPUT -s 203.0.113.7 -p tcp --dport 80 -j DROP",
    "iptables -I OUTPUT -s 203.0.113.7 -p tcp --dport 80 -j DROP",
    "iptables -A INPUT -d 203.0.113.7 -p tcp --dport 80 -j DROP"
   ],
   "answer": 0,
   "explanation": "-I는 번호를 생략하면 사슬의 맨 앞에 넣으므로 기존 허용 규칙보다 먼저 검사된다. -A로 맨 끝에 넣으면 앞의 허용 규칙에 먼저 맞아 막히지 않는다. 들어오는 접속은 OUTPUT이 아니라 INPUT을 거치고, 상대 주소는 출발지이므로 -d가 아니라 -s로 적는다.",
   "difficulty": 2
  },
  {
   "id": "la3-u03-c05-q3",
   "conceptId": "la3-u03-c05",
   "type": "mc",
   "stem": "리눅스 서버가 라우터 역할을 하며 내부 PC와 인터넷 사이의 패킷을 전달하고 있다. 전달되는 패킷을 차단하는 규칙을 넣을 filter 테이블의 사슬은?",
   "choices": [
    "INPUT",
    "OUTPUT",
    "PREROUTING",
    "FORWARD"
   ],
   "answer": 3,
   "explanation": "서버를 거쳐 다른 곳으로 가는 패킷은 filter 테이블의 FORWARD 사슬에서 검사한다. INPUT은 서버 자신이 목적지인 패킷, OUTPUT은 서버가 만든 패킷을 다룬다. PREROUTING은 filter 테이블에 없는 사슬이다.",
   "difficulty": 1
  },
  {
   "id": "la3-u03-c05-q4",
   "conceptId": "la3-u03-c05",
   "type": "mc",
   "stem": "iptables의 대상(target)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "DROP은 상대에게 알리지 않고 패킷을 버린다",
    "LOG에 맞은 패킷은 기록된 뒤 그 자리에서 허용된다",
    "REJECT는 거부 사실을 알리는 응답을 보내고 패킷을 버린다",
    "ACCEPT는 패킷을 통과시킨다"
   ],
   "answer": 1,
   "explanation": "LOG는 기록만 남기고 다음 규칙으로 넘어간다. 허용할지 버릴지는 뒤에 오는 규칙이나 기본 정책이 정한다. 그래서 기록하고 막으려면 LOG 규칙 다음에 DROP 규칙을 둔다.",
   "difficulty": 2
  },
  {
   "id": "la3-u03-c05-q5",
   "conceptId": "la3-u03-c05",
   "type": "mc",
   "stem": "TCP 80번과 443번 포트로 들어오는 새 접속을 한 규칙으로 허용하는 명령으로 알맞은 것은?",
   "choices": [
    "iptables -A INPUT --dport 80,443 -j ACCEPT",
    "iptables -A INPUT -p tcp --sport 80:443 -j ACCEPT",
    "iptables -A INPUT -p tcp -m multiport --dports 80,443 -j ACCEPT",
    "iptables -P INPUT -p tcp --dport 80 --dport 443 ACCEPT"
   ],
   "answer": 2,
   "explanation": "떨어진 포트 여러 개는 -m multiport --dports에 쉼표로 적는다. --dport를 쓰려면 -p tcp나 -p udp로 프로토콜을 먼저 지정해야 한다. 80:443은 80번부터 443번까지의 범위이고 --sport는 출발지 포트다. -P는 기본 정책을 정하는 옵션이라 조건을 붙일 수 없다.",
   "difficulty": 2
  },
  {
   "id": "la3-u03-c05-q6",
   "conceptId": "la3-u03-c05",
   "type": "short",
   "stem": "현재 메모리에 있는 iptables 규칙을 파일에 저장해, 재부팅한 뒤 iptables 서비스가 읽게 하려고 한다. 빈칸에 들어갈 명령을 쓰시오.",
   "code": "(    ) > /etc/sysconfig/iptables",
   "answers": [
    [
     "iptables-save",
     "/usr/sbin/iptables-save",
     "/sbin/iptables-save"
    ]
   ],
   "explanation": "iptables-save는 현재 규칙을 표준 출력으로 내보내므로 > 로 파일에 저장한다. 저장한 파일을 다시 적용하는 명령은 iptables-restore다.",
   "difficulty": 1
  },
  {
   "id": "la3-u03-c06-q1",
   "conceptId": "la3-u03-c06",
   "type": "mc",
   "stem": "외부에서 eth0의 TCP 80번으로 들어온 요청을 내부 서버 192.168.0.10의 8080번으로 보내려고 한다. 알맞은 규칙은?",
   "choices": [
    "iptables -t nat -A POSTROUTING -i eth0 -p tcp --dport 80 -j DNAT --to-destination 192.168.0.10:8080",
    "iptables -t nat -A PREROUTING -i eth0 -p tcp --dport 80 -j DNAT --to-destination 192.168.0.10:8080",
    "iptables -t nat -A PREROUTING -i eth0 -p tcp --dport 80 -j SNAT --to-source 192.168.0.10:8080",
    "iptables -t filter -A INPUT -i eth0 -p tcp --dport 80 -j DNAT --to-destination 192.168.0.10:8080"
   ],
   "answer": 1,
   "explanation": "목적지 주소와 포트를 바꾸는 것은 DNAT이고, 경로를 정하기 전인 nat 테이블의 PREROUTING 사슬에 넣는다. SNAT는 출발지를 바꾸는 대상이며 나가기 직전인 POSTROUTING에서 쓴다. filter 테이블에서는 주소를 바꿀 수 없다.",
   "difficulty": 2
  },
  {
   "id": "la3-u03-c06-q2",
   "conceptId": "la3-u03-c06",
   "type": "mc",
   "stem": "사설 IP를 쓰는 사무실 PC들이 리눅스 공유 서버를 거쳐 인터넷에 접속한다. 서버의 공인 IP가 통신사에서 자동으로 할당되어 수시로 바뀔 때 가장 알맞은 것은?",
   "choices": [
    "DNAT",
    "REDIRECT",
    "주소를 지정한 SNAT",
    "MASQUERADE"
   ],
   "answer": 3,
   "explanation": "MASQUERADE는 나가는 인터페이스의 현재 주소로 출발지를 바꾸므로 공인 IP가 바뀌어도 규칙을 고치지 않아도 된다. SNAT는 바꿀 주소를 규칙에 적어야 해서 고정 IP에 알맞다. DNAT와 REDIRECT는 들어오는 요청의 목적지를 바꾼다.",
   "difficulty": 1
  },
  {
   "id": "la3-u03-c06-q3",
   "conceptId": "la3-u03-c06",
   "type": "mc",
   "stem": "관리자가 다음 명령만 실행하고 바로 외부에서 8080번 포트에 접속했더니 연결되지 않았다. 가장 알맞은 원인과 해결 방법은?",
   "code": "firewall-cmd --permanent --add-port=8080/tcp",
   "choices": [
    "영구 설정에만 저장되어 아직 적용되지 않았으므로 firewall-cmd --reload를 실행한다",
    "포트 형식이 틀렸으므로 --add-port=tcp:8080으로 고쳐 다시 실행한다",
    "--permanent는 규칙을 지우는 옵션이므로 빼고 다시 실행한다",
    "--zone이 없으면 규칙이 저장되지 않으므로 영역을 지정해 다시 실행한다"
   ],
   "answer": 0,
   "explanation": "--permanent는 영구 설정에만 저장하므로 --reload로 다시 읽어야 지금 적용된다. 포트는 8080/tcp처럼 번호와 프로토콜을 빗금으로 잇는 것이 맞다. --zone을 생략하면 기본 영역에 적용되며 저장이 안 되는 것은 아니다.",
   "difficulty": 2
  },
  {
   "id": "la3-u03-c06-q4",
   "conceptId": "la3-u03-c06",
   "type": "mc",
   "stem": "firewalld의 영역(zone)에 대한 설명으로 옳은 것은?",
   "choices": [
    "trusted 영역은 들어오는 연결을 모두 거부한다",
    "block 영역은 들어오는 연결을 아무 응답 없이 버린다",
    "drop 영역은 들어오는 패킷을 응답 없이 버린다",
    "설치 직후의 기본 영역은 internal이다"
   ],
   "answer": 2,
   "explanation": "drop은 들어오는 패킷을 응답 없이 버리는 영역이다. block은 막으면서 거부 응답을 보낸다는 점이 다르다. trusted는 모든 연결을 허용하며, 설치 직후의 기본 영역은 public이다.",
   "difficulty": 2
  },
  {
   "id": "la3-u03-c06-q5",
   "conceptId": "la3-u03-c06",
   "type": "mc",
   "stem": "다음은 `firewall-cmd --list-all` 결과의 일부이다. 이 영역에 대한 설명으로 옳은 것은? (이 서버의 모든 연결이 이 영역을 쓴다)",
   "code": "public (active)\n  interfaces: eth0\n  services: dhcpv6-client http ssh\n  ports: 8080/tcp\n  masquerade: yes\n  forward-ports:\n        port=80:proto=tcp:toport=8080:toaddr=192.168.0.10\n  rich rules:\n        rule family=\"ipv4\" source address=\"10.0.0.5\" service name=\"ssh\" reject",
   "choices": [
    "10.0.0.5에서 SSH로 접속할 수 있다",
    "8080번 포트는 UDP 접속만 허용한다",
    "HTTPS 서비스가 허용되어 있다",
    "80번 포트로 온 요청은 192.168.0.10의 8080번으로 전달된다"
   ],
   "answer": 3,
   "explanation": "forward-ports 항목은 80번으로 온 TCP 요청을 192.168.0.10의 8080번으로 보낸다는 뜻이다. 10.0.0.5의 SSH 접속은 rich rule의 reject로 거부된다. ports에는 8080/tcp가 적혀 있고, services에 https는 없다.",
   "difficulty": 2
  },
  {
   "id": "la3-u03-c06-q6",
   "conceptId": "la3-u03-c06",
   "type": "short",
   "stem": "리눅스 서버가 다른 네트워크로 IPv4 패킷을 전달하도록 커널 매개변수를 켜려고 한다. 빈칸에 들어갈 이름을 쓰시오.",
   "code": "sysctl -w net.ipv4.(    )=1",
   "answers": [
    [
     "ip_forward",
     "net.ipv4.ip_forward"
    ]
   ],
   "explanation": "값을 1로 하면 패킷 전달이 켜지고 0이면 꺼진다. NAT 규칙을 넣어도 이 값이 0이면 다른 기기로 패킷이 전달되지 않는다.",
   "difficulty": 1
  },
  {
   "id": "la3-u03-c07-q1",
   "conceptId": "la3-u03-c07",
   "type": "mc",
   "stem": "TCP Wrapper를 쓰는 서버의 설정이 다음과 같다. 접속 결과로 옳은 것은?",
   "code": "# /etc/hosts.allow\nALL EXCEPT vsftpd : 10.0.0.\n\n# /etc/hosts.deny\nALL : ALL",
   "choices": [
    "10.0.0.9에서 vsftpd로 접속하면 허용된다",
    "10.0.0.9에서 sshd로 접속하면 허용된다",
    "10.0.0.9에서 sshd로 접속하면 거부된다",
    "172.16.0.3에서 sshd로 접속하면 허용된다"
   ],
   "answer": 1,
   "explanation": "hosts.allow의 규칙은 vsftpd를 뺀 모든 데몬에 대해 10.0.0.으로 시작하는 주소를 허용한다. 따라서 10.0.0.9의 sshd 접속은 허용된다. vsftpd는 EXCEPT로 빠졌고 172.16.0.3은 주소가 맞지 않으므로 둘 다 hosts.deny의 ALL : ALL에 걸려 거부된다.",
   "difficulty": 2
  },
  {
   "id": "la3-u03-c07-q2",
   "conceptId": "la3-u03-c07",
   "type": "mc",
   "stem": "TCP Wrapper의 spawn과 twist에 대한 설명으로 옳은 것은?",
   "choices": [
    "둘 다 hosts.deny에서만 쓸 수 있고 기능이 같다",
    "spawn은 원래 서비스를 대신해 실행되고 결과를 클라이언트에 보낸다",
    "twist는 백그라운드로 기록만 남기고 원래 서비스를 이어 간다",
    "twist는 원래 서비스 대신 명령을 실행해 그 결과를 클라이언트에 보낸다"
   ],
   "answer": 3,
   "explanation": "twist는 현재 프로세스를 지정한 명령으로 바꾸므로 서비스 대신 명령의 출력이 클라이언트에 전달된다. spawn은 자식 프로세스로 명령을 실행하며 접속 처리는 그대로 이어져 기록이나 알림에 쓴다. 두 기능은 서로 다르다.",
   "difficulty": 2
  },
  {
   "id": "la3-u03-c07-q3",
   "conceptId": "la3-u03-c07",
   "type": "mc",
   "stem": "eth0에서 출발지가 192.168.10.5이고 TCP 80번 포트를 쓰는 패킷만 잡아 a.pcap 파일로 저장하는 명령은?",
   "choices": [
    "tcpdump -i eth0 -w a.pcap src host 192.168.10.5 and tcp port 80",
    "tcpdump -i eth0 -r a.pcap src host 192.168.10.5 and tcp port 80",
    "tcpdump -i eth0 -w a.pcap dst host 192.168.10.5 and tcp port 80",
    "tcpdump -i eth0 -w a.pcap src host 192.168.10.5 or tcp port 80"
   ],
   "answer": 0,
   "explanation": "-w는 잡은 패킷을 파일로 저장하고, 두 조건을 모두 만족해야 하므로 and로 잇는다. -r은 저장된 파일을 읽는 옵션이다. dst host는 목적지가 그 주소인 패킷을 고르고, or로 이으면 둘 중 하나만 맞아도 잡힌다.",
   "difficulty": 2
  },
  {
   "id": "la3-u03-c07-q4",
   "conceptId": "la3-u03-c07",
   "type": "mc",
   "stem": "다음 Snort 규칙에 대한 설명으로 옳지 않은 것은?",
   "code": "alert tcp any any -> 192.168.10.0/24 21 (msg:\"ftp admin\"; content:\"admin\"; sid:1000002;)",
   "choices": [
    "TCP 패킷을 검사한다",
    "규칙에 맞으면 경보를 남긴다",
    "출발지 포트가 21번인 패킷만 검사한다",
    "패킷에서 admin이라는 내용을 찾는다"
   ],
   "answer": 2,
   "explanation": "머리는 동작, 프로토콜, 출발지 주소, 출발지 포트, 방향, 목적지 주소, 목적지 포트 순서다. 21은 화살표 뒤의 목적지 포트이고 출발지 포트는 any다. alert는 경보를 남기는 동작이고 content는 찾을 내용이다.",
   "difficulty": 2
  },
  {
   "id": "la3-u03-c07-q5",
   "conceptId": "la3-u03-c07",
   "type": "short",
   "stem": "서버에 AIDE를 설치했다. 파일이 바뀌었는지 나중에 비교할 기준 데이터베이스를 처음 만들 때 쓰는 옵션을 쓰시오.",
   "code": "aide (    )",
   "answers": [
    [
     "--init",
     "-i",
     "aide --init",
     "aide -i"
    ]
   ],
   "explanation": "aide --init은 현재 파일 상태로 기준 데이터베이스를 만든다. 이후 aide --check로 현재 상태와 비교해 추가되거나 바뀐 파일을 찾는다. 이미 침입당한 뒤에 기준을 만들면 바뀐 파일을 정상으로 보게 되므로 설치 직후에 만든다.",
   "difficulty": 1
  },
  {
   "id": "ld1-u01-c01-q1",
   "conceptId": "ld1-u01-c01",
   "type": "short",
   "stem": "UID가 2000, 주 그룹이 sales, 보조 그룹이 dev와 web, 홈 디렉터리가 /data/lee인 사용자 lee를 만들려고 한다. 빈칸에 들어갈 옵션을 쓰시오. (옵션은 앞의 빼기 기호까지 쓸 것)",
   "code": "useradd ( ① ) 2000 ( ② ) sales ( ③ ) dev,web ( ④ ) /data/lee lee",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "-u",
     "--uid"
    ],
    [
     "-g",
     "--gid"
    ],
    [
     "-G",
     "--groups"
    ],
    [
     "-d",
     "--home-dir",
     "--home",
     "-m -d",
     "-md"
    ]
   ],
   "explanation": "-u는 UID, 소문자 -g는 주 그룹, 대문자 -G는 보조 그룹, -d는 홈 디렉터리의 경로를 지정한다. 주 그룹은 하나만 정할 수 있고, 보조 그룹은 쉼표로 여러 개를 쓸 수 있다.",
   "difficulty": 1
  },
  {
   "id": "ld1-u01-c01-q2",
   "conceptId": "ld1-u01-c01",
   "type": "short",
   "stem": "usermod 명령을 사용해 사용자 kim의 설정을 조건에 맞게 바꾸려고 한다. ①~③의 명령을 각각 옵션과 인수까지 모두 쓰시오.",
   "code": "① 지금 속한 보조 그룹을 그대로 두고 dev 그룹을 보조 그룹으로 추가\n② 홈 디렉터리를 /data/kim으로 바꾸면서 기존 홈 디렉터리의 내용도 옮김\n③ 계정 만료일을 2027년 12월 31일로 지정",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "usermod -aG dev kim",
     "usermod -a -G dev kim",
     "usermod -a --groups dev kim",
     "usermod -a --groups=dev kim",
     "usermod --append -G dev kim",
     "usermod --append --groups dev kim",
     "usermod --append --groups=dev kim",
     "usermod -G dev -a kim",
     "usermod -G dev --append kim",
     "usermod --groups dev -a kim",
     "usermod --groups dev --append kim",
     "usermod --groups=dev -a kim",
     "usermod --groups=dev --append kim",
     "usermod kim -aG dev",
     "usermod kim -a -G dev",
     "usermod kim -G dev -a",
     "usermod kim --append --groups dev",
     "/usr/sbin/usermod -aG dev kim"
    ],
    [
     "usermod -d /data/kim -m kim",
     "usermod -d /data/kim --move-home kim",
     "usermod --home /data/kim -m kim",
     "usermod --home /data/kim --move-home kim",
     "usermod --home=/data/kim -m kim",
     "usermod --home=/data/kim --move-home kim",
     "usermod -m -d /data/kim kim",
     "usermod -m --home /data/kim kim",
     "usermod -m --home=/data/kim kim",
     "usermod --move-home -d /data/kim kim",
     "usermod --move-home --home /data/kim kim",
     "usermod --move-home --home=/data/kim kim",
     "usermod -md /data/kim kim",
     "usermod kim -d /data/kim -m",
     "usermod kim -md /data/kim",
     "usermod kim -m -d /data/kim",
     "usermod kim --home /data/kim --move-home",
     "/usr/sbin/usermod -d /data/kim -m kim"
    ],
    [
     "usermod -e 2027-12-31 kim",
     "usermod --expiredate 2027-12-31 kim",
     "usermod --expiredate=2027-12-31 kim",
     "usermod kim -e 2027-12-31",
     "/usr/sbin/usermod -e 2027-12-31 kim"
    ]
   ],
   "explanation": "보조 그룹을 더할 때는 -a와 -G를 함께 써야 기존 그룹이 남는다. 홈 디렉터리는 -d로 경로를 정하고 -m을 붙여야 기존 내용이 옮겨진다. 계정 만료일은 usermod에서 소문자 -e이고 날짜는 연-월-일로 쓴다.",
   "difficulty": 3
  },
  {
   "id": "ld1-u01-c01-q3",
   "conceptId": "ld1-u01-c01",
   "type": "short",
   "stem": "chage 명령을 사용해 사용자 kim의 암호 사용 기간을 관리하려고 한다. ①, ②의 명령을 옵션과 인수까지 모두 쓰시오.",
   "code": "① 암호를 최소 1일, 최대 90일 동안 쓰게 하고 만료 7일 전부터 경고\n② kim의 현재 암호 기간 설정을 확인",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "chage -m 1 -M 90 -W 7 kim",
     "chage -m 1 -M 90 --warndays 7 kim",
     "chage -m 1 --maxdays 90 -W 7 kim",
     "chage -m 1 --maxdays 90 --warndays 7 kim",
     "chage --mindays 1 -M 90 -W 7 kim",
     "chage --mindays 1 -M 90 --warndays 7 kim",
     "chage --mindays 1 --maxdays 90 -W 7 kim",
     "chage --mindays 1 --maxdays 90 --warndays 7 kim",
     "chage -m 1 -W 7 -M 90 kim",
     "chage -m 1 -W 7 --maxdays 90 kim",
     "chage -m 1 --warndays 7 -M 90 kim",
     "chage -m 1 --warndays 7 --maxdays 90 kim",
     "chage --mindays 1 -W 7 -M 90 kim",
     "chage --mindays 1 -W 7 --maxdays 90 kim",
     "chage --mindays 1 --warndays 7 -M 90 kim",
     "chage --mindays 1 --warndays 7 --maxdays 90 kim",
     "chage -M 90 -m 1 -W 7 kim",
     "chage -M 90 -m 1 --warndays 7 kim",
     "chage -M 90 --mindays 1 -W 7 kim",
     "chage -M 90 --mindays 1 --warndays 7 kim",
     "chage --maxdays 90 -m 1 -W 7 kim",
     "chage --maxdays 90 -m 1 --warndays 7 kim",
     "chage --maxdays 90 --mindays 1 -W 7 kim",
     "chage --maxdays 90 --mindays 1 --warndays 7 kim",
     "chage -M 90 -W 7 -m 1 kim",
     "chage -M 90 -W 7 --mindays 1 kim",
     "chage -M 90 --warndays 7 -m 1 kim",
     "chage -M 90 --warndays 7 --mindays 1 kim",
     "chage --maxdays 90 -W 7 -m 1 kim",
     "chage --maxdays 90 -W 7 --mindays 1 kim",
     "chage --maxdays 90 --warndays 7 -m 1 kim",
     "chage --maxdays 90 --warndays 7 --mindays 1 kim",
     "chage -W 7 -m 1 -M 90 kim",
     "chage -W 7 -m 1 --maxdays 90 kim",
     "chage -W 7 --mindays 1 -M 90 kim",
     "chage -W 7 --mindays 1 --maxdays 90 kim",
     "chage --warndays 7 -m 1 -M 90 kim",
     "chage --warndays 7 -m 1 --maxdays 90 kim",
     "chage --warndays 7 --mindays 1 -M 90 kim",
     "chage --warndays 7 --mindays 1 --maxdays 90 kim",
     "chage -W 7 -M 90 -m 1 kim",
     "chage -W 7 -M 90 --mindays 1 kim",
     "chage -W 7 --maxdays 90 -m 1 kim",
     "chage -W 7 --maxdays 90 --mindays 1 kim",
     "chage --warndays 7 -M 90 -m 1 kim",
     "chage --warndays 7 -M 90 --mindays 1 kim",
     "chage --warndays 7 --maxdays 90 -m 1 kim",
     "chage --warndays 7 --maxdays 90 --mindays 1 kim",
     "chage --mindays=1 --maxdays=90 --warndays=7 kim",
     "chage --mindays=1 --warndays=7 --maxdays=90 kim",
     "chage --maxdays=90 --mindays=1 --warndays=7 kim",
     "chage --maxdays=90 --warndays=7 --mindays=1 kim",
     "chage --warndays=7 --mindays=1 --maxdays=90 kim",
     "chage --warndays=7 --maxdays=90 --mindays=1 kim",
     "chage kim -m 1 -M 90 -W 7",
     "chage kim -m 1 -W 7 -M 90",
     "chage kim -M 90 -m 1 -W 7",
     "chage kim -M 90 -W 7 -m 1",
     "chage kim -W 7 -m 1 -M 90",
     "chage kim -W 7 -M 90 -m 1",
     "/usr/bin/chage -m 1 -M 90 -W 7 kim"
    ],
    [
     "chage -l kim",
     "chage --list kim",
     "chage kim -l",
     "/usr/bin/chage -l kim"
    ]
   ],
   "explanation": "소문자 -m은 최소 사용 일수, 대문자 -M은 최대 사용 일수, -W는 만료 전 경고 일수다. 옵션의 순서는 바뀌어도 된다. 현재 설정은 -l로 확인한다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c01-q4",
   "conceptId": "ld1-u01-c01",
   "type": "short",
   "stem": "파일 /srv/report.txt의 ACL을 다루려고 한다. ①~③의 명령을 옵션과 인수까지 모두 쓰시오.",
   "code": "① 사용자 park에게 읽기와 쓰기 권한을 부여\n② 설정된 ACL을 확인\n③ 다른 항목은 두고 park의 항목만 삭제",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "setfacl -m u:park:rw /srv/report.txt",
     "setfacl -m u:park:rw- /srv/report.txt",
     "setfacl -m user:park:rw /srv/report.txt",
     "setfacl -m user:park:rw- /srv/report.txt",
     "setfacl -m u:park:6 /srv/report.txt",
     "setfacl -m user:park:6 /srv/report.txt",
     "setfacl --modify u:park:rw /srv/report.txt",
     "setfacl --modify u:park:rw- /srv/report.txt",
     "setfacl --modify user:park:rw /srv/report.txt",
     "setfacl --modify user:park:rw- /srv/report.txt",
     "setfacl --modify u:park:6 /srv/report.txt",
     "setfacl --modify user:park:6 /srv/report.txt",
     "setfacl --modify=u:park:rw /srv/report.txt",
     "setfacl --modify=u:park:rw- /srv/report.txt",
     "setfacl --modify=user:park:rw /srv/report.txt",
     "setfacl --modify=user:park:rw- /srv/report.txt",
     "setfacl --modify=u:park:6 /srv/report.txt",
     "setfacl --modify=user:park:6 /srv/report.txt",
     "/usr/bin/setfacl -m u:park:rw /srv/report.txt"
    ],
    [
     "getfacl /srv/report.txt",
     "/usr/bin/getfacl /srv/report.txt"
    ],
    [
     "setfacl -x u:park /srv/report.txt",
     "setfacl -x user:park /srv/report.txt",
     "setfacl -x u:park: /srv/report.txt",
     "setfacl -x user:park: /srv/report.txt",
     "setfacl --remove u:park /srv/report.txt",
     "setfacl --remove user:park /srv/report.txt",
     "setfacl --remove u:park: /srv/report.txt",
     "setfacl --remove user:park: /srv/report.txt",
     "setfacl --remove=u:park /srv/report.txt",
     "setfacl --remove=user:park /srv/report.txt",
     "setfacl --remove=u:park: /srv/report.txt",
     "setfacl --remove=user:park: /srv/report.txt",
     "/usr/bin/setfacl -x u:park /srv/report.txt"
    ]
   ],
   "explanation": "-m은 항목을 더하거나 고치며 u:사용자:권한 형식으로 쓴다. 확인은 getfacl로 한다. -x로 항목을 지울 때는 권한을 쓰지 않고 u:park까지만 적는다. -b를 쓰면 다른 항목까지 모두 지워지므로 조건에 맞지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c01-q5",
   "conceptId": "ld1-u01-c01",
   "type": "short",
   "stem": "사용자 관리와 관련된 파일이나 디렉터리의 절대 경로를 쓰시오.",
   "code": "① useradd로 만드는 사용자의 기본 셸(SHELL)과 홈 디렉터리 위치(HOME)가 적힌 파일\n② 새 사용자의 홈 디렉터리에 자동으로 복사할 파일을 두는 디렉터리\n③ UID의 범위(UID_MIN)와 암호 최대 사용 일수(PASS_MAX_DAYS)의 기본값이 적힌 파일",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "/etc/default/useradd"
    ],
    [
     "/etc/skel",
     "/etc/skel/"
    ],
    [
     "/etc/login.defs"
    ]
   ],
   "explanation": "/etc/default/useradd에는 SHELL, HOME 같은 useradd의 기본값이 있다. /etc/skel에 둔 파일은 새 홈 디렉터리에 복사된다. /etc/login.defs에는 UID_MIN, PASS_MAX_DAYS처럼 계정을 만들 때 쓰는 범위와 기간이 있다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c01-q6",
   "conceptId": "ld1-u01-c01",
   "type": "short",
   "stem": "root 사용자가 다음 작업을 하려고 한다. ①~③의 명령을 옵션과 인수까지 모두 쓰시오.",
   "code": "① /srv/web 디렉터리와 그 아래 모든 파일의 소유자를 kim, 그룹을 dev로 변경\n② /srv/web 디렉터리의 권한을 rwxrwx---에 SetGID를 더한 값으로 변경 (네 자리 8진수로)\n③ /etc/my.conf 파일을 수정하거나 삭제할 수 없도록 속성 설정 (chattr 사용)",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "chown -R kim:dev /srv/web",
     "chown --recursive kim:dev /srv/web",
     "chown kim:dev -R /srv/web",
     "chown kim:dev /srv/web -R",
     "chown -R kim.dev /srv/web",
     "chown -R kim:dev /srv/web/",
     "chown --recursive kim:dev /srv/web/",
     "chown kim:dev --recursive /srv/web",
     "chown kim:dev -R /srv/web/",
     "chown kim:dev /srv/web --recursive",
     "/usr/bin/chown -R kim:dev /srv/web"
    ],
    [
     "chmod 2770 /srv/web",
     "chmod 02770 /srv/web",
     "chmod 2770 /srv/web/",
     "/usr/bin/chmod 2770 /srv/web"
    ],
    [
     "chattr +i /etc/my.conf",
     "/usr/bin/chattr +i /etc/my.conf"
    ]
   ],
   "explanation": "하위까지 한꺼번에 바꾸는 chown의 옵션은 대문자 -R이고 소유자와 그룹은 콜론으로 잇는다. SetGID는 8진수 맨 앞자리의 2이므로 rwxrwx---와 합쳐 2770이다. chattr +i를 주면 해제할 때까지 root도 파일을 고치거나 지울 수 없다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c02-q1",
   "conceptId": "ld1-u01-c02",
   "type": "short",
   "stem": "셸의 NI 값이 0인 root 사용자가 프로세스의 우선순위를 조절하려고 한다. ①은 nice, ②와 ③은 renice 명령을 사용해 모두 쓰시오.",
   "code": "① 현재 디렉터리의 backup.sh를 NI 값 -10으로 실행 (포그라운드)\n② 실행 중인 PID 2345 프로세스의 NI 값을 7로 변경\n③ 사용자 lee가 소유한 모든 프로세스의 NI 값을 12로 변경",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "nice -n -10 ./backup.sh",
     "nice --10 ./backup.sh",
     "nice --adjustment=-10 ./backup.sh",
     "nice --adjustment -10 ./backup.sh",
     "nice -n -10 sh backup.sh",
     "nice -n -10 sh ./backup.sh",
     "nice -n -10 bash backup.sh",
     "nice -n -10 bash ./backup.sh",
     "nice --10 sh backup.sh",
     "nice --10 sh ./backup.sh",
     "nice --10 bash backup.sh",
     "nice --10 bash ./backup.sh",
     "/usr/bin/nice -n -10 ./backup.sh"
    ],
    [
     "renice 7 2345",
     "renice 7 -p 2345",
     "renice 7 --pid 2345",
     "renice -n 7 2345",
     "renice -n 7 -p 2345",
     "renice -n 7 --pid 2345",
     "renice --priority 7 2345",
     "renice --priority 7 -p 2345",
     "renice --priority 7 --pid 2345",
     "renice +7 2345",
     "renice +7 -p 2345",
     "renice +7 --pid 2345",
     "/usr/bin/renice 7 2345"
    ],
    [
     "renice 12 -u lee",
     "renice 12 --user lee",
     "renice -n 12 -u lee",
     "renice -n 12 --user lee",
     "renice --priority 12 -u lee",
     "renice --priority 12 --user lee",
     "renice +12 -u lee",
     "renice +12 --user lee",
     "/usr/bin/renice 12 -u lee"
    ]
   ],
   "explanation": "nice에서 NI를 줄이려면 -n 뒤에 음수를 쓰거나 --10으로 쓴다. nice -10은 10을 늘리는 명령이다. renice는 새로 정할 값을 먼저 쓰고 대상을 나중에 쓰며, 사용자를 대상으로 할 때는 -u를 붙인다.",
   "difficulty": 3
  },
  {
   "id": "ld1-u01-c02-q2",
   "conceptId": "ld1-u01-c02",
   "type": "short",
   "stem": "다음 작업을 하는 명령을 괄호 안의 명령을 사용해 옵션과 인수까지 모두 쓰시오.",
   "code": "① PID가 1234인 프로세스에 HUP 시그널 전송 (kill)\n② 이름이 httpd인 프로세스를 모두 KILL 시그널로 강제 종료 (killall)\n③ 사용자 kim이 실행한 프로세스의 PID 출력 (pgrep)",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "kill -1 1234",
     "kill -HUP 1234",
     "kill -SIGHUP 1234",
     "kill -s 1 1234",
     "kill -s HUP 1234",
     "kill -s SIGHUP 1234",
     "kill -n 1 1234",
     "kill -hup 1234",
     "kill -s hup 1234",
     "/usr/bin/kill -1 1234"
    ],
    [
     "killall -9 httpd",
     "killall -KILL httpd",
     "killall -SIGKILL httpd",
     "killall -s 9 httpd",
     "killall -s KILL httpd",
     "killall -s SIGKILL httpd",
     "killall --signal KILL httpd",
     "killall --signal 9 httpd",
     "killall --signal SIGKILL httpd",
     "killall --signal=KILL httpd",
     "killall --signal=SIGKILL httpd",
     "killall --signal=9 httpd",
     "killall httpd -9",
     "killall httpd -KILL",
     "/usr/bin/killall -9 httpd"
    ],
    [
     "pgrep -u kim",
     "pgrep -U kim",
     "pgrep --euid kim",
     "pgrep --uid kim",
     "pgrep --euid=kim",
     "pgrep --uid=kim",
     "/usr/bin/pgrep -u kim"
    ]
   ],
   "explanation": "HUP은 1번, KILL은 9번 시그널이며 번호와 이름 어느 쪽으로 써도 된다. kill은 PID를, killall은 프로그램 이름을 받는다. pgrep -u는 사용자로 골라 PID만 출력하고 시그널은 보내지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c02-q3",
   "conceptId": "ld1-u01-c02",
   "type": "short",
   "stem": "crontab에 조건에 맞는 실행 시각을 등록하려고 한다. 명령을 뺀 다섯 개의 시간 필드를 공백으로 구분해 쓰시오.",
   "code": "① 20분마다 (매시 0분, 20분, 40분)\n② 월요일부터 금요일까지, 8시부터 17시까지 매시 정각\n③ 매일 0시부터 세 시간 간격으로 정각\n④ 매월 1일 오전 6시 30분",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "*/20 * * * *",
     "0,20,40 * * * *",
     "00,20,40 * * * *",
     "0-59/20 * * * *",
     "0-40/20 * * * *"
    ],
    [
     "0 8-17 * * 1-5",
     "0 8-17 * * mon-fri",
     "0 8-17 * * 1,2,3,4,5",
     "0 8-17 * * mon,tue,wed,thu,fri",
     "0 08-17 * * 1-5",
     "0 08-17 * * mon-fri",
     "0 08-17 * * 1,2,3,4,5",
     "0 08-17 * * mon,tue,wed,thu,fri",
     "0 8,9,10,11,12,13,14,15,16,17 * * 1-5",
     "0 8,9,10,11,12,13,14,15,16,17 * * mon-fri",
     "0 8,9,10,11,12,13,14,15,16,17 * * 1,2,3,4,5",
     "0 8,9,10,11,12,13,14,15,16,17 * * mon,tue,wed,thu,fri",
     "0 08,09,10,11,12,13,14,15,16,17 * * 1-5",
     "0 08,09,10,11,12,13,14,15,16,17 * * mon-fri",
     "0 08,09,10,11,12,13,14,15,16,17 * * 1,2,3,4,5",
     "0 08,09,10,11,12,13,14,15,16,17 * * mon,tue,wed,thu,fri",
     "0 8-17/1 * * 1-5",
     "0 8-17/1 * * mon-fri",
     "0 8-17/1 * * 1,2,3,4,5",
     "0 8-17/1 * * mon,tue,wed,thu,fri",
     "00 08-17 * * 1-5",
     "00 08-17 * * mon-fri",
     "00 08-17 * * 1,2,3,4,5",
     "00 08-17 * * mon,tue,wed,thu,fri",
     "00 8,9,10,11,12,13,14,15,16,17 * * 1-5",
     "00 8,9,10,11,12,13,14,15,16,17 * * mon-fri",
     "00 8,9,10,11,12,13,14,15,16,17 * * 1,2,3,4,5",
     "00 8,9,10,11,12,13,14,15,16,17 * * mon,tue,wed,thu,fri",
     "00 08,09,10,11,12,13,14,15,16,17 * * 1-5",
     "00 08,09,10,11,12,13,14,15,16,17 * * mon-fri",
     "00 08,09,10,11,12,13,14,15,16,17 * * 1,2,3,4,5",
     "00 08,09,10,11,12,13,14,15,16,17 * * mon,tue,wed,thu,fri",
     "00 8-17/1 * * 1-5",
     "00 8-17/1 * * mon-fri",
     "00 8-17/1 * * 1,2,3,4,5",
     "00 8-17/1 * * mon,tue,wed,thu,fri"
    ],
    [
     "0 */3 * * *",
     "0 0-23/3 * * *",
     "0 0-21/3 * * *",
     "0 00-23/3 * * *",
     "0 00-21/3 * * *",
     "0 0,3,6,9,12,15,18,21 * * *",
     "0 00,03,06,09,12,15,18,21 * * *",
     "00 */3 * * *",
     "00 00-23/3 * * *",
     "00 00-21/3 * * *",
     "00 0,3,6,9,12,15,18,21 * * *",
     "00 00,03,06,09,12,15,18,21 * * *"
    ],
    [
     "30 6 1 * *",
     "30 6 01 * *",
     "30 06 1 * *",
     "30 06 01 * *"
    ]
   ],
   "explanation": "필드는 분, 시, 일, 월, 요일 순서다. 정각이라는 조건이 있으면 분을 0으로 쓴다. *로 두면 그 시간 동안 매분 실행된다. 평일은 월요일(1)부터 금요일(5)이고, 간격은 */숫자로 쓴다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c02-q4",
   "conceptId": "ld1-u01-c02",
   "type": "short",
   "stem": "root 사용자가 사용자 kim의 예약 작업을 관리하려고 한다. ①, ②는 명령 전체를, ③은 Rocky Linux 기준의 절대 경로를 쓰시오.",
   "code": "① kim의 crontab을 편집\n② kim의 crontab에 등록된 내용을 출력\n③ kim의 crontab 내용이 저장되는 파일",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "crontab -u kim -e",
     "crontab -e -u kim",
     "crontab -eu kim",
     "/usr/bin/crontab -u kim -e"
    ],
    [
     "crontab -u kim -l",
     "crontab -l -u kim",
     "crontab -lu kim",
     "/usr/bin/crontab -u kim -l"
    ],
    [
     "/var/spool/cron/kim"
    ]
   ],
   "explanation": "-u로 대상 사용자를 지정하고 -e는 편집, -l은 보기다. 사용자별 내용은 /var/spool/cron 아래에 사용자 이름과 같은 파일로 저장된다. 데비안 계열은 /var/spool/cron/crontabs 아래라서 경로가 다르다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c02-q5",
   "conceptId": "ld1-u01-c02",
   "type": "short",
   "stem": "한 번만 실행할 작업을 at으로 예약하고 관리하려고 한다. 현재 시각은 오후 8시이다. ①~③의 명령을 쓰시오.",
   "code": "① /root/job.sh에 적힌 명령을 오늘 오후 10시 30분에 실행하도록 예약\n② 대기 중인 예약 작업의 목록 확인\n③ 작업 번호가 3번인 예약 삭제",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "at -f /root/job.sh 22:30",
     "at 22:30 -f /root/job.sh",
     "at 22:30 < /root/job.sh",
     "at -f /root/job.sh 2230",
     "at 2230 -f /root/job.sh",
     "at 2230 < /root/job.sh",
     "at -f /root/job.sh 10:30pm",
     "at 10:30pm -f /root/job.sh",
     "at 10:30pm < /root/job.sh",
     "at -f /root/job.sh 22:30 today",
     "at 22:30 today -f /root/job.sh",
     "at 22:30 today < /root/job.sh",
     "at -f /root/job.sh 10:30PM",
     "at 10:30PM -f /root/job.sh",
     "at 10:30PM < /root/job.sh",
     "at -f /root/job.sh 10:30pm today",
     "at -f /root/job.sh 2230 today",
     "at < /root/job.sh 22:30",
     "cat /root/job.sh | at 22:30",
     "/usr/bin/at -f /root/job.sh 22:30"
    ],
    [
     "atq",
     "at -l",
     "/usr/bin/atq"
    ],
    [
     "atrm 3",
     "at -d 3",
     "at -r 3",
     "/usr/bin/atrm 3"
    ]
   ],
   "explanation": "-f는 실행할 명령이 적힌 파일을 지정하고, 시각은 22:30이나 10:30pm처럼 쓴다. 대기 목록은 atq 또는 at -l로 보며, 목록에 나온 작업 번호로 atrm이나 at -d를 써서 지운다. 반복 실행은 at이 아니라 cron으로 한다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c02-q6",
   "conceptId": "ld1-u01-c02",
   "type": "short",
   "stem": "다음 조건에 맞게 /etc/crontab에 한 줄을 추가하려고 한다. 빈칸에 들어갈 값을 쓰시오.",
   "code": "조건: 매주 토요일 오후 11시 20분에 root 권한으로 /usr/local/bin/clean.sh 실행\n\n( ① ) ( ② ) * * ( ③ ) ( ④ ) /usr/local/bin/clean.sh",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "20"
    ],
    [
     "23"
    ],
    [
     "6",
     "sat",
     "06"
    ],
    [
     "root"
    ]
   ],
   "explanation": "분은 20, 오후 11시는 24시간제로 23이고 토요일은 요일 필드에 6으로 쓴다. 사용자별 crontab과 달리 /etc/crontab에는 시간 필드 다음에 명령을 실행할 사용자 이름이 들어간다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c03-q1",
   "conceptId": "ld1-u01-c03",
   "type": "short",
   "stem": "Rocky Linux 9에서 dnf를 사용해 다음 작업을 하려고 한다. ①~④의 명령을 모두 쓰시오.",
   "code": "① /usr/sbin/httpd 파일을 제공하는 패키지 검색\n② 지금까지 설치하거나 삭제한 작업 이력 확인\n③ 내려받은 캐시 데이터를 모두 삭제\n④ 비활성화된 저장소의 목록만 출력",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "dnf provides /usr/sbin/httpd",
     "dnf whatprovides /usr/sbin/httpd",
     "yum provides /usr/sbin/httpd",
     "yum whatprovides /usr/sbin/httpd",
     "dnf repoquery --whatprovides /usr/sbin/httpd",
     "dnf repoquery --file /usr/sbin/httpd",
     "dnf repoquery -f /usr/sbin/httpd",
     "yum repoquery --whatprovides /usr/sbin/httpd",
     "yum repoquery --file /usr/sbin/httpd",
     "yum repoquery -f /usr/sbin/httpd",
     "/usr/bin/dnf provides /usr/sbin/httpd"
    ],
    [
     "dnf history",
     "dnf history list",
     "yum history",
     "yum history list",
     "/usr/bin/dnf history"
    ],
    [
     "dnf clean all",
     "yum clean all",
     "/usr/bin/dnf clean all"
    ],
    [
     "dnf repolist disabled",
     "dnf repolist --disabled",
     "yum repolist disabled",
     "yum repolist --disabled",
     "/usr/bin/dnf repolist disabled"
    ]
   ],
   "explanation": "provides는 파일 이름으로 패키지를 찾고, history는 지금까지의 설치·삭제 작업을 번호와 함께 보여 준다. clean all은 내려받아 둔 패키지와 저장소 정보 캐시를 지운다. repolist는 켜진 저장소를 보여 주며 disabled를 붙이면 꺼진 것만 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c03-q2",
   "conceptId": "ld1-u01-c03",
   "type": "short",
   "stem": "rpm 명령의 질의 옵션을 사용해 다음 정보를 확인하려고 한다. ①~④의 명령을 모두 쓰시오.",
   "code": "① /usr/sbin/httpd 파일이 어느 패키지에 속하는지 확인\n② 설치된 httpd 패키지가 설치한 파일의 목록\n③ 설치된 httpd 패키지의 설정 파일만 출력\n④ 아직 설치하지 않은 app-1.0-1.x86_64.rpm 파일의 상세 정보",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "rpm -qf /usr/sbin/httpd",
     "rpm -fq /usr/sbin/httpd",
     "rpm -q -f /usr/sbin/httpd",
     "rpm --query --file /usr/sbin/httpd",
     "rpm -q --file /usr/sbin/httpd",
     "rpm -q --whatprovides /usr/sbin/httpd",
     "/usr/bin/rpm -qf /usr/sbin/httpd"
    ],
    [
     "rpm -ql httpd",
     "rpm -lq httpd",
     "rpm -q -l httpd",
     "rpm -q httpd -l",
     "rpm --query --list httpd",
     "rpm -q --list httpd",
     "rpm -q httpd --list",
     "/usr/bin/rpm -ql httpd"
    ],
    [
     "rpm -qc httpd",
     "rpm -cq httpd",
     "rpm -q -c httpd",
     "rpm -q httpd -c",
     "rpm --query --configfiles httpd",
     "rpm -q --configfiles httpd",
     "rpm -q httpd --configfiles",
     "/usr/bin/rpm -qc httpd"
    ],
    [
     "rpm -qip app-1.0-1.x86_64.rpm",
     "rpm -qpi app-1.0-1.x86_64.rpm",
     "rpm -pqi app-1.0-1.x86_64.rpm",
     "rpm -q -i -p app-1.0-1.x86_64.rpm",
     "rpm -q -p -i app-1.0-1.x86_64.rpm",
     "rpm -qp --info app-1.0-1.x86_64.rpm",
     "rpm -q --info -p app-1.0-1.x86_64.rpm",
     "rpm --query --info --package app-1.0-1.x86_64.rpm",
     "rpm --query --package --info app-1.0-1.x86_64.rpm",
     "rpm -qi -p app-1.0-1.x86_64.rpm",
     "rpm -qp -i app-1.0-1.x86_64.rpm",
     "rpm -q --package --info app-1.0-1.x86_64.rpm",
     "rpm -qi --package app-1.0-1.x86_64.rpm",
     "/usr/bin/rpm -qip app-1.0-1.x86_64.rpm"
    ]
   ],
   "explanation": "-qf는 파일이 속한 패키지, -ql은 패키지가 설치한 파일 목록, -qc는 그 가운데 설정 파일만 보여 준다. 아직 설치하지 않은 rpm 파일을 볼 때는 p를 더한다. p 없이 쓰면 설치된 패키지에서 찾으므로 설치되지 않았다는 메시지가 나온다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c03-q3",
   "conceptId": "ld1-u01-c03",
   "type": "short",
   "stem": "tar로 파일을 묶고 풀려고 한다. 처리하는 파일 이름이 화면에 나오도록 빈칸에 들어갈 옵션을 쓰시오. (③은 앞의 빼기 기호까지 쓸 것)",
   "code": "# src 디렉터리를 gzip으로 압축해 묶기\ntar ( ① ) /backup/src.tar.gz src\n\n# bzip2로 압축된 파일을 /usr/local/src 아래에 풀기\ntar ( ② ) app.tar.bz2 ( ③ ) /usr/local/src",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "zcvf",
     "zvcf",
     "czvf",
     "cvzf",
     "vzcf",
     "vczf",
     "acvf",
     "avcf",
     "cavf",
     "cvaf",
     "vacf",
     "vcaf",
     "-zcvf",
     "-zvcf",
     "-czvf",
     "-cvzf",
     "-vzcf",
     "-vczf",
     "-acvf",
     "-avcf",
     "-cavf",
     "-cvaf",
     "-vacf",
     "-vcaf",
     "cvfz",
     "czfv",
     "zcfv",
     "cfvz"
    ],
    [
     "jxvf",
     "jvxf",
     "xjvf",
     "xvjf",
     "vjxf",
     "vxjf",
     "xvf",
     "vxf",
     "-jxvf",
     "-jvxf",
     "-xjvf",
     "-xvjf",
     "-vjxf",
     "-vxjf",
     "-xvf",
     "-vxf",
     "xvfj",
     "xjfv",
     "jxfv",
     "xfvj",
     "xfv"
    ],
    [
     "-C",
     "--directory"
    ]
   ],
   "explanation": "z는 gzip, j는 bzip2, c는 묶기, x는 풀기, v는 처리 과정 표시다. f 바로 뒤에는 파일 이름이 와야 하므로 맨 끝에 둔다. 하이픈 없이 쓰면 cvfz처럼 순서를 바꾸어도 동작하지만, -cvfz는 z를 파일 이름으로 읽어 틀린다. 풀 위치는 대문자 -C로 지정하며, 소문자 c는 묶기라는 전혀 다른 뜻이다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c03-q4",
   "conceptId": "ld1-u01-c03",
   "type": "short",
   "stem": "C 언어로 작성한 main.c와 add.c로 실행 파일을 만들려고 한다. gcc 명령을 사용해 ①, ②를 쓰시오.",
   "code": "① main.c를 컴파일만 해서 목적 파일 main.o를 생성 (링크하지 않음)\n② 목적 파일 main.o와 add.o를 묶어 이름이 calc인 실행 파일 생성",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "gcc -c main.c",
     "gcc main.c -c",
     "gcc -c main.c -o main.o",
     "gcc -c -o main.o main.c",
     "gcc -o main.o -c main.c",
     "gcc main.c -c -o main.o",
     "gcc -o main.o main.c -c",
     "gcc main.c -o main.o -c",
     "/usr/bin/gcc -c main.c"
    ],
    [
     "gcc -o calc main.o add.o",
     "gcc -o calc add.o main.o",
     "gcc main.o add.o -o calc",
     "gcc add.o main.o -o calc",
     "gcc main.o -o calc add.o",
     "gcc add.o -o calc main.o",
     "/usr/bin/gcc -o calc main.o add.o"
    ]
   ],
   "explanation": "-c는 링크하지 않고 컴파일까지만 해서 목적 파일(.o)을 만든다. -o 뒤에는 결과 파일의 이름을 쓴다. -o를 빼면 실행 파일 이름이 a.out이 되어 조건에 맞지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c03-q5",
   "conceptId": "ld1-u01-c03",
   "type": "short",
   "stem": "커널 소스 디렉터리에서 새 커널을 컴파일해 설치하려고 한다. 설명에 맞게 make 뒤에 들어갈 말을 쓰시오.",
   "code": "make ( ① )     # 이전에 만든 파일과 .config까지 모두 삭제\nmake ( ② )     # 텍스트 메뉴 화면에서 커널 기능 선택 (menu로 시작하는 이름)\nmake ( ③ )     # 압축된 커널 이미지 생성 (x86)\nmake modules    # 모듈 컴파일\nmake ( ④ )     # 모듈을 /lib/modules 아래에 설치\nmake ( ⑤ )     # 커널을 /boot에 설치하고 부팅 메뉴에 등록",
   "labels": [
    "①",
    "②",
    "③",
    "④",
    "⑤"
   ],
   "answers": [
    [
     "mrproper",
     "make mrproper",
     "distclean",
     "make distclean"
    ],
    [
     "menuconfig",
     "make menuconfig"
    ],
    [
     "bzImage",
     "make bzImage"
    ],
    [
     "modules_install",
     "make modules_install"
    ],
    [
     "install",
     "make install"
    ]
   ],
   "explanation": "mrproper는 이전 설정 파일까지 지운다는 점이 clean과 다르다. menuconfig는 텍스트 메뉴로 .config를 만든다. bzImage(I는 대문자)로 커널을 만들고 modules로 모듈을 컴파일한 뒤, modules_install로 모듈을 먼저 설치하고 install로 커널을 설치한다.",
   "difficulty": 2,
   "cs": true
  },
  {
   "id": "ld1-u01-c03-q6",
   "conceptId": "ld1-u01-c03",
   "type": "short",
   "stem": "커널 모듈을 관리하는 명령을 쓰시오. ②와 ③은 모듈 이름까지 포함해 명령 전체를 쓰시오.",
   "code": "① 현재 커널에 올라와 있는 모듈의 목록을 출력\n② xfs 모듈의 파일 위치, 설명, 의존하는 모듈 등 상세 정보를 출력\n③ xfs 모듈을 내리면서 더는 쓰지 않는 의존 모듈도 함께 내림 (modprobe)\n④ 모듈의 의존성을 조사해 modules.dep 파일을 갱신",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "lsmod",
     "/sbin/lsmod",
     "/usr/sbin/lsmod",
     "cat /proc/modules",
     "kmod list"
    ],
    [
     "modinfo xfs",
     "/sbin/modinfo xfs",
     "/usr/sbin/modinfo xfs"
    ],
    [
     "modprobe -r xfs",
     "modprobe --remove xfs",
     "modprobe xfs -r",
     "/usr/sbin/modprobe -r xfs",
     "/sbin/modprobe -r xfs"
    ],
    [
     "depmod",
     "depmod -a",
     "depmod --all",
     "/usr/sbin/depmod",
     "/sbin/depmod",
     "/usr/sbin/depmod -a",
     "/sbin/depmod -a"
    ]
   ],
   "explanation": "lsmod는 올라와 있는 모듈의 이름, 크기, 사용 수를 보여 주고 modinfo는 한 모듈의 상세 정보를 보여 준다. modprobe -r은 모듈을 내리면서 쓰지 않게 된 의존 모듈도 내린다. rmmod는 지정한 모듈만 내린다. depmod는 의존성을 다시 조사해 modules.dep를 만든다.",
   "difficulty": 2
  }
 ]
}
);
