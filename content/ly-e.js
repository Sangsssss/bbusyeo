window.BB_CONTENT.push(
{
 "file": "ly-e",
 "concepts": [
  {
   "id": "ld1-u01-c04",
   "summary": "스왑 파일, RAID, LVM을 만들고 늘리는 작업을 순서대로 완성하는 연습이다. 장치 이름·크기·개수·레벨이 어느 옵션에 들어가는지와, 파일 시스템까지 늘리는 마지막 명령이 자주 비워진다.",
   "body": "## 푸는 방법\n작업형 문제는 차례로 이어지는 명령에서 몇 군데를 비워 둔다. 조건문에서 **장치 이름, 크기, 개수, 레벨, 이름**에 표시한 뒤 각 값이 들어갈 옵션을 찾는다.\n\n## 작업 1: 스왑 파일 1GB 추가\n```\ndd if=/dev/zero of=/swapfile bs=1M count=1024   # 빈 파일 만들기\nchmod 600 /swapfile\nmkswap /swapfile                                # 스왑 영역으로 만들기\nswapon /swapfile                                # 켜기\nswapon -s                                       # 확인\n```\n파일 크기는 **bs × count**이다. 1M×1024는 1GB이고, `bs=1024`(1KB)로 쓰면 count는 1048576이다. 확인은 `swapon --show`, `free`, `cat /proc/swaps`로도 한다. 부팅 때 켜려면 `/etc/fstab`에 적는다.\n\n```\n/swapfile   swap   swap   defaults   0 0\n```\n\n## 작업 2: UUID로 마운트\n`blkid /dev/sdb1`이 보여 주는 UUID와 TYPE을 그대로 옮긴다.\n\n```\nUUID=값   /data   xfs   defaults   0 0\n```\n\n## 작업 3: RAID 5 만들기\n```\nmdadm -C /dev/md0 -l 5 -n 3 /dev/sdb1 /dev/sdc1 /dev/sdd1\ncat /proc/mdstat\nmdadm -D /dev/md0\n```\n\n| 옵션 | 뜻 |\n|---|---|\n| `-C`, `--create` | 새 배열 만들기 |\n| `-l`, `--level` | RAID 레벨 |\n| `-n`, `--raid-devices` | 배열을 이루는 디스크 수 (예비 디스크는 빼고 센다) |\n| `-x`, `--spare-devices` | 예비(스페어) 디스크 수 |\n| `-D`, `--detail` | 배열의 상세 정보 |\n| `-f` / `-r` / `-a` | 디스크를 고장 처리 / 제거 / 추가 |\n| `-S`, `--stop` | 배열 정지 |\n\n`mdadm -D --scan >> /etc/mdadm.conf`로 구성을 저장한다.\n\n## 작업 4: LVM 만들기\n```\npvcreate /dev/sdb1 /dev/sdc1\nvgcreate vgdata /dev/sdb1 /dev/sdc1\nlvcreate -L 10G -n lvweb vgdata\nmkfs.xfs /dev/vgdata/lvweb\nmount /dev/vgdata/lvweb /web\n```\n`-L`은 크기, `-l`은 **PE 개수**이다. PE는 기본 4MB이므로 10GB는 10240÷4 = 2560개, 곧 `-l 2560`이다. PE 크기는 `vgcreate -s 8M`처럼 정한다.\n\n확인 명령은 `pvscan`·`vgscan`·`lvscan`(짧은 목록)과 `pvdisplay`·`vgdisplay`·`lvdisplay`(상세)이다. `lvscan`은 한 줄에 `ACTIVE '/dev/vgdata/lvweb' [10.00 GiB] inherit`처럼 보여 준다.\n\n## 작업 5: 용량 늘리기\n```\npvcreate /dev/sdd1\nvgextend vgdata /dev/sdd1\nlvextend -L +5G /dev/vgdata/lvweb\nxfs_growfs /web\n```\n- `+5G`는 지금 크기에 5GB를 **더하고**, `5G`처럼 `+`가 없으면 전체를 5GB로 **맞추라**는 뜻이다.\n- `lvextend`는 LV만 늘린다. 이어서 파일 시스템도 늘려야 `df`에 나타난다. `-r`을 주면 둘을 한 번에 한다.\n\n| 파일 시스템 | 늘리는 명령 | 뒤에 쓰는 것 |\n|---|---|---|\n| XFS | `xfs_growfs /web` | 마운트 지점 |\n| ext4 | `resize2fs /dev/vgdata/lvweb` | 장치 이름 |\n\n> 순서: pv → vg → lv → mkfs → mount. 늘릴 때는 pvcreate → vgextend → lvextend → 파일 시스템.",
   "keyPoints": [
    "dd의 크기는 bs×count이고, 스왑 파일은 dd → chmod 600 → mkswap → swapon 순서로 만든다.",
    "mdadm은 -C 배열 생성, -l 레벨, -n 디스크 수, -x 예비 디스크 수, -D 상세 정보이다.",
    "lvcreate의 -L은 크기, -l은 PE 개수이며 PE의 기본 크기는 4MB이다.",
    "lvextend -L +5G는 5GB를 더하고, +가 없으면 전체 크기를 그 값으로 맞춘다.",
    "LV를 늘린 뒤 XFS는 xfs_growfs 마운트지점, ext4는 resize2fs 장치로 파일 시스템도 늘린다."
   ],
   "sources": [
    {
     "title": "mdadm(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/mdadm.8.html"
    },
    {
     "title": "lvextend(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/lvextend.8.html"
    },
    {
     "title": "xfs_growfs(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/xfs_growfs.8.html"
    }
   ]
  },
  {
   "id": "ld1-u01-c05",
   "summary": "조건문을 rsyslog 규칙으로 바꾸고, 로그인 기록과 저널을 조회하는 명령을 쓰는 연습이다. `.=`, `.none`, `!=`, `@`·`@@` 같은 기호와 last·lastb·lastlog의 옵션이 주로 비워진다.",
   "body": "## 조건문을 rsyslog 규칙으로\n규칙은 `기능(facility).수준(priority)   동작` 한 줄이다. 수준만 쓰면 **그 수준 이상**을 뜻한다.\n\n수준은 낮은 것부터 debug < info < notice < warning < err < crit < alert < emerg이다.\n\n| 조건 | 선택자 |\n|---|---|\n| 메일의 err **이상** | `mail.err` |\n| 메일의 err**만** | `mail.=err` |\n| 메일에서 info**만 빼고** 모두 | `mail.*;mail.!=info` |\n| 메일에서 err **이상을 빼고** 모두 | `mail.*;mail.!err` |\n| 모든 기능의 info 이상, 인증 제외 | `*.info;authpriv.none` |\n| cron과 authpriv의 err 이상 | `cron,authpriv.err` |\n\n기능 여러 개는 쉼표(`,`)로, 조건 여러 개는 **세미콜론(`;`)**으로 잇는다. 빼는 조건은 뒤에 적는다.\n\n| 동작 | 뜻 |\n|---|---|\n| `/var/log/mail.err` | 파일에 기록. 앞에 `-`를 붙이면 매번 디스크에 맞추지 않는다 |\n| `:omusrmsg:root,kim` | 로그인한 root와 kim의 화면에 출력 |\n| `:omusrmsg:*` | 로그인한 모든 사용자에게 출력 |\n| `@192.0.2.50` | 원격 서버로 **UDP** 전송 |\n| `@@192.0.2.50:10514` | 원격 서버의 10514번으로 **TCP** 전송 |\n\n예: \"모든 기능의 crit 이상을 /var/log/critical에 남기되 cron은 뺀다\"는 `*.crit;cron.none /var/log/critical`이다.\n\n고친 뒤 `rsyslogd -N1`로 문법을 검사하고 `systemctl restart rsyslog`로 적용한다. `logger -p mail.err \"test\"`로 시험 메시지를 보낼 수 있다.\n\n## 로그 파일과 보는 명령\n| 파일 | 내용 | 보는 명령 |\n|---|---|---|\n| `/var/log/messages` | 시스템 전반 | `tail -f` |\n| `/var/log/secure` | 인증, su, sshd | `tail -f` |\n| `/var/log/maillog`, `/var/log/cron` | 메일, 예약 작업 | `tail -f` |\n| `/var/log/wtmp` | 로그인·로그아웃, 재부팅 | `last` |\n| `/var/log/btmp` | **실패한** 로그인 | `lastb` |\n| `/var/log/lastlog` | 계정별 마지막 로그인 | `lastlog` |\n\n| 쓰기 예 | 뜻 |\n|---|---|\n| `last -n 5` = `last -5` | 최근 5줄 |\n| `last kim`, `last reboot` | kim의 기록, 재부팅 기록 |\n| `last -f /var/log/wtmp-20270101` | 다른 파일에서 읽기 |\n| `last -s 2026-12-01 -t 2026-12-31` | 그 기간의 기록 |\n| `lastlog -u kim` | 한 사용자만 |\n| `lastlog -t 7` / `-b 30` | 최근 7일 안에 / 30일보다 전에 로그인 |\n\n`lastb`는 `last`와 옵션이 같다.\n\n## journalctl\n| 옵션 | 뜻 |\n|---|---|\n| `-u sshd` | 유닛 지정 |\n| `-p err` | err와 그보다 심각한 것 |\n| `--since \"2027-01-01 09:00\"`, `--until` | 기간. `today`, `yesterday`도 쓴다 |\n| `-f`, `-n 20`, `-b`, `-k` | 계속 보기, 최근 20줄, 이번 부팅, 커널 메시지 |\n\n## logrotate 항목\n```\n/var/log/myapp.log {\n    weekly\n    rotate 8\n    compress\n    missingok\n    notifempty\n    create 0640 root adm\n}\n```\n\n| 지시자 | 뜻 |\n|---|---|\n| `weekly` | 매주 교체. `daily`, `monthly`도 있다 |\n| `rotate 8` | 지난 파일 8개 보관 |\n| `compress` | 지난 파일을 압축 |\n| `missingok` | 파일이 없어도 오류로 보지 않음 |\n| `notifempty` | 비어 있으면 교체하지 않음 |\n| `create 0640 root adm` | 새 파일의 권한, 소유자, 그룹 |\n\n주석(`#`)은 지시자 뒤에 붙이지 않고 줄을 따로 쓴다.\n\n전체 기본값은 `/etc/logrotate.conf`, 서비스별 설정은 `/etc/logrotate.d/`에 둔다. `logrotate -d 파일`은 실제로 바꾸지 않고 시험하고, `-f`는 강제로 교체한다.",
   "keyPoints": [
    "mail.err은 err 이상, mail.=err은 err만, mail.none은 메일 제외를 뜻한다.",
    "조건 여러 개는 세미콜론으로, 기능 여러 개는 쉼표로 잇는다.",
    "원격 전송은 @가 UDP, @@가 TCP이고, 사용자 화면 출력은 :omusrmsg:사용자이다.",
    "wtmp는 last, btmp(실패 기록)는 lastb, 마지막 로그인은 lastlog로 본다.",
    "last -n 5와 last -5는 같고, lastlog -t 7은 최근 7일, -b 30은 30일보다 전이다.",
    "journalctl은 -u 유닛, -p 수준, --since 시작 시각으로 좁힌다."
   ],
   "sources": [
    {
     "title": "Filter Conditions - rsyslog documentation",
     "url": "https://www.rsyslog.com/doc/configuration/filters.html"
    },
    {
     "title": "last(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/last.1.html"
    },
    {
     "title": "logrotate(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/logrotate.8.html"
    }
   ]
  },
  {
   "id": "ld1-u01-c06",
   "summary": "rsync·xfsdump 같은 백업 명령, 쿼터 설정 명령, ipcs·sysctl·lsof 같은 자원 확인 명령을 직접 쓰는 연습이다. 옵션 한 글자와 값의 순서, /proc/sys 경로가 주로 비워진다.",
   "body": "## 백업 명령\n```\nrsync -avz --delete /web/ 192.168.10.20:/backup/web/\n```\n\n| rsync | 뜻 |\n|---|---|\n| `-a` | 보관 모드. 하위 디렉터리, 권한, 소유자, 시간, 링크를 유지 |\n| `-v` / `-z` | 과정 출력 / 전송할 때 압축 |\n| `--delete` | 원본에 없는 파일을 대상에서도 지운다 |\n| `-e ssh` | 원격 접속에 쓸 셸 지정 |\n\n원본 끝의 `/`에 주의한다. `/web/`은 **안의 내용**을, `/web`은 **web 디렉터리째** 복사한다.\n\n| 작업 | 명령 |\n|---|---|\n| XFS 전체 백업 | `xfsdump -l 0 -f /backup/home.0 /home` |\n| XFS 증분 백업 | `xfsdump -l 1 -f /backup/home.1 /home` |\n| XFS 복구 | `xfsrestore -f /backup/home.0 /home` |\n| XFS 백업 내용 보기 | `xfsrestore -t -f /backup/home.0` |\n| ext4 전체 백업 | `dump -0uf /backup/home.dump /home` |\n| ext4 복구 | `restore -rf /backup/home.dump` |\n| tar 증분 | `tar -g list -zcvf home1.tgz /home` |\n| cpio 백업 | `find /home \\| cpio -ocv > home.cpio` |\n| cpio 복구 | `cpio -icdv < home.cpio` |\n\n- `xfsdump -l`의 레벨은 0~9이다. 0은 전체이고, 1 이상은 **더 낮은 레벨의 가장 최근 백업** 뒤에 바뀐 것만 받는다. `-L`은 세션 이름표, `-M`은 매체 이름표이다.\n- tar의 `-g`는 목록 파일을 기준으로 바뀐 파일만 묶는다. 목록 파일이 없으면 전체 백업이 된다.\n- dump와 restore는 ext2·3·4용이다. `restore -rf`는 **현재 디렉터리**에 풀므로 먼저 대상으로 이동한다. Rocky Linux 9에서 restore는 기본 저장소에, dump는 EPEL 저장소에 있다.\n\n## 쿼터 명령\n| 작업 | 명령 |\n|---|---|\n| 편집기로 한도 수정 | `edquota -u kim` |\n| 유예 기간 수정 | `edquota -t` |\n| 한 줄로 설정 | `setquota -u kim 102400 204800 1000 2000 /home` |\n| 전체 사용자 표 | `repquota /home` |\n\nsetquota의 값은 **용량 소프트, 용량 하드, 파일 수 소프트, 파일 수 하드** 순서이고 용량 1블록은 1KB이다. 위 예의 용량은 소프트 100MB, 하드 200MB이다.\n\nXFS는 `xfs_quota -x -c '명령' 마운트지점`으로 쓴다. `-x`는 관리자용 명령을 쓰는 모드, `-c`는 실행할 명령이다.\n\n```\nxfs_quota -x -c 'limit bsoft=100m bhard=200m isoft=1000 ihard=2000 kim' /home\nxfs_quota -x -c 'report' /home\n```\n용량은 `bsoft`·`bhard`, 파일 수는 `isoft`·`ihard`이다.\n\n## 자원 확인\n| 명령 | 뜻 |\n|---|---|\n| `ipcs -m` / `-s` / `-q` | 공유 메모리 / 세마포어 / 메시지 큐 |\n| `ipcs -l` | 커널이 정한 한도 |\n| `ipcrm -m 3` | ID가 3인 공유 메모리 삭제 |\n| `vmstat 5 10` | 5초 간격으로 10번 |\n| `free -h` | 메모리와 스왑 |\n| `lsof -i :22` / `-u kim` | 22번 포트를 쓰는 것 / kim이 연 파일 |\n\n## 커널 매개변수\n점(`.`)을 `/`로 바꾸면 경로가 된다. `fs.file-max`(시스템 전체에서 열 수 있는 파일 수)는 `/proc/sys/fs/file-max`이다.\n\n```\nsysctl -w fs.file-max=2000000              # 지금 바로 적용\necho 2000000 > /proc/sys/fs/file-max       # 같은 일\n```\n재부팅 뒤에도 유지하려면 `/etc/sysctl.conf`나 `/etc/sysctl.d/*.conf`에 적는다. `sysctl -p`는 `/etc/sysctl.conf`를 읽어 적용한다.",
   "keyPoints": [
    "rsync는 -a 보관 모드, -z 압축, --delete 원본에 없는 파일 삭제이며, 원본 끝의 /는 안의 내용만 복사한다는 뜻이다.",
    "xfsdump는 -l 레벨(0은 전체)과 -f 대상 파일을 쓰고, 복구는 xfsrestore -f이다.",
    "setquota의 값은 용량 소프트, 용량 하드, 파일 수 소프트, 파일 수 하드 순서이다.",
    "xfs_quota -x -c 'limit bsoft= bhard= 사용자' 마운트지점으로 XFS 한도를 정한다.",
    "ipcs -m은 공유 메모리, -s는 세마포어, -q는 메시지 큐, -l은 한도이다.",
    "fs.file-max의 경로는 /proc/sys/fs/file-max이고, sysctl -p는 /etc/sysctl.conf를 적용한다."
   ],
   "sources": [
    {
     "title": "xfsdump(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/xfsdump.8.html"
    },
    {
     "title": "xfs_quota(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/xfs_quota.8.html"
    },
    {
     "title": "sysctl(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/sysctl.8.html"
    }
   ]
  },
  {
   "id": "ld2-u01-c01",
   "summary": "httpd.conf의 기본 지시자, 사용자 인증, 이름 기반 가상 호스트를 조건에 맞게 완성하는 연습이다. 소스로 설치했을 때와 패키지로 설치했을 때의 경로도 구별해 쓴다.",
   "body": "## 설치 방식에 따른 경로\n| 항목 | 소스 설치 (`--prefix=/usr/local/apache`) | 패키지 설치 (dnf) |\n|---|---|---|\n| 주 설정 파일 | `/usr/local/apache/conf/httpd.conf` | `/etc/httpd/conf/httpd.conf` |\n| 가상 호스트 | `conf/extra/httpd-vhosts.conf` | `/etc/httpd/conf.d/*.conf` |\n| 웹 문서 | `/usr/local/apache/htdocs` | `/var/www/html` |\n| 명령 | `/usr/local/apache/bin/`의 `apachectl`, `htpasswd` | `/usr/sbin/httpd`, `/usr/bin/htpasswd` |\n| 시작 | `apachectl start` | `systemctl start httpd` |\n\n상대 경로는 `ServerRoot`를 기준으로 읽는다.\n\n## 틀 1: 기본 설정\n```\nServerRoot \"/usr/local/apache\"\nListen 80\nLoadModule rewrite_module modules/mod_rewrite.so\nServerName www.example.com:80\nDocumentRoot \"/usr/local/apache/htdocs\"\nDirectoryIndex index.html index.php\nInclude conf/extra/httpd-vhosts.conf\n```\n\n| 지시자 | 뜻 |\n|---|---|\n| `Listen` | 요청을 받을 포트 (주소를 함께 적기도 한다) |\n| `DocumentRoot` | 웹 문서가 있는 디렉터리 |\n| `DirectoryIndex` | 디렉터리로 접속했을 때 보여 줄 파일. 적은 순서로 찾는다 |\n| `LoadModule` | 모듈 이름과 파일을 적어 불러온다 |\n| `Include` | 다른 설정 파일을 읽는다. 가상 호스트 파일을 쓰려면 이 줄의 주석(`#`)을 푼다 |\n\n## 틀 2: 사용자 인증\nhttpd.conf에서 `.htaccess`의 인증 지시자를 허용한다.\n\n```\n<Directory \"/usr/local/apache/htdocs/staff\">\n    AllowOverride AuthConfig\n</Directory>\n```\n그 디렉터리의 `.htaccess`에 다음을 적는다.\n\n```\nAuthType Basic\nAuthName \"Staff Only\"\nAuthUserFile \"/usr/local/apache/conf/.htpasswd\"\nRequire valid-user\n```\n\n| 지시자 | 뜻 |\n|---|---|\n| `AuthType` | 인증 방식. 보통 `Basic` |\n| `AuthName` | 인증 창에 쓰는 영역 이름 |\n| `AuthUserFile` | 사용자와 암호를 담은 파일 |\n| `Require valid-user` | 파일에 있는 사용자면 누구나 허용 |\n| `Require user kim lee` | kim과 lee만 허용 |\n\n`AllowOverride None`이면 `.htaccess`를 읽지 않으므로 인증 없이 열린다.\n\n암호 파일은 `htpasswd`로 만든다. `-c`는 파일을 **새로 만드는** 옵션이라 처음 한 번만 쓴다. 두 번째 사용자부터 `-c`를 쓰면 앞 사용자가 지워진다.\n\n```\nhtpasswd -c /usr/local/apache/conf/.htpasswd kim    # 첫 사용자\nhtpasswd /usr/local/apache/conf/.htpasswd lee       # 추가\n```\n\n## 틀 3: 이름 기반 가상 호스트\n```\n<VirtualHost *:80>\n    ServerName www.example.com\n    ServerAlias example.com\n    DocumentRoot \"/srv/www\"\n    ServerAdmin webmaster@example.com\n    ErrorLog \"logs/www-error_log\"\n    CustomLog \"logs/www-access_log\" combined\n</VirtualHost>\n```\n`ServerName`은 대표 이름 하나, `ServerAlias`는 함께 받을 다른 이름이다. 어느 이름과도 맞지 않는 요청은 **가장 먼저 적힌** 가상 호스트가 처리한다.\n\n## 확인\n| 명령 | 뜻 |\n|---|---|\n| `httpd -t` | 문법 검사. `Syntax OK`가 나와야 한다 |\n| `httpd -S` | 가상 호스트 구성 보기 |\n| `httpd -M` | 읽은 모듈 목록 |\n\n`apachectl configtest`도 문법을 검사한다.\n\n> 여는 태그가 있으면 `</Directory>`, `</VirtualHost>`로 꼭 닫는다.",
   "keyPoints": [
    "DocumentRoot는 웹 문서 위치, DirectoryIndex는 먼저 보여 줄 파일, Include는 다른 설정 파일 읽기이다.",
    ".htaccess로 인증하려면 해당 Directory에 AllowOverride AuthConfig가 있어야 한다.",
    "인증은 AuthType, AuthName, AuthUserFile, Require 네 줄로 쓴다.",
    "htpasswd -c는 암호 파일을 새로 만들 때만 쓰고, 사용자를 더할 때는 -c를 뺀다.",
    "가상 호스트는 VirtualHost *:80 안에 ServerName, ServerAlias, DocumentRoot를 적는다.",
    "httpd -t는 문법 검사, httpd -S는 가상 호스트 확인이다."
   ],
   "sources": [
    {
     "title": "Authentication and Authorization - Apache HTTP Server 2.4",
     "url": "https://httpd.apache.org/docs/2.4/howto/auth.html"
    },
    {
     "title": "Name-based Virtual Host Support - Apache HTTP Server 2.4",
     "url": "https://httpd.apache.org/docs/2.4/vhosts/name-based.html"
    },
    {
     "title": "htpasswd - Apache HTTP Server 2.4",
     "url": "https://httpd.apache.org/docs/2.4/programs/htpasswd.html"
    }
   ]
  },
  {
   "id": "ld2-u01-c02",
   "summary": "named.conf의 options와 zone 문장, 정방향·역방향 존 파일을 조건에 맞게 완성하는 연습이다. 세미콜론과 중괄호, 도메인 끝의 점(.), 역방향 존 이름의 순서에서 점수를 많이 잃는다.",
   "body": "## 틀 1: /etc/named.conf의 options\n```\noptions {\n    listen-on port 53 { any; };\n    directory \"/var/named\";\n    allow-query { 192.168.10.0/24; };\n    allow-transfer { 192.168.10.3; };\n    forwarders { 192.168.10.1; };\n    recursion yes;\n};\n```\n\n| 항목 | 뜻 |\n|---|---|\n| `listen-on port 53` | 질의를 받을 포트와 서버의 주소 |\n| `directory` | 존 파일을 두는 디렉터리 |\n| `allow-query` | 질의할 수 있는 클라이언트 |\n| `allow-transfer` | 존 전송을 허용할 서버 (보조 서버) |\n| `forwarders` | 대신 물어볼 다른 DNS 서버. `forward only;`를 더하면 그 서버에만 묻는다 |\n| `recursion` | 재귀 질의를 처리할지 (`yes`, `no`) |\n\n주소 목록은 `{ any; }`처럼 **주소마다 세미콜론**을 붙이고, 닫는 중괄호 뒤에도 세미콜론을 붙인다. 모두는 `any`, 자기 자신은 `localhost`, 아무도 없음은 `none`이다.\n\n## 틀 2: zone 문장\n```\nzone \".\" IN {\n    type hint;\n    file \"named.ca\";\n};\nzone \"ihd.example\" IN {\n    type master;\n    file \"ihd.zone\";\n    allow-update { none; };\n};\nzone \"10.168.192.in-addr.arpa\" IN {\n    type master;\n    file \"ihd.rev\";\n};\n```\n`type`은 루트 존이 `hint`, 주 서버가 `master`(또는 `primary`), 보조 서버가 `slave`(또는 `secondary`)이다. 보조 서버에는 `masters { 주 서버 주소; };`도 적는다.\n\n**역방향 존 이름**은 네트워크 주소를 거꾸로 쓰고 `.in-addr.arpa`를 붙인다. 192.168.10.0/24는 `10.168.192.in-addr.arpa`이다.\n\n## 틀 3: 정방향 존 파일 (/var/named/ihd.zone)\n```\n$TTL 1D\n@    IN SOA ns.ihd.example. admin.ihd.example. (\n            2027010101 1D 1H 1W 3H )\n     IN NS    ns.ihd.example.\n     IN MX 10 mail.ihd.example.\n     IN A     192.168.10.5\nns   IN A     192.168.10.2\nmail IN A     192.168.10.4\nwww  IN CNAME ihd.example.\n```\n- `@`는 이 존의 도메인(ihd.example.)이다. 첫 칸을 비우면 바로 위의 이름을 이어 쓴다.\n- SOA에는 주 네임 서버, 관리자 메일, 괄호 안의 값 다섯 개를 적는다. 메일의 `@`는 점으로 바꿔 `admin.ihd.example.`로 쓴다. 값은 **serial, refresh, retry, expire, minimum** 순서이다.\n- MX의 숫자는 우선순위이며 **작을수록 먼저** 쓴다.\n\n## 틀 4: 역방향 존 파일 (/var/named/ihd.rev)\nSOA와 NS는 같은 방식으로 쓰고, 호스트 번호마다 PTR을 적는다.\n\n```\n2    IN PTR   ns.ihd.example.\n4    IN PTR   mail.ihd.example.\n```\n\n## 끝의 점(.)\n존 파일에서 점으로 끝나지 않는 이름에는 존의 도메인이 뒤에 붙는다. `MX 10 mail.ihd.example`처럼 점을 빠뜨리면 `mail.ihd.example.ihd.example.`이 된다. 짧게 `MX 10 mail`로 쓰는 것은 맞다.\n\n## 검사\n```\nnamed-checkconf /etc/named.conf\nnamed-checkzone ihd.example /var/named/ihd.zone\n```\n`named-checkconf`는 문제가 없으면 아무것도 출력하지 않는다. `named-checkzone`에는 **존 이름과 파일**을 차례로 주며, 맞으면 `OK`가 나온다. 존 파일을 고치면 serial을 늘리고 named를 다시 읽힌다.",
   "keyPoints": [
    "named.conf의 주소 목록은 { any; }; 처럼 안과 밖에 모두 세미콜론을 붙인다.",
    "zone의 type은 루트 hint, 주 서버 master, 보조 서버 slave이다.",
    "192.168.10.0/24의 역방향 존 이름은 10.168.192.in-addr.arpa이다.",
    "SOA의 값은 serial, refresh, retry, expire, minimum 순서이다.",
    "존 파일에서 점으로 끝나지 않는 이름에는 존의 도메인이 뒤에 붙는다.",
    "named-checkconf는 설정 파일을, named-checkzone은 존 이름과 존 파일을 검사한다."
   ],
   "sources": [
    {
     "title": "BIND 9 Configuration Reference",
     "url": "https://bind9.readthedocs.io/en/v9.18.14/reference.html"
    },
    {
     "title": "BIND 9 - Configurations and Zone Files",
     "url": "https://bind9.readthedocs.io/en/stable/chapter3.html"
    },
    {
     "title": "RFC 1035",
     "url": "https://www.rfc-editor.org/rfc/rfc1035"
    }
   ]
  },
  {
   "id": "ld2-u01-c03",
   "summary": "sendmail의 access, virtusertable, aliases, local-host-names를 조건에 맞게 쓰고 적용 명령까지 완성하는 연습이다. 파일마다 적용 명령이 달라 짝지어 외워야 한다.",
   "body": "## 파일과 적용 명령\n| 파일 | 하는 일 | 고친 뒤 |\n|---|---|---|\n| `/etc/mail/access` | 릴레이 허용, 수신 거부 | `makemap hash`로 access.db 만들기 |\n| `/etc/mail/virtusertable` | 받는 주소를 계정이나 다른 주소로 연결 | `makemap hash`로 virtusertable.db 만들기 |\n| `/etc/aliases` | 계정 이름의 별칭, 여러 명에게 전달 | `newaliases` (= `sendmail -bi`) |\n| `/etc/mail/local-host-names` | 이 서버가 메일을 받을 도메인 | sendmail 다시 시작 |\n| `/etc/mail/sendmail.mc` | 주 설정의 원본 | `m4`로 sendmail.cf를 만들고 다시 시작 |\n\n```\nmakemap hash /etc/mail/access < /etc/mail/access\nmakemap hash /etc/mail/virtusertable < /etc/mail/virtusertable\nm4 /etc/mail/sendmail.mc > /etc/mail/sendmail.cf\nnewaliases\n```\n\n## access 규칙 쓰기\n왼쪽에 `대상`, 오른쪽에 `처리`를 적는다. 대상은 `Connect:`(접속한 호스트), `From:`(보낸 사람), `To:`(받는 사람)로 시작한다.\n\n```\nConnect:192.168.10       RELAY\nFrom:spam@bad.example    REJECT\nFrom:promo.example       DISCARD\nFrom:ad.example          ERROR:\"550 No ads please\"\nTo:old@ihd.example       REJECT\n```\n\n| 처리 | 뜻 |\n|---|---|\n| `RELAY` | 이 서버를 거쳐 다른 곳으로 보내는 것(릴레이)을 허용 |\n| `OK` | 다른 규칙이 거부하더라도 받는다 |\n| `REJECT` | 거부하고 기본 오류 메시지를 보낸다 |\n| `DISCARD` | 받은 것처럼 답하고 **알리지 않은 채 버린다** |\n| `ERROR:\"550 문구\"` | 거부하면서 정한 문구를 보낸다 |\n\n대역은 `192.168.10`처럼 앞부분만 쓴다. 도메인을 쓰면 그 도메인의 모든 주소에 적용된다. `Connect:` 같은 머리말을 뺀 옛 형식도 쓸 수 있다.\n\n## virtusertable 쓰기\n```\ninfo@ihd.example     kim\ninfo@shop.example    lee\nsales@ihd.example    park@other.example\n@ihd.example         webmaster\n```\n도메인이 달라도 아이디가 같은 주소를 **서로 다른 계정**으로 보낼 때 쓴다. `@도메인`만 쓰면 앞에서 맞지 않은 나머지 주소를 모두 받는다. 여기 쓰는 도메인은 `local-host-names`에도 있어야 한다.\n\n## aliases 쓰기\n```\nstaff:   kim,lee\nnews:    :include:/etc/mail/news.list\n```\n- 별칭 뒤에 콜론을 쓰고, 여러 명은 쉼표로 나열한다.\n- 명단이 길면 파일에 한 줄에 한 명씩 적고 `:include:파일`로 읽는다.\n- aliases에는 도메인 없이 아이디만 쓴다.\n\n`sendmail -bv staff`로 누구에게 전달되는지 확인할 수 있다.\n\n## 외부에서 오는 메일 받기\nRocky Linux의 기본 sendmail.mc에는 다음 줄이 있어 자기 자신의 접속만 받는다.\n\n```\nDAEMON_OPTIONS(`Port=smtp,Addr=127.0.0.1, Name=MTA')dnl\n```\n`Addr=0.0.0.0`으로 바꾼 뒤 `m4`로 sendmail.cf를 다시 만들고 sendmail을 다시 시작한다. mc 파일에서 줄 앞의 `dnl`은 주석이다.\n\n> 짝: access·virtusertable은 makemap, aliases는 newaliases, sendmail.mc는 m4.",
   "keyPoints": [
    "access와 virtusertable은 makemap hash 파일 < 파일 로 .db를 만들어야 적용된다.",
    "access의 RELAY는 중계 허용, REJECT는 거부, DISCARD는 알리지 않고 버림이다.",
    "virtusertable은 도메인별로 같은 아이디를 다른 계정에 연결하고, @도메인은 나머지 주소를 모두 받는다.",
    "aliases는 여러 명을 쉼표로 적거나 :include:파일로 읽고, newaliases로 적용한다.",
    "메일을 받을 도메인은 /etc/mail/local-host-names에 적는다.",
    "sendmail.cf는 m4 sendmail.mc > sendmail.cf로 만든다."
   ],
   "sources": [
    {
     "title": "Sendmail cf/README - Anti-Spam Configuration Control",
     "url": "https://www.sendmail.org/~ca/email/doc8.12/cf/m4/anti_spam.html"
    },
    {
     "title": "Sendmail cf/README - Features",
     "url": "https://www.sendmail.org/~ca/email/doc8.12/cf/m4/features.html"
    }
   ]
  },
  {
   "id": "ld2-u01-c04",
   "summary": "/etc/exports에 호스트·대역·전체별로 옵션을 쓰고, vsftpd.conf의 지시자를 조건에 맞게 고르는 연습이다. exports의 공백 하나, vsftpd의 chroot와 userlist 조합이 대표적인 함정이다.",
   "body": "## 틀 1: /etc/exports\n형식은 `디렉터리 대상(옵션) 대상(옵션)`이다.\n\n```\n/data        192.168.10.10(rw,no_root_squash) 192.168.10.0/24(ro)\n/home/share  *.ihd.example(rw,sync)\n/pub         *(ro,all_squash)\n```\n\n| 대상 | 쓰는 법 |\n|---|---|\n| 호스트 하나 | `192.168.10.10`, `pc1.ihd.example` |\n| 대역 | `192.168.10.0/24`, `192.168.10.0/255.255.255.0` |\n| 도메인 전체 | `*.ihd.example` |\n| 모두 | `*` |\n\n| 옵션 | 뜻 |\n|---|---|\n| `ro` / `rw` | 읽기 전용(기본) / 읽기와 쓰기 |\n| `root_squash` | 클라이언트의 root를 익명 사용자로 바꾼다 (**기본**) |\n| `no_root_squash` | 클라이언트의 root를 서버에서도 root로 인정한다 |\n| `all_squash` | **모든** 사용자를 익명 사용자로 바꾼다 |\n| `anonuid=`, `anongid=` | 익명 사용자로 쓸 UID와 GID |\n| `sync` / `async` | 디스크에 쓴 뒤 응답(기본) / 쓰기 전에 응답 |\n\n**대상과 괄호 사이에 공백을 넣지 않는다.** `192.168.10.20 (rw)`처럼 쓰면 192.168.10.20에는 기본값인 ro가, 그 밖의 **모든 호스트**에는 rw가 적용된다.\n\n## 적용과 클라이언트 쪽 명령\n| 명령 | 뜻 |\n|---|---|\n| `exportfs -r` | exports를 다시 읽어 맞춘다. 지운 항목도 반영한다 |\n| `exportfs -v` | 내보내는 목록을 옵션까지 보기 |\n| `showmount -e 192.168.10.5` | 그 서버의 공유 목록 보기 |\n| `mount -t nfs 192.168.10.5:/data /mnt/data` | 마운트 |\n\nfstab에는 `서버:경로`를 첫 칸에 쓴다.\n\n```\n192.168.10.5:/data   /mnt/data   nfs   defaults   0 0\n```\n\n## 틀 2: /etc/vsftpd/vsftpd.conf\n`지시자=값`으로 쓰며 **등호 양쪽에 공백을 넣지 않는다.** 주석(`#`)은 줄을 따로 쓴다.\n\n| 조건 | 지시자 |\n|---|---|\n| 익명 접속을 막는다 | `anonymous_enable=NO` |\n| 시스템 계정으로 접속을 허용한다 | `local_enable=YES` |\n| 올리기, 지우기 등 쓰기를 허용한다 | `write_enable=YES` |\n| 익명 사용자의 올리기를 허용한다 | `anon_upload_enable=YES` |\n| 전체 동시 접속을 100개로 제한한다 | `max_clients=100` |\n| IP 하나의 동시 접속을 5개로 제한한다 | `max_per_ip=5` |\n| 명령 없이 300초가 지나면 끊는다 | `idle_session_timeout=300` |\n| 로컬 사용자의 속도를 초당 바이트로 제한한다 | `local_max_rate=102400` |\n| 접속할 때 보여 줄 문구 | `ftpd_banner=문구` |\n\n## chroot: 홈 디렉터리 밖으로 못 나가게 하기\n| `chroot_local_user` | `chroot_list_enable` | 목록에 적힌 사용자 | 나머지 |\n|---|---|---|---|\n| YES | NO | 가둔다 | 가둔다 |\n| NO | YES | **가둔다** | 가두지 않는다 |\n| YES | YES | **가두지 않는다** | 가둔다 |\n\n목록 파일은 `chroot_list_file`로 정하며 보통 `/etc/vsftpd/chroot_list`이다. 가둔 사용자의 홈에 쓰기 권한이 있으면 접속이 거부되므로 `allow_writeable_chroot=YES`를 더하거나 홈의 쓰기 권한을 뺀다.\n\n## userlist: 접속할 사용자 고르기\n`userlist_enable=YES`이면 `/etc/vsftpd/user_list`를 본다.\n\n| `userlist_deny` | 뜻 |\n|---|---|\n| YES (기본) | 목록에 있는 사용자를 **막는다** |\n| NO | 목록에 있는 사용자**만 허용**한다 |\n\n`/etc/vsftpd/ftpusers`에 있는 사용자는 이 설정과 관계없이 로그인할 수 없다.",
   "keyPoints": [
    "exports는 대상과 괄호를 붙여 쓴다. 띄우면 괄호의 옵션이 모든 호스트에 적용된다.",
    "root_squash가 기본이고, root 권한을 인정하려면 no_root_squash, 모두 익명으로 바꾸려면 all_squash를 쓴다.",
    "exportfs -r은 exports를 다시 적용하고, showmount -e 서버는 공유 목록을 보여 준다.",
    "vsftpd의 전체 접속 수는 max_clients, IP별 접속 수는 max_per_ip로 제한한다.",
    "userlist_enable=YES, userlist_deny=NO이면 user_list에 적힌 사용자만 접속할 수 있다.",
    "chroot_local_user=YES와 chroot_list_enable=YES를 함께 쓰면 목록에 적힌 사용자만 가두지 않는다."
   ],
   "sources": [
    {
     "title": "exports(5) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man5/exports.5.html"
    },
    {
     "title": "exportfs(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/exportfs.8.html"
    },
    {
     "title": "Manpage of VSFTPD.CONF",
     "url": "https://security.appspot.com/vsftpd/vsftpd_conf.html"
    }
   ]
  },
  {
   "id": "ld2-u01-c05",
   "summary": "smb.conf의 공유 항목을 조건대로 쓰고 삼바 명령을 완성하는 연습과, NIS 서버·클라이언트 설정을 순서대로 쓰는 연습이다. valid users와 write list의 차이, NIS 명령의 이름이 주로 비워진다.",
   "body": "## 틀 1: /etc/samba/smb.conf\n```\n[global]\n    workgroup = IHD\n    netbios name = FILESRV\n    server string = File Server\n    hosts allow = 192.168.10. 127.\n    security = user\n\n[proj]\n    comment = Project Files\n    path = /srv/proj\n    valid users = kim, @dev\n    write list = kim\n    writable = no\n    browseable = yes\n    create mask = 0664\n```\n대괄호 안이 공유 이름이다. 클라이언트는 `//서버/proj`로 접속한다.\n\n| 조건 | 항목 |\n|---|---|\n| 공유할 디렉터리 | `path` |\n| 공유에 대한 설명 | `comment` |\n| **접속**할 수 있는 사용자 | `valid users` (그룹은 `@그룹`) |\n| 읽기 전용 공유에서도 **쓸 수 있는** 사용자 | `write list` |\n| 접속한 사용자 모두에게 쓰기 허용 | `writable = yes` (= `read only = no`) |\n| 목록에 보이지 않게 하기 | `browseable = no` |\n| 암호 없이 손님으로 접속 허용 | `public = yes` (= `guest ok = yes`) |\n| 새 파일의 권한 | `create mask` |\n| 접속을 허용할 주소 | `hosts allow` |\n\n위 예에서 dev 그룹의 lee는 접속해서 읽을 수만 있고, write list에 있는 kim은 쓸 수도 있다. 삼바 설정에서 허용해도 리눅스 디렉터리 권한이 없으면 쓰지 못한다.\n\n## 삼바 명령\n| 작업 | 명령 |\n|---|---|\n| 설정 파일 검사 | `testparm` |\n| 삼바 사용자 등록 | `smbpasswd -a kim` (리눅스 계정이 먼저 있어야 한다) |\n| 삼바 사용자 삭제 / 사용 중지 | `smbpasswd -x kim` / `smbpasswd -d kim` |\n| 등록된 사용자 목록 | `pdbedit -L` |\n| 서버의 공유 목록 보기 | `smbclient -L 192.168.10.5 -U kim%암호` |\n| 공유에 접속 | `smbclient //192.168.10.5/proj -U kim` |\n| 마운트 | `mount -t cifs //192.168.10.5/proj /mnt -o username=kim` |\n| 접속 상태 보기 | `smbstatus` |\n\n서비스 이름은 `smb`(파일 공유)와 `nmb`(NetBIOS 이름)이다.\n\n## 틀 2: NIS 서버\nNIS는 계정 정보를 서버 한 곳에서 관리하고 여러 클라이언트가 함께 쓰는 서비스이다. Rocky Linux 9의 저장소에는 NIS 패키지(ypserv, ypbind, yp-tools)가 없지만 출제 범위에는 들어 있으므로 절차를 익혀 둔다. 아래는 8 버전까지의 방식이다.\n\n```\nnisdomainname ihd.nis                              # NIS 도메인 설정\necho \"NISDOMAIN=ihd.nis\" >> /etc/sysconfig/network   # 부팅 때도 적용\nsystemctl start ypserv\n/usr/lib64/yp/ypinit -m                            # 맵(데이터베이스) 만들기\n```\n- `nisdomainname`, `ypdomainname`, `domainname`은 같은 일을 한다. 값을 주지 않으면 지금 도메인을 보여 준다.\n- `ypinit -m`은 **주 서버**에서 맵을 만들고, `ypinit -s 주서버`는 보조 서버를 만든다. 맵은 `/var/yp/도메인이름`에 생긴다.\n- 계정을 더한 뒤에는 `make -C /var/yp`로 맵을 갱신한다.\n\n## 틀 3: NIS 클라이언트\n```\n# /etc/yp.conf\ndomain ihd.nis server nis.ihd.example\n\n# /etc/nsswitch.conf\npasswd:   files nis\ngroup:    files nis\n```\n도메인 이름을 서버와 같게 설정하고 `systemctl start ypbind`로 시작한다. `files nis`는 로컬 파일을 먼저 찾고 없으면 NIS에서 찾는다는 뜻이다.\n\n| 명령 | 뜻 |\n|---|---|\n| `ypwhich` | 연결된 NIS 서버 이름 |\n| `ypcat passwd` | passwd 맵의 내용 |\n| `ypmatch kim passwd` | 맵에서 kim 항목만 |\n| `yppasswd` | NIS 암호 바꾸기 |\n\n| 데몬 | 하는 일 |\n|---|---|\n| `ypserv` | NIS 서버 |\n| `ypbind` | 클라이언트를 서버에 연결 |\n| `yppasswdd` | 클라이언트의 암호 변경을 서버에서 처리 |\n\n> which는 \"어느 서버\", cat은 \"내용 전체\", match는 \"한 줄\"이다.",
   "keyPoints": [
    "valid users는 접속할 수 있는 사용자, write list는 읽기 전용 공유에서도 쓸 수 있는 사용자이다.",
    "writable = yes는 read only = no와, public = yes는 guest ok = yes와 같다.",
    "삼바 사용자는 smbpasswd -a로 등록하고, 설정은 testparm으로 검사한다.",
    "smbclient -L은 공유 목록을 보고, 마운트할 때는 mount -t cifs를 쓴다.",
    "NIS 서버는 도메인 설정, ypserv 시작, ypinit -m 순서로 만든다.",
    "ypwhich는 연결된 서버, ypcat은 맵의 내용을 보여 준다."
   ],
   "sources": [
    {
     "title": "smb.conf - Samba",
     "url": "https://www.samba.org/samba/docs/current/man-html/smb.conf.5.html"
    },
    {
     "title": "smbclient - Samba",
     "url": "https://www.samba.org/samba/docs/current/man-html/smbclient.1.html"
    },
    {
     "title": "The Linux NIS(YP)/NYS/NIS+ HOWTO - Setting up the NIS Server",
     "url": "https://tldp.org/HOWTO/NIS-HOWTO/ypserv.html"
    }
   ]
  },
  {
   "id": "ld2-u01-c06",
   "summary": "dhcpd.conf의 subnet과 host 블록, squid.conf의 acl과 http_access를 조건에 맞게 쓰는 연습이다. DHCP는 줄 끝의 세미콜론, Squid는 규칙을 적는 순서가 채점 포인트이다.",
   "body": "## 틀 1: /etc/dhcp/dhcpd.conf\n```\noption domain-name \"ihd.example\";\noption domain-name-servers 192.168.10.2, 8.8.8.8;\ndefault-lease-time 3600;\nmax-lease-time 7200;\n\nsubnet 192.168.10.0 netmask 255.255.255.0 {\n    range 192.168.10.100 192.168.10.200;\n    option routers 192.168.10.1;\n    option broadcast-address 192.168.10.255;\n}\n\nhost pc01 {\n    hardware ethernet 08:00:27:12:34:56;\n    fixed-address 192.168.10.50;\n}\n```\n\n| 조건 | 쓰는 것 |\n|---|---|\n| 나누어 줄 주소의 범위 | `range 시작 끝;` (쉼표 없이 공백) |\n| 게이트웨이 | `option routers` |\n| DNS 서버 | `option domain-name-servers` (여러 개는 **쉼표**) |\n| 도메인 이름 | `option domain-name` (값을 **큰따옴표**로 묶는다) |\n| 브로드캐스트 주소 | `option broadcast-address` |\n| 기본 임대 시간(초) | `default-lease-time` |\n| 최대 임대 시간(초) | `max-lease-time` |\n| 특정 PC의 MAC 주소 | `hardware ethernet` |\n| 그 PC에 줄 고정 주소 | `fixed-address` |\n\n- 설정 줄은 **세미콜론**으로 끝나고, 블록을 닫는 `}` 뒤에는 붙이지 않는다.\n- 클라이언트에 전달하는 정보에는 `option`을 붙인다. `range`, `default-lease-time`, `fixed-address`에는 붙이지 않는다.\n- `dhcpd -t`로 문법을 검사하고 `systemctl restart dhcpd`로 적용한다. 임대 기록은 `/var/lib/dhcpd/dhcpd.leases`에 쌓인다.\n\n## 틀 2: /etc/squid/squid.conf\n```\nhttp_port 3128\nvisible_hostname proxy.ihd.example\ncache_mem 256 MB\ncache_dir ufs /var/spool/squid 1000 16 256\n\nacl office src 192.168.10.0/24\nacl badsite dstdomain .game.example\nacl Safe_ports port 80 443\n\nhttp_access deny !Safe_ports\nhttp_access deny badsite\nhttp_access allow office\nhttp_access deny all\n```\n\n| 지시자 | 뜻 |\n|---|---|\n| `http_port` | 프록시가 쓸 포트. 기본 3128 |\n| `cache_mem` | 캐시에 쓸 메모리 |\n| `cache_dir ufs 경로 1000 16 256` | 디스크 캐시. 크기 1000**MB**, 1단계 디렉터리 16개, 그 아래마다 2단계 디렉터리 256개 |\n| `maximum_object_size` | 디스크에 저장할 객체의 최대 크기 |\n| `visible_hostname` | 오류 화면 등에 보일 서버 이름 |\n\n`acl 이름 유형 값`으로 대상에 이름을 붙이고, `http_access allow` 또는 `deny`로 처리한다.\n\n| acl 유형 | 대상 |\n|---|---|\n| `src` / `dst` | 출발지(클라이언트) IP / 목적지 IP |\n| `dstdomain` | 목적지 도메인. `.game.example`처럼 점으로 시작하면 하위 도메인까지 |\n| `port` | 목적지 포트 |\n| `time` | 요일과 시각. 예: `MTWHF 09:00-18:00` |\n| `url_regex` | URL에 대한 정규식 |\n\n## http_access의 순서\n- **위에서부터** 차례로 보고 **처음 맞는 줄**에서 결정한다. 그래서 막을 것을 먼저, 허용을 그다음에, `deny all`을 마지막에 쓴다.\n- 한 줄에 acl을 여러 개 쓰면 **모두 맞아야** 한다(AND). `http_access allow office worktime`은 사무실에서 근무 시간에 접속한 경우만 허용한다.\n- acl 이름 앞의 `!`는 반대를 뜻한다.\n\n처음 쓰기 전에 `squid -z`로 캐시 디렉터리를 만들고, `squid -k parse`로 문법을 검사한다. 고친 설정은 `squid -k reconfigure`로 적용한다.",
   "keyPoints": [
    "DHCP 범위는 range 시작 끝; 으로 쓰고, 게이트웨이는 option routers, DNS는 option domain-name-servers이다.",
    "고정 주소는 host 블록에 hardware ethernet과 fixed-address로 적는다.",
    "dhcpd.conf의 설정 줄은 세미콜론으로 끝내고, domain-name의 값은 큰따옴표로 묶는다.",
    "squid의 acl은 이름·유형·값 순서이며 src는 출발지 IP, dstdomain은 목적지 도메인이다.",
    "http_access는 위에서부터 처음 맞는 줄이 적용되고, 한 줄의 acl 여러 개는 AND이다.",
    "cache_dir ufs 경로 뒤의 숫자는 크기(MB), 1단계 디렉터리 수, 2단계 디렉터리 수이다."
   ],
   "sources": [
    {
     "title": "ISC DHCP 4.4 Manual Pages - dhcpd.conf",
     "url": "https://kb.isc.org/docs/isc-dhcp-44-manual-pages-dhcpdconf"
    },
    {
     "title": "squid: http_access configuration directive",
     "url": "http://www.squid-cache.org/Doc/config/http_access/"
    },
    {
     "title": "squid: acl configuration directive",
     "url": "http://www.squid-cache.org/Doc/config/acl/"
    }
   ]
  },
  {
   "id": "ld2-u01-c07",
   "summary": "조건문을 iptables 규칙과 firewall-cmd 명령으로 바꾸는 연습이다. 체인과 옵션의 짝, NAT에서 DNAT은 PREROUTING·SNAT은 POSTROUTING이라는 점, 영구 설정 뒤의 reload가 핵심이다.",
   "body": "## 조건문을 iptables 규칙으로\n`iptables [-t 테이블] -A 체인 조건 -j 처리` 순서로 옮긴다.\n\n| 조건문의 말 | 옵션 |\n|---|---|\n| 들어오는 / 나가는 / 거쳐 가는 패킷 | `INPUT` / `OUTPUT` / `FORWARD` |\n| 출발지 / 목적지 주소 | `-s` / `-d` |\n| 프로토콜 | `-p tcp`, `-p udp`, `-p icmp` |\n| 목적지 / 출발지 포트 | `--dport 22` / `--sport 22` (**-p가 먼저** 있어야 한다) |\n| 연속한 포트 / 떨어진 포트 여러 개 | `--dport 8000:8100` / `-m multiport --dports 80,443` |\n| 들어온 / 나갈 인터페이스 | `-i eth0` / `-o eth0` |\n| 이미 맺어진 연결 | `-m state --state ESTABLISHED,RELATED` |\n| ~이 아닌 | 조건 앞에 `!` |\n\n| 처리 | 뜻 |\n|---|---|\n| `ACCEPT` | 허용 |\n| `DROP` | 응답 없이 버린다 |\n| `REJECT` | 거부 메시지를 보내고 막는다 |\n\n## 관리 옵션\n| 옵션 | 뜻 |\n|---|---|\n| `-L` | 목록 보기. `-n`은 숫자로, `--line-numbers`는 번호와 함께 |\n| `-F` | 규칙 모두 지우기(비우기) |\n| `-P INPUT DROP` | 기본 정책 정하기 |\n| `-A` / `-I` | 맨 **뒤**에 추가 / 맨 **앞**(또는 지정한 번호)에 넣기 |\n| `-D INPUT 3` | 3번 규칙 지우기 |\n\n## 예: 웹 서버의 INPUT 규칙\n```\niptables -F\niptables -A INPUT -i lo -j ACCEPT\niptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT\niptables -A INPUT -s 192.168.10.0/24 -p tcp --dport 22 -j ACCEPT\niptables -A INPUT -p tcp -m multiport --dports 80,443 -j ACCEPT\niptables -A INPUT -p icmp --icmp-type echo-request -j DROP\niptables -P INPUT DROP\n```\n규칙은 위에서부터 보고 **처음 맞는 규칙**으로 처리한다. 앞에 넓은 허용 규칙이 있으면 뒤에 `-A`로 더한 차단 규칙은 효과가 없으므로 `-I`로 앞에 넣는다.\n\n## NAT\n| 목적 | 체인 | 처리 |\n|---|---|---|\n| 외부에서 온 요청을 내부 서버로 보내기 | `PREROUTING` | `DNAT --to-destination 주소:포트` |\n| 내부 주소를 고정 공인 주소로 바꿔 나가기 | `POSTROUTING` | `SNAT --to-source 주소` |\n| 공인 주소가 바뀌는 환경에서 나가기 | `POSTROUTING` | `MASQUERADE` |\n\n```\niptables -t nat -A PREROUTING -p tcp -d 203.0.113.10 --dport 80 \\\n  -j DNAT --to-destination 192.168.10.5:8080\niptables -t nat -A POSTROUTING -s 192.168.10.0/24 -o eth0 \\\n  -j SNAT --to-source 203.0.113.10\n```\n다른 호스트로 패킷을 넘기려면 `net.ipv4.ip_forward`가 1이어야 한다.\n\n## 저장\n`iptables`로 넣은 규칙은 재부팅하면 사라진다. `iptables-save > /etc/sysconfig/iptables`로 저장하고, `iptables-restore < 파일`로 불러온다. Rocky Linux 9에서 이 파일을 부팅 때 읽으려면 iptables-nft-services 패키지의 iptables 서비스를 쓰고, firewalld와 함께 켜지 않는다.\n\n## firewall-cmd\n```\nfirewall-cmd --permanent --zone=public --add-service=http\nfirewall-cmd --permanent --zone=public --add-port=8080/tcp\nfirewall-cmd --reload\nfirewall-cmd --zone=public --list-all\n```\n- `--permanent`는 설정 파일에만 저장하므로 **`--reload`를 해야** 지금 적용된다. `--permanent` 없이 쓰면 바로 적용되지만 reload나 재부팅 뒤에 사라진다.\n- 포트는 `8080/tcp`처럼 **번호/프로토콜**로 쓴다.\n- 지울 때는 `--remove-service=http`, `--remove-port=8080/tcp`를 쓴다.\n- `--zone`을 빼면 기본 영역에 적용된다. 기본 영역은 `--get-default-zone`으로 본다.\n\n> 들어와서 바꾸면 PREROUTING과 DNAT, 나가면서 바꾸면 POSTROUTING과 SNAT이다.",
   "keyPoints": [
    "-P는 기본 정책, -F는 규칙 비우기, -A는 맨 뒤 추가, -I는 맨 앞 삽입이다.",
    "--dport는 -p tcp나 -p udp 뒤에만 쓸 수 있고, 떨어진 포트 여러 개는 -m multiport --dports로 쓴다.",
    "DROP은 응답 없이 버리고 REJECT는 거부 메시지를 보낸다.",
    "외부 요청을 내부 서버로 보낼 때는 nat 테이블의 PREROUTING에서 DNAT --to-destination을 쓴다.",
    "내부에서 나갈 때는 POSTROUTING에서 SNAT --to-source나 MASQUERADE를 쓴다.",
    "firewall-cmd --permanent로 저장한 설정은 --reload를 해야 적용되고, 포트는 8080/tcp 형식으로 쓴다."
   ],
   "sources": [
    {
     "title": "iptables(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/iptables.8.html"
    },
    {
     "title": "iptables-extensions(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/iptables-extensions.8.html"
    },
    {
     "title": "firewall-cmd - firewalld",
     "url": "https://firewalld.org/documentation/man-pages/firewall-cmd.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "ld1-u01-c04-q1",
   "conceptId": "ld1-u01-c04",
   "type": "short",
   "stem": "2GB 크기의 스왑 파일 /swapfile을 만들어 켜려고 한다. 빈칸 ①~④를 채우시오.",
   "code": "dd if=( ① ) of=/swapfile bs=1M count=( ② )\nchmod 600 /swapfile\n( ③ ) /swapfile        # 스왑 영역으로 만들기\n( ④ ) /swapfile        # 스왑 켜기",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "/dev/zero"
    ],
    [
     "2048",
     "2k"
    ],
    [
     "mkswap",
     "/sbin/mkswap",
     "/usr/sbin/mkswap"
    ],
    [
     "swapon",
     "/sbin/swapon",
     "/usr/sbin/swapon"
    ]
   ],
   "explanation": "`dd`는 `/dev/zero`에서 0을 읽어 bs×count 크기의 파일을 만든다. 1M×2048은 2GB이다. `mkswap`은 그 파일을 스왑 영역으로 만들고, `swapon`은 시스템이 실제로 쓰도록 켠다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c04-q2",
   "conceptId": "ld1-u01-c04",
   "type": "short",
   "stem": "파티션 4개로 RAID 5 배열 /dev/md1을 만들고, 예비(스페어) 디스크 1개를 함께 등록한 뒤 상세 정보를 확인하려고 한다. 빈칸 ①~④에 알맞은 옵션을 쓰시오. (옵션은 앞의 빼기 기호까지 쓸 것)",
   "code": "mdadm ( ① ) /dev/md1 ( ② ) 5 ( ③ ) 4 -x 1 /dev/sd[b-f]1\nmdadm ( ④ ) /dev/md1        # 상세 정보 확인",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "-C",
     "--create"
    ],
    [
     "-l",
     "--level"
    ],
    [
     "-n",
     "--raid-devices",
     "--raid-disks"
    ],
    [
     "-D",
     "--detail"
    ]
   ],
   "explanation": "`-C`는 생성, `-l`은 레벨, `-n`은 배열을 이루는 디스크 수이다. 예비 디스크는 `-n`에 넣어 세지 않고 `-x`로 따로 적으므로 장치는 모두 5개가 된다. 긴 옵션은 `--level 5`나 `--level=5`로 쓰며 `=` 뒤를 띄우면 오류가 난다. `-D`는 만든 배열의 상태와 구성 디스크를 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c04-q3",
   "conceptId": "ld1-u01-c04",
   "type": "short",
   "stem": "PE 크기가 8MB인 볼륨 그룹 vgdata를 만들고, PE 개수를 지정하는 방식으로 2GB짜리 논리 볼륨 lvlog를 만들려고 한다. 빈칸 ①~③을 채우시오. ③에는 아래 결과를 출력하는 명령의 이름을 쓴다. (옵션은 앞의 빼기 기호까지 쓸 것)",
   "code": "vgcreate ( ① ) 8M vgdata /dev/sdb1\nlvcreate -l ( ② ) -n lvlog vgdata\n\n# ( ③ )\n  ACTIVE            '/dev/vgdata/lvlog' [2.00 GiB] inherit",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "-s",
     "--physicalextentsize"
    ],
    [
     "256"
    ],
    [
     "lvscan",
     "/sbin/lvscan",
     "/usr/sbin/lvscan"
    ]
   ],
   "explanation": "`vgcreate -s`로 PE 크기를 정한다. 2GB는 2048MB이므로 2048÷8 = 256개이고, PE 개수는 소문자 `-l`에 적는다. `ACTIVE`, 경로, 크기를 한 줄로 보여 주는 명령은 `lvscan`이며 `lvdisplay`는 여러 줄로 자세히 보여 준다.",
   "difficulty": 3
  },
  {
   "id": "ld1-u01-c04-q4",
   "conceptId": "ld1-u01-c04",
   "type": "short",
   "stem": "볼륨 그룹 vgdata에 /dev/sdd1을 더하고, 10GB인 논리 볼륨 lvweb을 15GB로 늘리려고 한다. lvweb은 XFS이며 /web에 마운트되어 있다. 빈칸 ①~③을 채우시오.",
   "code": "pvcreate /dev/sdd1\n( ① ) vgdata /dev/sdd1\nlvextend -L ( ② ) /dev/vgdata/lvweb\n( ③ ) /web",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "vgextend",
     "/sbin/vgextend",
     "/usr/sbin/vgextend"
    ],
    [
     "+5G",
     "+5GB",
     "+5GiB",
     "+5120M",
     "15G",
     "15GB",
     "15GiB",
     "15360M"
    ],
    [
     "xfs_growfs",
     "/sbin/xfs_growfs",
     "/usr/sbin/xfs_growfs",
     "xfs_growfs -d"
    ]
   ],
   "explanation": "새 물리 볼륨은 `vgextend`로 볼륨 그룹에 넣는다. `-L +5G`는 지금 크기에 5GB를 더하고, `-L 15G`는 전체를 15GB로 맞추므로 결과가 같다. XFS는 `xfs_growfs`에 마운트 지점을 주어 늘린다. `resize2fs`는 ext 계열용이다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c04-q5",
   "conceptId": "ld1-u01-c04",
   "type": "mc",
   "stem": "ext4로 만든 /dev/vgdata/lvhome을 `lvextend -L +5G /dev/vgdata/lvhome`으로 늘렸는데 `df -h`의 크기는 그대로이다. 이어서 실행할 명령으로 알맞은 것은?",
   "choices": [
    "`xfs_growfs /home`",
    "`mkfs.ext4 /dev/vgdata/lvhome`",
    "`resize2fs /dev/vgdata/lvhome`",
    "`vgextend vgdata /dev/vgdata/lvhome`"
   ],
   "answer": 2,
   "explanation": "`lvextend`는 논리 볼륨만 늘리므로 그 안의 파일 시스템도 늘려야 한다. ext4는 `resize2fs`에 장치 이름을 준다. `xfs_growfs`는 XFS용이고, `mkfs.ext4`는 다시 포맷해 데이터를 지운다.",
   "difficulty": 1
  },
  {
   "id": "ld1-u01-c04-q6",
   "conceptId": "ld1-u01-c04",
   "type": "mc",
   "stem": "`blkid` 결과가 다음과 같다. 이 파티션을 부팅할 때마다 /data에 마운트하도록 /etc/fstab에 적을 줄로 알맞은 것은?",
   "code": "/dev/sdb1: UUID=\"7c1e-example\" TYPE=\"xfs\"",
   "choices": [
    "`UUID=7c1e-example /data xfs defaults 0 0`",
    "`/data UUID=7c1e-example xfs defaults 0 0`",
    "`UUID=7c1e-example /data ext4 defaults 0 0`",
    "`blkid=7c1e-example /data xfs defaults 0 0`"
   ],
   "answer": 0,
   "explanation": "fstab은 장치, 마운트 지점, 파일 시스템 형식, 옵션, dump, fsck 순서로 적는다. 장치 자리에 `UUID=값`을 쓸 수 있고, 형식은 blkid의 TYPE인 xfs를 쓴다.",
   "difficulty": 1
  },
  {
   "id": "ld1-u01-c05-q1",
   "conceptId": "ld1-u01-c05",
   "type": "short",
   "stem": "조건에 맞게 /etc/rsyslog.conf 규칙의 빈칸을 채우시오. ①과 ②에는 선택자 전체를, ③에는 `:omusrmsg:` 형식의 동작을 쓴다.",
   "code": "# 메일의 err 수준만 기록\n( ① )   /var/log/mail.err\n# 모든 기능의 warning 이상을 기록하되 authpriv는 제외\n( ② )   /var/log/warn\n# cron의 crit 이상을 root와 kim의 화면에 출력\ncron.crit   ( ③ )",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "mail.=err",
     "mail.=error",
     "mail.err;mail.!crit"
    ],
    [
     "*.warning;authpriv.none",
     "*.warn;authpriv.none",
     "*.warning;authpriv.!warning",
     "*.warn;authpriv.!warn",
     "*.warning;authpriv.!debug",
     "*.warn;authpriv.!debug"
    ],
    [
     ":omusrmsg:root,kim",
     ":omusrmsg:kim,root"
    ]
   ],
   "explanation": "`=`를 붙이면 그 수준 하나만 고르므로 err만은 `mail.=err`이다. 제외는 `authpriv.none`으로 쓰고 세미콜론으로 잇는다. 로그인한 사용자 화면에 보낼 때는 `:omusrmsg:` 뒤에 사용자를 쉼표로 나열한다.",
   "difficulty": 3
  },
  {
   "id": "ld1-u01-c05-q2",
   "conceptId": "ld1-u01-c05",
   "type": "short",
   "stem": "로그를 원격 서버 192.0.2.50으로 보내는 rsyslog 규칙이다. 빈칸 ①, ②에 들어갈 기호를 쓰시오.",
   "code": "*.crit   ( ① )192.0.2.50          # UDP로 전송\n*.err    ( ② )192.0.2.50:10514    # TCP로 전송",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "@"
    ],
    [
     "@@"
    ]
   ],
   "explanation": "`@`가 하나면 UDP, 두 개면 TCP로 보낸다. 포트를 적지 않으면 514번을 쓰고, 바꾸려면 주소 뒤에 `:포트`를 붙인다.",
   "difficulty": 1
  },
  {
   "id": "ld1-u01-c05-q3",
   "conceptId": "ld1-u01-c05",
   "type": "short",
   "stem": "로그인 기록을 조회하려고 한다. ①에는 명령을, ②와 ③에는 옵션을 쓰시오. (옵션은 앞의 빼기 기호까지 쓸 것)",
   "code": "( ① ) -n 5                            # 실패한 로그인 최근 5줄\nlast ( ② ) /var/log/wtmp-20270101     # 보관된 파일에서 읽기\nlastlog ( ③ ) 7                       # 최근 7일 안에 로그인한 계정",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "lastb",
     "/usr/bin/lastb",
     "last -f /var/log/btmp"
    ],
    [
     "-f",
     "--file"
    ],
    [
     "-t",
     "--time"
    ]
   ],
   "explanation": "실패한 로그인은 `/var/log/btmp`에 쌓이며 `lastb`로 본다. `last -f`는 기본 파일인 wtmp 대신 다른 파일을 읽는다. `lastlog -t 7`은 최근 7일 안에 로그인한 계정을, `-b 7`은 7일보다 전에 로그인한 계정을 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c05-q4",
   "conceptId": "ld1-u01-c05",
   "type": "short",
   "stem": "/var/log/myapp.log를 매주 교체하고, 지난 파일 12개를 압축해 보관하며, 비어 있으면 교체하지 않으려고 한다. 빈칸 ①~④를 채우시오.",
   "code": "/var/log/myapp.log {\n    # 매주 교체\n    ( ① )\n    # 지난 파일 12개 보관 (값까지 쓴다)\n    ( ② )\n    # 압축\n    ( ③ )\n    missingok\n    # 비어 있으면 교체하지 않음\n    ( ④ )\n}",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "weekly"
    ],
    [
     "rotate 12"
    ],
    [
     "compress"
    ],
    [
     "notifempty"
    ]
   ],
   "explanation": "주기는 `weekly`, 보관 개수는 `rotate 12`, 압축은 `compress`이다. `notifempty`는 빈 파일을 교체하지 않게 하고, `missingok`는 파일이 없어도 오류로 보지 않게 하는 별개의 지시자이다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c05-q5",
   "conceptId": "ld1-u01-c05",
   "type": "mc",
   "stem": "sshd 유닛이 오늘 남긴 기록 가운데 err 수준과 그보다 심각한 것만 보려고 한다. 알맞은 명령은?",
   "choices": [
    "`journalctl -p sshd -u err --since today`",
    "`journalctl -k sshd -n err --since today`",
    "`journalctl -u sshd -n err --until today`",
    "`journalctl -u sshd -p err --since today`"
   ],
   "answer": 3,
   "explanation": "`-u`는 유닛, `-p`는 수준, `--since`는 시작 시각이다. `-p err`은 err뿐 아니라 crit, alert, emerg도 함께 보여 준다. `-n`은 줄 수, `-k`는 커널 메시지를 뜻한다.",
   "difficulty": 1
  },
  {
   "id": "ld1-u01-c05-q6",
   "conceptId": "ld1-u01-c05",
   "type": "mc",
   "stem": "rsyslog에 다음 규칙이 있다. /var/log/mail.low에 기록되는 메시지는?",
   "code": "mail.*;mail.!err     /var/log/mail.low",
   "choices": [
    "mail 기능의 crit 메시지",
    "mail 기능의 notice 메시지",
    "mail 기능의 err 메시지",
    "cron 기능의 notice 메시지"
   ],
   "answer": 1,
   "explanation": "`mail.*`로 메일 전체를 고른 뒤 `mail.!err`로 **err 이상**을 뺀다. 그래서 debug, info, notice, warning만 남는다. err 하나만 빼려면 `mail.!=err`로 써야 한다.",
   "difficulty": 3
  },
  {
   "id": "ld1-u01-c06-q1",
   "conceptId": "ld1-u01-c06",
   "type": "short",
   "stem": "로컬의 /web 아래 내용을 192.168.10.20의 /backup/web과 똑같이 맞추려고 한다. 권한과 소유자 등을 유지하는 보관 모드를 쓰고, 원본에서 지운 파일은 백업에서도 지운다. 빈칸 ①(한 글자)과 ②(옵션)를 채우시오. (②는 앞의 빼기 기호까지 쓸 것)",
   "code": "rsync -( ① )vz ( ② ) /web/ 192.168.10.20:/backup/web/",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "a",
     "-a"
    ],
    [
     "--delete",
     "--del",
     "--delete-during",
     "--delete-before",
     "--delete-after",
     "--delete-delay"
    ]
   ],
   "explanation": "`-a`는 `-rlptgoD`를 묶은 보관 모드이다. `--delete`를 주어야 원본에 없는 파일이 대상에서 지워진다. 원본을 `/web/`처럼 `/`로 끝내면 디렉터리 안의 내용만 복사한다.",
   "difficulty": 1
  },
  {
   "id": "ld1-u01-c06-q2",
   "conceptId": "ld1-u01-c06",
   "type": "short",
   "stem": "XFS인 /home을 레벨 0으로 백업해 둔 뒤, 그 뒤에 바뀐 파일만 레벨 1로 백업하고, 나중에 레벨 0 파일로 복구하려고 한다. 빈칸 ①~③을 채우시오.",
   "code": "( ① ) -l ( ② ) -f /backup/home.1 /home     # 증분 백업\n( ③ ) -f /backup/home.0 /home              # 복구",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "xfsdump",
     "/usr/sbin/xfsdump",
     "/sbin/xfsdump"
    ],
    [
     "1"
    ],
    [
     "xfsrestore",
     "/usr/sbin/xfsrestore",
     "/sbin/xfsrestore"
    ]
   ],
   "explanation": "`xfsdump -l`에 1 이상을 주면 더 낮은 레벨의 가장 최근 백업 뒤에 바뀐 파일만 받는다. `-f`는 백업을 저장할 파일이다. 복구는 `xfsrestore -f 백업파일 대상디렉터리`로 한다. `dump`와 `restore`는 ext 계열용이다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c06-q3",
   "conceptId": "ld1-u01-c06",
   "type": "short",
   "stem": "XFS인 /home에서 kim의 용량 한도를 소프트 500MB, 하드 600MB로 정하고, 모든 사용자의 사용량과 한도를 확인하려고 한다. 빈칸 ①~③에 알맞은 말을 쓰시오.",
   "code": "xfs_quota -x -c '( ① ) bsoft=500m ( ② )=600m kim' /home\nxfs_quota -x -c '( ③ )' /home",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "limit",
     "limit -u"
    ],
    [
     "bhard"
    ],
    [
     "report",
     "report -u",
     "report -h",
     "report -uh",
     "report -b",
     "report -ubh",
     "report -hu",
     "report -bh",
     "report -hb",
     "report -bu",
     "report -ub",
     "report -bhu",
     "report -buh",
     "report -hbu",
     "report -hub",
     "report -uhb"
    ]
   ],
   "explanation": "`xfs_quota -x -c`의 `limit`는 한도를 정하고 `report`는 사용량과 한도를 표로 보여 준다. 용량은 `bsoft`와 `bhard`, 파일 수는 `isoft`와 `ihard`로 적는다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c06-q4",
   "conceptId": "ld1-u01-c06",
   "type": "short",
   "stem": "시스템 전체에서 열 수 있는 파일 수를 정하는 커널 매개변수 fs.file-max를 다루려고 한다. ①에는 파일의 전체 경로를, ②와 ③에는 옵션을 쓰시오. (옵션은 앞의 빼기 기호까지 쓸 것)",
   "code": "cat ( ① )                            # 현재 값 확인\nsysctl ( ② ) fs.file-max=2000000     # 값을 바로 변경\nsysctl ( ③ )                         # /etc/sysctl.conf 파일만 읽어 적용",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "/proc/sys/fs/file-max"
    ],
    [
     "-w",
     "--write"
    ],
    [
     "-p",
     "--load",
     "-p /etc/sysctl.conf",
     "-f",
     "--load=/etc/sysctl.conf"
    ]
   ],
   "explanation": "매개변수 이름의 점을 `/`로 바꾸고 앞에 `/proc/sys/`를 붙이면 경로가 된다. `sysctl -w`는 값을 바로 바꾸지만 재부팅하면 사라진다. 파일에 적어 둔 값은 `sysctl -p`로 적용한다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c06-q5",
   "conceptId": "ld1-u01-c06",
   "type": "mc",
   "stem": "ext4인 /home에서 kim의 용량을 소프트 200MB, 하드 300MB로, 파일 수를 소프트 1000개, 하드 1500개로 제한하는 명령은?",
   "choices": [
    "`setquota -u kim 307200 204800 1500 1000 /home`",
    "`setquota -u kim 1000 1500 204800 307200 /home`",
    "`setquota -u kim 204800 307200 1000 1500 /home`",
    "`setquota -u kim 200 300 1000 1500 /home`"
   ],
   "answer": 2,
   "explanation": "값은 용량 소프트, 용량 하드, 파일 수 소프트, 파일 수 하드 순서이다. 용량은 1KB 블록으로 세므로 200MB는 204800, 300MB는 307200이다. 200과 300을 그대로 쓰면 200KB와 300KB가 된다.",
   "difficulty": 2
  },
  {
   "id": "ld1-u01-c06-q6",
   "conceptId": "ld1-u01-c06",
   "type": "mc",
   "stem": "공유 메모리 세그먼트 목록을 확인한 뒤 ID가 3인 세그먼트를 지우려고 한다. 차례로 쓸 명령으로 알맞은 것은?",
   "choices": [
    "`ipcs -m`, `ipcrm -m 3`",
    "`ipcs -s`, `ipcrm -s 3`",
    "`ipcs -q`, `ipcrm -q 3`",
    "`ipcs -l`, `ipcs -m 3`"
   ],
   "answer": 0,
   "explanation": "`-m`은 공유 메모리, `-s`는 세마포어, `-q`는 메시지 큐이다. `ipcs`는 보기만 하고 지우는 명령은 `ipcrm`이다. `ipcs -l`은 커널이 정한 한도를 보여 준다.",
   "difficulty": 1
  },
  {
   "id": "ld2-u01-c01-q1",
   "conceptId": "ld2-u01-c01",
   "type": "short",
   "stem": "소스로 설치한 아파치의 httpd.conf이다. 주석의 뜻에 맞게 빈칸 ①~④에 지시자를 쓰시오.",
   "code": "# 요청을 받을 포트\n( ① ) 80\n# 웹 문서 디렉터리\n( ② ) \"/usr/local/apache/htdocs\"\n# 디렉터리로 접속했을 때 먼저 보여 줄 파일\n( ③ ) index.html index.php\n# 가상 호스트 설정 파일 읽기\n( ④ ) conf/extra/httpd-vhosts.conf",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "Listen"
    ],
    [
     "DocumentRoot"
    ],
    [
     "DirectoryIndex"
    ],
    [
     "Include",
     "IncludeOptional"
    ]
   ],
   "explanation": "`Listen`은 받을 포트, `DocumentRoot`는 문서 위치, `DirectoryIndex`는 디렉터리로 접속했을 때 보여 줄 파일이다. 가상 호스트를 적은 별도 파일은 `Include`로 읽어야 적용된다.",
   "difficulty": 1
  },
  {
   "id": "ld2-u01-c01-q2",
   "conceptId": "ld2-u01-c01",
   "type": "short",
   "stem": "/srv/www/staff에 접속할 때 아이디와 암호를 묻게 하려고 한다. httpd.conf에서는 인증 관련 지시자만 .htaccess에서 쓰도록 허용하고, `htpasswd`로 만든 암호 파일에 있는 사용자면 누구나 들어오게 한다. 빈칸 ①~④를 채우시오.",
   "code": "# httpd.conf\n<Directory \"/srv/www/staff\">\n    AllowOverride ( ① )\n</Directory>\n\n# /srv/www/staff/.htaccess\nAuthType ( ② )\nAuthName \"Staff Only\"\n( ③ ) \"/usr/local/apache/conf/.htpasswd\"\nRequire ( ④ )",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "AuthConfig"
    ],
    [
     "Basic"
    ],
    [
     "AuthUserFile"
    ],
    [
     "valid-user"
    ]
   ],
   "explanation": "`AllowOverride AuthConfig`는 인증 지시자만 `.htaccess`에서 쓰게 한다. `AuthUserFile`은 `htpasswd`로 만든 파일을 가리키고, `Require valid-user`는 그 파일의 모든 사용자를 허용한다. 특정 사용자만 허용하려면 `Require user 이름`을 쓴다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c01-q3",
   "conceptId": "ld2-u01-c01",
   "type": "short",
   "stem": "대표 이름이 blog.example.com이고 b.example.com으로 들어온 요청도 함께 받는 가상 호스트를 만들려고 한다. 빈칸 ①~④를 채우시오.",
   "code": "<( ① ) *:80>\n    ( ② ) blog.example.com\n    ( ③ ) b.example.com\n    ( ④ ) \"/srv/blog\"\n</( ① )>",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "VirtualHost",
     "<VirtualHost"
    ],
    [
     "ServerName"
    ],
    [
     "ServerAlias"
    ],
    [
     "DocumentRoot"
    ]
   ],
   "explanation": "가상 호스트는 `<VirtualHost *:80>`으로 열고 `</VirtualHost>`로 닫는다. 대표 이름은 `ServerName`, 함께 받을 이름은 `ServerAlias`, 문서 위치는 `DocumentRoot`에 적는다.",
   "difficulty": 1
  },
  {
   "id": "ld2-u01-c01-q4",
   "conceptId": "ld2-u01-c01",
   "type": "short",
   "stem": "빈칸 ①~③에 알맞은 옵션을 쓰시오. (옵션은 앞의 빼기 기호까지 쓸 것)",
   "code": "htpasswd ( ① ) /etc/httpd/conf/.htpasswd kim    # 파일을 새로 만들며 kim 등록\nhttpd ( ② )                                     # 설정 파일의 문법 검사\nhttpd ( ③ )                                     # 가상 호스트 구성 확인",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "-c",
     "-cB",
     "-Bc",
     "-cm",
     "-mc"
    ],
    [
     "-t"
    ],
    [
     "-S",
     "-t -D DUMP_VHOSTS",
     "-D DUMP_VHOSTS"
    ]
   ],
   "explanation": "`htpasswd -c`는 암호 파일을 새로 만든다. `httpd -t`는 문법을 검사해 `Syntax OK`를 출력하고, 대문자 `-S`는 가상 호스트 구성을 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c01-q5",
   "conceptId": "ld2-u01-c01",
   "type": "mc",
   "stem": "kim이 등록된 암호 파일 /etc/httpd/conf/.htpasswd에 lee를 더하려고 한다. kim의 정보는 그대로 두어야 한다. 알맞은 명령은?",
   "choices": [
    "`htpasswd -c /etc/httpd/conf/.htpasswd lee`",
    "`htpasswd /etc/httpd/conf/.htpasswd lee`",
    "`htpasswd -D /etc/httpd/conf/.htpasswd lee`",
    "`htpasswd -v /etc/httpd/conf/.htpasswd lee`"
   ],
   "answer": 1,
   "explanation": "이미 있는 파일에 사용자를 더할 때는 `-c`를 쓰지 않는다. `-c`를 쓰면 파일을 새로 만들어 kim이 사라진다. `-D`는 사용자 삭제, `-v`는 암호 확인이다.",
   "difficulty": 1
  },
  {
   "id": "ld2-u01-c01-q6",
   "conceptId": "ld2-u01-c01",
   "type": "mc",
   "stem": "가상 호스트가 다음 순서로 적혀 있다. 이 서버의 IP 주소로 연결된 `http://shop.example.com/` 요청에 응답하는 디렉터리는?",
   "code": "<VirtualHost *:80>\n    ServerName www.example.com\n    DocumentRoot \"/srv/www\"\n</VirtualHost>\n<VirtualHost *:80>\n    ServerName blog.example.com\n    DocumentRoot \"/srv/blog\"\n</VirtualHost>",
   "choices": [
    "/srv/blog",
    "/var/www/html",
    "어느 것도 아니며 연결이 거부된다",
    "/srv/www"
   ],
   "answer": 3,
   "explanation": "요청한 이름과 맞는 `ServerName`이나 `ServerAlias`가 없으면 그 주소와 포트에서 가장 먼저 적힌 가상 호스트가 응답한다. 여기서는 www.example.com 항목이 먼저이므로 /srv/www이다.",
   "difficulty": 3
  },
  {
   "id": "ld2-u01-c02-q1",
   "conceptId": "ld2-u01-c02",
   "type": "short",
   "stem": "/etc/named.conf의 options를 완성하려고 한다. 주석의 조건에 맞게 빈칸 ①~④를 채우시오.",
   "code": "options {\n    ( ① ) port 53 { any; };             # 서버의 모든 주소에서 질의를 받는다\n    ( ② ) \"/var/named\";                 # 존 파일을 두는 디렉터리\n    ( ③ ) { 172.16.5.0/24; };           # 질의를 허용할 대역\n    ( ④ ) { 172.16.5.1; };              # 질의를 넘겨줄 다른 DNS 서버\n};",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "listen-on"
    ],
    [
     "directory"
    ],
    [
     "allow-query"
    ],
    [
     "forwarders"
    ]
   ],
   "explanation": "`listen-on port 53`은 서버의 어느 주소로 질의를 받을지, `allow-query`는 어느 클라이언트의 질의에 답할지를 정한다. `forwarders`는 직접 찾지 않고 물어볼 상위 DNS 서버이다. 비슷한 이름의 `forward only;`는 forwarders에만 묻게 하는 별도 항목이다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c02-q2",
   "conceptId": "ld2-u01-c02",
   "type": "short",
   "stem": "이 서버는 shop.example 도메인의 주 서버이고, 172.16.5.0/24의 역방향 존도 맡는다. 빈칸 ①~③을 채우시오.",
   "code": "zone \".\" IN           { type ( ① ); file \"named.ca\"; };\nzone \"shop.example\" IN { type ( ② ); file \"shop.zone\"; };\nzone \"( ③ )\" IN        { type ( ② ); file \"shop.rev\"; };",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "hint"
    ],
    [
     "master",
     "primary"
    ],
    [
     "5.16.172.in-addr.arpa"
    ]
   ],
   "explanation": "루트 존은 `type hint`로 루트 서버 목록 파일을 가리킨다. 주 서버는 `master`이며 BIND 9에서는 `primary`로도 쓴다. 역방향 존 이름은 네트워크 부분 172.16.5를 거꾸로 쓴 뒤 `.in-addr.arpa`를 붙인다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c02-q3",
   "conceptId": "ld2-u01-c02",
   "type": "short",
   "stem": "shop.example의 정방향 존 파일이다. 빈칸 ①~④에 알맞은 레코드 종류를 쓰시오.",
   "code": "$TTL 1D\n@    IN ( ① ) ns.shop.example. admin.shop.example. ( 2027010101 1D 1H 1W 3H )\n     IN ( ② )    ns.shop.example.\n     IN ( ③ ) 10 mail.shop.example.\n     IN A     172.16.5.10\nns   IN A     172.16.5.2\nmail IN A     172.16.5.20\nwww  IN ( ④ ) shop.example.",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "SOA"
    ],
    [
     "NS"
    ],
    [
     "MX"
    ],
    [
     "CNAME"
    ]
   ],
   "explanation": "SOA는 존의 기본 정보, NS는 네임 서버, MX는 메일 서버와 우선순위를 적는다. CNAME은 www를 shop.example.의 별명으로 만든다. IP 주소를 적는 레코드는 A이다.",
   "difficulty": 1
  },
  {
   "id": "ld2-u01-c02-q4",
   "conceptId": "ld2-u01-c02",
   "type": "short",
   "stem": "172.16.5.20이 mail.shop.example임을 알려 주는 역방향 레코드를 쓰고, 설정과 존 파일을 검사하려고 한다. 빈칸 ①~④를 채우시오. ①은 존 이름을 뺀 짧은 표기로 쓴다.",
   "code": "# 역방향 존 파일 shop.rev\n( ① )   IN   ( ② )   mail.shop.example.\n\n# 검사\n( ③ ) /etc/named.conf\n( ④ ) shop.example /var/named/shop.zone",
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
     "PTR"
    ],
    [
     "named-checkconf",
     "/usr/sbin/named-checkconf",
     "/usr/bin/named-checkconf"
    ],
    [
     "named-checkzone",
     "/usr/sbin/named-checkzone",
     "/usr/bin/named-checkzone"
    ]
   ],
   "explanation": "역방향 존이 5.16.172.in-addr.arpa이므로 첫 칸에는 마지막 숫자인 20만 쓰고 종류는 `PTR`이다. `named-checkconf`는 설정 파일을, `named-checkzone`은 존 이름과 파일을 받아 존 파일을 검사한다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c02-q5",
   "conceptId": "ld2-u01-c02",
   "type": "mc",
   "stem": "shop.example 존 파일에 다음과 같이 적었다. 이 줄이 실제로 가리키는 메일 서버 이름은?",
   "code": "@   IN   MX 10   mail.shop.example",
   "choices": [
    "mail.shop.example.shop.example.",
    "mail.shop.example.",
    "mail.",
    "shop.example."
   ],
   "answer": 0,
   "explanation": "점으로 끝나지 않는 이름에는 존의 도메인이 뒤에 붙는다. 그래서 원하던 이름 뒤에 shop.example.이 한 번 더 붙는다. 끝에 점을 찍거나 `mail`만 적어야 한다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c02-q6",
   "conceptId": "ld2-u01-c02",
   "type": "mc",
   "stem": "named.conf의 options 안에 쓰는 문장으로 문법이 맞는 것은?",
   "choices": [
    "`listen-on port 53 { any };`",
    "`listen-on port 53 { any; }`",
    "`listen-on port 53 ( any; );`",
    "`listen-on port 53 { any; };`"
   ],
   "answer": 3,
   "explanation": "주소 목록은 중괄호로 묶고 주소마다 세미콜론을 붙이며, 닫는 중괄호 뒤에도 세미콜론을 붙인다. 어느 하나라도 빠지면 `named-checkconf`가 오류를 낸다.",
   "difficulty": 1
  },
  {
   "id": "ld2-u01-c03-q1",
   "conceptId": "ld2-u01-c03",
   "type": "short",
   "stem": "/etc/mail/access의 규칙이다. 주석의 조건에 맞게 빈칸 ①~③을 채우시오.",
   "code": "# 이 대역의 메일 중계를 허용\nConnect:192.168.20      ( ① )\n# 거부하고 기본 오류 메시지를 보냄\nFrom:ad@spam.example    ( ② )\n# 보낸 쪽에 알리지 않고 버림\nFrom:promo.example      ( ③ )",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "RELAY"
    ],
    [
     "REJECT"
    ],
    [
     "DISCARD"
    ]
   ],
   "explanation": "`RELAY`는 그 대역의 호스트가 이 서버를 거쳐 메일을 보내게 한다. `REJECT`는 거부 메시지를 돌려주고, `DISCARD`는 정상으로 받은 것처럼 답한 뒤 버리므로 보낸 쪽이 알 수 없다.",
   "difficulty": 1
  },
  {
   "id": "ld2-u01-c03-q2",
   "conceptId": "ld2-u01-c03",
   "type": "short",
   "stem": "access와 aliases를 고친 뒤 적용하려고 한다. 빈칸 ①~③을 채우시오. ③에는 /etc/aliases를 적용하는 명령을 쓴다.",
   "code": "( ① ) ( ② ) /etc/mail/access < /etc/mail/access\n( ③ )",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "makemap",
     "/usr/sbin/makemap",
     "/sbin/makemap"
    ],
    [
     "hash"
    ],
    [
     "newaliases",
     "/usr/bin/newaliases",
     "sendmail -bi",
     "/usr/sbin/sendmail -bi"
    ]
   ],
   "explanation": "`makemap hash 대상 < 원본`은 텍스트 파일을 읽어 access.db를 만든다. `/etc/aliases`는 `newaliases`로 적용하며 `sendmail -bi`와 같은 일을 한다.",
   "difficulty": 1
  },
  {
   "id": "ld2-u01-c03-q3",
   "conceptId": "ld2-u01-c03",
   "type": "short",
   "stem": "ihd.example 도메인의 메일을 이 서버가 받도록 하고, 고친 sendmail.mc로 새 설정 파일을 만들려고 한다. ①에는 도메인을 적을 파일의 전체 경로를, ②에는 명령을, ③에는 만들어질 파일의 전체 경로를 쓰시오.",
   "code": "echo \"ihd.example\" >> ( ① )\n( ② ) /etc/mail/sendmail.mc > ( ③ )\nsystemctl restart sendmail",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "/etc/mail/local-host-names"
    ],
    [
     "m4",
     "/usr/bin/m4"
    ],
    [
     "/etc/mail/sendmail.cf"
    ]
   ],
   "explanation": "메일을 받을 도메인은 `local-host-names`에 한 줄에 하나씩 적는다. `sendmail.cf`는 직접 고치지 않고 `m4`로 sendmail.mc를 처리해 만든다. 둘 다 sendmail을 다시 시작해야 적용된다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c03-q4",
   "conceptId": "ld2-u01-c03",
   "type": "short",
   "stem": "조건에 맞게 빈칸 ①~③을 채우시오.",
   "code": "[/etc/aliases]\n# staff로 온 메일을 kim과 lee에게 전달\nstaff:  ( ① )\n# /etc/mail/news.list 파일에 적힌 모두에게 전달\nnews:   ( ② )\n\n[/etc/mail/virtusertable]\ninfo@shop.example    kim\n# shop.example의 나머지 주소는 모두 webmaster로\n( ③ )                webmaster",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "kim,lee",
     "lee,kim"
    ],
    [
     ":include:/etc/mail/news.list"
    ],
    [
     "@shop.example"
    ]
   ],
   "explanation": "aliases에서 여러 명은 쉼표로 나열하고, 파일에 적은 명단은 `:include:파일경로`로 읽는다. virtusertable에서 아이디 없이 `@도메인`만 쓰면 따로 적지 않은 모든 주소를 받는다.",
   "difficulty": 3
  },
  {
   "id": "ld2-u01-c03-q5",
   "conceptId": "ld2-u01-c03",
   "type": "mc",
   "stem": "한 메일 서버가 a.example과 b.example을 함께 맡고 있다. info@a.example로 온 메일은 kim에게, info@b.example로 온 메일은 lee에게 보내려고 한다. 고쳐야 할 파일은?",
   "choices": [
    "/etc/aliases",
    "/etc/mail/access",
    "/etc/mail/virtusertable",
    "/etc/mail/local-host-names"
   ],
   "answer": 2,
   "explanation": "도메인까지 구별해 계정에 연결하는 파일은 `virtusertable`이다. `/etc/aliases`는 아이디만 보므로 두 도메인의 info를 나눌 수 없다. `local-host-names`는 받을 도메인만 적는 파일이다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c03-q6",
   "conceptId": "ld2-u01-c03",
   "type": "mc",
   "stem": "Rocky Linux에 sendmail을 설치했더니 서버 안에서 보낸 메일은 받지만 다른 서버에서는 접속이 되지 않는다. 방화벽에는 문제가 없다. sendmail.mc에서 고칠 내용으로 알맞은 것은?",
   "choices": [
    "access_db를 쓰는 `FEATURE` 줄을 주석으로 바꾼다",
    "`DAEMON_OPTIONS`의 `Addr=127.0.0.1`을 `Addr=0.0.0.0`으로 바꾼다",
    "`MAILER(smtp)` 줄 앞에 `dnl`을 붙인다",
    "`DAEMON_OPTIONS`의 `Port=smtp`를 `Port=pop3`로 바꾼다"
   ],
   "answer": 1,
   "explanation": "기본 설정은 127.0.0.1에서만 접속을 받는다. `Addr`를 0.0.0.0으로 바꾸고 `m4`로 sendmail.cf를 다시 만든 뒤 sendmail을 다시 시작한다. 메일을 주고받는 포트는 smtp(25번)가 맞다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c04-q1",
   "conceptId": "ld2-u01-c04",
   "type": "short",
   "stem": "조건에 맞게 /etc/exports의 빈칸 ①~③을 채우시오.",
   "code": "/data    192.168.20.10(rw,( ① ))     # root 권한까지 그대로 인정\n/share   ( ② )(rw,sync)              # 192.168.20.0 네트워크(마스크 24비트) 전체\n/pub     *(ro,( ③ ))                 # 모든 사용자를 익명 사용자로 처리",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "no_root_squash"
    ],
    [
     "192.168.20.0/24",
     "192.168.20.0/255.255.255.0"
    ],
    [
     "all_squash"
    ]
   ],
   "explanation": "클라이언트의 root를 서버에서도 root로 인정하려면 `no_root_squash`를 쓴다. 기본값인 `root_squash`는 root만 익명으로 바꾸고, `all_squash`는 모든 사용자를 익명으로 바꾼다. 대역은 `주소/마스크`로 쓴다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c04-q2",
   "conceptId": "ld2-u01-c04",
   "type": "short",
   "stem": "NFS 서버는 192.168.10.5이다. 빈칸 ①~④를 채우시오. ①~③에는 옵션을, ④에는 fstab 첫 칸의 값을 쓴다. (옵션은 앞의 빼기 기호까지 쓸 것)",
   "code": "# 서버: /etc/exports에서 지운 항목까지 반영해 다시 내보내기\nexportfs ( ① )\n\n# 클라이언트\nshowmount ( ② ) 192.168.10.5\nmount ( ③ ) nfs 192.168.10.5:/data /mnt/data\n\n# 클라이언트의 /etc/fstab\n( ④ )   /mnt/data   nfs   defaults   0 0",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "-r",
     "-ra",
     "-ar",
     "-rv",
     "-vr",
     "-arv",
     "-rav",
     "-avr",
     "-rva",
     "-vra",
     "-var",
     "-r -a",
     "-a -r",
     "-r -v",
     "-v -r"
    ],
    [
     "-e",
     "--exports"
    ],
    [
     "-t",
     "--types"
    ],
    [
     "192.168.10.5:/data"
    ]
   ],
   "explanation": "`exportfs -r`은 지운 항목까지 반영해 다시 내보낸다. `showmount -e`는 서버의 공유 목록을 보여 준다. NFS를 마운트할 때는 `-t nfs`와 함께 `서버:경로` 형식으로 쓰고, fstab에도 같은 형식으로 적는다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c04-q3",
   "conceptId": "ld2-u01-c04",
   "type": "short",
   "stem": "조건에 맞게 vsftpd.conf의 빈칸 ①~④에 지시자를 쓰시오.",
   "code": "# 익명 접속 금지\n( ① )=NO\nlocal_enable=YES\n# 파일 올리기, 지우기 등 쓰기 명령 허용\n( ② )=YES\n# 서버 전체 동시 접속 수\n( ③ )=100\n# IP 주소 하나의 동시 접속 수\n( ④ )=5",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "anonymous_enable"
    ],
    [
     "write_enable"
    ],
    [
     "max_clients"
    ],
    [
     "max_per_ip"
    ]
   ],
   "explanation": "`anonymous_enable=NO`는 익명 접속을 막고, `write_enable=YES`는 올리기·지우기 같은 쓰기 명령을 허용한다. `max_clients`는 서버 전체의 동시 접속 수, `max_per_ip`는 IP 주소 하나의 동시 접속 수를 제한한다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c04-q4",
   "conceptId": "ld2-u01-c04",
   "type": "short",
   "stem": "기본 목록 파일에 적힌 사용자만 FTP에 접속하게 하려고 한다. ①과 ②에는 YES 또는 NO를, ③에는 사용자를 적을 기본 목록 파일의 전체 경로를 쓰시오.",
   "code": "userlist_enable=( ① )\nuserlist_deny=( ② )\n\n# 사용자를 적을 파일: ( ③ )",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "YES"
    ],
    [
     "NO"
    ],
    [
     "/etc/vsftpd/user_list"
    ]
   ],
   "explanation": "`userlist_enable=YES`로 목록을 쓰게 하고 `userlist_deny=NO`로 바꾸면 목록에 있는 사용자만 허용한다. `userlist_deny`의 기본값은 YES이며, 이때는 목록에 있는 사용자를 막는다. 파일은 `userlist_file`로 바꿀 수 있다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c04-q5",
   "conceptId": "ld2-u01-c04",
   "type": "mc",
   "stem": "/etc/exports에 다음과 같이 적었다 (주소와 괄호 사이에 공백이 있다). 결과로 알맞은 것은?",
   "code": "/srv   192.168.10.20 (rw)",
   "choices": [
    "문법 오류로 아무 호스트에도 내보내지 않는다",
    "192.168.10.20은 읽기 전용, 그 밖의 모든 호스트는 읽기와 쓰기가 된다",
    "192.168.10.20만 읽기와 쓰기가 된다",
    "192.168.10.0/24 대역 전체가 읽기와 쓰기가 된다"
   ],
   "answer": 1,
   "explanation": "공백이 있으면 괄호는 앞의 주소가 아니라 '모든 호스트'에 대한 옵션이 된다. 옵션이 없는 192.168.10.20에는 기본값인 ro가 적용된다. `exportfs`는 경고만 하고 그대로 내보낸다.",
   "difficulty": 3
  },
  {
   "id": "ld2-u01-c04-q6",
   "conceptId": "ld2-u01-c04",
   "type": "mc",
   "stem": "vsftpd.conf와 목록 파일이 다음과 같다. 홈 디렉터리의 상위로 이동할 수 있는 사용자는? (kim과 lee는 접속할 수 있는 일반 사용자이다)",
   "code": "# /etc/vsftpd/vsftpd.conf\nchroot_local_user=YES\nchroot_list_enable=YES\nchroot_list_file=/etc/vsftpd/chroot_list\nallow_writeable_chroot=YES\n\n# /etc/vsftpd/chroot_list\nlee",
   "choices": [
    "kim만",
    "kim과 lee 둘 다",
    "lee만",
    "둘 다 이동할 수 없다"
   ],
   "answer": 2,
   "explanation": "`chroot_local_user=YES`는 로컬 사용자를 모두 홈에 가둔다. 이때 `chroot_list_enable=YES`를 함께 쓰면 목록은 **가두지 않을** 사용자 명단이 되므로 lee만 자유롭다.",
   "difficulty": 3
  },
  {
   "id": "ld2-u01-c05-q1",
   "conceptId": "ld2-u01-c05",
   "type": "short",
   "stem": "조건에 맞게 smb.conf의 공유 항목을 완성하려고 한다. 빈칸 ①~④에 항목 이름을 쓰시오.",
   "code": "[docs]\n    # 공유 설명\n    ( ① ) = Team Documents\n    # 공유할 디렉터리\n    ( ② ) = /srv/docs\n    # 접속할 수 있는 사용자와 그룹\n    ( ③ ) = park, @sales\n    # 쓰기까지 할 수 있는 사용자\n    ( ④ ) = park\n    writable = no",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "comment"
    ],
    [
     "path",
     "directory"
    ],
    [
     "valid users"
    ],
    [
     "write list"
    ]
   ],
   "explanation": "`comment`는 설명, `path`는 공유할 디렉터리이다. `valid users`는 접속할 수 있는 사용자를 정하고, `write list`는 `writable = no`인 공유에서도 쓸 수 있는 사용자를 정한다. 그룹은 이름 앞에 `@`를 붙인다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c05-q2",
   "conceptId": "ld2-u01-c05",
   "type": "short",
   "stem": "빈칸 ①~④를 채우시오. ①에는 명령을, ②와 ③에는 옵션을, ④에는 파일 시스템 형식을 쓴다. (옵션은 앞의 빼기 기호까지 쓸 것)",
   "code": "( ① )                                         # smb.conf 문법 검사\nsmbpasswd ( ② ) park                          # 삼바 사용자로 새로 등록\nsmbclient ( ③ ) 192.168.10.5 -U park          # 공유 목록 보기\nmount -t ( ④ ) //192.168.10.5/docs /mnt -o username=park",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "testparm",
     "/usr/bin/testparm",
     "testparm -s",
     "testparm /etc/samba/smb.conf"
    ],
    [
     "-a"
    ],
    [
     "-L",
     "--list"
    ],
    [
     "cifs",
     "smb3"
    ]
   ],
   "explanation": "`testparm`은 smb.conf를 검사한다. `smbpasswd -a`는 리눅스 계정을 삼바 사용자로 등록하고, `smbclient -L`은 서버의 공유 목록을 보여 준다. 삼바 공유의 마운트 형식은 `cifs`이다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c05-q3",
   "conceptId": "ld2-u01-c05",
   "type": "short",
   "stem": "NIS 주 서버를 만드는 과정이다. 빈칸 ①~④를 채우시오. (옵션은 앞의 빼기 기호까지 쓸 것)",
   "code": "( ① ) ihd.nis                                     # NIS 도메인 이름 설정\necho \"( ② )=ihd.nis\" >> /etc/sysconfig/network    # 부팅 때도 적용\nsystemctl start ( ③ )                             # NIS 서버 데몬 시작\n/usr/lib64/yp/ypinit ( ④ )                        # 주 서버의 맵 만들기",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "nisdomainname",
     "ypdomainname",
     "domainname",
     "/usr/bin/nisdomainname",
     "/bin/nisdomainname",
     "/usr/bin/ypdomainname",
     "/bin/ypdomainname",
     "/usr/bin/domainname",
     "/bin/domainname"
    ],
    [
     "NISDOMAIN"
    ],
    [
     "ypserv",
     "ypserv.service"
    ],
    [
     "-m"
    ]
   ],
   "explanation": "`nisdomainname`으로 도메인을 정하고 `/etc/sysconfig/network`의 `NISDOMAIN`에 적어 부팅 때도 적용한다. 서버 데몬은 `ypserv`이며 `ypbind`는 클라이언트용이다. `ypinit -m`은 주 서버의 맵을 만들고 `-s`는 보조 서버를 만들 때 쓴다.",
   "difficulty": 3
  },
  {
   "id": "ld2-u01-c05-q4",
   "conceptId": "ld2-u01-c05",
   "type": "short",
   "stem": "NIS 클라이언트를 설정하고 확인하려고 한다. 빈칸 ①~④를 채우시오.",
   "code": "# /etc/yp.conf\ndomain ihd.nis ( ① ) nis.ihd.example\n\n# /etc/nsswitch.conf\npasswd:   files ( ② )\n\n# 확인\n( ③ )             # 연결된 NIS 서버 이름\n( ④ ) passwd      # passwd 맵의 내용",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "server"
    ],
    [
     "nis"
    ],
    [
     "ypwhich",
     "/usr/bin/ypwhich"
    ],
    [
     "ypcat",
     "/usr/bin/ypcat"
    ]
   ],
   "explanation": "yp.conf에는 `domain 도메인 server 서버`로 적는다. nsswitch.conf에 `nis`를 더해야 로컬에 없는 계정을 NIS에서 찾는다. `ypwhich`는 연결된 서버 이름을, `ypcat`은 맵의 내용을 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c05-q5",
   "conceptId": "ld2-u01-c05",
   "type": "mc",
   "stem": "다음 공유에 대한 설명으로 옳은 것은? (lee는 dev 그룹에 속하고 choi는 속하지 않는다. 디렉터리 권한은 모두에게 열려 있다)",
   "code": "[proj]\n    path = /srv/proj\n    valid users = kim, @dev\n    write list = kim\n    writable = no",
   "choices": [
    "lee는 접속해서 읽을 수 있지만 파일을 올릴 수는 없다",
    "lee는 접속할 수 없다",
    "kim은 읽기만 할 수 있다",
    "choi는 접속해서 읽을 수 있다"
   ],
   "answer": 0,
   "explanation": "`valid users`에 kim과 dev 그룹이 있으므로 kim과 lee는 접속할 수 있고 choi는 접속할 수 없다. 공유가 `writable = no`여서 `write list`에 있는 kim만 쓸 수 있다.",
   "difficulty": 3
  },
  {
   "id": "ld2-u01-c05-q6",
   "conceptId": "ld2-u01-c05",
   "type": "mc",
   "stem": "smb.conf의 공유 항목에서 `read only = no`와 같은 뜻인 것은?",
   "choices": [
    "`browseable = yes`",
    "`guest ok = yes`",
    "`writable = yes`",
    "`public = no`"
   ],
   "answer": 2,
   "explanation": "`writable`은 `read only`의 반대말이라 `writable = yes`와 `read only = no`가 같다. `browseable`은 목록에 보일지를, `guest ok`와 `public`은 암호 없는 접속을 허용할지를 정한다.",
   "difficulty": 1
  },
  {
   "id": "ld2-u01-c06-q1",
   "conceptId": "ld2-u01-c06",
   "type": "short",
   "stem": "192.168.20.0/24 네트워크에서 100번부터 200번까지의 주소를 나누어 주려고 한다. 빈칸 ①~④를 채우시오.",
   "code": "( ① ) 192.168.20.0 netmask 255.255.255.0 {\n    ( ② ) 192.168.20.100 192.168.20.200;\n    option ( ③ ) 192.168.20.1;                # 게이트웨이\n    option ( ④ ) 192.168.20.2, 8.8.8.8;       # DNS 서버\n}",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "subnet"
    ],
    [
     "range",
     "range dynamic-bootp"
    ],
    [
     "routers"
    ],
    [
     "domain-name-servers"
    ]
   ],
   "explanation": "대역은 `subnet 주소 netmask 마스크` 블록으로 쓰고, 나누어 줄 주소는 `range`로 정한다. 게이트웨이는 `option routers`, DNS 서버는 `option domain-name-servers`이다. `option domain-name`은 도메인 이름이라 값과 용도가 다르다.",
   "difficulty": 1
  },
  {
   "id": "ld2-u01-c06-q2",
   "conceptId": "ld2-u01-c06",
   "type": "short",
   "stem": "기본 임대 시간과 최대 임대 시간을 정하고, MAC 주소가 08:00:27:aa:bb:cc인 PC에 192.168.20.50을 고정으로 주려고 한다. 빈칸 ①~④를 채우시오.",
   "code": "( ① ) 3600;       # 기본 임대 시간\n( ② ) 7200;       # 최대 임대 시간\n\nhost pc01 {\n    ( ③ ) 08:00:27:aa:bb:cc;\n    ( ④ ) 192.168.20.50;\n}",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "default-lease-time"
    ],
    [
     "max-lease-time"
    ],
    [
     "hardware ethernet"
    ],
    [
     "fixed-address"
    ]
   ],
   "explanation": "임대 시간은 초 단위이며 `default-lease-time`과 `max-lease-time`으로 쓴다. 고정 주소는 `host` 블록에 `hardware ethernet`으로 MAC 주소를, `fixed-address`로 IP 주소를 적는다. 네 항목 모두 `option`을 붙이지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c06-q3",
   "conceptId": "ld2-u01-c06",
   "type": "short",
   "stem": "프록시 서버를 8080번 포트로 열고, 192.168.20.0/24 대역만 쓰게 하되 game.example과 그 하위 도메인은 막으려고 한다. 빈칸 ①~④를 채우시오.",
   "code": "( ① ) 8080\nacl office ( ② ) 192.168.20.0/24\nacl badsite ( ③ ) .game.example\nhttp_access deny badsite\nhttp_access allow office\nhttp_access ( ④ )              # 나머지는 모두 거부",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "http_port"
    ],
    [
     "src"
    ],
    [
     "dstdomain"
    ],
    [
     "deny all"
    ]
   ],
   "explanation": "`http_port`는 프록시의 포트이다. 클라이언트의 주소는 `src`, 목적지 도메인은 `dstdomain`으로 지정하며 도메인 앞의 점은 하위 도메인까지 포함한다는 뜻이다. 마지막에는 `http_access deny all`로 나머지를 막는다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c06-q4",
   "conceptId": "ld2-u01-c06",
   "type": "short",
   "stem": "squid의 캐시를 설정하려고 한다. 빈칸 ①에는 지시자를, ②에는 숫자를, ③에는 옵션을 쓰시오. (옵션은 앞의 빼기 기호까지 쓸 것)",
   "code": "( ① ) 256 MB                                # 캐시에 쓸 메모리\ncache_dir ufs /var/spool/squid ( ② ) 16 256   # 디스크 캐시 2048MB\n\n# 캐시 디렉터리 만들기\nsquid ( ③ )",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "cache_mem"
    ],
    [
     "2048"
    ],
    [
     "-z"
    ]
   ],
   "explanation": "`cache_mem`은 메모리 캐시의 크기이다. `cache_dir`에서 경로 뒤의 첫 숫자는 디스크 캐시의 크기로 단위가 MB이고, 16과 256은 1단계와 2단계 디렉터리 수이다. `squid -z`는 그 디렉터리들을 미리 만든다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c06-q5",
   "conceptId": "ld2-u01-c06",
   "type": "mc",
   "stem": "192.168.10.0/24에서만 프록시를 쓰게 하고 .game.example은 막으려고 다음과 같이 적었는데, 사무실 PC에서 www.game.example에 접속이 된다. 고칠 방법으로 알맞은 것은?",
   "code": "acl office src 192.168.10.0/24\nacl badsite dstdomain .game.example\nhttp_access allow office\nhttp_access deny badsite\nhttp_access deny all",
   "choices": [
    "`http_access deny all`을 맨 위로 옮긴다",
    "`http_access deny badsite`를 `http_access allow office`보다 위로 옮긴다",
    "`acl badsite`의 유형을 `src`로 바꾼다",
    "`http_access deny badsite`를 `http_access deny !badsite`로 바꾼다"
   ],
   "answer": 1,
   "explanation": "`http_access`는 위에서부터 보고 처음 맞는 줄로 결정한다. 사무실 PC는 첫 줄에서 이미 허용되므로 차단 규칙까지 가지 않는다. `deny all`을 맨 위로 옮기면 모든 접속이 막힌다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c06-q6",
   "conceptId": "ld2-u01-c06",
   "type": "mc",
   "stem": "dhcpd.conf에 쓰는 줄로 문법이 맞는 것은?",
   "choices": [
    "`option domain-name ihd.example;`",
    "`range 192.168.10.100, 192.168.10.200;`",
    "`option routers 192.168.10.1`",
    "`option domain-name \"ihd.example\";`"
   ],
   "answer": 3,
   "explanation": "도메인 이름은 큰따옴표로 묶고 줄 끝에 세미콜론을 붙인다. `range`의 시작과 끝 주소는 쉼표 없이 공백으로 나눈다. 쉼표는 `option domain-name-servers`처럼 값을 여러 개 나열할 때 쓴다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c07-q1",
   "conceptId": "ld2-u01-c07",
   "type": "short",
   "stem": "기존 규칙을 모두 지우고, 192.168.20.0/24에서 오는 SSH 접속만 허용한 뒤 나머지 들어오는 패킷은 기본 정책으로 버리려고 한다. 빈칸 ①~④를 채우시오. (옵션은 앞의 빼기 기호까지 쓸 것)",
   "code": "iptables ( ① )\niptables -A INPUT ( ② ) 192.168.20.0/24 -p tcp ( ③ ) 22 -j ACCEPT\niptables ( ④ ) INPUT DROP",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "-F",
     "--flush"
    ],
    [
     "-s",
     "--source",
     "--src"
    ],
    [
     "--dport",
     "--destination-port",
     "-m tcp --dport"
    ],
    [
     "-P",
     "--policy"
    ]
   ],
   "explanation": "`-F`는 규칙을 모두 비운다. 출발지는 `-s`, 목적지 포트는 `-p tcp` 뒤의 `--dport`로 쓴다. 기본 정책은 `-P 체인 처리`로 정하며, 어느 규칙과도 맞지 않는 패킷에 적용된다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c07-q2",
   "conceptId": "ld2-u01-c07",
   "type": "short",
   "stem": "조건에 맞게 빈칸 ①~③을 채우시오.",
   "code": "# 이미 맺어진 연결과 관련된 패킷 허용\niptables -A INPUT -m state --state ( ① ),RELATED -j ACCEPT\n# 80번과 443번 포트를 한 줄로 허용\niptables -A INPUT -p tcp -m ( ② ) --dports 80,443 -j ACCEPT\n# 23번 포트 접속은 거부 메시지를 보내고 차단\niptables -A INPUT -p tcp --dport 23 -j ( ③ )",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "ESTABLISHED"
    ],
    [
     "multiport"
    ],
    [
     "REJECT"
    ]
   ],
   "explanation": "이미 맺어진 연결은 `ESTABLISHED`, 그 연결에 딸려 새로 생긴 연결은 `RELATED`이다. 떨어진 포트 여러 개는 `-m multiport`와 `--dports`로 쓴다. 거부 메시지를 보내는 처리는 `REJECT`이며 `DROP`은 아무 응답도 하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c07-q3",
   "conceptId": "ld2-u01-c07",
   "type": "short",
   "stem": "공인 주소 203.0.113.10의 80번으로 온 요청을 내부 서버 192.168.10.5의 8080번으로 보내고, 내부 PC들은 eth0을 거쳐 인터넷으로 나가게 하려고 한다. eth0의 주소는 바뀔 수 있다. 빈칸 ①~④를 채우시오. (옵션은 앞의 빼기 기호까지 쓸 것)",
   "code": "iptables -t ( ① ) -A ( ② ) -p tcp -d 203.0.113.10 --dport 80 -j DNAT ( ③ ) 192.168.10.5:8080\niptables -t ( ① ) -A POSTROUTING -s 192.168.10.0/24 -o eth0 -j ( ④ )",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "nat"
    ],
    [
     "PREROUTING"
    ],
    [
     "--to-destination",
     "--to"
    ],
    [
     "MASQUERADE"
    ]
   ],
   "explanation": "주소 변환 규칙은 `nat` 테이블에 쓴다. 들어온 패킷의 목적지는 경로를 정하기 전인 `PREROUTING`에서 `DNAT --to-destination`으로 바꾼다. 나가는 쪽 주소가 바뀔 수 있으면 `POSTROUTING`에서 `MASQUERADE`를 쓰고, 고정이면 `SNAT --to-source`를 쓴다.",
   "difficulty": 3
  },
  {
   "id": "ld2-u01-c07-q4",
   "conceptId": "ld2-u01-c07",
   "type": "short",
   "stem": "firewalld에서 public 영역에 https 서비스와 TCP 9090번 포트를 재부팅 뒤에도 유지되게 허용하고, 지금 바로 적용하려고 한다. 빈칸 ①~④를 채우시오. (옵션은 앞의 빼기 기호까지 쓸 것)",
   "code": "firewall-cmd ( ① ) --zone=public ( ② )\nfirewall-cmd ( ① ) --zone=public --add-port=( ③ )\nfirewall-cmd ( ④ )",
   "labels": [
    "①",
    "②",
    "③",
    "④"
   ],
   "answers": [
    [
     "--permanent"
    ],
    [
     "--add-service=https",
     "--add-service https"
    ],
    [
     "9090/tcp"
    ],
    [
     "--reload",
     "--complete-reload"
    ]
   ],
   "explanation": "`--permanent`는 설정 파일에 저장하는 옵션이고, 저장한 내용은 `--reload`를 해야 지금 동작에 반영된다. 서비스는 `--add-service=이름`, 포트는 `--add-port=번호/프로토콜`로 더한다.",
   "difficulty": 1
  },
  {
   "id": "ld2-u01-c07-q5",
   "conceptId": "ld2-u01-c07",
   "type": "mc",
   "stem": "INPUT 체인에 이미 `-p tcp --dport 80 -j ACCEPT` 규칙이 있다. 203.0.113.7에서 오는 80번 포트 접속만 막으려고 할 때 알맞은 명령은?",
   "choices": [
    "`iptables -I INPUT -s 203.0.113.7 -p tcp --dport 80 -j DROP`",
    "`iptables -A INPUT -s 203.0.113.7 -p tcp --dport 80 -j DROP`",
    "`iptables -I OUTPUT -s 203.0.113.7 -p tcp --dport 80 -j DROP`",
    "`iptables -I INPUT -d 203.0.113.7 -p tcp --dport 80 -j DROP`"
   ],
   "answer": 0,
   "explanation": "규칙은 위에서부터 처음 맞는 것으로 처리하므로 차단 규칙이 허용 규칙보다 앞에 있어야 한다. `-I`는 맨 앞에 넣고 `-A`는 맨 뒤에 붙인다. 들어오는 패킷이므로 INPUT 체인이며, 상대의 주소는 출발지 `-s`로 지정한다.",
   "difficulty": 2
  },
  {
   "id": "ld2-u01-c07-q6",
   "conceptId": "ld2-u01-c07",
   "type": "mc",
   "stem": "지금 적용된 iptables 규칙을 /etc/sysconfig/iptables 파일에 저장하는 명령으로 알맞은 것은?",
   "choices": [
    "`iptables-restore > /etc/sysconfig/iptables`",
    "`iptables -L > /etc/sysconfig/iptables`",
    "`iptables-save > /etc/sysconfig/iptables`",
    "`iptables -P > /etc/sysconfig/iptables`"
   ],
   "answer": 2,
   "explanation": "`iptables-save`는 지금 규칙을 다시 불러올 수 있는 형식으로 출력한다. `iptables -L`은 사람이 보기 위한 목록이라 복원에 쓸 수 없다. `iptables-restore`는 저장한 파일을 불러올 때 `<`와 함께 쓴다.",
   "difficulty": 1
  }
 ]
}
);
