window.BB_CONTENT.push(
{
 "file": "kw-c",
 "concepts": [
  {
   "id": "kw3-u02-c02",
   "summary": "리눅스에서 파일을 보고, 옮기고, 찾고, 묶는 명령과 vi 편집기 사용법이다. 명령 이름과 옵션을 짝짓는 문제, ls -l 출력을 읽는 문제가 자주 나온다.",
   "body": "## ls -l 출력 읽기\n`ls` 는 목록을 보는 명령이다. 자주 쓰는 옵션은 `-l`(자세히), `-a`(숨김 파일 포함), `-h`(크기를 K·M 단위로), `-R`(하위 디렉터리까지), `-t`(수정 시각 순), `-i`(inode 번호), `-d`(디렉터리 자체)이다.\n\n```\ndrwxr-xr-x  2 root root 4096 Jan  5 10:20 conf\n```\n\n왼쪽부터 종류와 권한, 링크 수, 소유자, 그룹, 크기(바이트), 수정 시각, 이름이다. 맨 앞 한 글자가 종류를 나타낸다.\n\n| 글자 | 종류 |\n|---|---|\n| `-` | 일반 파일 |\n| `d` | 디렉터리 |\n| `l` | 심벌릭 링크 |\n| `b` / `c` | 블록 장치 / 문자 장치 |\n\n## 파일 다루기\n| 명령 | 하는 일 |\n|---|---|\n| `pwd`, `cd` | 현재 위치 출력, 이동 (`cd ..` 상위, `cd ~` 홈) |\n| `cp -r` | 복사 (`-r` 은 디렉터리째) |\n| `mv` | 이동, 이름 바꾸기 |\n| `rm -rf` | 삭제 (`-r` 하위까지, `-f` 묻지 않음) |\n| `mkdir -p` | 디렉터리 생성 (`-p` 는 없는 상위까지) |\n| `touch` | 빈 파일 생성, 시각 갱신 |\n\n## 내용 보기와 찾기\n| 명령 | 하는 일 |\n|---|---|\n| `cat`, `more`, `less` | 전체 출력, 화면 단위로 보기 |\n| `head`, `tail` | 앞 10줄, 뒤 10줄 (`-n 수` 로 변경). `tail -f` 는 늘어나는 내용을 계속 표시 |\n| `grep` | 문자열이 든 줄 찾기 (`-i` 대소문자 무시, `-v` 제외, `-n` 줄 번호) |\n| `find` | 조건에 맞는 파일 찾기. 예: `find / -name \"*.conf\"` |\n| `wc` | 줄·단어·바이트 수 (`-l` 은 줄 수만) |\n| `sort`, `diff` | 정렬(`-r` 역순, `-n` 숫자 기준), 두 파일 비교 |\n| `man` | 명령 설명서 보기 |\n\n`grep` 은 파일 **안의 글자**를, `find` 는 **파일 자체**를 찾는다.\n\n## 파이프, 리디렉션, 와일드카드\n| 기호 | 뜻 |\n|---|---|\n| `>` | 출력을 파일에 저장 (있던 내용은 지워짐) |\n| `>>` | 파일 끝에 덧붙임 |\n| `<` | 파일을 입력으로 사용 |\n| `2>` | 오류 출력만 저장 |\n| `\\|` | 앞 명령의 출력을 뒤 명령의 입력으로 전달 |\n| `*`, `?` | 임의의 여러 글자, 글자 하나 |\n\n예: `ls /etc | wc -l` 은 /etc 안의 항목 수를 센다.\n\n## vi 편집기\n| 모드 | 들어가는 법 | 주요 키 |\n|---|---|---|\n| 명령 모드 | 시작할 때, 또는 Esc | `x` 글자 삭제, `dd` 줄 삭제, `yy` 줄 복사, `p` 붙여넣기, `u` 취소, `/단어` 검색 |\n| 입력 모드 | `i`, `a`, `o` | 글자 입력 |\n| ex 모드 | `:` | `:w` 저장, `:q` 종료, `:wq` 저장 후 종료, `:q!` 저장하지 않고 강제 종료, `:set nu` 줄 번호 |\n\n## 묶기와 압축\n`tar` 는 여러 파일을 하나로 묶는다. `c` 생성, `x` 풀기, `t` 목록 보기, `v` 과정 표시, `f` 파일 이름 지정이고, 압축은 `z`(gzip), `j`(bzip2), `J`(xz)를 더한다. `gzip 파일` 은 원본을 `.gz` 파일로 바꾸며 `gzip -d` 또는 `gunzip` 으로 푼다.\n\n> 암기: c는 create, x는 extract, t는 list. 풀 위치는 `-C 디렉터리` 로 정한다.",
   "keyPoints": [
    "ls -l 출력의 맨 앞 글자는 종류이다. -는 일반 파일, d는 디렉터리, l은 심벌릭 링크이다.",
    "grep은 파일 안의 문자열을 찾고, find는 이름·종류·크기 같은 조건으로 파일을 찾는다.",
    ">는 덮어쓰기, >>는 덧붙이기, |는 앞 명령의 출력을 뒤 명령의 입력으로 넘긴다.",
    "vi에서 저장 후 종료는 :wq, 저장하지 않고 강제 종료는 :q! 이다.",
    "tar 옵션은 c 생성, x 풀기, t 목록, f 파일 지정, z gzip 압축이다.",
    "tail -f는 로그처럼 계속 늘어나는 파일의 끝을 실시간으로 보여 준다."
   ],
   "sources": [
    {
     "title": "Linux man page: ls(1)",
     "url": "https://man7.org/linux/man-pages/man1/ls.1.html"
    },
    {
     "title": "Linux man page: tar(1)",
     "url": "https://man7.org/linux/man-pages/man1/tar.1.html"
    },
    {
     "title": "POSIX vi(1p)",
     "url": "https://man7.org/linux/man-pages/man1/vi.1p.html"
    }
   ]
  },
  {
   "id": "kw3-u02-c03",
   "summary": "리눅스 사용자와 그룹을 만들고 바꾸는 명령, 계정 정보 파일의 필드, 파일 권한을 숫자로 계산하는 방법을 다룬다. chmod와 umask 계산은 거의 빠지지 않는다.",
   "body": "## 사용자와 그룹 명령\n| 명령 | 하는 일 |\n|---|---|\n| `useradd` | 사용자 추가. `-m` 홈 생성, `-d` 홈 위치, `-s` 셸, `-u` UID, `-g` 기본 그룹, `-G` 보조 그룹 |\n| `usermod` | 사용자 변경. `-l` 이름 변경, `-L` 잠금, `-U` 잠금 해제, `-aG` 보조 그룹 추가 |\n| `userdel` | 사용자 삭제. `-r` 을 붙이면 홈 디렉터리도 삭제 |\n| `passwd` | 암호 설정. `-l` 잠금, `-u` 잠금 해제 |\n| `groupadd`, `groupdel` | 그룹 추가, 삭제 |\n\n`usermod -G 그룹 사용자` 처럼 `-a` 없이 쓰면 적지 않은 보조 그룹에서 **빠진다**. 기존 그룹을 유지하려면 `-aG` 를 쓴다.\n\n## 계정 정보 파일\n| 파일 | 내용 |\n|---|---|\n| `/etc/passwd` | 이름:암호 자리(x):UID:GID:설명:홈 디렉터리:로그인 셸 |\n| `/etc/shadow` | 암호화된 암호와 최근 변경일, 최소·최대 사용 기간, 경고 기간 등. 관리자만 읽는다 |\n| `/etc/group` | 그룹 이름:암호:GID:구성원 목록 |\n\n관리자(root)의 UID는 0이다. `su - 사용자` 는 그 사용자로 새로 로그인한 것처럼 전환한다. `sudo 명령` 은 허용된 사용자가 명령 하나를 관리자 권한으로 실행하며, 규칙은 `/etc/sudoers` 에 적는다.\n\n## 권한과 chmod\n권한은 소유자, 그룹, 그 밖의 사용자 순으로 세 글자씩이다. r=4, w=2, x=1을 더해 숫자로 쓴다.\n\n예: `rwxr-x---` → 7(4+2+1), 5(4+1), 0 → `chmod 750 파일`\n\n기호로도 바꾼다. u는 소유자, g는 그룹, o는 그 밖이며 `chmod g+w 파일` 은 그룹에 쓰기를 더한다. 디렉터리에서 x는 그 안으로 들어갈 수 있는 권한이다.\n\n`chown 사용자:그룹 파일` 은 소유자와 그룹을, `chgrp 그룹 파일` 은 그룹만 바꾼다. 하위까지 한꺼번에 바꾸려면 `-R` 을 붙인다.\n\n## umask 계산\numask는 새로 만드는 파일과 디렉터리에서 **뺄 권한**이다. 파일은 666, 디렉터리는 777에서 시작한다.\n\n| umask | 새 파일 | 새 디렉터리 |\n|---|---|---|\n| 022 | 644 | 755 |\n| 027 | 640 | 750 |\n\n027의 마지막 7은 rwx를 모두 빼라는 뜻이다. 파일의 6(rw)에서 rwx를 빼면 남는 것이 없어 0이 된다. 음수로 내려가지 않는다.\n\n## 특수 권한\n| 이름 | 숫자 | 표시 | 효과 |\n|---|---|---|---|\n| SetUID | 4000 | 소유자 x 자리에 s | 실행하는 동안 파일 **소유자**의 권한을 갖는다. 예: `/usr/bin/passwd` |\n| SetGID | 2000 | 그룹 x 자리에 s | 파일 그룹의 권한으로 실행된다. 디렉터리에 주면 새 파일이 그 그룹을 물려받는다 |\n| Sticky bit | 1000 | 그 밖의 x 자리에 t | 디렉터리 안의 파일을 그 파일 소유자, 디렉터리 소유자, root만 지울 수 있다. 예: `/tmp` (1777) |\n\n> 암기: 4-2-1은 r-w-x이고, 앞에 붙는 4-2-1은 SetUID-SetGID-Sticky이다.",
   "keyPoints": [
    "/etc/passwd의 필드는 이름:암호 자리:UID:GID:설명:홈 디렉터리:셸 순이고, 암호화된 암호는 /etc/shadow에 있다.",
    "기존 보조 그룹을 유지하며 그룹을 더할 때는 usermod -aG를 쓴다.",
    "권한 숫자는 r=4, w=2, x=1의 합이며 소유자·그룹·그 밖의 순서이다.",
    "umask 022이면 새 파일은 644, 새 디렉터리는 755가 된다.",
    "SetUID는 4000, SetGID는 2000, Sticky bit는 1000이다.",
    "Sticky bit가 걸린 /tmp에서는 다른 사용자의 파일을 지울 수 없다."
   ],
   "sources": [
    {
     "title": "Linux man page: usermod(8)",
     "url": "https://man7.org/linux/man-pages/man8/usermod.8.html"
    },
    {
     "title": "Linux man page: chmod(1)",
     "url": "https://man7.org/linux/man-pages/man1/chmod.1.html"
    },
    {
     "title": "Linux man page: umask(2)",
     "url": "https://man7.org/linux/man-pages/man2/umask.2.html"
    }
   ]
  },
  {
   "id": "kw3-u02-c04",
   "summary": "실행 중인 프로세스를 확인하고 신호를 보내는 법, 서비스와 예약 작업, 패키지 관리, 로그 확인 명령을 다룬다. kill 신호 번호, cron 다섯 필드, 로그 파일의 용도가 핵심이다.",
   "body": "## 프로세스 확인과 종료\n| 명령 | 하는 일 |\n|---|---|\n| `ps -ef`, `ps aux` | 모든 프로세스 목록. PID(프로세스 번호) 확인 |\n| `top` | CPU·메모리 사용량을 실시간으로 표시 |\n| `kill` | 프로세스에 신호를 보냄 |\n| `nice`, `renice` | 우선순위 값을 정해 실행, 실행 중인 프로세스의 값 변경 |\n\n| 번호 | 신호 | 뜻 |\n|---|---|---|\n| 1 | SIGHUP | 연결 끊김. 데몬에 설정을 다시 읽게 할 때도 쓴다 |\n| 2 | SIGINT | 키보드 중단 (Ctrl+C) |\n| 9 | SIGKILL | 강제 종료. 프로세스가 가로채거나 무시할 수 없다 |\n| 15 | SIGTERM | 정상 종료 요청. `kill` 의 기본값 |\n\nnice 값은 -20(가장 우선)부터 19(가장 양보)까지이고, 음수로 낮추는 것은 관리자만 할 수 있다. 종료했지만 부모가 정리하지 않아 목록에 남은 것을 좀비 프로세스라 하며 `ps` 의 상태 칸에 Z로 표시된다.\n\n## 포그라운드와 백그라운드\n명령 끝에 `&` 를 붙이면 백그라운드에서 실행된다. Ctrl+Z는 실행 중인 작업을 잠시 멈추고, `bg` 는 멈춘 작업을 백그라운드에서 이어 가며, `fg` 는 포그라운드로 가져온다. `jobs` 는 작업 목록을 보여 준다.\n\n## 데몬과 systemctl\n데몬은 백그라운드에서 계속 돌며 요청을 처리하는 프로그램이다.\n\n| 명령 | 뜻 |\n|---|---|\n| `systemctl start / stop httpd` | 지금 시작 / 중지 |\n| `systemctl restart httpd` | 다시 시작 |\n| `systemctl status httpd` | 상태 확인 |\n| `systemctl enable / disable httpd` | 부팅할 때 자동 시작 설정 / 해제 |\n\n`enable` 만으로는 지금 시작되지 않고, `start` 만으로는 재부팅 뒤 자동으로 켜지지 않는다.\n\n## 예약 작업: cron과 at\n`crontab -e` 는 편집, `-l` 은 목록, `-r` 은 삭제이다. 한 줄은 **분 시 일 월 요일 명령** 순이다. 요일은 0과 7이 모두 일요일이다.\n\n```\n30 2 * * 1   /root/backup.sh     매주 월요일 2시 30분\n*/10 * * * * /root/check.sh      10분마다\n0 9 1 * *    /root/report.sh     매월 1일 9시\n```\n\n되풀이하는 작업은 cron, 한 번만 할 작업은 `at` 으로 예약한다.\n\n## 패키지 관리\n| 명령 | 뜻 |\n|---|---|\n| `rpm -ivh 파일` | 설치 (`v` 자세히, `h` 진행 표시) |\n| `rpm -Uvh 파일` | 업그레이드. 설치되어 있지 않으면 새로 설치 |\n| `rpm -Fvh 파일` | 이미 설치된 경우에만 업그레이드 |\n| `rpm -e 이름` | 삭제 |\n| `rpm -qa` | 설치된 패키지 전체 목록 |\n\n`yum` 과 `dnf` 는 의존성까지 해결해 설치한다 (`dnf install httpd`). 데비안·우분투 계열은 `apt` 를 쓴다.\n\n## 로그와 시스템 정보\n| 로그 파일 (레드햇 계열) | 내용 |\n|---|---|\n| `/var/log/messages` | 시스템 전반의 메시지 |\n| `/var/log/secure` | 인증과 보안 관련 기록 |\n| `/var/log/wtmp` | 로그인·로그아웃 기록. `last` 로 본다 |\n| `/var/log/btmp` | 실패한 로그인 기록. `lastb` 로 본다 |\n\nwtmp와 btmp는 이진 파일이라 `cat` 으로 읽지 않는다. `uname -r` 은 커널 릴리스, `free` 는 메모리와 swap, `uptime` 은 가동 시간과 평균 부하, `history` 는 입력했던 명령을 보여 준다.\n\n> 암기: cron은 '분시일월요', 강제 종료는 9번, 기본 종료는 15번.",
   "keyPoints": [
    "kill의 기본 신호는 15번 SIGTERM이고, 9번 SIGKILL은 프로세스가 가로채거나 무시할 수 없다.",
    "nice 값은 -20부터 19까지이며 값이 작을수록 우선순위가 높다.",
    "systemctl start는 지금 시작, enable은 부팅할 때 자동 시작이다.",
    "cron의 필드는 분, 시, 일, 월, 요일 순이고 요일의 0과 7은 일요일이다.",
    "rpm -Uvh는 업그레이드하되 없으면 새로 설치하고, -qa는 설치된 전체 목록을 보여 준다.",
    "로그인 기록 wtmp는 last, 실패한 로그인 기록 btmp는 lastb로 확인한다."
   ],
   "sources": [
    {
     "title": "Linux man page: signal(7)",
     "url": "https://man7.org/linux/man-pages/man7/signal.7.html"
    },
    {
     "title": "Linux man page: crontab(5)",
     "url": "https://man7.org/linux/man-pages/man5/crontab.5.html"
    },
    {
     "title": "Linux man page: rpm(8)",
     "url": "https://man7.org/linux/man-pages/man8/rpm.8.html"
    }
   ]
  },
  {
   "id": "kw3-u02-c05",
   "summary": "리눅스의 네트워크 설정 명령과 파일, 그리고 웹·DNS·파일 공유 서비스의 설정 파일을 정리한다. 서비스 이름과 설정 파일, 지시자를 짝짓는 문제가 많다.",
   "body": "## 네트워크 명령\n| 옛 명령 | 새 명령 | 하는 일 |\n|---|---|---|\n| `ifconfig` | `ip addr` | 인터페이스 주소 확인·설정 |\n| `route` | `ip route` | 라우팅 테이블 확인·설정 |\n| `netstat` | `ss` | 연결과 대기 포트 확인 |\n\n- `ifconfig eth0 192.168.0.10 netmask 255.255.255.0 up`\n- `route add default gw 192.168.0.1` (기본 게이트웨이 추가)\n- `netstat -an` 은 모든 연결을 숫자로, `netstat -r` 은 라우팅 테이블을 보여 준다. `ss -tln` 은 대기 중인 TCP 포트를 보여 준다.\n- `nmcli` 는 NetworkManager를 다루는 명령이다. 예: `nmcli connection show`\n\n## 네트워크 설정 파일\n| 파일 | 내용 |\n|---|---|\n| `/etc/hosts` | IP 주소와 이름을 직접 적은 표 |\n| `/etc/resolv.conf` | 사용할 DNS 서버 (`nameserver 8.8.8.8`) |\n| `/etc/services` | 서비스 이름과 포트 번호 |\n| `/etc/sysconfig/network-scripts/ifcfg-eth0` | 인터페이스별 주소 (레드햇 계열의 옛 방식) |\n\n## 서버 서비스와 설정 파일\n| 서비스 | 용도 | 주요 설정 파일 |\n|---|---|---|\n| Apache | 웹 서버 | `httpd.conf` |\n| BIND (named) | DNS 서버 | `/etc/named.conf` 와 영역(zone) 파일 |\n| Samba | 윈도와 파일·프린터 공유 | `smb.conf` |\n| NFS | 유닉스·리눅스끼리 파일 공유 | `/etc/exports` |\n| vsftpd | FTP 서버 | `vsftpd.conf` |\n| Sendmail | 메일 전송(SMTP) 서버 | `sendmail.cf` |\n| dhcpd | IP 주소 자동 할당 | `dhcpd.conf` |\n\n### Apache 지시자\n| 지시자 | 뜻 |\n|---|---|\n| `ServerRoot` | 설정·로그 등이 놓인 서버의 기준 디렉터리 |\n| `DocumentRoot` | 웹 문서가 놓인 최상위 디렉터리 |\n| `Listen` | 요청을 받을 포트 (필요하면 IP도) |\n| `DirectoryIndex` | 디렉터리를 요청받았을 때 보여 줄 파일 |\n| `ServerName` | 서버가 자신을 나타내는 이름과 포트 |\n| `ErrorLog` | 오류 로그 위치 |\n\n### BIND, Samba, NFS 예\n- `named.conf` 에는 영역 이름과 종류, 영역 파일 이름을 적고, 실제 레코드(SOA·NS·A 등)는 영역 파일에 적는다.\n- `smb.conf` 는 `[global]` 의 `workgroup` 과 공유별 `path`, `writable`, `valid users` 로 이루어진다.\n- `/etc/exports` 예: `/data 192.168.0.0/24(rw,sync)` 는 그 대역에 /data를 읽기·쓰기로 공유한다.\n\n## 접근 제어\n**xinetd**는 여러 서비스를 대신 기다리다가 요청이 오면 해당 서비스를 실행하는 슈퍼 데몬이다. 서비스 설정의 `disable = yes` 는 그 서비스를 쓰지 않는다는 뜻이다.\n\n**TCP Wrapper**는 `/etc/hosts.allow` 를 먼저 보고, 맞는 항목이 있으면 허용한다. 없으면 `/etc/hosts.deny` 를 보고 맞으면 거부한다. 어느 쪽에도 없으면 **허용**한다.\n\n**iptables**는 INPUT(들어오는)·OUTPUT(나가는)·FORWARD(거쳐 가는) 체인의 규칙을 위에서부터 차례로 비교한다. ACCEPT는 허용, DROP은 응답 없이 버림, REJECT는 거부를 알린다.\n\n- `iptables -A INPUT -p tcp --dport 22 -j ACCEPT` (22번 포트 허용 규칙 추가)\n- `firewall-cmd --permanent --add-service=http` 뒤에 `firewall-cmd --reload` (firewalld에서 영구 적용)\n\n## ping 응답 차단\n```\necho 1 > /proc/sys/net/ipv4/icmp_echo_ignore_all\n```\n값이 1이면 모든 ping 요청에 답하지 않고, 0이면 답한다.\n\n> 암기: 웹 httpd.conf, DNS named.conf, 윈도 공유 smb.conf, NFS는 exports.",
   "keyPoints": [
    "DNS 서버 주소는 /etc/resolv.conf의 nameserver에, IP와 이름의 대응은 /etc/hosts에 적는다.",
    "Apache에서 웹 문서의 최상위 디렉터리는 DocumentRoot, 요청을 받을 포트는 Listen이다.",
    "Samba는 윈도와의 공유(smb.conf), NFS는 유닉스·리눅스끼리의 공유(/etc/exports)이다.",
    "TCP Wrapper는 hosts.allow를 먼저 보고 그다음 hosts.deny를 보며, 둘 다 없으면 허용한다.",
    "iptables의 DROP은 응답 없이 버리고 REJECT는 거부를 알린다.",
    "icmp_echo_ignore_all에 1을 넣으면 ping 요청에 응답하지 않는다."
   ],
   "sources": [
    {
     "title": "Apache HTTP Server 2.4: core",
     "url": "https://httpd.apache.org/docs/2.4/mod/core.html"
    },
    {
     "title": "Linux man page: icmp(7)",
     "url": "https://man7.org/linux/man-pages/man7/icmp.7.html"
    },
    {
     "title": "Ubuntu Manpage: hosts_access(5)",
     "url": "https://manpages.ubuntu.com/manpages/noble/man5/hosts_access.5.html"
    }
   ]
  },
  {
   "id": "kw4-u01-c04",
   "summary": "컴퓨터를 망에 연결하는 NIC와 MAC 주소, 저장 장치를 연결하는 SCSI 계열 규격, 그리고 이름이 비슷한 통신기기의 역할을 구별한다.",
   "body": "## NIC(네트워크 인터페이스 카드)\nNIC는 컴퓨터를 LAN에 연결하는 장치로, 랜카드라고도 한다. 데이터를 프레임으로 만들어 전기·광 신호로 바꿔 보내고, 받은 프레임의 목적지 MAC 주소가 자기 것인지 확인한다.\n\n### MAC 주소\nMAC 주소는 48비트이며 `00-1A-2B-3C-4D-5E` 처럼 16진수 12자리로 적는다.\n\n| 부분 | 길이 | 뜻 |\n|---|---|---|\n| 앞부분 | 24비트 | 제조사 식별 번호(OUI). IEEE가 할당 |\n| 뒷부분 | 24비트 | 제조사가 카드마다 붙이는 번호 |\n\n`FF-FF-FF-FF-FF-FF` 는 같은 망의 모두에게 보내는 브로드캐스트 주소이다.\n\n### NIC 관련 기능\n| 기능 | 뜻 |\n|---|---|\n| WOL(Wake-on-LAN) | 매직 패킷을 받으면 꺼져 있거나 절전 상태인 컴퓨터를 켠다 |\n| 티밍(Teaming) | 여러 NIC를 하나처럼 묶어 대역폭을 늘리고 한쪽 고장에 대비한다 |\n\n## 저장 장치 연결 규격\n| 규격 | 방식 | 특징 |\n|---|---|---|\n| IDE(PATA) | 병렬 | 케이블 하나에 두 대까지, 마스터와 슬레이브로 구분 |\n| SATA | 직렬 | 포트와 장치를 1:1로 연결. 케이블이 가늘고 핫 플러그를 지원 |\n| SCSI(병렬) | 병렬 | 한 버스에 8대 또는 16대(어댑터 포함) 연결 |\n| SAS | 직렬 | SCSI 명령을 직렬·1:1 연결로 전송. 서버용 디스크에 많이 쓴다 |\n| 파이버 채널(FC) | 직렬 | 주로 광케이블로 고속 SAN을 구성 |\n| iSCSI | IP 망 이용 | SCSI 명령을 TCP/IP로 실어 보낸다 |\n\n### 병렬 SCSI에서 알아 둘 것\n- **SCSI ID**: 한 버스의 장치마다 겹치지 않는 번호를 준다.\n- **LUN**: 한 장치 안의 논리적인 단위를 구분하는 번호이다.\n- **종단 저항(터미네이터)**: 버스의 **양 끝**에 달아 신호가 되돌아오는 반사를 막는다.\n\niSCSI는 기존 이더넷과 IP 망을 그대로 쓰므로 전용 광 장비가 필요한 파이버 채널보다 구축 비용이 낮은 편이다. 요청하는 쪽을 이니시에이터, 저장 장치 쪽을 타깃이라 한다.\n\n## 게이트웨이\n게이트웨이는 **프로토콜이 서로 다른 망을 연결하며 프로토콜을 변환**하는 장치이다. 한편 TCP/IP 설정에 나오는 **기본 게이트웨이**는 다른 네트워크로 나갈 때 패킷을 맡길 라우터의 주소를 말한다. 두 뜻을 구분한다.\n\n## 통신기기 구별\n| 기기 | 하는 일 |\n|---|---|\n| 리피터 | 약해진 신호를 재생해 전송 거리를 늘린다 |\n| 모뎀 | 디지털 신호와 아날로그 신호를 서로 바꾼다(변조·복조) |\n| 미디어 컨버터 | UTP의 전기 신호와 광케이블의 광 신호를 서로 바꾼다 |\n| AP(액세스 포인트) | 무선 단말을 유선 LAN에 연결한다 |\n| 무선 공유기 | AP에 라우팅·NAT·DHCP·스위치 기능을 합친 기기 |\n| VPN 장비 | 공중망 위에 암호화된 통로를 만들어 본사와 지사를 잇는다 |\n\n> 암기: 신호 재생은 리피터, 전기와 광의 변환은 미디어 컨버터, 프로토콜 변환은 게이트웨이.",
   "keyPoints": [
    "MAC 주소는 48비트이며 앞 24비트는 제조사 식별 번호(OUI), 뒤 24비트는 제조사가 붙이는 번호이다.",
    "WOL은 매직 패킷으로 꺼져 있는 컴퓨터를 켜는 기능이다.",
    "병렬 SCSI는 장치마다 다른 ID를 쓰고 버스 양 끝에 종단 저항을 단다.",
    "iSCSI는 SCSI 명령을 TCP/IP 망으로 전송한다.",
    "게이트웨이는 프로토콜을 변환하고, 미디어 컨버터는 전기 신호와 광 신호를 변환한다."
   ],
   "sources": [
    {
     "title": "Wikipedia: MAC address",
     "url": "https://en.wikipedia.org/wiki/MAC_address"
    },
    {
     "title": "Wikipedia: Parallel SCSI",
     "url": "https://en.wikipedia.org/wiki/Parallel_SCSI"
    },
    {
     "title": "Wikipedia: iSCSI",
     "url": "https://en.wikipedia.org/wiki/ISCSI"
    }
   ]
  },
  {
   "id": "kw4-u02-c04",
   "summary": "스위치가 MAC 주소 테이블로 프레임을 처리하는 과정, 전송 방식 세 가지, 루프를 막는 스패닝 트리(STP)를 다룬다. 루트 브리지 선출과 포트 상태가 자주 나온다.",
   "body": "## 스위치의 다섯 가지 동작\n| 동작 | 하는 일 |\n|---|---|\n| 학습(Learning) | 들어온 프레임의 **출발지** MAC 주소와 포트를 테이블에 적는다 |\n| 플러딩(Flooding) | 목적지가 테이블에 없거나 브로드캐스트이면, 들어온 포트를 뺀 모든 포트로 내보낸다 |\n| 포워딩(Forwarding) | 목적지가 테이블에 있으면 그 포트로만 보낸다 |\n| 필터링(Filtering) | 다른 포트로는 보내지 않고 막는다 |\n| 에이징(Aging) | 일정 시간 쓰이지 않은 주소를 테이블에서 지운다 |\n\n## 프레임 전송 방식\n| 방식 | 언제 내보내나 | 특징 |\n|---|---|---|\n| 컷스루(Cut-through) | 목적지 주소를 읽자마자 | 가장 빠르지만 깨진 프레임도 전달한다 |\n| 저장 후 전송(Store-and-forward) | 프레임 전체를 받아 오류를 검사한 뒤 | 지연이 크지만 오류 프레임을 버린다 |\n| 프래그먼트 프리(Fragment-free) | 앞 64바이트를 받은 뒤 | 충돌로 잘린 조각을 걸러 낸다. 두 방식의 절충 |\n\n64바이트는 이더넷 프레임의 최소 크기이다. 충돌로 망가진 프레임은 이보다 짧은 경우가 많다.\n\n## 루프와 스패닝 트리(STP)\n장애에 대비해 스위치 사이를 여러 선으로 이으면 프레임이 계속 도는 **루프**가 생긴다. 브로드캐스트가 끝없이 늘어나는 브로드캐스트 스톰으로 망이 마비될 수 있다. STP(IEEE 802.1D)는 일부 포트를 **논리적으로 막아** 루프를 없애고, 쓰던 경로가 끊기면 막아 둔 포트를 열어 준다.\n\n### 루트 브리지 선출\n브리지 ID는 우선순위(기본 32768)와 MAC 주소로 이루어지며, **가장 작은 값**을 가진 스위치가 루트 브리지가 된다. 우선순위를 먼저 비교하고, 같으면 MAC 주소를 비교한다.\n\n| 스위치 | 우선순위 | MAC 주소 |\n|---|---|---|\n| A | 32768 | 00-00-00-00-00-0A |\n| B | 32768 | 00-00-00-00-00-01 |\n| C | 4096 | 00-00-00-00-00-FF |\n\n위 예에서는 우선순위가 가장 작은 C가 루트 브리지이다. C가 없다면 A와 B의 우선순위가 같으므로 MAC 주소가 작은 B가 된다.\n\n### 포트의 역할과 상태\n루트가 아닌 스위치는 루트 브리지로 가는 비용이 가장 작은 포트를 **루트 포트**로 정한다. 구간마다 하나씩 **지정 포트**를 정하고, 나머지는 막는다.\n\n| 상태 | MAC 학습 | 데이터 전달 |\n|---|---|---|\n| 차단(Blocking) | 안 함 | 안 함 |\n| 청취(Listening) | 안 함 | 안 함 |\n| 학습(Learning) | 함 | 안 함 |\n| 전달(Forwarding) | 함 | 함 |\n\n스위치끼리는 BPDU를 기본 2초마다 주고받는다. 경로가 바뀌면 전달 상태가 될 때까지 30~50초가 걸리는데, 이를 크게 줄인 것이 RSTP(802.1w)이다.\n\n## 그 밖의 기능\n| 기능 | 설명 |\n|---|---|\n| 포트 미러링 | 한 포트의 트래픽을 복사해 다른 포트로 보낸다. 패킷 분석기나 IDS를 연결할 때 쓴다 |\n| 링크 집성 | 여러 링크를 하나로 묶어 대역폭을 늘리고 장애에 대비한다. 협상 규약은 LACP |\n| 스택 | 여러 스위치를 묶어 한 대처럼 관리한다 |\n| 업링크 | 상위 스위치나 라우터로 이어지는 연결 |\n\nL4 스위치의 부하 분산 방식에는 차례대로 나누는 **라운드 로빈**, 연결 수가 가장 적은 서버로 보내는 **최소 연결**, 성능에 따라 비중을 두는 **가중치**, 주소 등을 계산해 정하는 **해시**가 있다. 관리형 스위치에는 콘솔 케이블로 직접 접속하거나, IP를 준 뒤 Telnet·SSH·웹으로 접속한다.\n\n> 암기: 학습은 출발지 주소, 전달은 목적지 주소. 루트 브리지는 '작은 값이 이긴다'.",
   "keyPoints": [
    "스위치는 출발지 MAC 주소를 학습하고, 목적지를 모르면 들어온 포트를 뺀 모든 포트로 플러딩한다.",
    "컷스루는 목적지 주소만 읽고, 프래그먼트 프리는 64바이트를 받고, 저장 후 전송은 전체를 받아 검사한 뒤 내보낸다.",
    "STP는 일부 포트를 논리적으로 막아 루프를 없앤다.",
    "루트 브리지는 브리지 ID(우선순위, 그다음 MAC 주소)가 가장 작은 스위치이다.",
    "STP의 학습 상태에서는 MAC 주소를 배우지만 데이터는 전달하지 않는다.",
    "포트 미러링은 트래픽을 복사해 분석 장비가 연결된 포트로 보낸다."
   ],
   "sources": [
    {
     "title": "Wikipedia: Spanning Tree Protocol",
     "url": "https://en.wikipedia.org/wiki/Spanning_Tree_Protocol"
    },
    {
     "title": "Wikipedia: Cut-through switching",
     "url": "https://en.wikipedia.org/wiki/Cut-through_switching"
    },
    {
     "title": "Wikipedia: Network switch",
     "url": "https://en.wikipedia.org/wiki/Network_switch"
    }
   ]
  },
  {
   "id": "kp1-u01-c02",
   "summary": "케이블 제작 과제의 작업 순서와 장비별 케이블 선택, 커플러로 이었을 때의 결선 판정, 테스터 읽는 법을 정리한다. 실제 제작은 손으로 연습해야 하며, 여기서는 판단에 필요한 지식을 다룬다.",
   "body": "## 먼저 지시문을 확인한다\n지시문이 **다이렉트**인지 **크로스**인지 확인한 뒤 작업한다. 두 케이블은 겉모습이 같고 끝의 배열만 다르다.\n\n| 케이블 | 한쪽 | 반대쪽 |\n|---|---|---|\n| 다이렉트 | T568B | T568B |\n| 크로스 | T568B | T568A |\n\n| 핀 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |\n|---|---|---|---|---|---|---|---|---|\n| T568B | 흰주황 | 주황 | 흰녹 | 파랑 | 흰파랑 | 녹색 | 흰갈색 | 갈색 |\n| T568A | 흰녹 | 녹색 | 흰주황 | 파랑 | 흰파랑 | 주황 | 흰갈색 | 갈색 |\n\n## 제작 순서\n1. 탈피: 케이블 겉 피복을 벗긴다. 안쪽 심선에 흠집이 나지 않게 한다.\n2. 정렬: 꼬임을 풀고 색 순서대로 나란히 편다.\n3. 절단: 심선 끝을 가지런히 자른다. 꼬임이 풀린 길이는 13 mm(0.5인치) 안으로 짧게 한다.\n4. 삽입: RJ-45 커넥터 끝까지 밀어 넣고, 8가닥이 모두 끝에 닿았는지 본다.\n5. 압착: 압착기(랜툴)로 눌러 접점이 심선에 박히게 한다.\n6. 시험: 반대쪽도 만든 뒤 테스터로 확인한다.\n\n심선을 너무 길게 남기면 겉 피복이 커넥터 안에 들어가지 못해 고정되지 않고, 살짝 당겨도 빠질 수 있다. 피복 끝이 커넥터의 고정부에 물려야 한다.\n\n## 장비 조합별 케이블\n송신·수신 핀 배치가 같은 장비끼리는 크로스, 다른 장비끼리는 다이렉트를 쓴다.\n\n| 묶음 | 장비 |\n|---|---|\n| 가 | PC, 서버, 라우터 |\n| 나 | 허브, 스위치 |\n\n- 같은 묶음끼리(PC-PC, PC-라우터, 스위치-스위치)는 **크로스**\n- 다른 묶음끼리(PC-스위치, 라우터-스위치)는 **다이렉트**\n\n요즘 장비는 송수신을 자동으로 맞추는 Auto MDI-X가 있어 어느 쪽이든 연결되는 일이 많다. 문제에서는 이 기능이 없다고 보고 고른다.\n\n## 커플러로 이은 케이블 판정\n커플러는 케이블 두 개를 잇는 부품이다. 핀을 그대로 이어 주는 커플러라면 다음과 같다.\n\n| 앞 케이블 | 뒤 케이블 | 전체 |\n|---|---|---|\n| 다이렉트 | 다이렉트 | 다이렉트 |\n| 다이렉트 | 크로스 | 크로스 |\n| 크로스 | 크로스 | 다이렉트 |\n\n크로스가 **홀수 개**이면 전체가 크로스, 짝수 개이면 다이렉트이다. 두 번 엇갈리면 제자리로 돌아오기 때문이다.\n\n## 테스터 표시 읽기\n본체가 1번부터 8번까지 차례로 신호를 보내고, 리모트에서 켜지는 번호를 본다.\n\n| 본체 순서 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |\n|---|---|---|---|---|---|---|---|---|\n| 다이렉트일 때 리모트 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |\n| 크로스일 때 리모트 | 3 | 6 | 1 | 4 | 5 | 2 | 7 | 8 |\n\n| 증상 | 짐작되는 원인 |\n|---|---|\n| 특정 번호가 켜지지 않음 | 그 심선의 단선이나 접촉 불량(덜 밀어 넣음, 압착 부족) |\n| 번호 순서가 다르게 켜짐 | 색 배열이 바뀜 |\n| 두 번호가 함께 켜짐 | 두 심선이 서로 닿은 단락 |\n\n> 협회는 케이블 과제의 세부 감점 기준을 공개하지 않는다. 지시와 다른 결선, 통신이 안 되는 케이블, 고정되지 않은 피복을 피하는 것을 기본으로 삼는다.",
   "keyPoints": [
    "다이렉트는 양 끝 모두 T568B, 크로스는 한쪽 T568B와 반대쪽 T568A이다.",
    "작업 순서는 탈피, 정렬, 절단, 삽입, 압착, 시험이다.",
    "PC·서버·라우터끼리 또는 허브·스위치끼리는 크로스, 서로 다른 묶음은 다이렉트이다.",
    "커플러로 이었을 때 크로스가 홀수 개이면 전체가 크로스이다.",
    "크로스 케이블의 리모트 점등 순서는 3, 6, 1, 4, 5, 2, 7, 8이다."
   ],
   "sources": [
    {
     "title": "FOA Reference: Premises cabling termination",
     "url": "https://www.foa.org/tech/ref/premises/term.html"
    },
    {
     "title": "Wikipedia: ANSI/TIA-568",
     "url": "https://en.wikipedia.org/wiki/ANSI/TIA-568"
    },
    {
     "title": "Wikipedia: Medium-dependent interface",
     "url": "https://en.wikipedia.org/wiki/Medium-dependent_interface"
    }
   ]
  },
  {
   "id": "kp2-u01-c01",
   "summary": "지시문에 2진수나 프리픽스로 주어진 값을 10진수로 바꾸어 IPv4 속성 창에 넣는 작업이다. 변환 계산과 지시에 없는 칸을 건드리지 않는 것이 핵심이다.",
   "body": "## IPv4 속성 창의 입력 항목\n네트워크 연결의 속성에서 **인터넷 프로토콜 버전 4(TCP/IPv4)** 를 골라 속성을 연다.\n\n| 항목 | 넣는 값 |\n|---|---|\n| 다음 IP 주소 사용 | 고정 IP를 직접 넣을 때 선택 |\n| IP 주소 | 이 컴퓨터의 주소 |\n| 서브넷 마스크 | 프리픽스를 바꾼 값 |\n| 기본 게이트웨이 | 다른 네트워크로 나갈 때 거치는 라우터 주소 |\n| 기본 설정 DNS 서버 | 먼저 물어볼 DNS 서버 |\n| 보조 DNS 서버 | 기본 서버가 응답하지 않을 때 쓸 서버 |\n\n- DHCP로 받으려면 '자동으로 IP 주소 받기'를 고른다.\n- 윈도는 IP를 넣고 마스크 칸으로 옮기면 클래스에 따른 마스크를 자동으로 채운다. 지시문의 값과 다르면 반드시 고쳐 쓴다.\n- 기본 게이트웨이는 이 컴퓨터와 **같은 네트워크**의 주소여야 한다.\n\n> 지시문에 없는 항목은 비워 둔다. 짐작으로 게이트웨이나 DNS를 채우지 않는다.\n\n## 2진수를 10진수로\n여덟 자리마다 자릿값은 왼쪽부터 128, 64, 32, 16, 8, 4, 2, 1이다. 1인 자리의 값만 더한다.\n\n예: `11000000.10101000.00000101.00011001`\n\n- 11000000 = 128+64 = 192\n- 10101000 = 128+32+8 = 168\n- 00000101 = 4+1 = 5\n- 00011001 = 16+8+1 = 25\n\n따라서 192.168.5.25이다.\n\n## 프리픽스를 서브넷 마스크로\n프리픽스는 왼쪽부터 1이 몇 개인지를 나타낸다. 8로 나누어 몫만큼 255를 쓰고, 나머지는 아래 표로 바꾼다.\n\n| 나머지 비트 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |\n|---|---|---|---|---|---|---|---|\n| 값 | 128 | 192 | 224 | 240 | 248 | 252 | 254 |\n\n| 프리픽스 | 서브넷 마스크 |\n|---|---|\n| /16 | 255.255.0.0 |\n| /21 | 255.255.248.0 |\n| /23 | 255.255.254.0 |\n| /25 | 255.255.255.128 |\n| /28 | 255.255.255.240 |\n\n예: /21은 8+8+5이므로 255.255 다음에 나머지 5비트의 값 248을 쓰고 마지막은 0이다.\n\n## 게이트웨이를 계산해야 할 때\n'이 네트워크에서 사용할 수 있는 첫 번째(또는 마지막) 주소'처럼 주어지면 범위를 먼저 구한다.\n\n예: 192.168.10.70/27의 마스크 끝 값은 224이고 블록 크기는 256-224=32이다. 70은 64~95 구간에 든다. 64는 네트워크 주소, 95는 브로드캐스트 주소이므로 쓸 수 있는 첫 주소는 192.168.10.65, 마지막 주소는 192.168.10.94이다.\n\n## 고급 설정\n한 NIC에 IP를 하나 더 주거나 게이트웨이·DNS 서버를 여러 개 넣을 때는 속성 창의 **고급**을 누른다. 'IP 설정' 탭에서 IP 주소와 기본 게이트웨이를, 'DNS' 탭에서 DNS 서버 목록을 추가한다.",
   "keyPoints": [
    "2진수는 128, 64, 32, 16, 8, 4, 2, 1 가운데 1인 자리의 값만 더해 10진수로 바꾼다.",
    "마스크에 나오는 값은 128, 192, 224, 240, 248, 252, 254, 255이다.",
    "윈도가 자동으로 채운 마스크가 지시문과 다르면 고쳐 쓴다.",
    "기본 게이트웨이는 그 컴퓨터와 같은 네트워크의 주소여야 한다.",
    "지시문에 없는 항목은 비워 둔다.",
    "IP 주소를 추가로 넣을 때는 고급의 IP 설정 탭을 쓴다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn: IPv4 고급 설정의 IP 설정 탭",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc771274(v=ws.11)"
    },
    {
     "title": "실기 정리: 케이블·Windows Server(응시 후기)",
     "url": "https://tsop.tistory.com/52"
    }
   ]
  },
  {
   "id": "kp2-u01-c02",
   "summary": "DHCP 콘솔의 새 범위 마법사에 지시문의 값을 넣는 작업이다. 마법사 화면 순서와 각 칸의 뜻을 알고, 시작·끝 주소와 제외 범위, 임대 기간, 옵션 값을 정확히 옮겨 적는 것이 핵심이다.",
   "body": "## 새 범위 마법사의 순서\nDHCP 콘솔에서 서버 아래의 **IPv4**를 오른쪽 단추로 눌러 '새 범위'를 고른다.\n\n1. 범위 이름: 이름과 설명을 넣는다.\n2. IP 주소 범위: 시작 IP 주소, 끝 IP 주소, 길이(또는 서브넷 마스크)를 넣는다.\n3. 제외 추가: 배포하지 않을 주소의 시작과 끝을 넣고 **추가**를 누른다.\n4. 임대 기간: 일, 시간, 분을 넣는다. 처음 값은 8일이다.\n5. DHCP 옵션 구성: 지금 구성할지 나중에 할지 고른다.\n6. 옵션을 지금 구성하면 라우터(기본 게이트웨이), 도메인 이름 및 DNS 서버, WINS 서버, 범위 활성화 순으로 이어진다.\n\n> 지시문에 옵션 이야기가 없으면 옵션 구성에서 '아니요'를 고른다. 이 경우 범위가 비활성 상태로 만들어지므로, 활성화하라는 지시가 있으면 범위를 오른쪽 단추로 눌러 활성화한다.\n\n## 칸별 주의점\n| 칸 | 주의점 |\n|---|---|\n| 시작·끝 주소 | 네트워크 주소와 브로드캐스트 주소는 넣지 않는다 |\n| 길이 | 프리픽스 숫자이다. 24를 넣으면 마스크가 255.255.255.0이 된다 |\n| 제외 주소 | 주소 하나만 제외할 때는 시작 칸에만 넣어도 된다 |\n| 임대 기간 | 36시간은 1일 12시간처럼 일과 시간으로 나눈다 |\n\n## 입력 예\n```\n이름: LAN1    설명: 사무실\n분배할 주소: 192.168.60.0/26 에서 사용할 수 있는 모든 주소\n제외: 앞쪽 주소 5개\n임대 기간: 8시간\n```\n\n/26은 블록 크기가 64이므로 범위는 0~63이다. 네트워크 주소 0과 브로드캐스트 주소 63을 빼면 다음과 같다.\n\n| 항목 | 값 |\n|---|---|\n| 시작 IP 주소 | 192.168.60.1 |\n| 끝 IP 주소 | 192.168.60.62 |\n| 길이 / 서브넷 마스크 | 26 / 255.255.255.192 |\n| 제외 범위 | 192.168.60.1 ~ 192.168.60.5 |\n| 임대 기간 | 0일 8시간 0분 |\n\n## 옵션 번호\n| 번호 | 이름 | 넣는 값 |\n|---|---|---|\n| 003 | 라우터 | 기본 게이트웨이의 IP 주소 |\n| 006 | DNS 서버 | DNS 서버의 IP 주소 |\n| 015 | DNS 도메인 이름 | 클라이언트가 쓸 도메인 이름 |\n\n- **서버 옵션**은 그 서버의 모든 범위에, **범위 옵션**은 그 범위에만 적용된다.\n- 같은 옵션이 겹치면 더 좁은 쪽이 이긴다. 범위 옵션은 서버 옵션보다, 예약에 준 옵션은 범위 옵션보다 우선한다.\n\n## 제외와 예약 구분\n| 구분 | 뜻 | 필요한 값 |\n|---|---|---|\n| 제외 | 범위 안의 주소를 아예 나누어 주지 않는다. 고정 IP를 쓰는 서버의 주소에 쓴다 | 시작·끝 주소 |\n| 예약 | 정해진 장치에 늘 같은 주소를 준다 | 예약 이름, IP 주소, MAC 주소 |\n\n도메인 환경에서는 Active Directory에서 **권한 부여**를 받은 DHCP 서버만 주소를 임대할 수 있다.\n\n> 암기: 이름 → 주소 범위 → 제외 → 임대 기간 → 옵션 → 활성화. 옵션은 3 라우터, 6 DNS, 15 도메인.",
   "keyPoints": [
    "새 범위 마법사는 이름, 주소 범위, 제외, 임대 기간, 옵션, 활성화 순이다.",
    "길이 칸에는 프리픽스 숫자를 넣으며 서브넷 마스크와 서로 맞아야 한다.",
    "옵션 003은 라우터, 006은 DNS 서버, 015는 DNS 도메인 이름이다.",
    "제외는 나누어 주지 않을 주소이고, 예약은 MAC 주소로 특정 장치에 같은 주소를 주는 것이다.",
    "범위의 시작과 끝에는 네트워크 주소와 브로드캐스트 주소를 넣지 않는다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn: DHCP 서버 설치 및 구성",
     "url": "https://learn.microsoft.com/ko-kr/windows-server/networking/technologies/dhcp/quickstart-install-configure-dhcp-server"
    },
    {
     "title": "Microsoft Learn: Configure DHCP options",
     "url": "https://learn.microsoft.com/en-us/training/modules/deploy-manage-dynamic-host-configuration-protocol/4-configure-dynamic-host-configuration-protocol-options"
    },
    {
     "title": "Microsoft Learn: Modify Default Lease Durations for a Scope",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/dd183665(v=ws.10)"
    }
   ]
  },
  {
   "id": "kp2-u01-c03",
   "summary": "DNS 관리자에서 조회 영역을 만들고, SOA 값과 레코드를 넣는 작업이다. 시간 단위 환산, 역방향 영역 이름, 레코드 종류 고르기를 정확히 해야 한다.",
   "body": "## 영역 만들기\n| 구분 | 하는 일 | 영역 이름 예 |\n|---|---|---|\n| 정방향 조회 영역 | 이름 → IP 주소 | `test.kr` |\n| 역방향 조회 영역 | IP 주소 → 이름 | `10.168.192.in-addr.arpa` |\n\n새 영역 마법사에서 정하는 것은 다음과 같다.\n\n- **영역 형식**: 주 영역(원본을 직접 관리), 보조 영역(다른 서버의 복사본), 스텁 영역(그 영역의 이름 서버 정보만 가짐)\n- **영역 이름**: 지시문의 도메인 이름\n- **동적 업데이트**: 보안된 업데이트만 허용(AD 통합 영역에서만), 모두 허용, 허용 안 함\n\n### 역방향 영역 이름\n네트워크 부분의 숫자를 **거꾸로** 쓰고 `in-addr.arpa` 를 붙인다. 192.168.10.0/24는 `10.168.192.in-addr.arpa` 이다. 마법사의 네트워크 ID 칸에는 뒤집지 않은 `192.168.10` 을 넣으며, 이름은 자동으로 만들어진다.\n\n## SOA(권한 시작) 값\n영역의 속성에서 '권한 시작(SOA)' 탭을 연다.\n\n| 항목 | 뜻 | 윈도 기본값 |\n|---|---|---|\n| 일련 번호 | 영역이 바뀔 때마다 커지는 번호. 보조 서버는 이 번호가 커졌으면 새로 받아 간다 | |\n| 주 서버 | 영역의 원본을 가진 서버 이름 | |\n| 책임자 | 관리자 메일 주소. `@` 대신 점을 쓴다 | |\n| 새로 고침 간격 | 보조 서버가 변경을 확인하는 간격 | 15분 |\n| 다시 시도 간격 | 확인에 실패했을 때 다시 해 보는 간격 | 10분 |\n| 만료 | 이 시간 동안 확인하지 못하면 보조 서버가 응답을 멈춘다 | 1일 |\n| 최소(기본) TTL | 다른 서버가 레코드를 캐시에 두는 기본 시간 | 1시간 |\n\n책임자가 `admin@test.kr` 이면 `admin.test.kr` 로 적는다.\n\n### 초 단위 환산\n| 시간 | 초 |\n|---|---|\n| 1분 | 60 |\n| 10분 | 600 |\n| 15분 | 900 |\n| 1시간 | 3600 |\n| 1일 | 86400 |\n\n예: 지시문이 7200초이면 7200 ÷ 3600 = 2시간이다. 단위를 고르는 칸이 있으면 숫자와 단위를 함께 확인한다.\n\n## 레코드 추가\n| 메뉴 | 레코드 | 넣는 값 |\n|---|---|---|\n| 새 호스트 | A (IPv6는 AAAA) | 이름과 IP 주소 |\n| 새 별칭 | CNAME | 별칭 이름과 대상 호스트의 전체 이름 |\n| 새 메일 교환기 | MX | 메일 서버의 전체 이름과 우선 순위 |\n| 새 포인터 | PTR | IP 주소와 호스트 이름 (역방향 영역) |\n\n- MX의 우선 순위는 **숫자가 작을수록 먼저** 쓰인다. 10과 20이 있으면 10인 서버로 먼저 보낸다.\n- 호스트 이름 칸에는 `www` 처럼 앞부분만 넣는다. 영역 이름은 자동으로 붙는다.\n- IP 주소가 주어지면 호스트(A), 다른 이름을 가리키라고 하면 별칭(CNAME)이다.\n\n## 이름 끝의 점\n`www.test.kr.` 처럼 끝에 점을 찍으면 최상위까지 다 적은 완전한 이름(FQDN)이라는 뜻이다. 영역 파일에서 점을 빠뜨리면 뒤에 영역 이름이 한 번 더 붙어 `www.test.kr.test.kr.` 이 된다.\n\n> 암기: 15분 900, 1시간 3600, 1일 86400. 역방향은 거꾸로 + in-addr.arpa.",
   "keyPoints": [
    "역방향 영역 이름은 네트워크 숫자를 거꾸로 쓰고 in-addr.arpa를 붙인다.",
    "SOA의 책임자 메일 주소는 @를 점으로 바꾸어 적는다.",
    "1시간은 3600초, 1일은 86400초이다.",
    "IP 주소를 연결하면 A, 다른 이름을 가리키면 CNAME, 메일 서버는 MX, IP에서 이름을 찾는 것은 PTR이다.",
    "MX는 우선 순위 숫자가 작은 서버를 먼저 쓴다.",
    "보조 서버는 일련 번호가 커졌을 때 영역을 새로 받아 간다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn: DNS 영역 관리",
     "url": "https://learn.microsoft.com/ko-kr/windows-server/networking/dns/manage-dns-zones"
    },
    {
     "title": "Microsoft Learn: DNS 리소스 레코드 관리",
     "url": "https://learn.microsoft.com/ko-kr/windows-server/networking/dns/manage-resource-records"
    },
    {
     "title": "Microsoft Learn: Modify the SOA Resource Record for a Zone",
     "url": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc816941(v=ws.10)"
    }
   ]
  },
  {
   "id": "kp2-u01-c04",
   "summary": "IIS 관리자에서 웹 사이트를 추가하고 기본 문서, 접근 제한, 로그, 연결 제한을 설정하는 작업이다. 지시문의 말이 어느 기능에 해당하는지 찾고 값을 옮기는 것이 핵심이다.",
   "body": "## 웹 사이트 추가\n'사이트'를 오른쪽 단추로 눌러 '웹 사이트 추가'를 고른다.\n\n| 칸 | 넣는 값 |\n|---|---|\n| 사이트 이름 | IIS 관리자에서 구별하는 이름 |\n| 실제 경로 | 웹 파일이 있는 폴더. 예: `D:\\web` |\n| 종류(바인딩) | http 또는 https |\n| IP 주소 | 요청을 받을 서버의 IP. 지시가 없으면 '지정하지 않은 모든 IP' |\n| 포트 | http 기본값은 80, https는 443 |\n| 호스트 이름 | `www.test.kr` 처럼 접속할 때 쓰는 이름 |\n\n바인딩은 IP 주소, 포트, 호스트 이름의 묶음이다. IP와 포트가 같아도 **호스트 이름**이 다르면 한 서버에 여러 사이트를 둘 수 있다. 포트를 8080으로 바꾸면 `http://www.test.kr:8080` 처럼 주소에 포트를 붙여 접속한다.\n\n## 지시문의 말과 기능 이름\n| 지시 | IIS의 기능 |\n|---|---|\n| 파일 이름 없이 접속했을 때 보여 줄 파일 지정 | 기본 문서 |\n| 폴더 안의 파일 목록을 보여 줌 | 디렉터리 검색 |\n| 특정 IP나 대역의 접속 허용·거부 | IP 주소 및 도메인 제한 |\n| 접속 기록의 형식과 위치 | 로깅 |\n| 동시 연결 수, 연결 시간 제한 | 사이트의 고급 설정 → 제한 |\n| 사이트를 실행하는 프로세스 분리 | 응용 프로그램 풀 |\n\n## 기본 문서\n목록의 **위에서부터** 차례로 찾아 처음 발견한 파일을 보여 준다. IIS의 처음 목록은 Default.htm, Default.asp, index.htm, index.html, iisstart.htm 순이다. 원하는 파일이 먼저 나오게 하려면 '위로 이동'으로 순서를 올린다.\n\n예: 폴더에 index.html과 iisstart.htm만 있으면, 앞의 세 파일은 없으므로 index.html이 나온다.\n\n디렉터리 검색은 처음에는 꺼져 있다. 기본 문서가 없고 디렉터리 검색을 켜 두었다면 파일 목록이 보인다.\n\n## IP 주소 및 도메인 제한\n작업 창에서 '허용 항목 추가' 또는 '거부 항목 추가'를 고르고, 주소 하나이면 IP 주소를, 대역이면 **네트워크 주소와 서브넷 마스크**를 넣는다.\n\n| 지시 | 넣는 값 |\n|---|---|\n| 192.168.5.7만 거부 | 거부 항목, 192.168.5.7 |\n| 192.168.5.0/24 거부 | 거부 항목, 192.168.5.0, 마스크 255.255.255.0 |\n\n항목은 목록 위에서부터 차례로 적용되고, 어느 항목에도 없는 클라이언트는 **기능 설정 편집**에서 정한 대로 처리된다. 처음 값은 허용이다. 따라서 '이 대역만 허용'하려면 허용 항목을 추가하고, 지정하지 않은 클라이언트의 액세스를 **거부**로 바꾸어야 한다.\n\n## 로깅과 제한\n- 로그 형식은 W3C(기본값), IIS, NCSA, 사용자 지정이 있다. W3C는 기록할 필드를 고를 수 있다.\n- 로그 파일의 기본 위치는 `%SystemDrive%\\inetpub\\logs\\LogFiles` 이고, 새 파일은 기본으로 하루마다 만든다.\n- 연결 시간 제한은 활동이 없는 연결을 끊기까지의 시간이다. 기본값은 2분(120초)이다.\n- 최대 동시 연결 수는 한꺼번에 연결할 수 있는 클라이언트 수이다.\n\n## 응용 프로그램 풀\n사이트를 실행하는 작업자 프로세스를 나누는 단위이다. 풀을 따로 쓰면 한 사이트의 장애가 다른 풀의 사이트에 번지지 않는다. 재활용은 정해진 조건에 따라 작업자 프로세스를 새로 시작하는 기능이다.\n\n> 메뉴 위치는 윈도 서버 판마다 조금 다를 수 있다. 위치보다 기능 이름과 넣을 값을 기억한다.",
   "keyPoints": [
    "바인딩은 IP 주소, 포트, 호스트 이름의 묶음이며, 호스트 이름이 다르면 같은 IP와 포트에 여러 사이트를 둘 수 있다.",
    "기본 문서는 목록의 위에서부터 찾아 처음 발견한 파일을 보여 준다.",
    "대역을 허용·거부할 때는 네트워크 주소와 서브넷 마스크를 넣는다.",
    "특정 대역만 허용하려면 허용 항목을 추가하고 지정하지 않은 클라이언트의 액세스를 거부로 바꾼다.",
    "로그 형식의 기본값은 W3C이고, 연결 시간 제한의 기본값은 120초이다."
   ],
   "sources": [
    {
     "title": "Microsoft Learn: IIS ipSecurity",
     "url": "https://learn.microsoft.com/en-us/iis/configuration/system.webserver/security/ipsecurity/"
    },
    {
     "title": "Microsoft Learn: IIS defaultDocument",
     "url": "https://learn.microsoft.com/en-us/iis/configuration/system.webserver/defaultdocument/"
    },
    {
     "title": "Microsoft Learn: IIS site limits",
     "url": "https://learn.microsoft.com/en-us/iis/configuration/system.applicationhost/sites/site/limits"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "kw3-u02-c02-q1",
   "conceptId": "kw3-u02-c02",
   "type": "mc",
   "stem": "다음은 ls -l 출력의 한 줄이다. 이 항목의 종류로 옳은 것은?",
   "code": "lrwxrwxrwx 1 root root 7 Jan  5 10:20 bin -> usr/bin",
   "choices": [
    "일반 파일",
    "디렉터리",
    "심벌릭 링크",
    "블록 장치 파일"
   ],
   "answer": 2,
   "explanation": "맨 앞 글자가 l이므로 다른 경로를 가리키는 심벌릭 링크이다. 이름 뒤의 화살표는 가리키는 대상을 보여 준다. 일반 파일은 -, 디렉터리는 d, 블록 장치는 b로 시작한다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u02-c02-q2",
   "conceptId": "kw3-u02-c02",
   "type": "mc",
   "stem": "app.log 파일에서 error라는 글자가 들어 있는 줄이 몇 줄인지 세는 명령으로 옳은 것은?",
   "choices": [
    "grep error app.log | wc -l",
    "find app.log -name error",
    "wc -l error | grep app.log",
    "sort error app.log"
   ],
   "answer": 0,
   "explanation": "grep이 error가 들어 있는 줄만 골라 출력하고, 파이프로 받은 wc -l이 그 줄 수를 센다. find -name은 이름이 error인 파일을 찾는 것이지 내용을 찾는 것이 아니다. wc -l error는 error라는 이름의 파일을 읽으려 한다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u02-c02-q3",
   "conceptId": "kw3-u02-c02",
   "type": "mc",
   "stem": "vi 편집기에서 수정한 내용을 저장하지 않고 강제로 끝내는 명령은?",
   "choices": [
    ":wq",
    ":w",
    ":set nu",
    ":q!"
   ],
   "answer": 3,
   "explanation": ":q!는 바뀐 내용을 버리고 종료한다. :wq는 저장한 뒤 종료하고, :w는 저장만 하며, :set nu는 줄 번호를 표시한다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u02-c02-q4",
   "conceptId": "kw3-u02-c02",
   "type": "mc",
   "stem": "/home 디렉터리를 gzip으로 압축하면서 home.tar.gz 파일 하나로 묶는 명령으로 옳은 것은?",
   "choices": [
    "tar -xzvf home.tar.gz /home",
    "tar -czvf home.tar.gz /home",
    "tar -tzvf home.tar.gz /home",
    "tar -cjvf home.tar.gz /home"
   ],
   "answer": 1,
   "explanation": "새로 묶을 때는 c, gzip 압축은 z, 파일 이름 지정은 f를 쓴다. x는 묶음을 풀고 t는 목록만 보여 준다. j는 gzip이 아니라 bzip2 압축이다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u02-c02-q5",
   "conceptId": "kw3-u02-c02",
   "type": "mc",
   "stem": "다음 명령을 차례로 실행했을 때 마지막 명령의 출력으로 옳은 것은? (a.txt는 처음에 없었다)",
   "code": "echo A > a.txt\necho B >> a.txt\necho C > a.txt\necho D >> a.txt\ncat a.txt",
   "choices": [
    "A, B, C, D가 한 줄씩 출력된다",
    "D만 출력된다",
    "C와 D가 한 줄씩 출력된다",
    "A와 D가 한 줄씩 출력된다"
   ],
   "answer": 2,
   "explanation": "세 번째 명령의 >는 파일을 새로 쓰므로 그때까지의 A와 B가 사라지고 C만 남는다. 네 번째 명령의 >>는 끝에 덧붙이므로 결과는 C와 D이다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u02-c02-q6",
   "conceptId": "kw3-u02-c02",
   "type": "short",
   "stem": "웹 서버 로그에 새로 기록되는 줄을 실시간으로 계속 지켜보려고 한다. 빈칸에 들어갈 명령 이름을 쓰시오.",
   "code": "(      ) -f /var/log/httpd/access_log",
   "labels": [
    "명령"
   ],
   "answers": [
    [
     "tail",
     "tail명령"
    ]
   ],
   "explanation": "tail은 파일의 끝부분을 보여 주는 명령이고, -f 옵션을 주면 파일에 덧붙는 내용을 계속 표시한다. head는 파일의 앞부분을 보여 준다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u02-c03-q1",
   "conceptId": "kw3-u02-c03",
   "type": "mc",
   "stem": "ls -l로 본 파일 권한이 -rwxr-xr-- 일 때 이를 숫자로 나타낸 것은?",
   "choices": [
    "754",
    "755",
    "744",
    "654"
   ],
   "answer": 0,
   "explanation": "소유자 rwx는 4+2+1=7, 그룹 r-x는 4+1=5, 그 밖의 사용자 r--는 4이므로 754이다. 755라면 마지막 세 글자가 r-x여야 한다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u02-c03-q2",
   "conceptId": "kw3-u02-c03",
   "type": "mc",
   "stem": "umask 값이 027일 때 새로 만드는 일반 파일과 디렉터리의 권한을 차례대로 적은 것은?",
   "choices": [
    "644, 755",
    "650, 750",
    "640, 750",
    "637, 750"
   ],
   "answer": 2,
   "explanation": "파일은 666에서 그룹의 w와 그 밖의 사용자의 rwx를 빼 640이 된다. 디렉터리는 777에서 같은 권한을 빼 750이 된다. 644와 755는 umask가 022일 때의 값이다.",
   "difficulty": 3
  },
  {
   "id": "kw3-u02-c03-q3",
   "conceptId": "kw3-u02-c03",
   "type": "mc",
   "stem": "사용자 kim이 이미 속해 있는 보조 그룹을 그대로 유지하면서 web 그룹에도 넣으려고 한다. 알맞은 명령은?",
   "choices": [
    "usermod -G web kim",
    "groupadd web kim",
    "useradd -G web kim",
    "usermod -aG web kim"
   ],
   "answer": 3,
   "explanation": "-a는 -G와 함께 써서 기존 보조 그룹에 더하라는 뜻이다. -a 없이 -G만 쓰면 목록에 적지 않은 보조 그룹에서 빠진다. useradd는 새 사용자를, groupadd는 새 그룹을 만드는 명령이다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u02-c03-q4",
   "conceptId": "kw3-u02-c03",
   "type": "mc",
   "stem": "/etc/passwd에서 다음 줄의 세 번째 필드 1002가 나타내는 것은?",
   "code": "lee:x:1002:100:Lee:/home/lee:/bin/bash",
   "choices": [
    "기본 그룹 번호(GID)",
    "사용자 번호(UID)",
    "암호를 마지막으로 바꾼 날짜",
    "로그인 셸 번호"
   ],
   "answer": 1,
   "explanation": "필드는 이름, 암호 자리, UID, GID, 설명, 홈 디렉터리, 로그인 셸 순이다. 세 번째인 1002는 UID이고 네 번째인 100이 GID이다. 암호 변경일은 /etc/shadow에 있다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u02-c03-q5",
   "conceptId": "kw3-u02-c03",
   "type": "mc",
   "stem": "여러 사용자가 함께 쓰는 디렉터리에서, 파일을 만든 사람이 아닌 일반 사용자가 그 파일을 지우지 못하게 하려고 한다. 디렉터리에 줄 특수 권한은?",
   "choices": [
    "Sticky bit",
    "SetUID",
    "SetGID",
    "umask"
   ],
   "answer": 0,
   "explanation": "Sticky bit가 걸린 디렉터리의 파일은 파일 소유자, 디렉터리 소유자, root만 지우거나 이름을 바꿀 수 있다. /tmp가 대표적인 예이다. SetUID와 SetGID는 실행할 때의 권한이나 그룹 상속에 관한 것이고, umask는 새 파일의 기본 권한을 정하는 값이다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u02-c03-q6",
   "conceptId": "kw3-u02-c03",
   "type": "short",
   "stem": "report.txt의 권한을 소유자는 읽기와 쓰기, 그룹은 읽기만, 그 밖의 사용자는 아무 권한도 없도록 바꾸려고 한다. 빈칸에 들어갈 세 자리 숫자를 쓰시오.",
   "code": "chmod (      ) report.txt",
   "labels": [
    "숫자"
   ],
   "answers": [
    [
     "640",
     "0640"
    ]
   ],
   "explanation": "소유자는 4+2=6, 그룹은 4, 그 밖의 사용자는 0이므로 640이다. r=4, w=2, x=1을 더해 구한다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u02-c04-q1",
   "conceptId": "kw3-u02-c04",
   "type": "mc",
   "stem": "crontab에 다음과 같이 적었다. backup.sh가 실행되는 때로 옳은 것은?",
   "code": "30 4 * * 5 /root/backup.sh",
   "choices": [
    "매월 5일 4시 30분",
    "매일 4시 30분과 5시 30분",
    "매주 금요일 4시 30분",
    "매주 금요일 30시 4분"
   ],
   "answer": 2,
   "explanation": "필드는 분, 시, 일, 월, 요일 순이므로 30분, 4시, 모든 일, 모든 월, 금요일(5)이다. 매월 5일이라면 5가 세 번째 필드에 있어야 한다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u02-c04-q2",
   "conceptId": "kw3-u02-c04",
   "type": "mc",
   "stem": "프로세스가 가로채거나 무시할 수 없어, 응답하지 않는 프로세스를 강제로 끝낼 때 쓰는 신호는?",
   "choices": [
    "1번 SIGHUP",
    "2번 SIGINT",
    "15번 SIGTERM",
    "9번 SIGKILL"
   ],
   "answer": 3,
   "explanation": "SIGKILL(9)은 프로세스가 처리 방법을 바꿀 수 없어 곧바로 종료된다. SIGTERM(15)은 kill의 기본값이지만 프로세스가 받아서 정리하거나 무시할 수 있다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u02-c04-q3",
   "conceptId": "kw3-u02-c04",
   "type": "mc",
   "stem": "지금 상태는 그대로 두고, 서버를 다시 부팅할 때 httpd가 자동으로 시작되도록 설정하는 명령은?",
   "choices": [
    "systemctl start httpd",
    "systemctl enable httpd",
    "systemctl restart httpd",
    "systemctl status httpd"
   ],
   "answer": 1,
   "explanation": "enable은 부팅할 때 자동으로 시작되게 등록한다. start는 지금 시작할 뿐 재부팅 뒤의 자동 시작과는 관계가 없다. restart는 다시 시작, status는 상태 확인이다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u02-c04-q4",
   "conceptId": "kw3-u02-c04",
   "type": "mc",
   "stem": "사용자들의 로그인과 로그아웃 기록이 담긴 /var/log/wtmp의 내용을 확인하는 명령은?",
   "choices": [
    "last",
    "lastb",
    "history",
    "uptime"
   ],
   "answer": 0,
   "explanation": "last는 wtmp를 읽어 로그인 기록을 보여 준다. lastb는 실패한 로그인 기록인 btmp를 읽는다. history는 입력했던 명령 목록, uptime은 가동 시간과 평균 부하를 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u02-c04-q5",
   "conceptId": "kw3-u02-c04",
   "type": "mc",
   "stem": "rpm 명령에서 패키지가 이미 설치되어 있으면 업그레이드하고, 설치되어 있지 않으면 새로 설치하는 것은?",
   "choices": [
    "rpm -Fvh 패키지파일",
    "rpm -e 패키지이름",
    "rpm -Uvh 패키지파일",
    "rpm -qa"
   ],
   "answer": 2,
   "explanation": "-U는 업그레이드이며 이전 판이 없으면 새로 설치한다. -F는 이전 판이 설치된 경우에만 업그레이드한다. -e는 삭제, -qa는 설치된 패키지 전체 목록이다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u02-c04-q6",
   "conceptId": "kw3-u02-c04",
   "type": "short",
   "stem": "오래 걸리는 작업을 포그라운드에서 실행하다가 Ctrl+Z로 멈추었다. 이 작업을 백그라운드에서 이어서 실행하게 하는 명령 이름을 쓰시오.",
   "labels": [
    "명령"
   ],
   "answers": [
    [
     "bg",
     "bg명령",
     "bg %1"
    ]
   ],
   "explanation": "bg는 멈춘 작업을 백그라운드에서 계속 실행한다. fg는 작업을 포그라운드로 가져오고, jobs는 작업 목록을 보여 준다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u02-c05-q1",
   "conceptId": "kw3-u02-c05",
   "type": "mc",
   "stem": "Apache 설정 파일에서 웹 문서가 놓이는 최상위 디렉터리를 지정하는 지시자는?",
   "choices": [
    "ServerRoot",
    "DocumentRoot",
    "DirectoryIndex",
    "ErrorLog"
   ],
   "answer": 1,
   "explanation": "DocumentRoot는 클라이언트에 보여 줄 웹 문서의 최상위 디렉터리이다. ServerRoot는 설정과 로그 등 서버 자체의 기준 디렉터리이고, DirectoryIndex는 디렉터리를 요청받았을 때 보여 줄 파일 이름이다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u02-c05-q2",
   "conceptId": "kw3-u02-c05",
   "type": "mc",
   "stem": "리눅스 서버가 모든 ping 요청에 응답하지 않게 하는 명령은?",
   "choices": [
    "echo 0 > /proc/sys/net/ipv4/icmp_echo_ignore_all",
    "echo 1 > /proc/sys/net/ipv4/ip_forward",
    "echo 0 > /proc/sys/net/ipv4/ip_forward",
    "echo 1 > /proc/sys/net/ipv4/icmp_echo_ignore_all"
   ],
   "answer": 3,
   "explanation": "icmp_echo_ignore_all이 1이면 ICMP 에코 요청을 모두 무시한다. 0은 응답하는 상태로 되돌리는 값이다. ip_forward는 패킷을 다른 인터페이스로 전달할지를 정하는 값으로 ping 응답과 관계가 없다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u02-c05-q3",
   "conceptId": "kw3-u02-c05",
   "type": "mc",
   "stem": "TCP Wrapper를 쓰는 서버의 설정이 다음과 같을 때 ssh 접속 결과로 옳은 것은?",
   "code": "[/etc/hosts.allow]\nsshd: 192.168.0.\n\n[/etc/hosts.deny]\nALL: ALL",
   "choices": [
    "192.168.0.5는 허용되고 10.0.0.5는 거부된다",
    "두 주소 모두 허용된다",
    "두 주소 모두 거부된다",
    "192.168.0.5는 거부되고 10.0.0.5는 허용된다"
   ],
   "answer": 0,
   "explanation": "hosts.allow를 먼저 검사하므로 192.168.0.으로 시작하는 192.168.0.5는 그 자리에서 허용된다. 10.0.0.5는 hosts.allow에 맞는 항목이 없어 hosts.deny로 넘어가고 ALL: ALL에 걸려 거부된다.",
   "difficulty": 3
  },
  {
   "id": "kw3-u02-c05-q4",
   "conceptId": "kw3-u02-c05",
   "type": "mc",
   "stem": "리눅스에서 이름 풀이에 사용할 DNS 서버의 주소를 적는 파일은?",
   "choices": [
    "/etc/services",
    "/etc/hosts",
    "/etc/resolv.conf",
    "/etc/exports"
   ],
   "answer": 2,
   "explanation": "/etc/resolv.conf에 nameserver와 DNS 서버 주소를 적는다. /etc/hosts는 IP와 이름을 직접 대응시키는 표이고, /etc/services는 서비스와 포트 번호, /etc/exports는 NFS 공유 목록이다.",
   "difficulty": 1
  },
  {
   "id": "kw3-u02-c05-q5",
   "conceptId": "kw3-u02-c05",
   "type": "mc",
   "stem": "서비스와 그 설정 파일을 짝지은 것으로 옳지 않은 것은?",
   "choices": [
    "NFS - /etc/exports",
    "BIND - named.conf",
    "Samba - smb.conf",
    "vsftpd - httpd.conf"
   ],
   "answer": 3,
   "explanation": "httpd.conf는 Apache 웹 서버의 설정 파일이고, vsftpd의 설정 파일은 vsftpd.conf이다. 나머지는 모두 바르게 짝지어졌다.",
   "difficulty": 2
  },
  {
   "id": "kw3-u02-c05-q6",
   "conceptId": "kw3-u02-c05",
   "type": "short",
   "stem": "리눅스 서버의 폴더를 윈도 PC와 공유하려고 smb.conf 파일을 수정했다. 이 파일을 설정 파일로 쓰는 서버 프로그램의 이름을 쓰시오. (프로토콜 이름인 SMB는 답이 아니다)",
   "labels": [
    "프로그램"
   ],
   "answers": [
    [
     "samba",
     "삼바",
     "samba(삼바)",
     "삼바(samba)"
    ]
   ],
   "explanation": "Samba는 윈도의 파일·프린터 공유 방식을 리눅스에서 쓸 수 있게 하는 서비스이며 설정 파일은 smb.conf이다. NFS는 주로 유닉스·리눅스끼리의 공유에 쓴다.",
   "difficulty": 1
  },
  {
   "id": "kw4-u01-c04-q1",
   "conceptId": "kw4-u01-c04",
   "type": "mc",
   "stem": "MAC 주소에 대한 설명으로 옳은 것은?",
   "choices": [
    "32비트이며 네트워크 관리자가 부서별로 할당한다",
    "48비트이며 앞 24비트는 제조사 식별 번호이다",
    "48비트이며 뒤 24비트는 국가 번호이다",
    "128비트이며 라우터가 자동으로 할당한다"
   ],
   "answer": 1,
   "explanation": "MAC 주소는 48비트이고 앞 24비트(OUI)는 IEEE가 제조사에 할당한다. 뒤 24비트는 제조사가 카드마다 붙이는 번호이다. 32비트는 IPv4, 128비트는 IPv6 주소의 길이이다.",
   "difficulty": 1
  },
  {
   "id": "kw4-u01-c04-q2",
   "conceptId": "kw4-u01-c04",
   "type": "mc",
   "stem": "병렬 SCSI 버스의 양 끝에 종단 저항(터미네이터)을 다는 이유는?",
   "choices": [
    "장치마다 ID를 자동으로 나누어 주기 위해",
    "전송 데이터를 암호화하기 위해",
    "버스 끝에서 신호가 반사되는 것을 막기 위해",
    "연결할 수 있는 장치 수를 두 배로 늘리기 위해"
   ],
   "answer": 2,
   "explanation": "버스 끝이 열려 있으면 신호가 되돌아와 파형이 일그러지고 데이터가 손실될 수 있다. 종단 저항은 이 반사를 막는다. 장치 수는 버스의 규격으로 정해지고 종단 저항과는 관계가 없다.",
   "difficulty": 2
  },
  {
   "id": "kw4-u01-c04-q3",
   "conceptId": "kw4-u01-c04",
   "type": "mc",
   "stem": "건물 사이는 광케이블, 건물 안은 UTP 케이블로 배선되어 있다. 전기 신호와 광 신호를 서로 바꾸어 두 매체를 이어 주는 기기는?",
   "choices": [
    "미디어 컨버터",
    "모뎀",
    "리피터",
    "VPN 장비"
   ],
   "answer": 0,
   "explanation": "미디어 컨버터는 UTP의 전기 신호와 광케이블의 광 신호를 서로 변환한다. 모뎀은 디지털과 아날로그 신호를 변환하고, 리피터는 약해진 신호를 재생한다. VPN 장비는 공중망에 암호화된 통로를 만든다.",
   "difficulty": 2
  },
  {
   "id": "kw4-u01-c04-q4",
   "conceptId": "kw4-u01-c04",
   "type": "mc",
   "stem": "관리자가 퇴근 후 꺼져 있는 사내 PC들을 네트워크를 통해 켠 뒤 업데이트하려고 한다. 이때 필요한 NIC의 기능은?",
   "choices": [
    "티밍",
    "LUN",
    "NAT",
    "WOL"
   ],
   "answer": 3,
   "explanation": "WOL(Wake-on-LAN)은 NIC가 매직 패킷을 받으면 컴퓨터를 켜는 기능이다. 티밍은 여러 NIC를 묶는 기능, LUN은 저장 장치 안의 논리 단위 번호, NAT는 IP 주소를 변환하는 기술이다.",
   "difficulty": 2
  },
  {
   "id": "kw4-u01-c04-q5",
   "conceptId": "kw4-u01-c04",
   "type": "short",
   "stem": "전용 광 장비 없이 기존 TCP/IP 네트워크를 이용해 SCSI 명령을 전송하여 원격 저장 장치를 쓰는 기술의 이름을 쓰시오.",
   "labels": [
    "기술"
   ],
   "answers": [
    [
     "iscsi",
     "internetscsi",
     "인터넷scsi",
     "아이스카시",
     "internet small computer system interface",
     "internet small computer systems interface"
    ]
   ],
   "explanation": "iSCSI는 SCSI 명령을 TCP/IP로 실어 보낸다. 파이버 채널은 전용 장비로 고속 SAN을 구성하고, SAS는 서버 안팎의 디스크를 직렬로 직접 연결하는 규격이다.",
   "difficulty": 2
  },
  {
   "id": "kw4-u02-c04-q1",
   "conceptId": "kw4-u02-c04",
   "type": "mc",
   "stem": "스위치가 받은 프레임의 목적지 MAC 주소가 MAC 주소 테이블에 없을 때 하는 동작은?",
   "choices": [
    "프레임을 버리고 송신자에게 오류를 알린다",
    "프레임을 기본 게이트웨이로 보낸다",
    "테이블에 있는 첫 번째 포트로 보낸다",
    "들어온 포트를 제외한 모든 포트로 내보낸다"
   ],
   "answer": 3,
   "explanation": "목적지를 모르는 프레임은 플러딩하여 들어온 포트를 뺀 모든 포트로 내보낸다. 목적지 장비가 응답하면 그 프레임의 출발지 주소로 포트를 학습한다. 기본 게이트웨이는 3계층에서 쓰는 개념이다.",
   "difficulty": 2
  },
  {
   "id": "kw4-u02-c04-q2",
   "conceptId": "kw4-u02-c04",
   "type": "mc",
   "stem": "세 스위치의 브리지 ID가 다음과 같을 때 STP의 루트 브리지로 선출되는 것은?",
   "code": "SW1  우선순위 32768  MAC 00-00-00-00-00-01\nSW2  우선순위  8192  MAC 00-00-00-00-00-2B\nSW3  우선순위  8192  MAC 00-00-00-00-00-3C",
   "choices": [
    "SW1",
    "SW2",
    "SW3",
    "SW1과 SW3이 함께 선출된다"
   ],
   "answer": 1,
   "explanation": "우선순위를 먼저 비교해 가장 작은 값을 고른다. SW2와 SW3이 8192로 같으므로 MAC 주소가 더 작은 SW2가 루트 브리지가 된다. SW1은 MAC 주소가 가장 작지만 우선순위 값이 커서 밀린다.",
   "difficulty": 3
  },
  {
   "id": "kw4-u02-c04-q3",
   "conceptId": "kw4-u02-c04",
   "type": "mc",
   "stem": "프레임의 앞부분 64바이트까지 받은 뒤 전송을 시작하여, 충돌로 잘린 프레임을 걸러 내는 스위칭 방식은?",
   "choices": [
    "프래그먼트 프리",
    "컷스루",
    "저장 후 전송",
    "라운드 로빈"
   ],
   "answer": 0,
   "explanation": "프래그먼트 프리는 이더넷 최소 프레임 크기인 64바이트까지 확인한다. 컷스루는 목적지 주소만 읽고 바로 보내며, 저장 후 전송은 프레임 전체를 받아 오류를 검사한다. 라운드 로빈은 부하 분산 방식이다.",
   "difficulty": 2
  },
  {
   "id": "kw4-u02-c04-q4",
   "conceptId": "kw4-u02-c04",
   "type": "mc",
   "stem": "스위치의 특정 포트를 오가는 트래픽을 패킷 분석기로 살펴보려고 한다. 그 트래픽을 분석기가 연결된 포트로 복사해 주는 기능은?",
   "choices": [
    "링크 집성",
    "에이징",
    "포트 미러링",
    "업링크"
   ],
   "answer": 2,
   "explanation": "포트 미러링은 지정한 포트의 트래픽 사본을 다른 포트로 보내는 기능이다. 스위치는 목적지 포트로만 프레임을 보내므로 이 기능이 없으면 다른 포트의 통신을 볼 수 없다. 링크 집성은 여러 링크를 묶는 기능, 에이징은 오래된 주소를 지우는 동작이다.",
   "difficulty": 1
  },
  {
   "id": "kw4-u02-c04-q5",
   "conceptId": "kw4-u02-c04",
   "type": "short",
   "stem": "스위치를 여러 경로로 연결했을 때 생기는 루프를 막기 위해 일부 포트를 논리적으로 차단하는 프로토콜의 이름(또는 영문 약어)을 쓰시오.",
   "labels": [
    "프로토콜"
   ],
   "answers": [
    [
     "stp",
     "스패닝트리",
     "스패닝트리프로토콜",
     "spanningtreeprotocol",
     "spanningtree",
     "stp(spanningtreeprotocol)",
     "스패닝트리프로토콜(stp)"
    ]
   ],
   "explanation": "STP(Spanning Tree Protocol)는 여분의 경로를 막아 루프를 없애고, 쓰던 경로가 끊기면 막았던 포트를 연다. 수렴 속도를 높인 것이 RSTP이다.",
   "difficulty": 1
  },
  {
   "id": "kp1-u01-c02-q1",
   "conceptId": "kp1-u01-c02",
   "type": "short",
   "stem": "T568B 배열에서 짝수 핀에는 줄무늬가 없는 단색 심선이 들어간다. 각 핀에 들어갈 심선의 색을 쓰시오.",
   "labels": [
    "2번",
    "4번",
    "6번",
    "8번"
   ],
   "answers": [
    [
     "주황",
     "주황색",
     "오렌지",
     "orange",
     "주",
     "오렌지색"
    ],
    [
     "파랑",
     "파란색",
     "파랑색",
     "청색",
     "blue",
     "파",
     "블루"
    ],
    [
     "녹색",
     "녹",
     "초록",
     "초록색",
     "green",
     "그린"
    ],
    [
     "갈색",
     "갈",
     "브라운",
     "brown"
    ]
   ],
   "explanation": "T568B는 흰주황, 주황, 흰녹, 파랑, 흰파랑, 녹색, 흰갈색, 갈색 순이다. 녹색이 흰녹 바로 옆이 아니라 6번에 들어간다는 점에 주의한다.",
   "difficulty": 1
  },
  {
   "id": "kp1-u01-c02-q2",
   "conceptId": "kp1-u01-c02",
   "type": "short",
   "stem": "한쪽은 T568B, 반대쪽은 T568A로 만든 케이블을 테스터로 시험한다. 본체에서 다음 번호가 켜질 때 리모트에서 켜지는 번호를 쓰시오.",
   "labels": [
    "본체 1번",
    "본체 6번"
   ],
   "answers": [
    [
     "3",
     "3번"
    ],
    [
     "2",
     "2번"
    ]
   ],
   "explanation": "크로스 케이블은 1번이 3번으로, 2번이 6번으로, 3번이 1번으로, 6번이 2번으로 이어진다. 4·5·7·8번은 같은 번호로 이어진다.",
   "difficulty": 2
  },
  {
   "id": "kp1-u01-c02-q3",
   "conceptId": "kp1-u01-c02",
   "type": "mc",
   "stem": "Auto MDI-X 기능이 없는 장비를 연결할 때 크로스 케이블을 써야 하는 조합은?",
   "choices": [
    "PC와 스위치",
    "라우터와 스위치",
    "PC와 라우터의 이더넷 포트",
    "서버와 허브"
   ],
   "answer": 2,
   "explanation": "PC와 라우터는 송수신 핀 배치가 같으므로 크로스 케이블로 송신과 수신을 엇갈리게 이어야 한다. 나머지는 배치가 서로 다른 장비의 조합이므로 다이렉트 케이블을 쓴다.",
   "difficulty": 2
  },
  {
   "id": "kp1-u01-c02-q4",
   "conceptId": "kp1-u01-c02",
   "type": "short",
   "stem": "핀을 그대로 이어 주는 커플러로 케이블을 연결했다. 전체가 다이렉트인지 크로스인지 각각 쓰시오.",
   "labels": [
    "① 크로스 + 크로스",
    "② 다이렉트 + 크로스 + 다이렉트"
   ],
   "answers": [
    [
     "다이렉트",
     "다이렉트케이블",
     "스트레이트",
     "direct",
     "straight"
    ],
    [
     "크로스",
     "크로스케이블",
     "크로스오버",
     "cross",
     "crossover"
    ]
   ],
   "explanation": "크로스 케이블이 짝수 개이면 엇갈림이 제자리로 돌아와 전체가 다이렉트가 된다. ②는 크로스가 한 개이므로 전체가 크로스이다.",
   "difficulty": 2
  },
  {
   "id": "kp1-u01-c02-q5",
   "conceptId": "kp1-u01-c02",
   "type": "mc",
   "stem": "다이렉트 케이블을 만들어 시험했더니 7번만 본체에서는 켜지고 리모트에서는 켜지지 않았다. 나머지 번호는 모두 차례대로 켜졌다. 가장 알맞은 판단은?",
   "choices": [
    "7번 심선이 끊겼거나 커넥터 접점에 닿지 않았다",
    "한쪽을 T568A로 만들어 크로스 케이블이 되었다",
    "7번과 8번 심선의 자리가 서로 바뀌었다",
    "정상적으로 만들어진 케이블이다"
   ],
   "answer": 0,
   "explanation": "한 번호만 켜지지 않으면 그 심선의 단선이나 접촉 불량을 의심한다. 크로스로 만들었다면 1·2·3·6번의 순서가 달라지고, 두 심선이 바뀌었다면 켜지지 않는 것이 아니라 순서가 바뀌어 켜진다.",
   "difficulty": 2
  },
  {
   "id": "kp1-u01-c02-q6",
   "conceptId": "kp1-u01-c02",
   "type": "short",
   "stem": "양 끝을 모두 T568B로 만들려던 케이블을 시험했더니 본체가 1번부터 8번까지 차례로 켜질 때 리모트는 다음 순서로 켜졌다. 한쪽 끝에서 서로 자리가 바뀐 두 핀의 번호를 작은 수부터 쓰시오.",
   "code": "리모트: 1 - 2 - 3 - 5 - 4 - 6 - 7 - 8",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "4",
     "4번"
    ],
    [
     "5",
     "5번"
    ]
   ],
   "explanation": "다른 번호는 모두 제자리이고 4번과 5번만 바뀌어 켜졌다. 한쪽 끝에서 파랑과 흰파랑을 바꾸어 넣은 경우이므로 그쪽 커넥터를 잘라 내고 다시 만든다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c01-q1",
   "conceptId": "kp2-u01-c01",
   "type": "short",
   "stem": "지시문에 IP 주소가 다음과 같이 2진수로 주어졌다. IPv4 속성 창에 넣을 IP 주소를 10진수로 쓰시오.",
   "code": "10101100.00010000.00001010.10000010",
   "labels": [
    "IP 주소"
   ],
   "answers": [
    [
     "172.16.10.130"
    ]
   ],
   "explanation": "10101100은 128+32+8+4=172, 00010000은 16, 00001010은 8+2=10, 10000010은 128+2=130이다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c01-q2",
   "conceptId": "kp2-u01-c01",
   "type": "short",
   "stem": "다음 프리픽스를 서브넷 마스크로 바꾸어 쓰시오.",
   "labels": [
    "/22",
    "/26"
   ],
   "answers": [
    [
     "255.255.252.0"
    ],
    [
     "255.255.255.192"
    ]
   ],
   "explanation": "/22는 8+8+6비트이므로 세 번째 칸이 252이다. /26은 8+8+8+2비트이므로 네 번째 칸이 192이다.",
   "difficulty": 1
  },
  {
   "id": "kp2-u01-c01-q3",
   "conceptId": "kp2-u01-c01",
   "type": "short",
   "stem": "서버의 IP 주소는 192.168.20.77/26이고, 기본 게이트웨이는 이 네트워크에서 사용할 수 있는 마지막 주소라고 한다. 입력할 값을 쓰시오.",
   "labels": [
    "서브넷 마스크",
    "기본 게이트웨이"
   ],
   "answers": [
    [
     "255.255.255.192"
    ],
    [
     "192.168.20.126"
    ]
   ],
   "explanation": "/26의 마스크는 255.255.255.192이고 블록 크기는 64이다. 77은 64~127 구간에 들며 127은 브로드캐스트 주소이므로 쓸 수 있는 마지막 주소는 126이다.",
   "difficulty": 3
  },
  {
   "id": "kp2-u01-c01-q4",
   "conceptId": "kp2-u01-c01",
   "type": "mc",
   "stem": "지시문에 IP 주소와 서브넷 마스크 값만 주어지고, 적힌 항목만 설정하라고 한다. 기본 게이트웨이와 DNS 서버 칸은 처음부터 비어 있다. 알맞은 처리는?",
   "choices": [
    "기본 게이트웨이에 그 네트워크의 첫 번째 주소를 넣는다",
    "DNS 서버에 서버 자신의 IP를 넣는다",
    "기본 게이트웨이와 DNS 서버에 모두 0.0.0.0을 넣는다",
    "주어진 두 값만 넣고 나머지는 비워 둔다"
   ],
   "answer": 3,
   "explanation": "적힌 항목만 설정하라는 지시이므로 비어 있는 칸은 그대로 비워 둔다. 짐작으로 채운 값은 지시와 다른 설정이 된다.",
   "difficulty": 1
  },
  {
   "id": "kp2-u01-c01-q5",
   "conceptId": "kp2-u01-c01",
   "type": "mc",
   "stem": "한 네트워크 어댑터에 이미 설정한 IP 주소 외에 두 번째 IP 주소를 더 넣으려고 한다. IPv4 속성 창에서 알맞은 방법은?",
   "choices": [
    "고급을 눌러 IP 설정 탭에서 IP 주소를 추가한다",
    "보조 DNS 서버 칸에 두 번째 IP 주소를 넣는다",
    "IP 주소 칸에 쉼표로 이어 두 주소를 함께 적는다",
    "자동으로 IP 주소 받기를 선택한다"
   ],
   "answer": 0,
   "explanation": "IPv4 속성의 기본 화면에는 IP 주소를 하나만 넣을 수 있고, 추가할 주소는 고급의 IP 설정 탭에서 넣는다. 보조 DNS 서버 칸은 DNS 서버의 주소를 넣는 곳이다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c01-q6",
   "conceptId": "kp2-u01-c01",
   "type": "short",
   "stem": "다음 지시문을 보고 IPv4 속성 창의 각 칸에 넣을 값을 쓰시오.",
   "code": "IP 주소: 10.20.5.10/20\n기본 게이트웨이: 10.20.0.1\nDNS 서버: 10.20.0.53 (주), 10.20.0.54 (보조)",
   "labels": [
    "서브넷 마스크",
    "기본 설정 DNS 서버",
    "보조 DNS 서버"
   ],
   "answers": [
    [
     "255.255.240.0"
    ],
    [
     "10.20.0.53"
    ],
    [
     "10.20.0.54"
    ]
   ],
   "explanation": "/20은 8+8+4비트이므로 세 번째 칸이 240이다. 먼저 물어보는 주 DNS 서버를 기본 설정 DNS 서버 칸에, 나머지를 보조 DNS 서버 칸에 넣는다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c02-q1",
   "conceptId": "kp2-u01-c02",
   "type": "short",
   "stem": "다음 지시문을 보고 새 범위 마법사에 넣을 값을 쓰시오.",
   "code": "범위 이름: OFFICE\n분배할 주소: 192.168.50.0/25 에서 사용할 수 있는 모든 주소",
   "labels": [
    "시작 IP 주소",
    "끝 IP 주소",
    "서브넷 마스크"
   ],
   "answers": [
    [
     "192.168.50.1"
    ],
    [
     "192.168.50.126"
    ],
    [
     "255.255.255.128"
    ]
   ],
   "explanation": "/25의 마스크는 255.255.255.128이고 첫 네트워크의 범위는 0~127이다. 네트워크 주소 0과 브로드캐스트 주소 127을 빼면 1부터 126까지가 된다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c02-q2",
   "conceptId": "kp2-u01-c02",
   "type": "mc",
   "stem": "새 범위 마법사에서 지정하는 항목을 나오는 순서대로 적은 것은?",
   "choices": [
    "제외 주소 - IP 주소 범위 - 범위 이름 - 임대 기간",
    "범위 이름 - 임대 기간 - 제외 주소 - IP 주소 범위",
    "IP 주소 범위 - 범위 이름 - 임대 기간 - 제외 주소",
    "범위 이름 - IP 주소 범위 - 제외 주소 - 임대 기간"
   ],
   "answer": 3,
   "explanation": "이름과 설명을 넣은 뒤 나누어 줄 주소 범위를 정하고, 그 안에서 제외할 주소를 고른 다음 임대 기간을 정한다. 그 뒤에 옵션 구성과 활성화가 이어진다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c02-q3",
   "conceptId": "kp2-u01-c02",
   "type": "short",
   "stem": "클라이언트에 나누어 줄 정보와 DHCP 옵션 번호를 짝지으려고 한다. 각 항목의 옵션 번호를 쓰시오.",
   "labels": [
    "라우터(기본 게이트웨이)",
    "DNS 서버",
    "DNS 도메인 이름"
   ],
   "answers": [
    [
     "3",
     "003",
     "3번",
     "003번"
    ],
    [
     "6",
     "006",
     "6번",
     "006번"
    ],
    [
     "15",
     "015",
     "15번",
     "015번"
    ]
   ],
   "explanation": "003은 라우터, 006은 DNS 서버, 015는 DNS 도메인 이름이다. 006에는 DNS 서버의 IP 주소를, 015에는 도메인 이름 문자열을 넣는다.",
   "difficulty": 1
  },
  {
   "id": "kp2-u01-c02-q4",
   "conceptId": "kp2-u01-c02",
   "type": "short",
   "stem": "다음 지시문을 보고 제외 주소와 임대 기간 화면에 넣을 값을 쓰시오. 임대 기간의 시간은 24보다 작게 쓴다.",
   "code": "분배할 주소: 10.10.1.1 ~ 10.10.1.254\n제외: 범위의 앞쪽 주소 20개\n임대 기간: 54시간",
   "labels": [
    "제외 시작 IP 주소",
    "제외 끝 IP 주소",
    "임대 기간(일)",
    "임대 기간(시간)"
   ],
   "answers": [
    [
     "10.10.1.1"
    ],
    [
     "10.10.1.20"
    ],
    [
     "2",
     "2일"
    ],
    [
     "6",
     "6시간"
    ]
   ],
   "explanation": "앞쪽 20개는 10.10.1.1부터 10.10.1.20까지이다. 54시간은 24시간씩 두 번 빼면 6시간이 남으므로 2일 6시간이다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c02-q5",
   "conceptId": "kp2-u01-c02",
   "type": "mc",
   "stem": "회의실 프린터가 DHCP를 쓰면서도 늘 192.168.60.30을 받게 하려고 한다. 알맞은 설정은?",
   "choices": [
    "제외 범위에 192.168.60.30을 추가한다",
    "예약에 192.168.60.30과 프린터의 MAC 주소를 등록한다",
    "003 라우터 옵션에 192.168.60.30을 넣는다",
    "임대 기간을 가장 길게 늘린다"
   ],
   "answer": 1,
   "explanation": "예약은 MAC 주소로 장치를 구별해 늘 같은 IP를 주는 기능이다. 제외한 주소는 아무에게도 임대되지 않는다. 임대 기간을 늘려도 같은 주소가 보장되지는 않으며, 003은 기본 게이트웨이를 알려 주는 옵션이다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c02-q6",
   "conceptId": "kp2-u01-c02",
   "type": "short",
   "stem": "172.16.8.0/23 네트워크에서 사용할 수 있는 모든 주소를 DHCP로 나누어 주려고 한다. 넣을 값을 쓰시오.",
   "labels": [
    "끝 IP 주소",
    "서브넷 마스크"
   ],
   "answers": [
    [
     "172.16.9.254"
    ],
    [
     "255.255.254.0"
    ]
   ],
   "explanation": "/23은 세 번째 칸의 블록 크기가 2이므로 범위는 172.16.8.0부터 172.16.9.255까지이다. 마지막 주소는 브로드캐스트 주소이므로 끝 IP 주소는 172.16.9.254이다.",
   "difficulty": 3
  },
  {
   "id": "kp2-u01-c03-q1",
   "conceptId": "kp2-u01-c03",
   "type": "short",
   "stem": "192.168.200.0/24 네트워크의 역방향 조회 영역 이름을 전체로 쓰시오.",
   "labels": [
    "영역 이름"
   ],
   "answers": [
    [
     "200.168.192.in-addr.arpa",
     "200.168.192.in-addr.arpa."
    ]
   ],
   "explanation": "네트워크 부분인 192, 168, 200을 거꾸로 쓰고 in-addr.arpa를 붙인다. 마법사의 네트워크 ID 칸에 넣을 때는 뒤집지 않은 192.168.200을 쓴다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c03-q2",
   "conceptId": "kp2-u01-c03",
   "type": "short",
   "stem": "SOA 값을 다음과 같이 설정하라고 한다. 각 값을 초로 바꾸어 숫자만 쓰시오.",
   "code": "새로 고침 간격: 30분\n만료: 2일\n최소 TTL: 3시간",
   "labels": [
    "새로 고침 간격",
    "만료",
    "최소 TTL"
   ],
   "answers": [
    [
     "1800",
     "1800초",
     "1,800"
    ],
    [
     "172800",
     "172800초",
     "172,800"
    ],
    [
     "10800",
     "10800초",
     "10,800"
    ]
   ],
   "explanation": "30분은 30×60=1800초, 2일은 2×86400=172800초, 3시간은 3×3600=10800초이다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c03-q3",
   "conceptId": "kp2-u01-c03",
   "type": "mc",
   "stem": "www.test.kr의 호스트 레코드가 이미 있다. web.test.kr로 물어도 www.test.kr을 가리키게 하되 IP 주소를 따로 적지 않으려고 한다. 추가할 레코드는?",
   "choices": [
    "A",
    "PTR",
    "CNAME",
    "MX"
   ],
   "answer": 2,
   "explanation": "CNAME은 이미 있는 이름에 다른 이름(별칭)을 붙이는 레코드이다. A는 이름에 IP 주소를 직접 연결하고, PTR은 IP 주소에서 이름을 찾으며, MX는 메일 서버를 지정한다.",
   "difficulty": 1
  },
  {
   "id": "kp2-u01-c03-q4",
   "conceptId": "kp2-u01-c03",
   "type": "short",
   "stem": "SOA의 책임자 칸에 관리자 메일 주소 master@test.kr을 나타내려고 한다. 칸에 넣을 값을 쓰시오.",
   "labels": [
    "책임자"
   ],
   "answers": [
    [
     "master.test.kr",
     "master.test.kr."
    ]
   ],
   "explanation": "SOA의 책임자는 메일 주소의 @를 점으로 바꾸어 적는다. 따라서 master.test.kr이 된다.",
   "difficulty": 1
  },
  {
   "id": "kp2-u01-c03-q5",
   "conceptId": "kp2-u01-c03",
   "type": "mc",
   "stem": "test.kr 영역에 다음과 같이 두 개의 MX 레코드를 등록했다. 메일을 보내는 서버가 먼저 접속을 시도하는 곳은?",
   "code": "우선 순위 10  mail1.test.kr\n우선 순위 20  mail2.test.kr",
   "choices": [
    "mail2.test.kr, 숫자가 클수록 먼저 쓰이므로",
    "mail1.test.kr, 숫자가 작을수록 먼저 쓰이므로",
    "두 서버에 메일을 똑같이 복사해 보낸다",
    "이름의 글자 순서로 정한다"
   ],
   "answer": 1,
   "explanation": "MX의 우선 순위는 값이 작을수록 먼저 쓰인다. 따라서 10인 mail1을 먼저 시도하고, 접속할 수 없으면 20인 mail2를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c03-q6",
   "conceptId": "kp2-u01-c03",
   "type": "short",
   "stem": "다음 세 가지 지시에 맞는 레코드 종류를 영문 약어로 쓰시오.",
   "labels": [
    "① ftp라는 이름을 IP 주소 192.168.10.21에 연결한다",
    "② files라는 이름이 ftp.test.kr을 가리키게 한다",
    "③ IP 주소 192.168.10.21로 물으면 ftp.test.kr이 나오게 한다"
   ],
   "answers": [
    [
     "a",
     "a레코드",
     "호스트(a)"
    ],
    [
     "cname",
     "cname레코드",
     "별칭(cname)"
    ],
    [
     "ptr",
     "ptr레코드",
     "포인터(ptr)"
    ]
   ],
   "explanation": "이름에 IPv4 주소를 연결하면 A, 이름이 다른 이름을 가리키면 CNAME이다. IP 주소로 이름을 찾는 것은 역방향 조회 영역의 PTR 레코드이다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c04-q1",
   "conceptId": "kp2-u01-c04",
   "type": "short",
   "stem": "IP 주소 및 도메인 제한에서 211.40.10.128/26 대역의 접속을 거부하려고 한다. 거부 항목에 넣을 값을 쓰시오.",
   "labels": [
    "네트워크 주소",
    "서브넷 마스크"
   ],
   "answers": [
    [
     "211.40.10.128"
    ],
    [
     "255.255.255.192"
    ]
   ],
   "explanation": "/26의 블록 크기는 64이므로 211.40.10.128은 그 자체가 네트워크 주소이다. 마스크는 8+8+8+2비트이므로 255.255.255.192이다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c04-q2",
   "conceptId": "kp2-u01-c04",
   "type": "mc",
   "stem": "기본 문서가 없을 때 폴더 안의 파일 목록이 브라우저에 보이게 하려고 한다. 설정할 IIS 기능은?",
   "choices": [
    "로깅",
    "디렉터리 검색",
    "응용 프로그램 풀",
    "IP 주소 및 도메인 제한"
   ],
   "answer": 1,
   "explanation": "디렉터리 검색을 사용으로 바꾸면 기본 문서가 없을 때 파일 목록이 보인다. 처음 상태는 사용 안 함이다. 로깅은 접속 기록, 응용 프로그램 풀은 실행 프로세스의 분리에 관한 기능이다.",
   "difficulty": 1
  },
  {
   "id": "kp2-u01-c04-q3",
   "conceptId": "kp2-u01-c04",
   "type": "short",
   "stem": "기본 문서 목록과 사이트 폴더의 파일이 다음과 같다. 파일 이름 없이 접속했을 때 보이는 파일의 이름을 쓰시오.",
   "code": "[기본 문서 목록 순서]\nDefault.htm / index.htm / index.html / iisstart.htm\n\n[폴더의 파일]\nmain.html, iisstart.htm, index.html",
   "labels": [
    "파일 이름"
   ],
   "answers": [
    [
     "index.html"
    ]
   ],
   "explanation": "목록의 위에서부터 찾으면 Default.htm과 index.htm은 폴더에 없고, 그다음인 index.html이 처음으로 발견된다. main.html은 기본 문서 목록에 없으므로 대상이 아니다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c04-q4",
   "conceptId": "kp2-u01-c04",
   "type": "mc",
   "stem": "사내 대역인 192.168.5.0/24에서만 웹 사이트에 접속할 수 있게 하려고 한다. 알맞은 설정은?",
   "choices": [
    "거부 항목에 192.168.5.0, 255.255.255.0을 추가하고 나머지는 그대로 둔다",
    "허용 항목에 192.168.5.0, 255.255.255.0을 추가하고 나머지는 그대로 둔다",
    "허용 항목에 192.168.5.0, 255.255.255.0을 추가하고, 지정하지 않은 클라이언트의 액세스를 거부로 바꾼다",
    "디렉터리 검색을 사용 안 함으로 바꾼다"
   ],
   "answer": 2,
   "explanation": "지정하지 않은 클라이언트의 처음 설정은 허용이므로, 허용 항목만 추가하면 다른 대역도 계속 접속할 수 있다. 기능 설정 편집에서 지정하지 않은 클라이언트를 거부로 바꾸어야 사내 대역만 남는다.",
   "difficulty": 3
  },
  {
   "id": "kp2-u01-c04-q5",
   "conceptId": "kp2-u01-c04",
   "type": "short",
   "stem": "한 웹 서버에서 IP 주소와 포트 80을 함께 쓰는 사이트 두 개를 운영하려고 한다. 두 사이트를 구별하기 위해 바인딩에서 서로 다르게 넣어야 하는 항목의 이름을 쓰시오.",
   "labels": [
    "항목"
   ],
   "answers": [
    [
     "호스트이름",
     "호스트헤더",
     "호스트명",
     "hostname",
     "hostheader",
     "호스트"
    ]
   ],
   "explanation": "바인딩은 IP 주소, 포트, 호스트 이름의 묶음이다. IP 주소와 포트가 같으면 www.a.kr, www.b.kr처럼 호스트 이름을 다르게 주어 구별한다.",
   "difficulty": 2
  },
  {
   "id": "kp2-u01-c04-q6",
   "conceptId": "kp2-u01-c04",
   "type": "short",
   "stem": "다음 지시문을 보고 사이트 설정에 넣을 값을 쓰시오.",
   "code": "활동이 없는 연결은 3분 뒤에 끊는다.\n로그는 기록할 필드를 골라 지정할 수 있는, IIS의 기본 형식으로 남긴다.",
   "labels": [
    "연결 시간 제한(초)",
    "로그 파일 형식"
   ],
   "answers": [
    [
     "180",
     "180초"
    ],
    [
     "w3c",
     "w3c확장",
     "w3c확장로그파일형식",
     "w3c형식",
     "w3c확장로그파일"
    ]
   ],
   "explanation": "3분은 3×60=180초이다. 기록할 필드를 골라 지정할 수 있는 형식은 W3C이며 IIS의 기본 로그 형식이기도 하다. IIS 형식과 NCSA 형식은 필드가 고정되어 있다.",
   "difficulty": 2
  }
 ]
}
);
