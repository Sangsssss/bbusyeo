window.BB_CONTENT.push(
{
 "file": "ly-c",
 "concepts": [
  {
   "id": "la2-u03-c07",
   "summary": "백업은 전체·증분·차등으로 나뉘고, 방식에 따라 복원할 때 필요한 백업본이 달라진다. tar, cpio, dump, xfsdump, dd, rsync가 각각 무엇을 단위로 백업하는지와 핵심 옵션이 자주 나온다.",
   "body": "## 백업의 세 방식\n| 방식 | 백업하는 것 | 복원에 필요한 것 |\n|---|---|---|\n| 전체(full) | 모두 | 마지막 전체 백업 |\n| 증분(incremental) | 직전 백업(종류 무관) 뒤에 바뀐 것 | 전체 + 그 뒤의 증분 **전부를 순서대로** |\n| 차등(differential) | 마지막 **전체** 백업 뒤에 바뀐 것 | 전체 + **마지막** 차등 하나 |\n\n증분은 백업이 빠르고 작지만 복원이 번거롭다. 차등은 날이 갈수록 커지지만 복원이 간단하다.\n\n## tar와 cpio\n| 명령 | 하는 일 |\n|---|---|\n| `tar -g 목록파일 -czf full.tgz /data` | 목록 파일이 없으면 전체 백업을 하고 상태를 적어 둔다. 같은 목록 파일로 다시 실행하면 바뀐 것만 담는다 |\n| `tar --exclude=/data/tmp -czf a.tgz /data` | 일부를 뺀다. 백업 대상보다 **앞에** 쓴다 |\n| `tar -xpf a.tar` | `-p`는 저장된 권한을 그대로 살린다 |\n| `find /etc \\| cpio -ocv > etc.cpio` | `-o`는 표준 입력으로 받은 파일 목록을 묶는다 |\n| `cpio -idv < etc.cpio` | `-i`는 푼다. `-d`는 필요한 디렉터리를 만든다 |\n| `find . \\| cpio -pdv /backup` | `-p`는 묶지 않고 다른 디렉터리로 복사한다 |\n\n증분으로 만든 tar는 전체, 증분 순서로 `tar -g /dev/null -xzf`로 푼다. 그러면 그사이 지워진 파일도 지워진다. cpio는 대상에 같거나 더 새로운 파일이 있으면 덮어쓰지 않으며, `-u`를 주면 덮어쓴다.\n\n## dump와 xfsdump (파일 시스템 단위)\n| 구분 | dump / restore | xfsdump / xfsrestore |\n|---|---|---|\n| 대상 | ext2·ext3·ext4 | **마운트된 XFS** |\n| 레벨 | `-0` ~ `-9` | `-l 0` ~ `-l 9` |\n| 저장할 곳 | `-f` | `-f` |\n| 기록 | `-u`를 주면 `/etc/dumpdates`에 적는다 | `/var/lib/xfsdump/inventory`에 저절로 적는다 |\n| 이름표 | `-L` | `-L` 세션, `-M` 매체 |\n| 복원 | `restore -rf`(전체), `-i`(대화식), `-t`(목록) | `xfsrestore -f 파일 디렉터리` |\n\n레벨 0은 전체 백업이고, 레벨 n은 **n보다 낮은 레벨의 마지막 백업** 뒤에 바뀐 것을 담는다. 일 0, 월 3, 화 2, 수 3으로 백업했다면 수요일의 기준은 화요일(2)이다. 화요일의 기준은 일요일(0)이므로 화요일 백업에는 월요일 변경분도 들어 있다.\n\nRocky 9에서 `restore`는 기본 저장소에, `dump`는 EPEL 저장소에 있다.\n\n## dd와 rsync\n`dd if=입력 of=출력 bs=블록크기 count=개수`는 블록을 그대로 복사한다. `dd if=/dev/sda of=/dev/sdb bs=4M`은 디스크를 파티션 표까지 통째로 복제한다. if와 of를 바꿔 쓰면 원본이 지워진다.\n\n`rsync -avz -e ssh /data/ kim@192.168.10.5:/backup/`는 바뀐 부분만 원격으로 보낸다.\n\n| rsync 옵션 | 뜻 |\n|---|---|\n| `-a` | 하위 디렉터리, 권한, 시각, 소유자, 심볼릭 링크를 유지 |\n| `-v` / `-z` | 자세히 표시 / 전송할 때 압축 |\n| `-e ssh` | 원격 셸 지정 |\n| `--delete` | 원본에 없는 파일을 대상에서도 지운다 |\n| `-n` | 실제로 바꾸지 않고 시험만 한다 |\n\n원본 끝에 빗금이 있으면(`/data/`) **안의 내용**을, 없으면(`/data`) **디렉터리째** 복사해 `/backup/data`가 생긴다.\n\n> 도구 구분: 파일 단위는 tar·cpio·rsync, 파일 시스템 단위는 dump(ext)·xfsdump(XFS), 블록 단위는 dd. dd에는 증분 기능이 없다.",
   "keyPoints": [
    "증분 백업의 복원에는 전체 백업과 그 뒤의 증분이 모두 필요하고, 차등은 전체 백업과 마지막 차등만 있으면 된다.",
    "dump의 레벨 0은 전체 백업이고, 레벨 n은 n보다 낮은 레벨의 마지막 백업 이후 바뀐 것을 백업한다.",
    "dump는 ext 계열, xfsdump는 마운트된 XFS를 백업하며, dump -u는 /etc/dumpdates에 기록한다.",
    "cpio는 파일 목록을 표준 입력으로 받는다. -o는 묶기, -i는 풀기, -p는 복사이다.",
    "rsync는 원본 끝의 빗금 유무에 따라 내용만 복사할지 디렉터리째 복사할지가 달라지고, --delete는 원본에 없는 파일을 대상에서 지운다."
   ],
   "sources": [
    {
     "title": "xfsdump(8) 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man8/xfsdump.8.html"
    },
    {
     "title": "dump(8) 매뉴얼",
     "url": "https://linux.die.net/man/8/dump"
    },
    {
     "title": "rsync(1) 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man1/rsync.1.html"
    },
    {
     "title": "tar(1) 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man1/tar.1.html"
    }
   ]
  },
  {
   "id": "la3-u01-c01",
   "summary": "아파치(Apache httpd)는 대표적인 공개 웹 서버다. 소스 설치와 패키지 설치의 경로 차이, httpd.conf의 주요 지시자, 설정 검사 명령, 접근 로그와 상태 코드 읽기가 자주 나온다.",
   "body": "## 설치 방법에 따른 경로\n소스 설치는 `./configure --prefix=/usr/local/apache` → `make` → `make install` 순서다. `--prefix`를 주지 않으면 `/usr/local/apache2`에 설치된다.\n\n| 구분 | 소스 설치 (prefix가 /usr/local/apache) | 패키지 설치 (Rocky 9, `dnf install httpd`) |\n|---|---|---|\n| 설정 파일 | `/usr/local/apache/conf/httpd.conf` | `/etc/httpd/conf/httpd.conf` |\n| 추가 설정 | `conf/extra/` | `/etc/httpd/conf.d/`, `conf.modules.d/` |\n| 웹 문서 | `/usr/local/apache/htdocs` | `/var/www/html` |\n| 로그 | `/usr/local/apache/logs` | `/var/log/httpd` |\n| 실행 파일 | `/usr/local/apache/bin/httpd`, `apachectl` | `/usr/sbin/httpd`, `apachectl` |\n| 시작 | `apachectl start` | `systemctl start httpd` |\n\n## httpd.conf의 주요 지시자\n| 지시자 | 뜻 |\n|---|---|\n| `ServerRoot` | 설치 기준 디렉터리. 상대 경로는 여기서 시작한다 |\n| `Listen` | 접속을 받을 포트(와 주소). 예: `Listen 8080` |\n| `LoadModule` | 모듈을 불러온다 |\n| `User`, `Group` | 요청을 처리하는 프로세스의 사용자와 그룹 |\n| `ServerAdmin` | 관리자 메일 주소 |\n| `ServerName` | 서버가 자신을 가리키는 이름과 포트 |\n| `DocumentRoot` | 웹 문서의 최상위 디렉터리 |\n| `DirectoryIndex` | 디렉터리를 요청받았을 때 보낼 파일. 앞에 적은 것부터 찾는다 |\n| `ErrorLog` / `CustomLog` | 오류 로그 / 접근 로그의 위치(접근 로그는 형식도) |\n| `Timeout` | 통신을 기다리는 시간. 기본 60초 |\n| `KeepAlive` | 연결 하나로 여러 요청을 받을지. 기본 On |\n| `KeepAliveTimeout` | 연결을 유지한 채 다음 요청을 기다리는 시간. 기본 5초 |\n| `MaxKeepAliveRequests` | 한 연결에서 받을 요청 수. 기본 100 |\n| `AddType` | 확장자에 MIME 형식을 연결한다 |\n\n## 처리 방식 (MPM)\n| MPM | 방식 |\n|---|---|\n| prefork | 프로세스 하나가 요청 하나씩 처리. 스레드를 쓰지 않아 안정적이지만 메모리를 많이 쓴다 |\n| worker | 프로세스 여러 개가 각각 스레드 여러 개로 처리 |\n| event | worker를 고친 것. 다음 요청을 기다리는 유휴 연결에 스레드를 묶어 두지 않는다. Rocky 9의 기본값 |\n\n## 점검 명령\n| 명령 | 하는 일 |\n|---|---|\n| `httpd -t` | 설정 문법 검사. 맞으면 `Syntax OK` (`apachectl configtest`도 같다) |\n| `httpd -S` | 가상 호스트 설정을 보여 준다 |\n| `httpd -l` | 실행 파일에 포함된(정적) 모듈 목록 |\n| `httpd -M` | 불러온 모듈 전체(정적 + 공유) |\n| `httpd -k start` | 시작. `stop`, `restart`, `graceful`도 쓴다 |\n\n`graceful`은 진행 중인 연결을 끊지 않고 다시 시작한다. Rocky 9의 `apachectl`은 `-S`를 받지 않으므로 `httpd -S`를 쓴다.\n\n## PHP 연동\n모듈 방식은 `LoadModule php_module modules/libphp.so`, `AddType application/x-httpd-php .php`, `DirectoryIndex index.php index.html`을 쓴다. Rocky 9의 패키지는 모듈 대신 별도 프로세스인 PHP-FPM으로 처리하며, MariaDB 연결에는 `php-mysqlnd` 패키지를 쓴다.\n\n## 접근 로그와 상태 코드\n`192.168.10.7 - kim [01/Jan/2027:11:21:25 +0900] \"GET /a.html HTTP/1.1\" 200 512`\n\n왼쪽부터 접속 주소, 원격 로그인 이름(대개 `-`), 인증한 사용자, 시각, 요청, 상태 코드, 보낸 본문의 바이트 수다.\n\n| 코드 | 뜻 | 코드 | 뜻 |\n|---|---|---|---|\n| 200 | 성공 | 403 | 접근 금지 |\n| 301 | 영구 이동 | 404 | 파일 없음 |\n| 304 | 바뀌지 않음(캐시 사용) | 500 | 서버 내부 오류 |\n| 401 | 인증 필요 | 503 | 서비스 이용 불가 |",
   "keyPoints": [
    "소스로 설치한 아파치는 지정한 prefix 아래 conf/httpd.conf를, Rocky 9 패키지는 /etc/httpd/conf/httpd.conf를 쓴다.",
    "DocumentRoot는 웹 문서의 최상위 디렉터리, DirectoryIndex는 디렉터리를 요청받았을 때 보낼 파일, Listen은 접속을 받을 포트다.",
    "httpd -t는 문법 검사, -S는 가상 호스트 확인, -l은 정적 모듈, -M은 불러온 모든 모듈을 보여 준다.",
    "prefork는 프로세스가 요청을 하나씩, worker와 event는 스레드로 처리한다. Rocky 9의 기본값은 event이다.",
    "401은 인증 필요, 403은 접근 금지, 404는 파일 없음, 500은 서버 내부 오류다."
   ],
   "sources": [
    {
     "title": "Apache HTTP Server 2.4: 핵심 지시자(core)",
     "url": "https://httpd.apache.org/docs/2.4/mod/core.html"
    },
    {
     "title": "Apache HTTP Server 2.4: MPM",
     "url": "https://httpd.apache.org/docs/2.4/mpm.html"
    },
    {
     "title": "PHP 매뉴얼: Apache 2.x 설치",
     "url": "https://www.php.net/manual/en/install.unix.apache2.php"
    }
   ]
  },
  {
   "id": "la3-u01-c02",
   "summary": "아파치는 디렉터리별로 기능(Options)과 접근(Require)을 정하고, 아이디와 비밀번호로 인증할 수 있다. 서버 하나로 여러 사이트를 운영하는 가상 호스트와 함께 설정 빈칸 채우기로 자주 나온다.",
   "body": "## `<Directory>` 블록\n```\n<Directory \"/var/www/html\">\n    Options Indexes FollowSymLinks\n    AllowOverride None\n    Require all granted\n</Directory>\n```\n\n| Options 값 | 뜻 |\n|---|---|\n| `Indexes` | DirectoryIndex 파일이 없으면 파일 목록을 보여 준다 |\n| `FollowSymLinks` | 심볼릭 링크를 따라간다 |\n| `ExecCGI` | CGI 스크립트 실행을 허용한다 |\n| `None` / `All` | 모두 끈다 / MultiViews를 뺀 모두를 켠다 |\n\nIndexes가 꺼져 있고 색인 파일도 없으면 403 오류가 난다. 보안을 위해 Indexes는 빼는 것이 좋다. `-Indexes`처럼 부호를 쓰면 기존 값에서 더하거나 빼며, 부호가 있는 값과 없는 값을 한 줄에 섞으면 문법 오류다.\n\n## 접근 제어: Require와 옛 Order\n| 하려는 일 | 2.4 방식 | 2.2 방식 |\n|---|---|---|\n| 모두 허용 | `Require all granted` | `Order allow,deny` + `Allow from all` |\n| 모두 거부 | `Require all denied` | `Order deny,allow` + `Deny from all` |\n| 특정 대역만 허용 | `Require ip 192.168.10` | `Order deny,allow` + `Deny from all` + `Allow from 192.168.10` |\n| 특정 도메인만 허용 | `Require host example.com` | `Order deny,allow` + `Deny from all` + `Allow from example.com` |\n\nOrder는 **뒤에 적은 쪽이 나중에 적용되어 이기고**, 어느 규칙에도 안 걸리면 뒤에 적은 쪽이 기본값이 된다. `Order allow,deny`에서 허용과 거부에 모두 해당하면 거부된다. Allow, Deny를 적은 줄의 순서는 상관없다.\n\nRequire를 여러 줄 쓰면 하나만 맞아도 통과한다. 모두 맞아야 하면 `<RequireAll>`로 묶는다.\n\n## 사용자 인증과 .htaccess\n1. 설정 파일에서 해당 디렉터리에 `AllowOverride AuthConfig`를 준다.\n2. `htpasswd -c /usr/local/apache/conf/.htpasswd kim`으로 비밀번호 파일을 만든다. `-c`는 **새로 만드는** 옵션이라 두 번째 사용자부터는 빼야 한다. 다시 쓰면 기존 사용자가 지워진다.\n3. 디렉터리에 `.htaccess` 파일을 만든다.\n\n```\nAuthType Basic\nAuthName \"Members Only\"\nAuthUserFile /usr/local/apache/conf/.htpasswd\nRequire valid-user\n```\n\n`Require valid-user`는 파일에 있는 모든 사용자를, `Require user kim`은 kim만 허용한다.\n\n| AllowOverride | 뜻 |\n|---|---|\n| `None` | .htaccess를 아예 무시한다 (2.4의 기본값) |\n| `AuthConfig` | 인증 관련 지시자만 허용한다 |\n| `All` | .htaccess에 쓸 수 있는 지시자를 모두 허용한다 |\n\n허용하지 않은 지시자가 .htaccess에 있으면 500 오류가 난다.\n\n## 개인 홈페이지\n`UserDir public_html`로 설정하면 `http://서버/~kim/`이 kim의 홈 디렉터리 아래 `public_html`을 보여 준다. 웹 서버가 지나갈 수 있게 홈 디렉터리에 실행 권한(예: 711)이 필요하다.\n\n## 가상 호스트\n```\n<VirtualHost *:80>\n    ServerName www.a.example\n    ServerAlias a.example\n    DocumentRoot /srv/a\n</VirtualHost>\n```\n\n- **이름 기반**: IP 하나를 함께 쓰고 요청의 Host 이름을 ServerName, ServerAlias와 비교해 고른다. 맞는 것이 없으면 **처음 적은** 가상 호스트가 응답한다.\n- **IP 기반**: 사이트마다 다른 IP를 쓴다. `<VirtualHost 192.168.10.2:80>`처럼 적는다.\n- 옛 `NameVirtualHost`는 2.4에서 효과가 없고 경고만 낸다.\n- 소스 설치에서는 httpd.conf의 `Include conf/extra/httpd-vhosts.conf` 앞 `#`을 지우고 그 파일에 적는다. 확인은 `httpd -S`로 한다.\n\n## HTTPS\n`mod_ssl`을 설치하고 `Listen 443`, `SSLEngine on`, `SSLCertificateFile`(인증서), `SSLCertificateKeyFile`(개인 키)을 적는다.",
   "keyPoints": [
    "AllowOverride None이면 .htaccess를 무시하고, AuthConfig이면 인증 관련 지시자만 허용한다.",
    "htpasswd -c는 비밀번호 파일을 새로 만들므로 두 번째 사용자부터는 -c를 빼야 한다.",
    "2.4에서는 Require all granted, Require all denied, Require ip로 접근을 정하며, 옛 Order는 뒤에 적은 쪽이 이긴다.",
    "이름 기반 가상 호스트에서 맞는 이름이 없으면 처음 적은 가상 호스트가 응답한다.",
    "HTTPS에는 SSLEngine on, SSLCertificateFile, SSLCertificateKeyFile을 쓴다."
   ],
   "sources": [
    {
     "title": "Apache HTTP Server 2.4: 2.2에서 2.4로 올리기",
     "url": "https://httpd.apache.org/docs/2.4/upgrading.html"
    },
    {
     "title": "Apache HTTP Server 2.4: 핵심 지시자(core)",
     "url": "https://httpd.apache.org/docs/2.4/mod/core.html"
    }
   ]
  },
  {
   "id": "la3-u01-c03",
   "summary": "NIS는 여러 리눅스·유닉스 시스템이 계정 같은 정보를 한 서버에서 받아 쓰게 하는 옛 서비스이고, LDAP는 나무 구조의 디렉터리에서 정보를 찾는 프로토콜이다. NIS의 데몬·명령과 LDAP의 속성 이름을 짝짓는 문제가 많다.",
   "body": "## NIS란\n**NIS**(Network Information Service)는 `/etc/passwd`, `/etc/group`, `/etc/hosts` 같은 정보를 서버 한 곳에서 관리하고 여러 시스템이 함께 쓰게 한다. 썬(Sun)이 만들었고 처음 이름이 Yellow Pages여서 명령 이름이 `yp`로 시작한다. RPC를 쓰므로 `rpcbind`가 필요하다.\n\n> Rocky Linux 9의 저장소에는 `ypserv`, `ypbind`, `yp-tools` 패키지가 없다. 암호화가 약한 옛 서비스라 LDAP이나 FreeIPA로 바꾸도록 권한다. 시험에는 여전히 나온다.\n\n| 구성 | 역할 |\n|---|---|\n| 마스터 서버 | 원본 맵(map)을 만들고 나누어 준다. 맵은 `/var/yp/도메인이름/`에 저장된다 |\n| 슬레이브 서버 | 마스터의 맵을 복사해 두고 대신 응답한다 |\n| 클라이언트 | 서버에 정보를 물어본다 |\n\n## 데몬과 명령\n| 이름 | 쓰는 곳 | 하는 일 |\n|---|---|---|\n| `ypserv` | 서버 | 맵을 제공하는 데몬 |\n| `yppasswdd` | 서버 | 클라이언트의 비밀번호 변경을 처리 |\n| `ypxfrd` | 서버 | 슬레이브로 맵을 빠르게 보냄 |\n| `ypbind` | 클라이언트 | 도메인의 서버를 찾아 연결 |\n| `nisdomainname` | 양쪽 | NIS 도메인 이름을 보거나 정함 |\n| `ypinit -m` | 마스터 | 처음 맵을 만든다 (`-s 마스터`는 슬레이브) |\n| `ypwhich` | 클라이언트 | 연결된 NIS 서버 이름 |\n| `ypcat passwd` | 클라이언트 | 맵의 내용 전체 |\n| `yptest` | 클라이언트 | 설정을 여러 단계로 시험 |\n| `yppasswd` | 클라이언트 | NIS 비밀번호 변경 |\n\n## 설정 순서\n1. 서버와 클라이언트에 같은 NIS 도메인을 정한다. 예: `nisdomainname labnis`. 계속 쓰려면 RHEL 계열은 `/etc/sysconfig/network`에 `NISDOMAIN=labnis`를 적는다.\n2. 마스터에서 `rpcbind`와 `ypserv`를 시작하고 `ypinit -m`을 실행한다.\n3. 마스터에 사용자를 추가한 뒤에는 `/var/yp`에서 `make`를 실행해 맵을 다시 만든다.\n4. 클라이언트의 `/etc/yp.conf`에 `domain labnis server 192.168.10.2`를 적고 `ypbind`를 시작한다.\n5. 클라이언트의 `/etc/nsswitch.conf`에 `passwd: files nis`처럼 찾는 순서를 적는다.\n\n`/etc/ypserv.conf`는 서버의 옵션과 맵 접근 규칙을, `/var/yp/securenets`는 접속을 허용할 네트워크를 정한다.\n\n## LDAP란\n**LDAP**(Lightweight Directory Access Protocol)는 디렉터리 서비스 표준인 **X.500**을 TCP/IP에서 가볍게 쓰도록 만든 프로토콜이다. 변경보다 **조회가 많은** 정보에 알맞다. 포트는 389, TLS로 감싼 LDAPS는 636이다.\n\n정보는 나무 구조로 저장한다. 항목(entry) 하나를 가리키는 전체 이름이 **DN**이다.\n\n`uid=lee,ou=people,dc=lab,dc=test`\n\n| 속성 | 뜻 | 속성 | 뜻 |\n|---|---|---|---|\n| dc | 도메인 구성 요소 | cn | 일반 이름(전체 이름) |\n| o | 조직 | sn | 성(surname) |\n| ou | 조직 안의 부서·단위 | uid | 사용자 아이디 |\n| c | 국가 | dn | 항목의 고유 이름 |\n\n## OpenLDAP 명령\n서버 데몬은 **slapd**다. 자료는 LDIF 형식의 파일로 넣는다.\n\n| 명령 | 하는 일 |\n|---|---|\n| `ldapadd -x -D \"cn=admin,dc=lab,dc=test\" -W -f a.ldif` | 항목 추가. `-D`는 접속할 DN, `-W`는 비밀번호를 물어봄, `-x`는 단순 인증 |\n| `ldapsearch -x -b \"dc=lab,dc=test\" \"(uid=lee)\"` | `-b` 아래에서 조건에 맞는 항목 검색 |\n\nRocky 9에서 서버 패키지 `openldap-servers`는 EPEL에 있다. 클라이언트의 로그인 연동은 **SSSD**가 맡으며 nsswitch.conf에는 `sss`로 적는다.",
   "keyPoints": [
    "ypserv는 NIS 서버의 데몬이고 ypbind는 클라이언트의 데몬이다. NIS는 rpcbind가 필요하다.",
    "마스터의 맵은 ypinit -m으로 처음 만들고, 사용자를 추가한 뒤에는 /var/yp에서 make를 실행한다.",
    "ypwhich는 연결된 서버, ypcat은 맵의 내용, yptest는 설정 시험을 보여 준다.",
    "LDAP는 X.500을 가볍게 만든 것으로 389번 포트를 쓰고, LDAPS는 636번 포트를 쓴다.",
    "LDAP 속성에서 dc는 도메인 구성 요소, ou는 조직 단위, cn은 일반 이름, sn은 성, dn은 항목의 고유 이름이다."
   ],
   "sources": [
    {
     "title": "ypinit(8) 매뉴얼",
     "url": "https://linux.die.net/man/8/ypinit"
    },
    {
     "title": "OpenLDAP 관리자 안내서: LDAP 소개",
     "url": "https://www.openldap.org/doc/admin26/intro.html"
    },
    {
     "title": "Fedora 변경 안내: NIS 사용자 도구 제거",
     "url": "https://fedoraproject.org/wiki/Changes/retire_NIS_user_space_utils"
    }
   ]
  },
  {
   "id": "la3-u01-c04",
   "summary": "삼바(Samba)는 리눅스의 디렉터리와 프린터를 윈도와 공유하게 하는 서버다. smb.conf의 항목, smbpasswd 옵션, smbclient 사용법이 필기와 실기에서 모두 자주 나온다.",
   "body": "## 삼바와 SMB\n**SMB**(Server Message Block)는 윈도가 파일과 프린터를 공유할 때 쓰는 프로토콜이고, **CIFS**는 그 옛 판에 붙은 이름이다. 삼바는 이를 리눅스에서 쓰게 한다. 컴퓨터 이름을 찾는 데는 **NetBIOS**를 쓴다.\n\n| 데몬 | 맡는 일 | 포트 |\n|---|---|---|\n| `smbd` | 파일·프린터 공유, 인증 | 139/tcp, 445/tcp |\n| `nmbd` | NetBIOS 이름 찾기와 목록 | 137/udp, 138/udp |\n\nRocky 9의 서비스 이름은 `smb`와 `nmb`이다. 안전하지 않은 SMB1은 기본으로 꺼져 있다.\n\n## /etc/samba/smb.conf\n```\n[global]\n  workgroup = LABGROUP\n  server string = Lab File Server\n  netbios name = LABSRV\n  security = user\n  hosts allow = 127. 192.168.10.\n  log file = /var/log/samba/log.%m\n[share]\n  comment = Team Share\n  path = /srv/share\n  browseable = yes\n  writable = no\n  valid users = lee, park\n  write list = @dev\n  create mask = 0640\n```\n\n| [global] 항목 | 뜻 |\n|---|---|\n| `workgroup` | 윈도의 작업 그룹 이름 |\n| `server string` | 서버 설명 |\n| `netbios name` | 네트워크에 보일 서버 이름 |\n| `interfaces` | 사용할 네트워크 인터페이스나 주소 |\n| `hosts allow` | 접속을 허용할 주소. `192.168.10.`처럼 쓰면 그 대역 전체 |\n| `security` | 인증 방식. 기본은 `user`(사용자 이름과 비밀번호) |\n\n| 공유 항목 | 뜻 |\n|---|---|\n| `path` | 공유할 디렉터리 |\n| `browseable` | 공유 목록에 보일지. `no`여도 이름을 알면 접속할 수 있다 |\n| `writable` (`writeable`) | 쓰기 허용. `read only`와 반대이며, 기본은 읽기 전용 |\n| `valid users` | 접속할 수 있는 사용자. `@그룹`도 쓴다 |\n| `write list` | 읽기 전용 공유에서도 쓸 수 있는 사용자나 그룹 |\n| `public` = `guest ok` | 비밀번호 없이 접속 허용 |\n| `create mask` | 새 파일의 권한 상한 |\n\n위 예에서 lee가 dev 그룹이고 park은 아니라면, 둘 다 접속하지만 쓰기는 lee만 된다. 리눅스 쪽 디렉터리 권한도 함께 통과해야 한다.\n\n## 사용자 등록\n삼바는 비밀번호를 따로 관리한다. **리눅스 계정이 먼저 있어야** 한다.\n\n| 명령 | 뜻 |\n|---|---|\n| `smbpasswd -a lee` | 삼바 사용자 추가 |\n| `smbpasswd -x lee` | 삭제 |\n| `smbpasswd -d lee` / `-e lee` | 잠시 막기(disable) / 다시 허용(enable) |\n| `pdbedit -L` | 등록된 삼바 사용자 목록 |\n\n## 점검과 접속\n| 명령 | 하는 일 |\n|---|---|\n| `testparm` | smb.conf 문법 검사 |\n| `smbstatus` | 현재 접속한 사용자와 열린 공유 |\n| `smbclient -L 192.168.10.2 -U lee` | 서버의 공유 목록 |\n| `smbclient //192.168.10.2/share -U lee%비밀번호` | 공유에 접속. `get`, `put`으로 파일을 주고받는다 |\n| `nmblookup LABSRV` | NetBIOS 이름으로 주소 찾기 |\n| `mount -t cifs -o username=lee //192.168.10.2/share /mnt/share` | 공유를 마운트 (`cifs-utils` 패키지) |\n\n> 순서: useradd → smbpasswd -a → smb.conf 수정 → testparm → 서비스 재시작 → smbclient로 확인.",
   "keyPoints": [
    "smbd는 파일 공유와 인증을, nmbd는 NetBIOS 이름 찾기를 맡는다. 포트는 137~139와 445이다.",
    "writable = no인 공유라도 write list에 적힌 사용자와 그룹은 쓸 수 있다.",
    "browseable = no는 목록에서만 숨기고, public은 guest ok와 같은 뜻이다.",
    "smbpasswd는 -a 추가, -x 삭제, -d 비활성화, -e 활성화이며 리눅스 계정이 먼저 있어야 한다.",
    "testparm은 설정 검사, smbclient -L은 공유 목록 확인, smbstatus는 현재 접속 상태 확인이다."
   ],
   "sources": [
    {
     "title": "smb.conf(5) 매뉴얼 (Samba)",
     "url": "https://www.samba.org/samba/docs/current/man-html/smb.conf.5.html"
    },
    {
     "title": "smbpasswd(8) 매뉴얼 (Samba)",
     "url": "https://www.samba.org/samba/docs/current/man-html/smbpasswd.8.html"
    }
   ]
  },
  {
   "id": "la3-u01-c05",
   "summary": "NFS는 리눅스·유닉스끼리 네트워크로 디렉터리를 공유해 마운트해서 쓰게 한다. /etc/exports의 형식과 옵션, 특히 root_squash 계열과 공백 실수, exportfs와 showmount가 자주 나온다.",
   "body": "## NFS와 RPC\n**NFS**(Network File System)는 서버의 디렉터리를 클라이언트가 자기 디렉터리처럼 마운트해 쓰게 한다. **RPC**(원격 프로시저 호출)를 바탕으로 만들어졌고, `rpcbind`(옛 이름 portmap)가 111번 포트에서 RPC 서비스의 포트 번호를 알려 준다.\n\n| 구성 | 역할 |\n|---|---|\n| `nfs-server` | NFS 서비스. 포트는 2049 |\n| `rpc.mountd` | 마운트 요청을 처리하고 공유 목록을 알려 준다 |\n| `rpcbind` | RPC 서비스의 포트 안내. 111번 |\n\nNFSv4 클라이언트는 rpcbind에 묻지 않고 바로 2049번 포트로 접속한다. NFSv3에는 rpcbind와 mountd가 필요하다. 패키지는 `nfs-utils`이고, `systemctl enable --now nfs-server`로 시작한다.\n\n## /etc/exports\n형식은 `디렉터리 호스트(옵션) 호스트(옵션) ...`이다.\n\n`/srv/data 192.168.10.0/24(rw,sync) 192.168.10.5(ro) *.example.com(ro)`\n\n호스트 자리에는 IP, 대역, 도메인, `*`(모두)를 쓴다.\n\n> **호스트와 괄호 사이를 띄우면 안 된다.** `/srv/data 192.168.10.5 (rw)`는 192.168.10.5에는 기본값(읽기 전용)을, **모든 호스트에는 rw**를 주는 뜻이 된다.\n\n| 옵션 | 뜻 | 기본값 |\n|---|---|---|\n| `ro` / `rw` | 읽기 전용 / 읽기와 쓰기 | ro |\n| `sync` / `async` | 디스크에 쓴 뒤 응답 / 쓰기 전에 응답 | sync |\n| `root_squash` | 클라이언트의 root를 익명 사용자로 바꾼다 | 켜짐 |\n| `no_root_squash` | 클라이언트의 root를 서버에서도 root로 대한다 (위험) | |\n| `all_squash` | 모든 사용자를 익명 사용자로 바꾼다 | 꺼짐 |\n| `anonuid=`, `anongid=` | 익명 사용자의 UID, GID를 정한다 | 65534 |\n| `secure` | 1024보다 작은 포트에서 온 요청만 받는다 | 켜짐 |\n\nasync는 빠르지만 서버가 갑자기 꺼지면 자료를 잃을 수 있다.\n\n## exportfs와 showmount\n| 명령 | 하는 일 |\n|---|---|\n| `exportfs -a` | exports에 적은 것을 모두 공유한다 |\n| `exportfs -ra` | exports를 다시 읽어 바뀐 내용을 적용한다 |\n| `exportfs -ua` | 모든 공유를 해제한다 |\n| `exportfs -v` | 현재 공유 목록을 옵션까지 보여 준다 |\n| `showmount -e 서버` | 서버의 공유 목록 |\n| `showmount -a 서버` | 클라이언트와 마운트한 디렉터리를 함께 |\n| `showmount -d 서버` | 클라이언트가 마운트한 디렉터리만 |\n| `rpcinfo -p 서버` | 등록된 RPC 서비스와 포트 |\n| `nfsstat` | NFS 통계. `-s` 서버, `-c` 클라이언트 |\n\n## 클라이언트\n`mount -t nfs 192.168.10.2:/srv/data /mnt/data`\n\n부팅할 때 자동으로 마운트하려면 `/etc/fstab`에 적는다.\n\n`192.168.10.2:/srv/data /mnt/data nfs defaults,_netdev 0 0`\n\n| 마운트 옵션 | 뜻 |\n|---|---|\n| `hard` | 서버가 응답할 때까지 계속 다시 시도한다 (기본) |\n| `soft` | 정한 횟수만큼 시도한 뒤 오류를 돌려준다 |\n| `timeo=` | 다시 요청하기까지 기다리는 시간. 단위는 **0.1초** |\n| `retrans=` | 다시 요청하는 횟수 |\n| `bg` | 첫 마운트가 실패하면 뒤에서 계속 시도한다. 기본은 `fg` |\n| `rsize=`, `wsize=` | 한 번에 읽고 쓰는 크기 |",
   "keyPoints": [
    "/etc/exports는 디렉터리 호스트(옵션) 형식이며, 호스트와 괄호 사이를 띄우면 모든 호스트에 옵션이 적용된다.",
    "root_squash는 클라이언트의 root를 익명 사용자로 바꾸는 기본값이고, no_root_squash는 root 권한을 그대로 인정한다.",
    "exportfs -ra는 exports를 다시 읽어 적용하고, showmount -e는 서버의 공유 목록을 보여 준다.",
    "rpcbind는 111번, NFS는 2049번 포트를 쓴다.",
    "클라이언트의 hard는 계속 다시 시도하고 soft는 정한 횟수 뒤 오류를 돌려준다. timeo의 단위는 0.1초다."
   ],
   "sources": [
    {
     "title": "exports(5) 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man5/exports.5.html"
    },
    {
     "title": "exportfs(8) 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man8/exportfs.8.html"
    },
    {
     "title": "nfs(5) 매뉴얼",
     "url": "https://man7.org/linux/man-pages/man5/nfs.5.html"
    }
   ]
  },
  {
   "id": "la3-u01-c06",
   "summary": "vsftpd는 리눅스에서 많이 쓰는 FTP 서버다. 능동·수동 방식의 차이, vsftpd.conf 지시자, chroot 설정의 조합, ftpusers와 user_list의 차이가 자주 나온다.",
   "body": "## FTP의 두 연결\nFTP는 명령을 주고받는 **제어 연결**(21번 포트)과 파일을 보내는 **데이터 연결**을 따로 쓴다.\n\n| 방식 | 데이터 연결을 거는 쪽 | 서버의 데이터 포트 |\n|---|---|---|\n| 능동(Active) | 서버 → 클라이언트 | 20 |\n| 수동(Passive) | 클라이언트 → 서버 | 서버가 알려 준 포트(보통 1024 이상) |\n\n클라이언트 쪽 방화벽이 밖에서 들어오는 연결을 막으면 능동 방식은 실패한다. 이때 수동 방식을 쓴다. 비밀번호와 자료가 암호화되지 않으므로 인터넷에서는 SFTP 같은 안전한 방식을 권한다.\n\n## /etc/vsftpd/vsftpd.conf\n값은 `항목=값`으로 쓰고 **등호 앞뒤에 공백을 넣지 않는다**.\n\n| 지시자 | 뜻 |\n|---|---|\n| `anonymous_enable` | 익명 접속 허용 |\n| `local_enable` | 리눅스 계정의 접속 허용 |\n| `write_enable` | 업로드, 삭제 같은 쓰기 명령 허용 |\n| `anon_upload_enable` | 익명 업로드 허용. `write_enable=YES`도 필요하다 |\n| `local_umask` | 계정 사용자가 올린 파일의 umask |\n| `listen` | 독립 데몬으로 IPv4 접속을 받음. `listen_ipv6`와 함께 켤 수 없다 |\n| `max_clients` / `max_per_ip` | 전체 / IP 하나당 최대 접속 수 |\n| `local_max_rate` / `anon_max_rate` | 최대 전송 속도. 단위는 **초당 바이트**, 0은 제한 없음 |\n| `pasv_min_port` / `pasv_max_port` | 수동 방식에 쓸 포트 범위 |\n| `ftpd_banner` | 접속했을 때 보일 문구 |\n| `xferlog_enable` | 업로드와 다운로드 기록 |\n| `tcp_wrappers` | TCP Wrapper 사용 |\n\nRocky 9의 기본 설정 파일은 익명 접속을 끄고(`anonymous_enable=NO`) 계정 접속과 쓰기를 켜 두며, 전송 기록은 `/var/log/xferlog`에 남긴다. Rocky 9의 vsftpd는 TCP Wrapper 기능을 넣지 않고 만들어졌다.\n\n## chroot: 홈 디렉터리 밖으로 못 나가게\nchroot가 걸린 사용자에게는 홈 디렉터리가 `/`로 보인다. 목록 파일은 `/etc/vsftpd/chroot_list`이다.\n\n| chroot_local_user | chroot_list_enable | 결과 |\n|---|---|---|\n| NO | NO | 아무도 가두지 않는다 (기본) |\n| YES | NO | 모두 가둔다 |\n| NO | YES | 목록에 **있는** 사용자만 가둔다 |\n| YES | YES | 목록에 **없는** 사용자만 가둔다 |\n\n가둘 디렉터리에 사용자가 쓸 수 있으면 vsftpd는 `refusing to run with writable root` 오류로 접속을 거부한다. 쓰기 권한을 빼거나 `allow_writeable_chroot=YES`를 준다.\n\n## ftpusers와 user_list\n| 파일 | 뜻 | 동작 |\n|---|---|---|\n| `/etc/vsftpd/ftpusers` | **항상 거부**할 사용자 | PAM이 검사한다. 비밀번호를 입력한 뒤 거부된다 |\n| `/etc/vsftpd/user_list` | 설정에 따라 거부 또는 허용 목록 | vsftpd가 검사한다. 비밀번호를 묻기 전에 거부한다 |\n\nuser_list는 `userlist_enable=YES`일 때 쓰인다. `userlist_deny=YES`(기본)이면 목록의 사용자를 거부하고, `userlist_deny=NO`이면 **목록의 사용자만** 허용한다. 처음에는 두 파일 모두 root 같은 시스템 계정이 들어 있다. root로 접속하게 하려면 양쪽에서 모두 지워야 하지만 권하지 않는다.\n\n## ProFTPD\n**ProFTPD**는 `proftpd.conf`에 `<Directory>`, `<Limit>` 같은 아파치와 비슷한 블록 문법을 쓰는 FTP 서버다. vsftpd는 이름(Very Secure FTP Daemon)처럼 보안을 내세운다.",
   "keyPoints": [
    "FTP의 제어 연결은 21번 포트를 쓰고, 능동 방식은 서버가 20번 포트에서 클라이언트로 데이터 연결을 건다.",
    "수동 방식은 클라이언트가 서버가 알려 준 포트로 접속하며, 포트 범위는 pasv_min_port와 pasv_max_port로 정한다.",
    "chroot_local_user=YES와 chroot_list_enable=YES를 함께 쓰면 목록에 없는 사용자만 가둔다.",
    "ftpusers는 항상 거부할 목록이고, user_list는 userlist_deny가 YES이면 거부 목록, NO이면 허용 목록이다.",
    "local_max_rate와 anon_max_rate의 단위는 초당 바이트이고 0은 제한 없음이다."
   ],
   "sources": [
    {
     "title": "vsftpd.conf 매뉴얼",
     "url": "https://security.appspot.com/vsftpd/vsftpd_conf.html"
    },
    {
     "title": "RFC 959 File Transfer Protocol",
     "url": "https://www.rfc-editor.org/rfc/rfc959"
    }
   ]
  },
  {
   "id": "la3-u02-c01",
   "summary": "메일은 MUA가 보내고 MTA가 나르며 MDA가 사서함에 넣는다. sendmail의 설정 파일마다 무엇을 정하는지, 고친 뒤 어떤 명령으로 적용하는지가 실기까지 이어지는 핵심이다.",
   "body": "## 메일의 세 역할\n| 역할 | 하는 일 | 프로그램 |\n|---|---|---|\n| MUA(사용자 에이전트) | 사용자가 메일을 쓰고 읽는다 | thunderbird, mutt, mail |\n| MTA(전송 에이전트) | 서버끼리 메일을 나른다 | sendmail, postfix, qmail, exim |\n| MDA(배달 에이전트) | 도착한 메일을 사서함에 넣는다 | procmail |\n\n**dovecot**은 사서함의 메일을 POP3·IMAP으로 사용자에게 보여 주는 서버다.\n\n| 프로토콜 | 포트(TLS) | 쓰임 |\n|---|---|---|\n| SMTP | 25 | 메일을 보내고 서버끼리 전달 |\n| POP3 | 110 (995) | 메일을 내려받는다. 보통 서버에서 지운다 |\n| IMAP | 143 (993) | 메일을 서버에 둔 채 읽어 여러 기기에서 같은 상태를 본다 |\n\n## sendmail의 파일\n| 파일 | 내용 |\n|---|---|\n| `/etc/mail/sendmail.cf` | 실제로 읽는 설정. 복잡해서 직접 고치지 않는다 |\n| `/etc/mail/sendmail.mc` | 사람이 고치는 원본. `m4`로 cf를 만든다 |\n| `/etc/mail/local-host-names` | 이 서버가 메일을 받을 도메인 |\n| `/etc/mail/access` | 보낸 곳에 따른 허용과 거부 |\n| `/etc/mail/virtusertable` | 메일 주소를 사용자나 다른 주소로 연결 |\n| `/etc/mail/mailertable` | 특정 도메인의 메일을 보낼 경로 |\n| `/etc/aliases` | 받는 이름의 별칭 |\n| `~/.forward` | 사용자가 정한 전달 주소 |\n\n기본 sendmail.mc는 `DAEMON_OPTIONS`에 `Addr=127.0.0.1`이 있어 자기 자신에게서만 메일을 받는다. 밖에서 받으려면 이 부분을 지우고 cf를 다시 만든다.\n\n`m4 /etc/mail/sendmail.mc > /etc/mail/sendmail.cf`\n\n## access: 스팸 차단과 릴레이\n남의 메일을 대신 보내 주는 것을 **릴레이**(relay)라고 한다. 아무나 쓰게 열어 두면 스팸에 이용되므로 기본은 거부다.\n\n| 값 | 뜻 |\n|---|---|\n| `RELAY` | 릴레이를 허용한다 |\n| `REJECT` | 거부하고 오류를 돌려준다 |\n| `DISCARD` | 받은 척하고 버린다. 보낸 쪽은 알지 못한다 |\n| `OK` | 다른 규칙이 거부해도 받는다 (릴레이 허용은 아님) |\n\n`spam.test REJECT`나 `Connect:192.168.10 RELAY`처럼 적는다. access, virtusertable, mailertable은 고친 뒤 **makemap**으로 db 파일을 만들어야 적용된다.\n\n`makemap hash /etc/mail/access < /etc/mail/access`\n\n## virtusertable과 aliases\nvirtusertable은 `@` 앞뒤를 모두 적은 주소로 구분하므로, 도메인이 다르면 같은 이름도 다른 사람에게 보낼 수 있다.\n\n```\ninfo@example.com   lee\ninfo@lab.test      park\n@lab.test          kim\n```\n\n마지막 줄은 lab.test의 나머지 주소를 모두 kim에게 보낸다. 이 도메인은 local-host-names에도 적는다.\n\n`/etc/aliases`는 도메인 없이 이름만 쓴다.\n\n```\nteam:    lee, park\nnotice:  :include:/etc/mail/notice_list\n```\n\n`:include:`는 파일에 적은 주소 모두에게 보낸다. 고친 뒤에는 `newaliases` 또는 `sendmail -bi`를 실행한다. `mailq`(`sendmail -bp`)는 아직 보내지 못한 메일을 보여 준다.\n\n## postfix\n설정 파일은 `/etc/postfix/main.cf`이고 `myhostname`(호스트 이름), `mydomain`(도메인), `myorigin`(보내는 메일에 붙일 도메인), `mydestination`(받을 도메인), `mynetworks`(릴레이를 허용할 대역), `inet_interfaces`(메일을 받을 인터페이스)를 주로 고친다.",
   "keyPoints": [
    "MUA는 메일을 쓰고 읽고(thunderbird, mutt), MTA는 서버끼리 나르고(sendmail, postfix), MDA는 사서함에 넣는다(procmail).",
    "sendmail.mc를 고친 뒤 m4로 sendmail.cf를 만든다.",
    "access, virtusertable, mailertable은 makemap hash로, aliases는 newaliases나 sendmail -bi로 적용한다.",
    "access의 REJECT는 오류를 돌려주며 거부하고, DISCARD는 알리지 않고 버리며, RELAY는 릴레이를 허용한다.",
    "local-host-names에는 서버가 메일을 받을 도메인을 적는다."
   ],
   "sources": [
    {
     "title": "sendmail cf 안내: 스팸 차단과 access_db",
     "url": "https://www.sendmail.org/~ca/email/doc8.12/cf/m4/anti_spam.html"
    },
    {
     "title": "sendmail cf 안내: FEATURE 목록",
     "url": "https://www.sendmail.org/~ca/email/doc8.12/cf/m4/features.html"
    },
    {
     "title": "postconf(5) 매뉴얼 (Postfix)",
     "url": "https://www.postfix.org/postconf.5.html"
    }
   ]
  },
  {
   "id": "la3-u02-c02",
   "summary": "DNS는 도메인 이름을 IP 주소로 바꾸는 분산 데이터베이스다. 리눅스에서는 BIND의 named가 이 일을 하며, named.conf의 options와 zone 구문 빈칸 채우기가 실기에 자주 나온다.",
   "body": "## 도메인의 구조\n도메인은 맨 위의 루트(`.`) 아래로 최상위 도메인(com, kr), 2차 도메인, 호스트가 나무처럼 이어진다. `www.lab.test.`처럼 루트까지 적은 이름을 **FQDN**이라고 한다. 이름을 주소로 바꾸는 것이 **정방향**, 주소를 이름으로 바꾸는 것이 **역방향** 조회다.\n\n| 질의 | 누가 누구에게 | 응답 |\n|---|---|---|\n| 재귀(recursive) | 사용자 컴퓨터 → 지정한 DNS 서버 | 최종 답 |\n| 반복(iterative) | DNS 서버 → 루트, 최상위, 해당 도메인 서버 | 다음에 물어볼 서버나 답 |\n\nDNS는 **53번** 포트를 쓴다. 일반 질의는 주로 UDP를, 존 전송이나 UDP에 다 담지 못한 큰 응답은 TCP를 쓴다.\n\n## 서버의 종류\n| 종류 | 역할 |\n|---|---|\n| 주(master, primary) | 존 파일의 원본을 관리 |\n| 보조(slave, secondary) | 주 서버의 존을 받아(존 전송) 함께 응답 |\n| 캐시(caching) | 자기 존 없이 대신 찾아 주고 결과를 잠시 저장 |\n\n## /etc/named.conf\n패키지는 `bind`, 데몬과 서비스는 `named`다.\n\n```\nacl \"inside\" { 192.168.10.0/24; 127.0.0.1; };\noptions {\n    listen-on port 53 { any; };\n    directory \"/var/named\";\n    allow-query { inside; };\n    allow-transfer { 192.168.10.3; };\n    recursion yes;\n    forward only;\n    forwarders { 192.0.2.53; };\n};\n```\n\n| 항목 | 뜻 |\n|---|---|\n| `listen-on` | 질의를 받을 포트와 주소 |\n| `directory` | 존 파일이 있는 디렉터리 |\n| `dump-file` | 캐시 내용을 저장할 파일 |\n| `allow-query` | 질의를 허용할 대상 |\n| `allow-transfer` | 존 전송을 허용할 대상(보조 서버) |\n| `recursion` | 재귀 질의를 처리할지 |\n| `forwarders` | 질의를 넘길 다른 DNS 서버 |\n| `forward` | `only`는 넘긴 서버의 답에만 의존하고, `first`(기본)는 답이 없으면 직접 찾는다 |\n\n`any`, `none`, `localhost`, `localnets`는 미리 정해진 이름이다. Rocky 9의 기본 설정은 `localhost`의 질의만 받으므로 다른 컴퓨터가 쓰게 하려면 `listen-on`과 `allow-query`를 고친다.\n\n> 항목 끝과 **닫는 중괄호 뒤에도 세미콜론**이 필요하다. `{ any; };`\n\n## zone 구문\n```\nzone \".\" IN { type hint; file \"named.ca\"; };\n\nzone \"lab.test\" IN {\n    type master;\n    file \"lab.test.zone\";\n    allow-update { none; };\n};\n\nzone \"other.test\" IN {\n    type slave;\n    masters { 192.0.2.10; };\n    file \"slaves/other.test.zone\";\n};\n```\n\n| 항목 | 뜻 |\n|---|---|\n| `type` | `master`, `slave`, `hint`(루트 서버 목록). `primary`, `secondary`로도 쓴다 |\n| `file` | 존 파일 이름. `directory`를 기준으로 찾는다 |\n| `masters` | 보조 서버가 존을 받아 올 주 서버. 새 이름은 `primaries` |\n| `allow-update` | 존 내용을 동적으로 바꿀 수 있는 대상 |\n\n`named.ca`에는 루트 서버의 이름과 주소가 있다. RHEL 계열은 localhost용 존을 `/etc/named.rfc1912.zones`에 따로 두고 `include`로 읽으며, 새 존을 여기에 적기도 한다.\n\n## 점검과 관리\n| 명령 | 하는 일 |\n|---|---|\n| `named-checkconf` | named.conf의 문법 검사. 이상이 없으면 아무것도 출력하지 않는다 |\n| `rndc reload` | 설정과 존을 다시 읽는다 |\n| `rndc flush` | 캐시를 비운다 |\n| `rndc dumpdb` | 캐시를 dump-file에 저장한다 |\n| `rndc status` | 서버 상태를 본다 |\n\n클라이언트가 쓸 DNS 서버는 `/etc/resolv.conf`에 `nameserver 192.168.10.2`처럼 적는다.",
   "keyPoints": [
    "사용자가 지정한 DNS 서버에 최종 답을 달라고 하는 것이 재귀 질의, 그 서버가 루트부터 차례로 물어 가는 것이 반복 질의다.",
    "DNS는 53번 포트를 쓰며 일반 질의는 주로 UDP, 존 전송은 TCP를 쓴다.",
    "zone의 type은 주 서버면 master, 보조 서버면 slave, 루트 서버 목록이면 hint이다.",
    "forward only는 forwarders의 답만 쓰고, forward first는 답이 없으면 직접 찾는다.",
    "allow-query는 질의, allow-transfer는 존 전송을 허용할 대상을 정하고, named-checkconf로 문법을 검사한다."
   ],
   "sources": [
    {
     "title": "BIND 9.16 관리자 설명서: 설정 항목",
     "url": "https://bind9.readthedocs.io/en/v9.16.50/reference.html"
    },
    {
     "title": "RFC 1035 Domain Names: Implementation and Specification",
     "url": "https://www.rfc-editor.org/rfc/rfc1035"
    }
   ]
  },
  {
   "id": "la3-u02-c03",
   "summary": "존 파일은 도메인의 이름과 주소를 적는 파일이다. SOA 항목의 뜻, 레코드 종류, 끝 점의 유무로 달라지는 결과, 역방향 존 쓰기가 필기와 실기에 모두 나온다.",
   "body": "## 정방향 존 파일\n`lab.test` 존의 예다. 위치는 named.conf의 directory와 file로 정한다(예: `/var/named/lab.test.zone`).\n\n```\n$TTL 1D\n@       IN  SOA  ns1.lab.test. admin.lab.test. (\n                 2027010101 ; serial\n                 1D         ; refresh\n                 1H         ; retry\n                 1W         ; expire\n                 3H )       ; minimum\n        IN  NS     ns1.lab.test.\n        IN  MX 10  mail\n        IN  MX 20  mail2\nns1     IN  A      192.168.10.2\nmail    IN  A      192.168.10.20\nmail2   IN  A      192.168.10.21\nwww     IN  A      192.168.10.10\nweb     IN  CNAME  www\n```\n\n- `$TTL`: 다른 서버가 응답을 캐시에 둘 기본 시간\n- `@`: 존 이름. 여기서는 `lab.test.`\n- 줄의 이름 칸을 비우면 바로 앞 레코드의 이름을 쓴다.\n- `;` 뒤는 주석이다.\n\n## SOA의 항목\n| 항목 | 뜻 |\n|---|---|\n| 주 서버 | 존의 원본을 가진 서버 |\n| 관리자 메일 | `admin@lab.test`를 **`admin.lab.test.`** 로 적는다. `@`는 존 이름을 뜻하기 때문이다 |\n| serial | 존의 버전. 고칠 때마다 **늘려야** 보조 서버가 새로 받는다 |\n| refresh | 보조 서버가 바뀐 것이 있는지 확인하는 간격 |\n| retry | 확인에 실패했을 때 다시 시도하는 간격 |\n| expire | 계속 실패할 때 보조 서버가 존을 더 쓰지 않는 시점 |\n| minimum | 없는 이름이라는 응답을 캐시에 둘 시간 |\n\nserial은 `2027010101`처럼 날짜와 그날의 순번으로 쓰는 것이 관례다.\n\n## 레코드\n| 종류 | 뜻 |\n|---|---|\n| A / AAAA | 이름 → IPv4 / IPv6 주소 |\n| NS | 존을 맡은 이름 서버 |\n| MX | 메일 서버. 숫자가 **작을수록** 먼저 쓴다 |\n| CNAME | 다른 이름의 별칭. 같은 이름에 다른 레코드를 함께 둘 수 없다 |\n| PTR | 주소 → 이름 (역방향 존) |\n| TXT | 설명이나 SPF 같은 확인용 문자열 |\n| SRV | 서비스를 제공하는 호스트와 포트 |\n\n같은 이름에 A 레코드를 여러 개 두면 응답할 때마다 순서를 바꾸어 부하를 나누는데, 이를 **라운드 로빈**이라고 한다.\n\n## 끝 점(.)의 뜻\n이름 끝에 점이 없으면 **존 이름이 뒤에 붙는다**. `mail`은 `mail.lab.test.`가 되지만, `www.lab.test`라고 점을 빼면 `www.lab.test.lab.test.`가 된다. 도메인까지 모두 적었으면 점을 꼭 찍는다.\n\n## 역방향 존\n네트워크 주소를 **거꾸로** 적고 `in-addr.arpa`를 붙인다. `192.168.10.0/24`의 존 이름은 `10.168.192.in-addr.arpa`이다.\n\n```\n$TTL 1D\n@   IN SOA ns1.lab.test. admin.lab.test. ( 2027010101 1D 1H 1W 3H )\n    IN NS  ns1.lab.test.\n2   IN PTR ns1.lab.test.\n10  IN PTR www.lab.test.\n```\n\n왼쪽에는 주소의 마지막 숫자만 적고, 오른쪽 이름에는 끝 점을 반드시 찍는다.\n\n## 확인 명령\n| 명령 | 하는 일 |\n|---|---|\n| `named-checkzone lab.test lab.test.zone` | 존 파일 검사. 이상이 없으면 `OK` |\n| `dig @192.168.10.2 lab.test MX` | 지정한 서버에 레코드 질의. `-x 주소`는 역방향 |\n| `host -t mx lab.test` | 간단한 결과 |\n| `nslookup www.lab.test` | 이름이나 주소 조회 |\n\nnamed-checkzone은 NS 레코드가 없거나 CNAME과 다른 레코드가 겹치면 오류를 내지만, 빠진 끝 점은 오류로 알려 주지 않는 경우가 많다.",
   "keyPoints": [
    "이름 끝에 점이 없으면 존 이름이 뒤에 붙으므로, 도메인까지 모두 적은 이름에는 끝 점을 찍는다.",
    "SOA의 관리자 메일은 @ 대신 점을 써서 admin.lab.test.처럼 적는다.",
    "존을 고치면 serial을 늘려야 보조 서버가 새 내용을 받아 간다.",
    "MX는 숫자가 작은 서버를 먼저 쓰고, CNAME은 같은 이름에 다른 레코드와 함께 둘 수 없다.",
    "192.168.10.0/24의 역방향 존 이름은 10.168.192.in-addr.arpa이고 PTR 레코드를 쓴다."
   ],
   "sources": [
    {
     "title": "RFC 1035 Domain Names: Implementation and Specification",
     "url": "https://www.rfc-editor.org/rfc/rfc1035"
    },
    {
     "title": "RFC 2308 Negative Caching of DNS Queries (SOA minimum의 뜻)",
     "url": "https://www.rfc-editor.org/rfc/rfc2308"
    },
    {
     "title": "BIND 9.16 관리자 설명서: 존 파일",
     "url": "https://bind9.readthedocs.io/en/v9.16.50/reference.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "la2-u03-c07-q1",
   "conceptId": "la2-u03-c07",
   "type": "mc",
   "stem": "일요일에 전체 백업을 하고 월요일부터 수요일까지 매일 밤 차등 백업을 했다. 목요일 아침에 디스크가 고장 났을 때 복원에 필요한 백업본은?",
   "choices": [
    "일요일 전체 백업과 월·화·수요일 차등 백업 모두",
    "수요일 차등 백업 하나",
    "일요일 전체 백업과 월요일 차등 백업",
    "일요일 전체 백업과 수요일 차등 백업"
   ],
   "answer": 3,
   "explanation": "차등 백업은 마지막 전체 백업 이후 바뀐 것을 모두 담으므로, 전체 백업에 마지막 차등 백업만 더하면 된다. 월·화·수요일 것을 모두 순서대로 풀어야 하는 것은 증분 백업이다. 차등 백업만으로는 바뀌지 않은 파일을 되살릴 수 없다.",
   "difficulty": 1
  },
  {
   "id": "la2-u03-c07-q2",
   "conceptId": "la2-u03-c07",
   "type": "mc",
   "stem": "/srv/web 디렉터리에 index.html 파일이 하나 있고 /backup 디렉터리는 비어 있다. 다음 명령을 실행한 뒤 index.html의 사본이 생기는 위치는?",
   "code": "rsync -a /srv/web /backup",
   "choices": [
    "/backup/index.html",
    "/backup/web/index.html",
    "/backup/srv/web/index.html",
    "/backup/web.tar 안"
   ],
   "answer": 1,
   "explanation": "원본 경로 끝에 빗금이 없으면 디렉터리 자체를 복사하므로 /backup/web이 생긴다. /srv/web/처럼 빗금을 붙이면 안의 내용만 복사되어 /backup/index.html이 된다. rsync는 묶음 파일을 만들지 않는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c07-q3",
   "conceptId": "la2-u03-c07",
   "type": "mc",
   "stem": "ext4 파일 시스템을 dump로 다음과 같이 백업했다. 수요일 백업에 담기는 것은?",
   "code": "일요일  dump -0u ...\n월요일  dump -3u ...\n화요일  dump -2u ...\n수요일  dump -3u ...",
   "choices": [
    "일요일 백업 이후 바뀐 것",
    "월요일 백업 이후 바뀐 것",
    "화요일 백업 이후 바뀐 것",
    "파일 시스템 전체"
   ],
   "answer": 2,
   "explanation": "레벨 3 백업은 3보다 낮은 레벨의 마지막 백업을 기준으로 한다. 수요일 전에 있는 더 낮은 레벨은 일요일(0)과 화요일(2)이고 그중 마지막은 화요일이다. 월요일은 같은 레벨 3이라 기준이 되지 않으며, 전체를 담는 것은 레벨 0이다.",
   "difficulty": 3
  },
  {
   "id": "la2-u03-c07-q4",
   "conceptId": "la2-u03-c07",
   "type": "mc",
   "stem": "백업 도구에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "dd는 이전 백업과 비교해 바뀐 파일만 골라 담는 증분 백업 기능을 제공한다",
    "xfsdump는 마운트된 XFS 파일 시스템을 레벨을 정해 백업한다",
    "cpio -p는 묶음 파일을 만들지 않고 다른 디렉터리로 파일을 복사한다",
    "tar는 -g 옵션과 목록 파일로 증분 백업을 할 수 있다"
   ],
   "answer": 0,
   "explanation": "dd는 블록을 처음부터 그대로 복사하는 도구라서 파일이 바뀌었는지 알지 못하고 증분 기능도 없다. xfsdump는 -l로 0~9 레벨을 정하고, tar는 -g로 지정한 목록 파일에 상태를 적어 두고 다음번에 바뀐 것만 담는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c07-q5",
   "conceptId": "la2-u03-c07",
   "type": "mc",
   "stem": "다음과 같이 만든 백업 파일을 현재 디렉터리에 풀면서, 필요한 하위 디렉터리도 만들려고 한다. 알맞은 명령은?",
   "code": "find . -name \"*.conf\" | cpio -ocv > conf.cpio",
   "choices": [
    "cpio -ocv > conf.cpio",
    "cpio -pdv conf.cpio",
    "cpio -itv < conf.cpio",
    "cpio -idv < conf.cpio"
   ],
   "answer": 3,
   "explanation": "푸는 옵션은 -i이고, 없는 디렉터리를 만드는 옵션은 -d이며, 묶음 파일은 표준 입력으로 준다. -o는 묶을 때, -p는 디렉터리 사이에 복사할 때 쓴다. -it는 목록만 보여 주고 풀지 않는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c07-q6",
   "conceptId": "la2-u03-c07",
   "type": "short",
   "stem": "RHEL 계열(Rocky Linux 9)에서 /home은 따로 마운트한 ext4 파일 시스템이다. 다음 명령에서 -u 옵션 때문에 백업한 날짜와 레벨이 기록되는 파일의 절대 경로를 쓰시오.",
   "code": "dump -0u -f /backup/home.dump /home",
   "answers": [
    [
     "/etc/dumpdates"
    ]
   ],
   "explanation": "dump의 -u 옵션은 백업이 성공하면 파일 시스템 이름, 레벨, 날짜를 /etc/dumpdates에 적는다. 다음 백업은 이 기록을 보고 기준 시점을 정한다. xfsdump는 이 파일 대신 /var/lib/xfsdump/inventory에 기록한다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c01-q1",
   "conceptId": "la3-u01-c01",
   "type": "mc",
   "stem": "httpd.conf를 고친 뒤 서비스를 다시 시작하기 전에 설정 파일의 문법 오류를 확인하는 명령은?",
   "choices": [
    "httpd -l",
    "httpd -t",
    "httpd -v",
    "httpd -M"
   ],
   "answer": 1,
   "explanation": "httpd -t는 설정 파일을 읽어 오류가 있으면 줄 번호를, 없으면 Syntax OK를 출력한다. -l은 실행 파일에 포함된 정적 모듈, -M은 불러온 모든 모듈, -v는 버전을 보여 준다.",
   "difficulty": 1
  },
  {
   "id": "la3-u01-c01-q2",
   "conceptId": "la3-u01-c01",
   "type": "mc",
   "stem": "다음 접근 로그에 대한 설명으로 옳은 것은?",
   "code": "192.168.10.7 - kim [04/Jan/2027:10:12:31 +0900] \"GET /docs/plan.html HTTP/1.1\" 404 196",
   "choices": [
    "접근 권한이 없어 요청이 거부되었다",
    "kim은 웹 서버 프로세스를 실행한 계정이다",
    "404는 보낸 본문의 크기를 바이트로 나타낸 값이다",
    "인증한 사용자 kim이 요청한 대상을 서버에서 찾지 못했다"
   ],
   "answer": 3,
   "explanation": "상태 코드 404는 요청한 대상이 없다는 뜻이고, 세 번째 자리의 kim은 HTTP 인증을 거친 사용자다. 접근이 거부되면 403이 기록된다. 본문의 크기는 맨 뒤의 196이며, 웹 서버 프로세스의 계정은 User 지시자로 정하고 접근 로그에는 나오지 않는다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c01-q3",
   "conceptId": "la3-u01-c01",
   "type": "mc",
   "stem": "아파치의 처리 방식(MPM) 가운데 프로세스와 스레드를 함께 쓰면서, 다음 요청을 기다리는 유휴 연결에 작업 스레드를 묶어 두지 않도록 개선한 것은?",
   "choices": [
    "event",
    "prefork",
    "worker",
    "inetd"
   ],
   "answer": 0,
   "explanation": "event는 worker를 바탕으로 Keep-Alive 연결의 대기를 별도 스레드가 맡게 해 작업 스레드를 아낀다. prefork는 스레드 없이 프로세스가 요청을 하나씩 처리하고, worker는 연결이 끝날 때까지 스레드가 묶인다. inetd는 아파치의 MPM이 아니다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c01-q4",
   "conceptId": "la3-u01-c01",
   "type": "mc",
   "stem": "다음 설정에서 /www/site에는 index.html만 있다. http://서버주소/ 로 접속하면 어떻게 되는가?",
   "code": "DocumentRoot \"/www/site\"\nDirectoryIndex index.php index.html\n<Directory \"/www/site\">\n    Require all granted\n</Directory>",
   "choices": [
    "index.php가 없으므로 404 오류가 난다",
    "디렉터리의 파일 목록이 나온다",
    "index.html의 내용이 나온다",
    "문법 오류로 서버가 시작되지 않는다"
   ],
   "answer": 2,
   "explanation": "DirectoryIndex에 여러 파일을 적으면 앞에서부터 찾아 처음 발견한 파일을 보낸다. index.php가 없으므로 다음 후보인 index.html을 보낸다. 파일 목록은 적힌 파일이 하나도 없고 Options Indexes가 켜져 있을 때 나온다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c01-q5",
   "conceptId": "la3-u01-c01",
   "type": "mc",
   "stem": "아파치의 설치와 설정에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "소스로 설치할 때 --prefix로 설치 위치를 정할 수 있다",
    "Rocky 9의 httpd 패키지는 웹 문서를 /usr/local/apache/htdocs에 둔다",
    "User와 Group은 요청을 처리하는 프로세스의 사용자와 그룹을 정하는 지시자다",
    "KeepAlive를 On으로 하면 연결 하나로 여러 요청을 처리할 수 있다"
   ],
   "answer": 1,
   "explanation": "패키지로 설치한 아파치의 기본 웹 문서 디렉터리는 /var/www/html이다. /usr/local/apache/htdocs는 --prefix=/usr/local/apache로 소스 설치했을 때의 위치다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c01-q6",
   "conceptId": "la3-u01-c01",
   "type": "short",
   "stem": "httpd.conf의 일부이다. 8080번 포트로 접속을 받고, 디렉터리를 요청받으면 index.php를 먼저 찾아 보내도록 빈칸에 들어갈 지시자 이름을 쓰시오.",
   "code": "①  8080\n②  index.php index.html",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "Listen"
    ],
    [
     "DirectoryIndex"
    ]
   ],
   "explanation": "Listen은 접속을 받을 포트를, DirectoryIndex는 디렉터리를 요청받았을 때 보낼 파일을 정한다. DocumentRoot는 웹 문서의 최상위 디렉터리를 정하는 지시자라 파일 이름을 적지 않는다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c02-q1",
   "conceptId": "la3-u01-c02",
   "type": "mc",
   "stem": "다음은 아파치 2.2 방식의 접근 제어이다. 2.4 방식으로 바꾼 것으로 알맞은 것은?",
   "code": "Order deny,allow\nDeny from all\nAllow from 192.168.10",
   "choices": [
    "Require all granted",
    "Require not ip 192.168.10",
    "Require ip 192.168.10",
    "Require all denied"
   ],
   "answer": 2,
   "explanation": "Order deny,allow는 거부를 먼저 적용하고 허용을 나중에 적용하므로, 모두 막고 192.168.10 대역만 여는 설정이다. 2.4에서는 Require ip 한 줄로 쓴다. Require not ip는 그 대역을 빼라는 뜻이라 반대이고, 단독으로 쓰면 문법 오류가 난다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c02-q2",
   "conceptId": "la3-u01-c02",
   "type": "mc",
   "stem": "다음과 같이 설정한 서버에 Host 이름이 www.c.example인 요청이 들어왔다. 이 이름의 DNS도 이 서버의 주소를 가리킨다. 응답으로 나가는 것은?",
   "code": "<VirtualHost *:80>\n    ServerName www.a.example\n    DocumentRoot /srv/a\n</VirtualHost>\n<VirtualHost *:80>\n    ServerName www.b.example\n    DocumentRoot /srv/b\n</VirtualHost>",
   "choices": [
    "/srv/a의 문서",
    "/srv/b의 문서",
    "404 오류",
    "403 오류"
   ],
   "answer": 0,
   "explanation": "이름 기반 가상 호스트에서 맞는 ServerName이나 ServerAlias가 없으면 처음 적은 가상 호스트가 기본으로 응답한다. 그래서 /srv/a의 문서가 나간다. /srv/b는 www.b.example을 요청했을 때만 쓰인다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c02-q3",
   "conceptId": "la3-u01-c02",
   "type": "mc",
   "stem": "인증 설정을 바르게 적은 .htaccess를 /srv/x에 두었는데, 브라우저가 비밀번호를 묻지 않고 문서를 그대로 보여 준다. 가장 알맞은 원인은?",
   "choices": [
    "AuthType이 Basic으로 되어 있다",
    "/srv/x의 Options에 Indexes가 없다",
    "비밀번호 파일에 사용자가 한 명뿐이다",
    "/srv/x에 적용된 AllowOverride가 None이다"
   ],
   "answer": 3,
   "explanation": "AllowOverride가 None이면 .htaccess를 읽지 않으므로 인증 설정이 적용되지 않는다. AuthConfig나 All로 바꿔야 한다. Indexes는 파일 목록 표시와 관련된 값이고, 사용자가 한 명이라도 인증은 정상으로 동작한다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c02-q4",
   "conceptId": "la3-u01-c02",
   "type": "mc",
   "stem": "사용자 kim이 들어 있는 /etc/httpd/conf/.htpasswd에 lee를 추가하려고 다음 명령을 실행했다. 결과로 옳은 것은?",
   "code": "htpasswd -c /etc/httpd/conf/.htpasswd lee",
   "choices": [
    "kim과 lee가 모두 들어 있다",
    "파일이 새로 만들어져 lee만 남는다",
    "파일이 이미 있으므로 오류가 나고 바뀌지 않는다",
    "kim의 비밀번호가 lee의 것으로 바뀐다"
   ],
   "answer": 1,
   "explanation": "-c는 비밀번호 파일을 새로 만드는 옵션이며, 이미 있는 파일은 비우고 다시 쓴다. 그래서 kim이 사라지고 lee만 남는다. 기존 파일에 추가하려면 -c를 빼고 실행한다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c02-q5",
   "conceptId": "la3-u01-c02",
   "type": "mc",
   "stem": "Options 설정과 그 결과에 대한 설명으로 옳은 것은?",
   "choices": [
    "Options Indexes +FollowSymLinks처럼 부호가 있는 값과 없는 값을 섞어 쓸 수 있다",
    "Indexes를 켜면 DirectoryIndex에 적은 파일이 있어도 항상 파일 목록을 보여 준다",
    "Indexes가 꺼져 있고 DirectoryIndex에 적은 파일도 없으면 403 오류가 난다",
    "ExecCGI는 심볼릭 링크를 따라가도록 허용하는 값이다"
   ],
   "answer": 2,
   "explanation": "보낼 색인 파일이 없는데 목록 표시도 금지되어 있으면 아파치는 403으로 거부한다. 부호가 있는 값과 없는 값을 섞으면 문법 오류로 시작되지 않는다. 색인 파일이 있으면 Indexes와 관계없이 그 파일을 보내며, 심볼릭 링크를 허용하는 값은 FollowSymLinks다.",
   "difficulty": 3
  },
  {
   "id": "la3-u01-c02-q6",
   "conceptId": "la3-u01-c02",
   "type": "short",
   "stem": "다음은 비밀번호 파일에 등록된 모든 사용자에게 접근을 허용하는 .htaccess이다. 빈칸 ①에 들어갈 지시자와 ②에 들어갈 값을 쓰시오.",
   "code": "AuthType Basic\nAuthName \"Staff Only\"\n①  /etc/httpd/conf/.htpasswd\nRequire  ②",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "AuthUserFile"
    ],
    [
     "valid-user"
    ]
   ],
   "explanation": "비밀번호 파일의 위치는 AuthUserFile로 정하고, 그 파일에 있는 모든 사용자를 허용하려면 Require valid-user를 쓴다. 특정 사용자만 허용하려면 Require user 뒤에 이름을 적는다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c03-q1",
   "conceptId": "la3-u01-c03",
   "type": "mc",
   "stem": "NIS 클라이언트에서 현재 연결된 NIS 서버를 확인하는 명령은?",
   "choices": [
    "ypcat",
    "ypwhich",
    "yppasswd",
    "ypinit"
   ],
   "answer": 1,
   "explanation": "ypwhich는 ypbind가 연결한 NIS 서버의 이름을 출력한다. ypcat은 맵의 내용을 보여 주고, yppasswd는 NIS 비밀번호를 바꾸며, ypinit은 서버에서 맵을 처음 만들 때 쓴다.",
   "difficulty": 1
  },
  {
   "id": "la3-u01-c03-q2",
   "conceptId": "la3-u01-c03",
   "type": "mc",
   "stem": "운영 중인 NIS 마스터 서버에서 useradd로 새 사용자를 추가했다. 클라이언트에서도 이 사용자로 로그인할 수 있게 하려고 마스터에서 실행할 것은?",
   "choices": [
    "nisdomainname으로 도메인 이름을 바꾼다",
    "ypwhich로 서버를 다시 찾는다",
    "/var/yp에서 make를 실행한다",
    "/etc/yp.conf에 사용자 이름을 추가한다"
   ],
   "answer": 2,
   "explanation": "NIS는 /etc/passwd를 직접 주지 않고 /var/yp 아래의 맵을 제공하므로, 원본이 바뀌면 /var/yp에서 make로 맵을 다시 만들어야 한다. ypwhich는 연결된 서버를 확인할 뿐이고, /etc/yp.conf는 클라이언트가 접속할 서버를 적는 파일이다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c03-q3",
   "conceptId": "la3-u01-c03",
   "type": "mc",
   "stem": "다음 LDAP 항목에 대한 설명으로 옳은 것은?",
   "code": "uid=lee,ou=people,dc=lab,dc=test",
   "choices": [
    "people은 사용자의 성을 나타내는 속성 값이다",
    "lab과 test는 국가를 나타내는 속성 값이다",
    "lee는 조직 단위를 나타내는 속성 값이다",
    "전체 문자열은 이 항목을 가리키는 고유 이름(DN)이다"
   ],
   "answer": 3,
   "explanation": "항목 자신의 이름에 상위 항목의 이름을 차례로 이어 쓴 것이 DN이다. ou=people은 조직 단위, dc=lab과 dc=test는 도메인 구성 요소, uid=lee는 사용자 아이디다. 성은 sn, 국가는 c로 나타낸다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c03-q4",
   "conceptId": "la3-u01-c03",
   "type": "mc",
   "stem": "NIS의 구성 요소와 역할을 잘못 짝지은 것은?",
   "choices": [
    "ypbind – 서버에서 맵을 만들어 클라이언트에 제공하는 데몬",
    "yppasswdd – 클라이언트가 요청한 비밀번호 변경을 처리하는 데몬",
    "ypxfrd – 슬레이브 서버로 맵을 빠르게 보내는 데몬",
    "ypserv – 클라이언트의 질의에 맵의 내용으로 답하는 데몬"
   ],
   "answer": 0,
   "explanation": "ypbind는 클라이언트에서 돌며 NIS 서버를 찾아 연결하는 데몬이다. 맵을 제공하는 것은 서버의 ypserv이고, 맵을 처음 만드는 것은 ypinit 명령이다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c03-q5",
   "conceptId": "la3-u01-c03",
   "type": "mc",
   "stem": "LDAP에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "X.500 디렉터리 서비스를 TCP/IP에서 가볍게 이용하려고 만들었다",
    "조회보다 잦은 변경 처리를 빠르게 하려고 설계한 관계형 데이터베이스이다",
    "OpenLDAP의 서버 데몬은 slapd이다",
    "항목을 나무 구조로 저장한다"
   ],
   "answer": 1,
   "explanation": "LDAP는 디렉터리에 접근하는 프로토콜이고, 디렉터리는 변경보다 조회가 많은 정보에 맞춰져 있다. 표를 기반으로 하는 관계형 데이터베이스가 아니라 나무 구조로 항목을 저장한다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c03-q6",
   "conceptId": "la3-u01-c03",
   "type": "short",
   "stem": "LDAP의 기본 포트 번호(①)와, TLS로 감싼 LDAPS의 포트 번호(②)를 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "389",
     "389번",
     "389/tcp"
    ],
    [
     "636",
     "636번",
     "636/tcp"
    ]
   ],
   "explanation": "LDAP는 389번, LDAPS는 636번을 쓴다. 평문 LDAP에 비밀번호를 그대로 보내면 도청될 수 있으므로 암호화된 연결을 쓰는 것이 안전하다.",
   "difficulty": 1
  },
  {
   "id": "la3-u01-c04-q1",
   "conceptId": "la3-u01-c04",
   "type": "mc",
   "stem": "다음 공유에 대한 설명으로 옳은 것은? lee는 dev 그룹에 속하고 park은 속하지 않는다. 두 사람 모두 삼바에 등록되어 있고 /srv/share의 리눅스 권한은 777이다.",
   "code": "[share]\n  path = /srv/share\n  writable = no\n  valid users = lee, park\n  write list = @dev",
   "choices": [
    "lee만 파일을 쓸 수 있고 park은 읽기만 할 수 있다",
    "writable이 no이므로 두 사람 모두 쓸 수 없다",
    "두 사람 모두 파일을 쓸 수 있다",
    "park은 dev 그룹이 아니므로 접속할 수 없다"
   ],
   "answer": 0,
   "explanation": "valid users에 둘 다 있으므로 둘 다 접속할 수 있다. 공유는 읽기 전용이지만 write list에 적힌 dev 그룹은 예외로 쓸 수 있어 lee만 쓰기가 된다. write list는 writable = no보다 우선한다.",
   "difficulty": 3
  },
  {
   "id": "la3-u01-c04-q2",
   "conceptId": "la3-u01-c04",
   "type": "mc",
   "stem": "삼바 사용자 park을 등록 정보는 남겨 둔 채 당분간 접속하지 못하게 하려고 한다. 알맞은 명령은?",
   "choices": [
    "smbpasswd -a park",
    "smbpasswd -x park",
    "smbpasswd -e park",
    "smbpasswd -d park"
   ],
   "answer": 3,
   "explanation": "-d(disable)는 계정을 남겨 두고 사용만 막으며, 나중에 -e(enable)로 되돌린다. -x는 삼바 사용자 정보를 지우고, -a는 새로 추가하는 옵션이다.",
   "difficulty": 1
  },
  {
   "id": "la3-u01-c04-q3",
   "conceptId": "la3-u01-c04",
   "type": "mc",
   "stem": "공유에 browseable = no를 설정했을 때의 결과로 옳은 것은?",
   "choices": [
    "공유 목록에는 나오고 읽기도 되지만 쓰기는 막힌다",
    "공유 목록에는 나오지 않지만 이름을 알면 접속할 수 있다",
    "공유 목록에서 빠지고 등록된 사용자도 접속할 수 없다",
    "공유 목록에 나오고 비밀번호 없이 접속할 수 있다"
   ],
   "answer": 1,
   "explanation": "browseable은 공유 목록에 보일지만 정한다. 접속 여부는 valid users나 guest ok, 쓰기 여부는 writable과 write list가 정한다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c04-q4",
   "conceptId": "la3-u01-c04",
   "type": "mc",
   "stem": "192.168.10.2 서버가 제공하는 공유의 목록을 사용자 lee로 확인하는 명령은?",
   "choices": [
    "smbstatus -L 192.168.10.2",
    "testparm 192.168.10.2 -U lee",
    "smbclient -L 192.168.10.2 -U lee",
    "nmblookup -U lee 192.168.10.2"
   ],
   "answer": 2,
   "explanation": "smbclient의 -L은 서버의 공유 목록을 보여 주고 -U는 사용자를 정한다. smbstatus는 이 서버에 접속한 사용자를, testparm은 smb.conf의 문법을, nmblookup은 NetBIOS 이름의 주소를 확인하는 명령이다.",
   "difficulty": 1
  },
  {
   "id": "la3-u01-c04-q5",
   "conceptId": "la3-u01-c04",
   "type": "mc",
   "stem": "삼바에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "nmbd는 NetBIOS 이름을 찾는 일을 맡는다",
    "smbpasswd -a로 추가하면 같은 이름의 리눅스 계정이 없어도 자동으로 만들어진다",
    "public = yes는 guest ok = yes와 같은 뜻이다",
    "smbd는 445번 TCP 포트를 사용한다"
   ],
   "answer": 1,
   "explanation": "삼바 사용자는 이미 있는 리눅스 계정에만 연결된다. 계정이 없는 이름으로 smbpasswd -a를 실행하면 등록에 실패하므로 먼저 useradd로 만들어야 한다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c04-q6",
   "conceptId": "la3-u01-c04",
   "type": "short",
   "stem": "삼바의 설정 파일 smb.conf에 문법 오류가 없는지 검사하는 명령(①)과, 현재 접속한 사용자와 열린 공유를 보여 주는 명령(②)을 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "testparm",
     "testparm -s"
    ],
    [
     "smbstatus"
    ]
   ],
   "explanation": "testparm은 설정을 읽어 모르는 항목이나 잘못된 값을 알려 주고, smbstatus는 지금 연결된 사용자와 공유를 보여 준다. smbclient는 공유에 접속하는 클라이언트 명령이다.",
   "difficulty": 1
  },
  {
   "id": "la3-u01-c05-q1",
   "conceptId": "la3-u01-c05",
   "type": "mc",
   "stem": "/etc/exports에 다음과 같이 적고 적용했다. 결과로 옳은 것은?",
   "code": "/srv/data  192.168.10.5 (rw)",
   "choices": [
    "192.168.10.5만 읽기와 쓰기가 되고, 다른 호스트는 마운트할 수 없다",
    "문법 오류로 처리되어 어떤 호스트도 마운트할 수 없다",
    "192.168.10.5는 읽기 전용이 되고, 다른 모든 호스트가 읽기와 쓰기가 된다",
    "192.168.10.5는 읽기와 쓰기가 되고, 다른 모든 호스트는 읽기 전용이 된다"
   ],
   "answer": 2,
   "explanation": "호스트와 괄호 사이를 띄우면 괄호는 별도의 항목이 되어 모든 호스트를 뜻한다. 192.168.10.5에는 옵션이 없으므로 기본값인 ro가 적용된다. 의도대로 하려면 192.168.10.5(rw)처럼 붙여 쓴다.",
   "difficulty": 3
  },
  {
   "id": "la3-u01-c05-q2",
   "conceptId": "la3-u01-c05",
   "type": "mc",
   "stem": "NFS 서비스를 멈추지 않고, 고친 /etc/exports의 내용을 다시 읽어 적용하는 명령은?",
   "choices": [
    "exportfs -ra",
    "exportfs -ua",
    "showmount -e",
    "rpcinfo -p"
   ],
   "answer": 0,
   "explanation": "-r은 exports를 다시 읽어 공유 목록을 맞추고 -a는 모든 항목을 대상으로 한다. -ua는 모든 공유를 해제한다. showmount -e와 rpcinfo -p는 목록을 보여 줄 뿐 설정을 바꾸지 않는다.",
   "difficulty": 1
  },
  {
   "id": "la3-u01-c05-q3",
   "conceptId": "la3-u01-c05",
   "type": "mc",
   "stem": "기본 옵션으로 공유한 디렉터리를 클라이언트의 root가 마운트해 사용한다. 서버에서 이 root의 요청은 어떤 사용자의 것으로 처리되는가?",
   "choices": [
    "서버의 root",
    "클라이언트에서 처음 로그인한 일반 사용자",
    "요청이 거부되어 처리되지 않음",
    "권한이 낮은 익명 사용자"
   ],
   "answer": 3,
   "explanation": "기본값인 root_squash는 UID 0의 요청을 익명 사용자(보통 nobody, 65534)의 것으로 바꾼다. 서버의 root로 대하려면 no_root_squash를 명시해야 하는데, 클라이언트의 root가 서버 파일을 마음대로 바꿀 수 있어 위험하다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c05-q4",
   "conceptId": "la3-u01-c05",
   "type": "mc",
   "stem": "클라이언트에서 192.168.10.2 서버가 어떤 디렉터리를 누구에게 공유하는지 확인하는 명령은?",
   "choices": [
    "showmount -d 192.168.10.2",
    "showmount -e 192.168.10.2",
    "nfsstat -s 192.168.10.2",
    "exportfs -a 192.168.10.2"
   ],
   "answer": 1,
   "explanation": "showmount -e는 서버의 공유 목록(export list)을 보여 준다. -d는 클라이언트가 마운트한 디렉터리만 보여 준다. nfsstat은 통계를 보는 명령이고, exportfs는 서버에서 공유를 적용할 때 쓴다.",
   "difficulty": 1
  },
  {
   "id": "la3-u01-c05-q5",
   "conceptId": "la3-u01-c05",
   "type": "mc",
   "stem": "NFS 클라이언트의 마운트 옵션에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "hard를 쓰면 서버가 응답할 때까지 요청을 계속 다시 보낸다",
    "soft를 쓰면 정한 횟수만큼 시도한 뒤 프로그램에 오류를 돌려준다",
    "timeo=50은 50초 동안 기다린 뒤 다시 요청하라는 뜻이다",
    "bg를 쓰면 첫 마운트가 실패해도 뒤에서 계속 시도한다"
   ],
   "answer": 2,
   "explanation": "timeo의 단위는 0.1초이므로 50은 5초를 뜻한다. hard와 soft는 응답이 없을 때의 동작을, bg와 fg는 마운트 자체가 실패했을 때의 동작을 정한다.",
   "difficulty": 3
  },
  {
   "id": "la3-u01-c05-q6",
   "conceptId": "la3-u01-c05",
   "type": "short",
   "stem": "192.168.10.9에만 읽기와 쓰기를 허용하고, 그 클라이언트의 root를 서버에서도 root로 인정하도록 /etc/exports의 빈칸을 채우시오.",
   "code": "/srv/backup  192.168.10.9( ① ,sync, ② )",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "rw"
    ],
    [
     "no_root_squash"
    ]
   ],
   "explanation": "쓰기를 허용하는 옵션은 rw이고(기본값은 ro), root 권한을 그대로 인정하는 옵션은 no_root_squash이다. 기본값인 root_squash는 root를 익명 사용자로 바꾼다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c06-q1",
   "conceptId": "la3-u01-c06",
   "type": "mc",
   "stem": "FTP의 수동(Passive) 방식에 대한 설명으로 옳은 것은?",
   "choices": [
    "제어 연결에 20번 포트를 쓴다",
    "서버가 20번 포트에서 클라이언트로 데이터 연결을 건다",
    "클라이언트가 서버가 알려 준 포트로 데이터 연결을 건다",
    "데이터 연결 없이 제어 연결로 파일을 보낸다"
   ],
   "answer": 2,
   "explanation": "수동 방식에서는 서버가 포트 번호를 알려 주고 클라이언트가 그 포트로 접속한다. 서버가 20번 포트에서 클라이언트로 연결하는 것은 능동 방식이다. 두 방식 모두 제어 연결은 21번 포트를 쓴다.",
   "difficulty": 1
  },
  {
   "id": "la3-u01-c06-q2",
   "conceptId": "la3-u01-c06",
   "type": "mc",
   "stem": "vsftpd.conf에 다음과 같이 설정하고 /etc/vsftpd/chroot_list에는 lee만 적었다. 결과로 옳은 것은?",
   "code": "chroot_local_user=YES\nchroot_list_enable=YES\nallow_writeable_chroot=YES",
   "choices": [
    "lee만 홈 디렉터리에 갇힌다",
    "lee를 뺀 로컬 사용자가 모두 홈 디렉터리에 갇힌다",
    "모든 로컬 사용자가 홈 디렉터리에 갇힌다",
    "아무도 갇히지 않는다"
   ],
   "answer": 1,
   "explanation": "chroot_local_user가 YES이면 기본으로 모두 가두고, chroot_list는 가두지 않을 예외 목록이 된다. chroot_local_user가 NO이면 반대로 목록에 있는 lee만 갇힌다.",
   "difficulty": 3
  },
  {
   "id": "la3-u01-c06-q3",
   "conceptId": "la3-u01-c06",
   "type": "mc",
   "stem": "/etc/vsftpd/user_list에 적은 사용자만 접속할 수 있게 하는 설정은? 사용자들은 ftpusers에 없다.",
   "choices": [
    "userlist_enable=YES, userlist_deny=NO",
    "userlist_enable=YES, userlist_deny=YES",
    "userlist_enable=NO, userlist_deny=NO",
    "userlist_enable=NO, local_enable=NO"
   ],
   "answer": 0,
   "explanation": "userlist_enable을 켜고 userlist_deny를 NO로 하면 목록에 없는 사용자는 모두 거부된다. userlist_deny가 YES이면 목록에 있는 사용자를 거부한다. userlist_enable이 NO이면 목록을 쓰지 않는다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c06-q4",
   "conceptId": "la3-u01-c06",
   "type": "mc",
   "stem": "vsftpd.conf 지시자에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "max_per_ip는 IP 주소 하나에서 동시에 접속할 수 있는 수를 제한한다",
    "anon_upload_enable을 켜도 write_enable이 NO이면 익명 업로드는 되지 않는다",
    "xferlog_enable은 업로드와 다운로드를 기록하게 한다",
    "local_max_rate=500은 로컬 사용자의 속도를 초당 500킬로바이트로 제한한다"
   ],
   "answer": 3,
   "explanation": "local_max_rate의 단위는 초당 바이트이므로 500은 초당 500바이트라는 아주 느린 속도를 뜻한다. 초당 약 500킬로바이트로 제한하려면 512000처럼 바이트로 적어야 한다.",
   "difficulty": 2
  },
  {
   "id": "la3-u01-c06-q5",
   "conceptId": "la3-u01-c06",
   "type": "mc",
   "stem": "root가 /etc/vsftpd/user_list와 /etc/vsftpd/ftpusers에 모두 들어 있다. userlist_enable=YES, userlist_deny=NO로 설정했을 때 root로 접속하면 어떻게 되는가?",
   "choices": [
    "두 파일 모두 허용 목록이 되어 접속된다",
    "user_list를 통과하지만 ftpusers 때문에 비밀번호가 맞아도 거부된다",
    "user_list가 거부 목록이 되어 비밀번호를 묻기 전에 거부된다",
    "ftpusers는 무시되고 user_list만 적용되어 접속된다"
   ],
   "answer": 1,
   "explanation": "userlist_deny가 NO이면 user_list는 허용 목록이 되어 root가 이 단계를 통과한다. 그러나 ftpusers는 설정과 관계없이 PAM이 거부하는 목록이라 비밀번호를 입력한 뒤 접속이 거부된다.",
   "difficulty": 3
  },
  {
   "id": "la3-u01-c06-q6",
   "conceptId": "la3-u01-c06",
   "type": "short",
   "stem": "방화벽에서 열어 줄 포트를 정하려고 vsftpd의 수동 방식이 50000번부터 50100번까지만 쓰게 하려고 한다. 빈칸에 들어갈 지시자를 쓰시오.",
   "code": "pasv_enable=YES\n①=50000\n②=50100",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "pasv_min_port"
    ],
    [
     "pasv_max_port"
    ]
   ],
   "explanation": "pasv_min_port와 pasv_max_port는 수동 방식 데이터 연결에 쓸 포트의 최솟값과 최댓값이다. 정하지 않으면 아무 포트나 쓰므로 방화벽에서 열 범위를 미리 정하기 어렵다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c01-q1",
   "conceptId": "la3-u02-c01",
   "type": "mc",
   "stem": "메일 관련 프로그램과 역할을 잘못 짝지은 것은?",
   "choices": [
    "thunderbird – MUA",
    "mutt – MTA",
    "postfix – MTA",
    "procmail – MDA"
   ],
   "answer": 1,
   "explanation": "mutt은 사용자가 터미널에서 메일을 읽고 쓰는 MUA이다. MTA는 서버 사이에서 메일을 전달하는 프로그램으로 sendmail, postfix, qmail, exim이 있다.",
   "difficulty": 1
  },
  {
   "id": "la3-u02-c01-q2",
   "conceptId": "la3-u02-c01",
   "type": "mc",
   "stem": "특정 도메인에서 온 메일을 보낸 쪽에 아무 오류도 알리지 않고 버리려고 한다. /etc/mail/access에 적을 값은?",
   "choices": [
    "REJECT",
    "OK",
    "RELAY",
    "DISCARD"
   ],
   "answer": 3,
   "explanation": "DISCARD는 메일을 받은 것처럼 응답하고 버리므로 보낸 쪽은 거부된 사실을 모른다. REJECT는 거부하면서 오류를 돌려준다. OK는 다른 규칙이 거부해도 받게 하는 값이고, RELAY는 릴레이를 허용하는 값이다.",
   "difficulty": 1
  },
  {
   "id": "la3-u02-c01-q3",
   "conceptId": "la3-u02-c01",
   "type": "mc",
   "stem": "virtusertable이 다음과 같고 makemap으로 적용했다. example.com과 lab.test는 모두 local-host-names에 있다. sales@lab.test로 온 메일을 받는 사람은?",
   "code": "info@example.com   lee\ninfo@lab.test      park\n@lab.test          kim",
   "choices": [
    "kim",
    "lee",
    "park",
    "없음(오류로 되돌아간다)"
   ],
   "answer": 0,
   "explanation": "sales@lab.test와 똑같은 줄이 없으므로 그 도메인의 모든 주소를 뜻하는 @lab.test 줄이 적용되어 kim이 받는다. park은 info@lab.test로 온 메일만, lee는 info@example.com으로 온 메일만 받는다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c01-q4",
   "conceptId": "la3-u02-c01",
   "type": "mc",
   "stem": "/etc/mail/access를 고친 뒤 sendmail이 읽는 db 파일을 만드는 명령으로 알맞은 것은?",
   "choices": [
    "m4 /etc/mail/access > /etc/mail/sendmail.cf",
    "newaliases /etc/mail/access",
    "makemap hash /etc/mail/access < /etc/mail/access",
    "sendmail -bp /etc/mail/access"
   ],
   "answer": 2,
   "explanation": "makemap은 표준 입력으로 받은 글을 hash 형식의 db로 바꾸어 앞에 적은 이름의 파일(access.db)로 저장한다. m4는 sendmail.mc로 sendmail.cf를 만들 때, newaliases는 /etc/aliases를 적용할 때 쓴다. sendmail -bp는 대기 중인 메일 목록을 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c01-q5",
   "conceptId": "la3-u02-c01",
   "type": "mc",
   "stem": "메일 프로토콜과 릴레이에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "SMTP는 메일을 보내거나 서버끼리 전달할 때 쓰며 기본 포트는 25번이다",
    "sendmail은 기본으로 모든 외부 호스트의 릴레이를 허용하므로 access로 막아야 한다",
    "IMAP은 메일을 서버에 둔 채 읽으므로 여러 기기에서 같은 상태를 볼 수 있다",
    "POP3의 기본 포트는 110번이다"
   ],
   "answer": 1,
   "explanation": "지금의 sendmail은 릴레이를 기본으로 거부하고, 필요한 대역이나 도메인만 access에 RELAY로 열어 준다. 릴레이를 모두 열어 두면 스팸 발송에 이용된다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c01-q6",
   "conceptId": "la3-u02-c01",
   "type": "short",
   "stem": "/etc/aliases를 고친 뒤 별칭 db를 다시 만들 때 실행하는 명령을 쓰시오.",
   "answers": [
    [
     "newaliases",
     "sendmail -bi",
     "/usr/bin/newaliases",
     "/usr/sbin/sendmail -bi"
    ]
   ],
   "explanation": "newaliases는 /etc/aliases를 읽어 db를 다시 만들며 sendmail -bi와 같은 일을 한다. access나 virtusertable은 makemap으로 만들어야 하므로 구분한다.",
   "difficulty": 1
  },
  {
   "id": "la3-u02-c02-q1",
   "conceptId": "la3-u02-c02",
   "type": "mc",
   "stem": "PC가 지정한 DNS 서버에 www.lab.test의 주소를 물었고, 그 서버는 루트 서버부터 차례로 물어 답을 찾아 PC에 알려 주었다. PC가 지정한 서버에 보낸 질의와 그 서버가 루트 서버에 보낸 질의를 순서대로 나열한 것은?",
   "choices": [
    "재귀 질의, 반복 질의",
    "반복 질의, 재귀 질의",
    "재귀 질의, 역방향 질의",
    "반복 질의, 존 전송"
   ],
   "answer": 0,
   "explanation": "PC는 최종 답을 요구하는 재귀 질의를 보낸다. 지정된 서버는 루트, 최상위, 해당 도메인 서버에 차례로 물으면서 다음에 물어볼 서버를 안내받는데, 이것이 반복 질의다. 역방향 질의는 주소로 이름을 찾는 것이고, 존 전송은 보조 서버가 존 전체를 받아 오는 것이다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c02-q2",
   "conceptId": "la3-u02-c02",
   "type": "mc",
   "stem": "named.conf의 options가 다음과 같다. IP 주소가 10.0.0.5인 컴퓨터가 이 서버에 www.lab.test를 질의하면 어떻게 되는가? 네트워크는 서로 통하고 lab.test 존은 이 서버에 있다.",
   "code": "options {\n    listen-on port 53 { any; };\n    directory \"/var/named\";\n    allow-query { 192.168.10.0/24; };\n    forwarders { 192.0.2.53; };\n};",
   "choices": [
    "listen-on이 any이므로 정상으로 답을 받는다",
    "192.0.2.53 서버로 넘어가 답을 받는다",
    "allow-query에 해당하지 않아 질의가 거부된다",
    "존 전송만 거부되고 질의에는 답을 받는다"
   ],
   "answer": 2,
   "explanation": "listen-on은 서버가 어느 주소에서 질의를 받을지를, allow-query는 누구의 질의에 답할지를 정한다. 10.0.0.5는 192.168.10.0/24에 들지 않으므로 거부(REFUSED)된다. forwarders는 이 서버에 답이 없는 질의를 넘길 곳이며, 존 전송은 allow-transfer로 정한다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c02-q3",
   "conceptId": "la3-u02-c02",
   "type": "mc",
   "stem": "내부 DNS 서버가 질의를 192.0.2.53으로만 넘기고, 그 서버가 답하지 않아도 루트 서버부터 직접 찾지는 않게 하려고 한다. forwarders와 함께 적을 설정은?",
   "choices": [
    "forward first;",
    "recursion no;",
    "allow-transfer { none; };",
    "forward only;"
   ],
   "answer": 3,
   "explanation": "forward only는 forwarders에 적은 서버에만 묻고 직접 찾지 않는다. forward first는 기본값이며 답을 받지 못하면 직접 찾는다. recursion no는 재귀 질의를 아예 처리하지 않게 하고, allow-transfer는 존 전송의 허용 대상을 정한다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c02-q4",
   "conceptId": "la3-u02-c02",
   "type": "mc",
   "stem": "192.168.10.2에 있는 주 서버에서 lab.test 존을 받아 오는 보조 서버의 설정으로 알맞은 것은?",
   "choices": [
    "type master; file \"slaves/lab.test.zone\"; allow-update { 192.168.10.2; };",
    "type slave; masters { 192.168.10.2; }; file \"slaves/lab.test.zone\";",
    "type hint; file \"slaves/lab.test.zone\"; masters { 192.168.10.2; };",
    "type slave; file \"slaves/lab.test.zone\"; allow-transfer { 192.168.10.2; };"
   ],
   "answer": 1,
   "explanation": "보조 서버는 type을 slave로 하고 masters에 존을 받아 올 주 서버의 주소를 적는다. hint는 루트 서버 목록을 읽을 때 쓴다. allow-transfer는 존을 내주는 쪽에서 허용할 대상을 정하는 항목이라 받아 올 곳을 알려 주지 못한다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c02-q5",
   "conceptId": "la3-u02-c02",
   "type": "mc",
   "stem": "named-checkconf를 실행했더니 다음 설정에서 오류가 났다. 고칠 곳은?",
   "code": "options {\n    listen-on port 53 { any; };\n    directory \"/var/named\";\n    dump-file \"/var/named/data/cache_dump.db\";\n    allow-query { 192.168.10.0/24; }\n    recursion yes;\n};",
   "choices": [
    "directory의 경로에서 큰따옴표를 뺀다",
    "any 뒤의 세미콜론을 뺀다",
    "allow-query 줄의 닫는 중괄호 뒤에 세미콜론을 붙인다",
    "recursion yes를 recursion { yes; }로 바꾼다"
   ],
   "answer": 2,
   "explanation": "named.conf에서는 항목마다 끝에 세미콜론이 필요하며, 중괄호로 끝나는 항목도 마찬가지다. 다섯째 줄의 allow-query가 { 192.168.10.0/24; };로 끝나야 한다. 경로는 큰따옴표로 감싸는 것이 맞고, recursion은 yes나 no를 바로 쓴다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c02-q6",
   "conceptId": "la3-u02-c02",
   "type": "short",
   "stem": "named.conf의 일부이다. ①에는 존 파일이 있는 디렉터리를 정하는 항목 이름을, ②에는 루트 서버 목록을 읽는 존의 type 값을 쓰시오.",
   "code": "options {\n    ①  \"/var/named\";\n};\nzone \".\" IN {\n    type  ② ;\n    file \"named.ca\";\n};",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "directory"
    ],
    [
     "hint"
    ]
   ],
   "explanation": "directory는 존 파일을 찾을 기준 디렉터리이고, 이름이 점(.)인 루트 존은 type hint로 두고 루트 서버의 목록이 든 named.ca를 읽는다. master와 slave는 실제 존을 관리하거나 받아 올 때 쓰는 값이다.",
   "difficulty": 1
  },
  {
   "id": "la3-u02-c03-q1",
   "conceptId": "la3-u02-c03",
   "type": "mc",
   "stem": "lab.test 존 파일의 일부이다. web.lab.test가 www.lab.test의 별칭이 되도록 만들었지만 이름을 찾지 못한다. 고쳐야 할 줄은?",
   "code": "        IN  NS     ns1.lab.test.\n        IN  MX 10  mail\nns1     IN  A      192.168.10.2\nmail    IN  A      192.168.10.20\nwww     IN  A      192.168.10.10\nweb     IN  CNAME  www.lab.test",
   "choices": [
    "ns1     IN  A      192.168.10.2",
    "www     IN  A      192.168.10.10",
    "web     IN  CNAME  www.lab.test",
    "        IN  MX 10  mail"
   ],
   "answer": 2,
   "explanation": "www.lab.test 끝에 점이 없어 존 이름이 다시 붙어 www.lab.test.lab.test.를 가리키게 된다. www.lab.test.처럼 점을 찍거나 www만 적어야 한다. MX 줄의 mail과 이름 칸의 www, ns1은 존 이름이 붙어 올바른 이름이 된다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c03-q2",
   "conceptId": "la3-u02-c03",
   "type": "mc",
   "stem": "다음 MX 레코드가 있는 도메인으로 메일을 보낼 때의 동작으로 옳은 것은?",
   "code": "@  IN MX 10 mail1\n@  IN MX 20 mail2",
   "choices": [
    "mail2로 먼저 보내고, 연결되지 않으면 mail1로 보낸다",
    "mail1로 먼저 보내고, 연결되지 않으면 mail2로 보낸다",
    "두 서버에 같은 메일을 동시에 보낸다",
    "숫자에 비례해 mail2에 두 배 많은 메일을 보낸다"
   ],
   "answer": 1,
   "explanation": "MX의 숫자는 우선순위이며 작을수록 먼저 쓴다. 그래서 10인 mail1에 먼저 보내고 실패하면 20인 mail2에 보낸다. 부하를 나누는 비율이 아니다.",
   "difficulty": 1
  },
  {
   "id": "la3-u02-c03-q3",
   "conceptId": "la3-u02-c03",
   "type": "mc",
   "stem": "SOA 레코드가 다음과 같다. 보조 서버가 정해진 시각에 주 서버에 접속해 변경 여부를 확인하려다 실패했다. 얼마 뒤에 다시 시도하는가?",
   "code": "@ IN SOA ns1.lab.test. admin.lab.test. ( 2027010101 6H 30M 2W 1H )",
   "choices": [
    "30분",
    "6시간",
    "2주",
    "1시간"
   ],
   "answer": 0,
   "explanation": "괄호 안은 serial, refresh, retry, expire, minimum 순서다. 확인에 실패했을 때의 재시도 간격은 retry인 30분이다. refresh(6시간)는 평소 확인 간격이고, expire(2주) 동안 계속 실패하면 존을 더 쓰지 않는다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c03-q4",
   "conceptId": "la3-u02-c03",
   "type": "mc",
   "stem": "172.16.5.0/24 네트워크의 역방향 존에서 172.16.5.30을 mail.lab.test로 연결하려고 한다. 존 이름과 레코드를 바르게 짝지은 것은?",
   "choices": [
    "172.16.5.in-addr.arpa, 30 IN PTR mail.lab.test.",
    "5.16.172.in-addr.arpa, mail.lab.test. IN PTR 30",
    "5.16.172.in-addr.arpa, 30 IN A mail.lab.test.",
    "5.16.172.in-addr.arpa, 30 IN PTR mail.lab.test."
   ],
   "answer": 3,
   "explanation": "역방향 존의 이름은 네트워크 주소를 거꾸로 적고 in-addr.arpa를 붙인다. 레코드의 왼쪽에는 주소의 마지막 숫자를, 오른쪽에는 끝 점을 찍은 이름을 PTR로 적는다. A 레코드는 이름을 주소로 바꿀 때 쓴다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c03-q5",
   "conceptId": "la3-u02-c03",
   "type": "mc",
   "stem": "주 서버의 존 파일에서 www의 주소를 바꾸고 named를 다시 시작했다. 주 서버는 새 주소를 답하지만, refresh 시간이 여러 번 지나도 보조 서버는 옛 주소를 답한다. 가장 알맞은 원인은?",
   "choices": [
    "$TTL 값을 적지 않았다",
    "serial 값을 늘리지 않았다",
    "MX 레코드의 우선순위를 바꾸지 않았다",
    "역방향 존에 PTR 레코드를 추가하지 않았다"
   ],
   "answer": 1,
   "explanation": "보조 서버는 주 서버의 serial이 자기 것보다 클 때만 존을 새로 받는다. 내용을 바꾸고 serial을 그대로 두면 바뀐 것이 없다고 판단한다. TTL, MX 우선순위, PTR은 보조 서버가 존을 새로 받을지를 정하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "la3-u02-c03-q6",
   "conceptId": "la3-u02-c03",
   "type": "short",
   "stem": "lab.test 존의 SOA 레코드에서 관리자의 메일 주소 admin@lab.test를 적는 형식을 끝 점까지 포함해 쓰시오.",
   "answers": [
    [
     "admin.lab.test."
    ]
   ],
   "explanation": "존 파일에서 @는 존 이름을 뜻하므로 메일 주소의 @를 점으로 바꾸어 적는다. 끝에 점이 없으면 존 이름이 한 번 더 붙어 잘못된 이름이 된다. 자동 채점은 끝 점이 빠진 답도 맞은 것으로 처리하므로, 점을 찍었는지 직접 확인한다.",
   "difficulty": 2
  }
 ]
}
);
