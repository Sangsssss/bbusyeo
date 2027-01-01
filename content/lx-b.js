window.BB_CONTENT.push(
{
 "file": "lx-b",
 "concepts": [
  {
   "id": "lb1-u03-c03",
   "summary": "그룹은 여러 사용자에게 권한을 한꺼번에 주기 위한 묶음이다. /etc/group과 /etc/gshadow의 필드, 그룹 관리 명령, su와 su - 의 차이, 접속자 확인 명령의 출력 차이가 자주 출제된다.",
   "body": "## 주 그룹과 보조 그룹\n모든 사용자는 **주 그룹(primary group)** 하나에 반드시 속하고, 필요하면 여러 **보조 그룹(secondary group)** 에 더 속한다. 주 그룹은 `/etc/passwd`의 네 번째 필드(GID)에 적히고, 새로 만드는 파일의 그룹이 된다. 보조 그룹은 `/etc/group`의 사용자 목록에 적힌다.\n\n## 그룹 파일\n| 파일 | 필드 순서 |\n|---|---|\n| `/etc/group` | 그룹 이름 : 암호 : GID : 사용자 목록 |\n| `/etc/gshadow` | 그룹 이름 : 암호화된 암호 : 그룹 관리자 : 사용자 목록 |\n\n`dev:x:2000:lee` 에서 x는 암호가 `/etc/gshadow`에 있다는 뜻이다. 사용자 목록에는 보통 그 그룹을 **보조 그룹으로 쓰는 사람만** 나온다. 주 그룹이 dev인 kim은 이 줄에 없어도 dev에 속한다.\n\n## 그룹 관리 명령\n| 명령 | 하는 일 |\n|---|---|\n| `groupadd -g 2000 dev` | GID 2000으로 dev 그룹을 만든다 |\n| `groupmod -n web2 web` | web 그룹의 이름을 web2로 바꾼다 (`-g`는 GID 변경) |\n| `groupdel web` | 그룹을 지운다. 누군가의 주 그룹이면 지워지지 않는다 |\n| `gpasswd -a kim dev` | kim을 dev에 넣는다 (`-d`는 빼기, `-A`는 그룹 관리자 지정) |\n| `usermod -aG dev kim` | kim의 보조 그룹에 dev를 더한다 |\n| `newgrp dev` | 지금 세션의 주 그룹을 dev로 잠시 바꾼다 |\n\n> `usermod -G dev kim` 처럼 `-a`를 빼면 기존 보조 그룹이 모두 dev로 바뀐다. 더할 때는 `-aG`를 쓴다.\n\n## su와 sudo\n| 명령 | 환경 |\n|---|---|\n| `su kim` | 사용자만 바뀐다. 현재 디렉터리와 PATH 등 대부분의 환경이 남는다 |\n| `su - kim` | 로그인한 것처럼 환경을 새로 만들고 kim의 홈 디렉터리로 옮긴다 (`-l`과 같다) |\n\n사용자 이름을 빼면 root로 바꾼다. `su`는 **바꿀 대상의 암호**를, `sudo 명령`은 보통 **자기 암호**를 묻는다. sudo 권한은 `/etc/sudoers`에 적으며 `visudo`로 고친다. Rocky Linux는 wheel 그룹에 sudo 권한을 준다.\n\n## 누가 접속해 있나\n| 명령 | 보여 주는 것 |\n|---|---|\n| `who` | 접속자 이름, 터미널, 로그인 시각 |\n| `w` | 시스템 가동 시간과 평균 부하, 접속자별 유휴 시간(IDLE)과 실행 중인 명령(WHAT) |\n| `users` | 접속자 이름만 한 줄로 |\n| `whoami` | 지금의 유효 사용자 이름 (`id -un`과 같다) |\n| `logname` | 처음 로그인한 이름. su로 바꿔도 그대로다 |\n| `id`, `groups` | id는 UID·GID와 그룹 번호·이름, groups는 그룹 이름만 |\n| `finger` | 실명, 홈 디렉터리, 셸 등 상세 정보. Rocky 9 기본 저장소에는 없다 |\n\n## 접속 기록과 암호 기간\n| 명령 | 내용 | 파일 |\n|---|---|---|\n| `last` | 로그인·로그아웃, 재부팅 기록 | `/var/log/wtmp` |\n| `lastb` | 로그인 실패 기록 | `/var/log/btmp` |\n| `lastlog` | 사용자별 마지막 로그인 | `/var/log/lastlog` |\n\n`chage -l kim`은 암호 기간을 보여 준다. 바꿀 때는 `-m`(최소 사용일), `-M`(최대 사용일), `-W`(만료 전 경고일), `-I`(만료 뒤 잠글 때까지의 일수), `-E`(계정 만료일), `-d 0`(다음 로그인 때 암호 변경)을 쓴다.",
   "keyPoints": [
    "/etc/group의 필드는 그룹 이름:암호:GID:사용자 목록이고, /etc/gshadow의 세 번째 필드는 그룹 관리자다.",
    "주 그룹은 /etc/passwd의 네 번째 필드에 적히고, 주 그룹으로 쓰는 사용자가 있으면 groupdel로 지울 수 없다.",
    "usermod -aG는 보조 그룹을 더하고, -a 없이 -G만 쓰면 보조 그룹 목록을 통째로 바꾼다.",
    "su - 는 대상 사용자의 로그인 환경과 홈 디렉터리로 바꾸고, su 는 기존 환경을 대부분 유지한다.",
    "w는 평균 부하와 실행 중인 명령까지 보여 주고, whoami는 현재 유효 사용자, logname은 처음 로그인한 이름을 보여 준다.",
    "last는 /var/log/wtmp, lastb는 /var/log/btmp, lastlog는 /var/log/lastlog를 읽는다."
   ],
   "sources": [
    {
     "title": "gshadow(5) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man5/gshadow.5.html"
    },
    {
     "title": "su(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/su.1.html"
    },
    {
     "title": "chage(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/chage.1.html"
    }
   ]
  },
  {
   "id": "lb1-u03-c04",
   "summary": "디렉터리를 옮겨 다니고 파일을 만들고 복사하고 지우는 기본 명령과 옵션을 다룬다. ls -l의 첫 글자로 파일 종류를 읽는 법, 하드 링크와 심볼릭 링크의 차이가 특히 자주 출제된다.",
   "body": "## 디렉터리 이동과 목록\n`pwd`는 현재 디렉터리의 절대 경로를 보여 준다. `cd`는 디렉터리를 옮긴다. `cd ..`은 상위, `cd ~`나 `cd`는 홈, `cd -`는 직전에 있던 디렉터리로 간다.\n\n| ls 옵션 | 뜻 |\n|---|---|\n| `-a` / `-A` | 점(.)으로 시작하는 숨김 파일까지 / `.`과 `..`은 빼고 |\n| `-l` | 권한, 링크 수, 소유자, 그룹, 크기, 수정 시각까지 자세히 |\n| `-h` | 크기를 K, M, G 단위로 (`-l`과 함께) |\n| `-R` | 하위 디렉터리까지 |\n| `-t` / `-S` / `-r` | 수정 시각순(최신 먼저) / 크기순(큰 것 먼저) / 순서 뒤집기 |\n| `-i` | 아이노드 번호 |\n| `-F` | 종류 표시: 디렉터리 `/`, 실행 파일 `*`, 심볼릭 링크 `@` |\n| `-d` | 디렉터리의 내용 대신 디렉터리 자체 |\n\n## ls -l 첫 글자\n| 글자 | 종류 | 글자 | 종류 |\n|---|---|---|---|\n| `-` | 일반 파일 | `c` | 문자 장치 |\n| `d` | 디렉터리 | `p` | 파이프(FIFO) |\n| `l` | 심볼릭 링크 | `s` | 소켓 |\n| `b` | 블록 장치 | | |\n\n## 만들기, 복사, 이동, 삭제\n| 명령 | 설명 |\n|---|---|\n| `mkdir -p a/b/c` | 중간 디렉터리까지 한 번에 만든다. `-m 700`은 권한 지정 |\n| `rmdir d` | **빈** 디렉터리만 지운다 |\n| `cp` | `-r` 디렉터리째, `-p` 권한·소유자·시각 유지, `-a` 링크까지 그대로(보관용), `-i` 덮어쓰기 전에 확인, `-f` 강제, `-u` 원본이 더 새로울 때만 |\n| `mv` | 이동 또는 이름 바꾸기. 디렉터리도 옵션 없이 된다 |\n| `rm -rf d` | 디렉터리와 그 안을 묻지 않고 모두 지운다 |\n| `touch f` | 없으면 빈 파일을 만들고, 있으면 접근·수정 시각을 현재로 바꾼다 |\n\n`touch -a`는 접근 시각만, `-m`은 수정 시각만 바꾼다. `-t`는 시각을 직접 준다. `touch -t 202712251830 f`는 2027년 12월 25일 18시 30분이다 (연월일시분).\n\n`file`은 확장자가 아니라 내용을 보고 종류를 알려 주고, `stat`은 크기, 아이노드, 권한, 접근(Access)·수정(Modify)·변경(Change) 시각을 보여 준다.\n\n## 하드 링크와 심볼릭 링크\n`ln 원본 링크`는 하드 링크, `ln -s 원본 링크`는 심볼릭 링크를 만든다.\n\n| 구분 | 하드 링크 | 심볼릭 링크 |\n|---|---|---|\n| 정체 | 같은 아이노드에 붙은 또 하나의 이름 | 원본의 경로를 담은 별도 파일 |\n| 아이노드 번호 | 원본과 같다 | 원본과 다르다 |\n| 링크 수 | 1 늘어난다 | 원본의 수는 그대로 |\n| 다른 파일 시스템 | 만들 수 없다 | 만들 수 있다 |\n| 디렉터리 | 만들 수 없다 | 만들 수 있다 |\n| 원본을 지우면 | 내용을 계속 읽을 수 있다 | 끊어진 링크가 된다 |\n\n예: `f1`에 하드 링크 `h1`, 심볼릭 링크 `s1`을 만들고 `rm f1`을 하면 `cat h1`은 되고 `cat s1`은 \"No such file or directory\" 오류가 난다. 파일의 내용은 링크 수가 0이 되어야 지워지기 때문이다.\n\n> 하드 링크는 \"이름이 하나 더\", 심볼릭 링크는 \"바로 가기\"로 기억한다.",
   "keyPoints": [
    "ls -l 첫 글자는 - 일반 파일, d 디렉터리, l 심볼릭 링크, b 블록 장치, c 문자 장치, p 파이프, s 소켓이다.",
    "mkdir -p는 중간 디렉터리까지 만들고, rmdir은 빈 디렉터리만 지운다.",
    "하드 링크는 원본과 아이노드 번호가 같고, 다른 파일 시스템이나 디렉터리에는 만들 수 없다.",
    "심볼릭 링크는 ln -s로 만들며, 원본을 지우면 끊어진 링크가 된다.",
    "cp -p는 권한·소유자·시각을 유지하고, cp -a는 링크와 하위 디렉터리까지 그대로 복사한다.",
    "touch는 빈 파일을 만들거나 파일의 접근·수정 시각을 바꾼다."
   ],
   "sources": [
    {
     "title": "ls(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/ls.1.html"
    },
    {
     "title": "ln(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/ln.1.html"
    },
    {
     "title": "cp(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/cp.1.html"
    }
   ]
  },
  {
   "id": "lb1-u03-c05",
   "summary": "find는 조건에 맞는 파일을 실제로 뒤져 찾고, locate는 미리 만든 데이터베이스에서, which와 whereis는 명령 파일을 찾는다. find의 -perm, -size, -mtime 해석과 -exec 형식이 자주 출제된다.",
   "body": "## find의 형식\n`find 경로 조건 동작` 순서로 쓴다. 경로 아래를 하위 디렉터리까지 실제로 뒤진다. 동작을 쓰지 않으면 찾은 경로를 출력한다(`-print`).\n\n| 조건 | 뜻 |\n|---|---|\n| `-name \"*.log\"` / `-iname` | 이름이 맞는 것 / 대소문자 무시 |\n| `-type f` | 종류 (`f` 일반 파일, `d` 디렉터리, `l` 심볼릭 링크) |\n| `-user kim`, `-group dev` | 소유자, 그룹 |\n| `-size +10M` | 크기. 단위는 `c` 바이트, `k`, `M`, `G`, 안 쓰면 512바이트 블록 |\n| `-mtime`, `-atime`, `-mmin` | 수정 일수, 접근 일수, 수정 분수 |\n| `-newer 기준파일` | 기준 파일보다 나중에 수정된 것 |\n| `-empty` | 빈 파일이나 빈 디렉터리 |\n\n이름에 `*`를 쓸 때는 셸이 먼저 풀지 않도록 따옴표로 감싼다.\n\n## 숫자 앞의 +와 -\n`+n`은 n보다 큼, `-n`은 n보다 작음, `n`은 정확히 n이다. `-mtime`은 지난 시간을 24시간으로 나누고 **소수점 아래를 버려** 비교한다.\n\n| 조건 | 수정된 때 |\n|---|---|\n| `-mtime -7` | 7일이 안 된 것 |\n| `-mtime 7` | 7일 이상 8일 미만 지난 것 |\n| `-mtime +7` | 8일 이상 지난 것 |\n\n`-size`는 반대로 단위에 맞춰 **올림**한다. 500KB 파일도 `-size 1M`에 해당하고, `-size -1M`에는 0바이트 파일만 걸린다.\n\n## -perm의 세 가지 형식\n| 형식 | 뜻 |\n|---|---|\n| `-perm 644` | 권한이 정확히 644인 것 |\n| `-perm -644` | 644의 비트를 **모두** 가진 것 (755, 4755도 해당) |\n| `-perm /222` | 222의 비트 가운데 **하나라도** 가진 것 |\n\n옛 형식 `-perm +모드`는 더는 지원하지 않는다.\n\n## 논리 연산과 동작\n조건을 나란히 쓰면 `-a`(그리고)와 같다. `-o`는 또는, `!`는 부정이다. `-o`를 쓸 때는 `\\( -name \"*.c\" -o -name \"*.h\" \\)`처럼 괄호로 묶는 것이 안전하다. 묶지 않고 끝에 `-print`나 `-exec`를 쓰면 동작이 마지막 조건에만 붙는다.\n\n| 동작 | 설명 |\n|---|---|\n| `-exec 명령 {} \\;` | 찾은 파일마다 명령을 실행한다. `{}` 자리에 파일 이름이 들어간다 |\n| `-exec 명령 {} +` | 여러 파일을 모아 한 번에 넘긴다 |\n| `-ok 명령 {} \\;` | `-exec`와 같지만 실행할 때마다 물어본다 |\n| `-delete` | 찾은 파일을 지운다 |\n\n`find . -name \"*.tmp\" | xargs rm`처럼 `xargs`로 표준 입력을 명령의 인자로 넘길 수도 있다. 파일 이름에 공백이 있으면 `-print0`과 `xargs -0`을 함께 쓴다.\n\n예: `find /home -type f -user kim -size +100M -exec ls -lh {} \\;` 는 /home 아래에서 kim이 소유한 100MB 넘는 일반 파일을 자세히 보여 준다.\n\n## locate, which, whereis\n| 명령 | 찾는 곳 | 찾는 대상 |\n|---|---|---|\n| `locate` | 미리 만든 데이터베이스 | 경로에 그 문자열이 든 모든 파일. 빠르지만 방금 만든 파일은 안 나온다 |\n| `which` | PATH에 있는 디렉터리 | 실행될 명령의 경로 |\n| `whereis` | 표준 디렉터리와 PATH 등 | 실행 파일, 소스, man 페이지 |\n\n`updatedb`는 locate의 데이터베이스를 새로 만든다. `whereis -b`는 실행 파일만, `-m`은 매뉴얼만 찾는다.",
   "keyPoints": [
    "find는 경로, 조건, 동작 순서로 쓰고, 동작이 없으면 -print로 처리한다.",
    "-perm 모드는 정확히 일치, -perm -모드는 비트를 모두 포함, -perm /모드는 하나라도 포함이다.",
    "-mtime +7은 8일 이상 지난 파일, -mtime -7은 7일이 안 된 파일을 찾는다.",
    "-exec 명령은 {} 자리에 파일 이름을 넣고 \\; 로 끝내며, -ok는 실행 전에 확인한다.",
    "locate는 데이터베이스를 검색하므로 새 파일을 찾으려면 updatedb로 갱신해야 한다.",
    "which는 PATH에서 명령의 경로를, whereis는 실행 파일·소스·man 페이지의 위치를 찾는다."
   ],
   "sources": [
    {
     "title": "find(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/find.1.html"
    },
    {
     "title": "whereis(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/whereis.1.html"
    },
    {
     "title": "locate(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/locate.1.html"
    }
   ]
  },
  {
   "id": "lb1-u03-c06",
   "summary": "리눅스의 설정과 로그는 대부분 텍스트 파일이다. 내용을 보는 cat·head·tail·less와 걸러내고 가공하는 grep·sort·uniq·cut·wc의 옵션, 정규식 기호, 여러 명령을 이은 결과 구하기가 자주 출제된다.",
   "body": "## 내용 보기\n| 명령 | 설명 |\n|---|---|\n| `cat` | 전체 출력. `-n` 모든 줄에 번호, `-b` 빈 줄을 뺀 줄에만 번호 |\n| `tac` | 마지막 줄부터 거꾸로 출력 |\n| `nl` | 번호를 붙여 출력 (기본은 빈 줄 제외) |\n| `head` / `tail` | 앞 / 뒤 10줄. `-n 5`는 5줄, `-c 5`는 5바이트 |\n| `tail -f` | 파일에 새로 붙는 내용을 계속 보여 준다 (로그 감시) |\n| `more` / `less` | 한 화면씩. less는 뒤로 이동하기가 자유롭다 |\n\nmore와 less에서 Space는 다음 화면, Enter는 한 줄, `b`는 이전 화면, `/문자열`은 검색, `n`은 다음 결과, `q`는 끝내기다. less에서 `g`는 맨 앞, `G`는 맨 끝으로 간다. `tail -n +3`은 세 번째 줄부터 끝까지 출력한다.\n\n## grep과 정규식\n`grep 옵션 패턴 파일`은 패턴이 든 줄을 출력한다.\n\n| 옵션 | 뜻 | 옵션 | 뜻 |\n|---|---|---|---|\n| `-i` | 대소문자 무시 | `-l` | 파일 이름만 |\n| `-v` | 패턴이 **없는** 줄 | `-r` | 하위 디렉터리까지 |\n| `-n` | 줄 번호 함께 | `-w` | 단어 단위로 일치 |\n| `-c` | 일치한 줄 수 | `-E` / `-F` | 확장 정규식 / 글자 그대로 |\n\n`egrep`은 `grep -E`, `fgrep`은 `grep -F`와 같다.\n\n| 기호 | 뜻 | 예 |\n|---|---|---|\n| `^`, `$` | 줄의 시작, 끝 | `^$`는 빈 줄 |\n| `.` | 아무 글자 하나 | `r.t`는 rot, r0t |\n| `*` | 바로 앞 글자가 0번 이상 | `ro*t`는 rt, rot, root |\n| `[abc]`, `[^abc]` | 목록 중 하나, 목록에 없는 하나 | `^[^#]`는 첫 글자가 #이 아닌 줄 (빈 줄도 빠진다) |\n\n`+`(1번 이상), `?`, `|`(또는)는 `-E`에서 쓴다.\n\n> 셸의 `*`는 \"아무 글자들\"이지만 정규식의 `*`는 \"바로 앞 글자의 반복\"이다.\n\n## 정렬과 가공\n| 명령 | 설명 |\n|---|---|\n| `sort` | `-n` 숫자 크기순, `-r` 거꾸로, `-t` 구분자, `-k` 기준 필드, `-u` 중복 제거 |\n| `uniq` | **이웃한** 같은 줄을 하나로. `-c` 횟수, `-d` 중복된 줄만 |\n| `cut` | `-d` 구분자, `-f` 필드, `-c` 글자 위치 |\n| `tr` | 글자 바꾸기. `tr 'a-z' 'A-Z'`, `-d` 삭제, `-s` 연속 글자를 하나로 |\n| `wc` | 줄, 단어, 바이트 수. `-l`, `-w`, `-c` |\n| `paste` / `split` | 파일을 옆으로 붙이기 / 나누기 (기본 1000줄씩) |\n| `tee` | 화면과 파일에 동시에 출력. `-a`는 이어 쓰기 |\n\nuniq는 떨어져 있는 같은 줄을 합치지 못하므로 `sort | uniq -c`처럼 먼저 정렬한다. `sort`는 `-n`이 없으면 글자순이라 100, 20, 3 순서가 된다.\n\n## 비교, sed, awk\n`diff`는 두 텍스트 파일의 다른 줄을, `cmp`는 처음 다른 바이트 위치를, `comm`은 정렬된 두 파일의 한쪽에만 있는 줄과 공통 줄을 세 열로 보여 준다.\n\n| 예 | 뜻 |\n|---|---|\n| `sed 's/old/new/g' f` | 모든 old를 new로 바꿔 출력 (`g`가 없으면 줄마다 첫 번째만) |\n| `sed '2d' f`, `sed -n '2p' f` | 둘째 줄을 빼고 출력, 둘째 줄만 출력 |\n| `awk -F: '{print $1, $7}' /etc/passwd` | `:`로 나눈 첫째와 일곱째 필드 출력 |\n\nsed와 awk는 결과를 화면에 낼 뿐 원본을 바꾸지 않는다 (`sed -i`는 원본 수정).",
   "keyPoints": [
    "cat -n은 모든 줄에, cat -b는 빈 줄을 뺀 줄에만 번호를 붙인다.",
    "tail -f는 파일 끝에 추가되는 내용을 계속 보여 주어 로그 감시에 쓴다.",
    "grep -v는 패턴이 없는 줄, -c는 일치한 줄 수, -l은 파일 이름만 출력한다.",
    "정규식에서 ^는 줄의 시작, $는 줄의 끝, *는 바로 앞 글자의 0번 이상 반복이다.",
    "uniq는 이웃한 중복만 처리하므로 sort로 먼저 정렬한 뒤 쓴다.",
    "cut -d: -f1은 콜론으로 나눈 첫째 필드를, sort -t: -k3 -n은 셋째 필드를 숫자 크기순으로 처리한다."
   ],
   "sources": [
    {
     "title": "grep(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/grep.1.html"
    },
    {
     "title": "sort(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/sort.1.html"
    },
    {
     "title": "less(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/less.1.html"
    }
   ]
  },
  {
   "id": "lc1-u01-c01",
   "summary": "파일 권한은 소유자·그룹·기타 사용자마다 읽기(r)·쓰기(w)·실행(x)을 허용할지 정한 것이다. ls -l의 10글자 읽기, 8진수와 문자 표기의 변환, 디렉터리에서 r·w·x가 갖는 뜻이 거의 매번 출제된다.",
   "body": "## ls -l의 10글자\n`-rwxr-x--x 1 kim dev 120 Jan 1 09:15 run.sh` 에서 앞의 10글자를 이렇게 나눈다.\n\n| 글자 | 뜻 | 예 |\n|---|---|---|\n| 첫째 | 파일 종류 | `-` 일반 파일 |\n| 2~4 | 소유자(user) 권한 | `rwx` |\n| 5~7 | 그룹(group) 권한 | `r-x` |\n| 8~10 | 기타 사용자(other) 권한 | `--x` |\n\n## 파일과 디렉터리에서 뜻이 다르다\n| 권한 | 파일 | 디렉터리 |\n|---|---|---|\n| r (4) | 내용 읽기 | 안에 있는 파일 이름 목록 보기 |\n| w (2) | 내용 고치기 | 안에 파일을 만들고 지우고 이름 바꾸기 (x도 있어야 한다) |\n| x (1) | 실행하기 | 들어가기(`cd`), 안에 있는 파일에 접근하기 |\n\n파일을 **지우는 권한은 파일이 아니라 그 파일이 든 디렉터리의 w와 x**로 정해진다. 그래서 읽을 수 없는 파일도 디렉터리에 w와 x가 있으면 지울 수 있다 (스티키 비트가 없을 때).\n\n## 어떤 권한이 적용되나\n1. 내가 소유자이면 소유자 권한만 본다.\n2. 소유자가 아니고 그룹에 속하면 그룹 권한만 본다.\n3. 둘 다 아니면 기타 권한을 본다.\n\n먼저 맞은 하나만 적용하고 더하지 않는다. 권한이 `----rwxrwx`인 파일의 소유자는 그룹과 기타에 권한이 있어도 읽지 못한다. root는 읽기와 쓰기 권한을 검사받지 않는다.\n\n## chmod: 권한 바꾸기\n권한은 파일의 **소유자와 root**만 바꿀 수 있다.\n\n**8진수 표기**는 r=4, w=2, x=1을 더한다. `rwxr-x--x`는 7(4+2+1), 5(4+1), 1이므로 `chmod 751 run.sh`이다.\n\n**문자 표기**는 대상, 연산자, 권한 순서로 쓴다.\n\n| 부분 | 글자 |\n|---|---|\n| 대상 | `u` 소유자, `g` 그룹, `o` 기타, `a` 모두 |\n| 연산자 | `+` 더하기, `-` 빼기, `=` 그대로 지정 |\n| 권한 | `r`, `w`, `x` |\n\n예: 644(`rw-r--r--`)인 파일에 `chmod u+x,g+w,o-r`을 실행하면 소유자 rwx(7), 그룹 rw-(6), 기타 ---(0)이 되어 760이다. `=`는 적지 않은 권한을 없앤다. `chmod go=r f`는 그룹과 기타를 정확히 r로 만든다.\n\n| 옵션 | 뜻 |\n|---|---|\n| `-R` | 하위 디렉터리와 파일까지 모두 |\n| `-v` | 처리한 파일마다 결과 출력 |\n| `-c` | 실제로 바뀐 것만 출력 |\n| `--reference=파일` | 그 파일과 같은 권한으로 |\n\n> 8진수를 세 자리보다 적게 쓰면 앞을 0으로 채운다. `chmod 75 f`는 075, 곧 `----rwxr-x`가 된다.",
   "keyPoints": [
    "권한 10글자는 종류 1글자와 소유자·그룹·기타 각 3글자이고, r=4, w=2, x=1로 더한다.",
    "디렉터리의 x는 들어가기, r은 목록 보기, w는 x와 함께 안의 파일을 만들고 지우는 권한이다.",
    "파일을 지우는 권한은 파일 자체가 아니라 그 파일이 있는 디렉터리의 권한으로 정해진다.",
    "소유자, 그룹, 기타 순서로 확인해 처음 맞은 한 가지 권한만 적용한다.",
    "chmod에서 +는 더하기, -는 빼기, =는 적은 권한으로 똑같이 맞추기다.",
    "chmod -c는 바뀐 것만, -v는 모두 출력하고, -R은 하위까지 적용한다."
   ],
   "sources": [
    {
     "title": "chmod(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/chmod.1.html"
    },
    {
     "title": "ls(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/ls.1.html"
    }
   ]
  },
  {
   "id": "lc1-u01-c02",
   "summary": "chown과 chgrp는 파일의 소유자와 그룹을 바꾸고, umask는 새로 만드는 파일과 디렉터리의 기본 권한에서 뺄 비트를 정한다. umask 값으로 새 파일과 디렉터리의 권한을 구하는 계산 문제가 자주 출제된다.",
   "body": "## chown과 chgrp\n| 명령 | 결과 |\n|---|---|\n| `chown kim f` | 소유자만 kim으로 |\n| `chown kim:dev f` | 소유자는 kim, 그룹은 dev로 |\n| `chown kim: f` | 소유자는 kim, 그룹은 kim의 주 그룹으로 |\n| `chown :dev f` | 그룹만 dev로 (`chgrp dev f`와 같다) |\n\n| 옵션 | 뜻 |\n|---|---|\n| `-R` | 하위 디렉터리와 파일까지 모두 |\n| `-h` | 심볼릭 링크가 가리키는 파일이 아니라 링크 자체의 소유자를 바꾼다 |\n| `-v` / `-c` | 처리한 것 모두 / 바뀐 것만 출력 |\n\n이름 대신 UID와 GID 숫자를 써도 된다.\n\n**일반 사용자의 제약**: 파일의 소유자를 바꾸는 일은 root만 할 수 있다. 자기 파일이라도 다른 사람에게 넘기지 못한다. 그룹은 파일의 소유자가 **자기가 속한 그룹으로만** 바꿀 수 있다.\n\n## umask의 뜻\n새로 만드는 파일의 기준 권한은 **666**(rw-rw-rw-), 디렉터리는 **777**이다. umask는 여기서 **빼고 줄 비트**를 적은 값이다. 파일은 기준에 x가 없으므로 umask가 무엇이든 새 파일에 실행 권한이 저절로 붙지 않는다.\n\n| umask | 새 파일 | 새 디렉터리 |\n|---|---|---|\n| 022 | 644 | 755 |\n| 002 | 664 | 775 |\n| 027 | 640 | 750 |\n| 077 | 600 | 700 |\n\n## 계산은 비트 단위로 한다\numask에 켜진 비트를 기준 권한에서 끈다. 원래 꺼져 있던 비트는 그대로 둔다. 자리마다 단순 뺄셈을 하면 틀릴 때가 있다.\n\n예: umask 033일 때 새 파일의 권한\n\n- 소유자: 6에서 0을 끄면 `rw-` 그대로 6\n- 그룹과 기타: 6은 `rw-`, umask의 3은 `-wx`. w는 끄고, x는 원래 없으니 그대로다. 남는 것은 `r--`, 곧 4\n- 결과는 **644**이다. 단순 뺄셈 666-033=633은 틀린 값이다.\n\n디렉터리는 777에서 시작해 모든 비트가 켜져 있으므로 단순 뺄셈으로도 맞는다. 777-033=744.\n\n> umask에 1, 3, 5, 7처럼 **홀수 자리**가 있으면 파일 계산에서 뺄셈을 믿지 말고 비트로 확인한다.\n\n## umask 명령과 설정 위치\n| 명령 | 결과 |\n|---|---|\n| `umask` | 현재 값을 `0022`처럼 출력 (맨 앞자리는 특수 권한 자리) |\n| `umask -S` | `u=rwx,g=rx,o=rx`처럼 **허용하는** 권한을 문자로 출력 |\n| `umask 027` | 지금 셸과 그 자식 프로세스에 적용 |\n\n`umask -S`는 빼는 비트가 아니라 남는 권한을 보여 준다는 점에 주의한다.\n\n명령으로 바꾼 값은 셸을 끝내면 사라진다. 계속 쓰려면 사용자는 `~/.bashrc` 같은 셸 설정 파일에 적는다. 시스템 전체는 `/etc/profile`이나 `/etc/bashrc`에 적거나 `/etc/login.defs`의 `UMASK` 항목으로 정한다. Rocky Linux 9의 기본값은 022이고, Ubuntu 22.04의 일반 사용자는 002이다.\n\numask는 **앞으로 만들 파일**에만 영향을 준다. 이미 있는 파일의 권한은 `chmod`로 바꾼다.",
   "keyPoints": [
    "chown 사용자:그룹 은 소유자와 그룹을 함께 바꾸고, chown :그룹 은 chgrp와 같다.",
    "일반 사용자는 자기 파일이라도 소유자를 바꿀 수 없고, 그룹은 자기가 속한 그룹으로만 바꿀 수 있다.",
    "기준 권한은 파일 666, 디렉터리 777이고, umask에 켜진 비트를 여기서 끈다.",
    "umask 022이면 파일 644, 디렉터리 755이고, 027이면 파일 640, 디렉터리 750이다.",
    "umask 033이면 새 파일은 633이 아니라 644이다. 원래 없는 x 비트는 뺄 것이 없기 때문이다.",
    "umask -S는 허용하는 권한을 u=rwx,g=rx,o=rx 형태로 보여 준다."
   ],
   "sources": [
    {
     "title": "chown(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/chown.1.html"
    },
    {
     "title": "umask(2) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man2/umask.2.html"
    }
   ]
  },
  {
   "id": "lc1-u01-c03",
   "summary": "SetUID·SetGID·스티키 비트는 보통 권한 세 자리 앞에 붙는 특수 권한이다. 4000·2000·1000의 뜻, s·S와 t·T의 차이, /usr/bin/passwd와 /tmp의 예, find로 찾는 방법이 자주 출제된다.",
   "body": "## 세 가지 특수 권한\n| 이름 | 8진수 | 문자 | 표시 자리 | 효과 |\n|---|---|---|---|---|\n| SetUID | 4000 | `u+s` | 소유자의 x 자리에 s | 실행하는 동안 **파일 소유자**의 권한으로 동작 |\n| SetGID | 2000 | `g+s` | 그룹의 x 자리에 s | 파일: 실행하는 동안 파일 그룹의 권한으로 동작. 디렉터리: 안에 새로 만든 파일이 **디렉터리의 그룹**을 물려받음 |\n| 스티키 비트 | 1000 | `o+t` | 기타의 x 자리에 t | 디렉터리 안의 파일을 파일 소유자, 디렉터리 소유자, root만 지우거나 이름을 바꿀 수 있음 |\n\n## 대표 예\n| 파일 | 표시 | 이유 |\n|---|---|---|\n| `/usr/bin/passwd` | `-rwsr-xr-x` (4755) | 일반 사용자가 암호를 바꿀 때 root만 고칠 수 있는 `/etc/shadow`에 기록해야 한다 |\n| `/usr/bin/write` | `-rwxr-sr-x` (2755) | tty 그룹의 권한으로 다른 사용자의 터미널에 쓴다 |\n| `/tmp` | `drwxrwxrwt` (1777) | 누구나 파일을 만들지만 남의 파일은 지우지 못한다 |\n\n## 대문자 S와 T\n특수 권한은 x가 표시될 자리를 함께 쓴다. 그 자리에 **x가 있으면 소문자**, **x가 없으면 대문자**로 표시한다.\n\n| 권한 | 표시 | 권한 | 표시 |\n|---|---|---|---|\n| 4755 | `rwsr-xr-x` | 4644 | `rwSr--r--` |\n| 2755 | `rwxr-sr-x` | 2745 | `rwxr-Sr-x` |\n| 1777 | `rwxrwxrwt` | 1776 | `rwxrwxrwT` |\n\n대문자 S가 붙은 파일은 그 자리의 실행 권한이 없으므로 대개 잘못 설정한 것이다.\n\n## 설정하기\n여러 개를 함께 주려면 앞자리를 더한다. SetUID와 SetGID는 4+2=6이므로 `chmod 6755 f`이다.\n\n| 하려는 일 | 8진수 | 문자 |\n|---|---|---|\n| 755 파일에 SetUID | `chmod 4755 f` | `chmod u+s f` |\n| 775 디렉터리에 SetGID | `chmod 2775 d` | `chmod g+s d` |\n| 777 디렉터리에 스티키 비트 | `chmod 1777 d` | `chmod o+t d` (또는 `+t`) |\n\n**SetGID 디렉터리의 쓰임**: 그룹이 dev인 디렉터리에 `chmod 2775`를 해 두면 누가 파일을 만들어도 그룹이 dev가 된다. 새로 만든 하위 디렉터리도 SetGID를 물려받는다. 여럿이 함께 쓰는 공유 디렉터리에 알맞다.\n\n스티키 비트는 지우기와 이름 바꾸기를 막을 뿐이다. 파일에 쓰기 권한이 있으면 남의 파일이라도 내용은 고칠 수 있다.\n\n## 찾기와 보안\nroot가 소유한 SetUID 프로그램에 결함이 있으면 일반 사용자가 root 권한을 얻는 통로가 될 수 있다. 그래서 주기적으로 목록을 점검하고 필요 없는 것은 `chmod u-s`로 없앤다.\n\n- `find / -perm -4000 -type f` : SetUID가 있는 파일\n- `find / -perm -2000 -type f` : SetGID가 있는 파일\n- `find / -perm /6000 -type f` : 둘 중 하나라도 있는 파일\n\n파일 시스템을 `nosuid` 옵션으로 마운트하면 그 안의 SetUID와 SetGID 비트는 무시된다. 리눅스는 셸 스크립트에 붙은 SetUID도 무시한다. 실행 파일의 소유자를 `chown`으로 바꾸면 이 비트들은 지워진다.\n\n> 4는 User, 2는 Group, 1은 sTicky. 보통 권한의 소유자·그룹·기타 순서와 같다.",
   "keyPoints": [
    "SetUID는 4000, SetGID는 2000, 스티키 비트는 1000이다.",
    "SetUID가 있는 프로그램은 실행하는 동안 파일 소유자의 권한으로 동작하며, /usr/bin/passwd가 대표 예다.",
    "SetGID를 디렉터리에 걸면 안에 새로 만든 파일이 디렉터리의 그룹을 물려받는다.",
    "스티키 비트가 있는 /tmp(1777)에서는 파일 소유자, 디렉터리 소유자, root만 파일을 지울 수 있다.",
    "그 자리에 실행 권한이 있으면 소문자 s·t, 없으면 대문자 S·T로 표시된다.",
    "find / -perm -4000 으로 SetUID 파일을 찾아 점검한다."
   ],
   "sources": [
    {
     "title": "chmod(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/chmod.1.html"
    },
    {
     "title": "inode(7) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man7/inode.7.html"
    },
    {
     "title": "find(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/find.1.html"
    }
   ]
  },
  {
   "id": "lc1-u01-c04",
   "summary": "마운트는 디스크, USB, ISO 같은 저장 장치의 파일 시스템을 디렉터리 트리의 한 지점에 연결하는 일이다. mount 옵션, umount가 실패할 때의 대처, /etc/fstab의 여섯 필드가 자주 출제된다.",
   "body": "## 마운트와 마운트 포인트\n리눅스는 모든 저장 장치를 `/` 아래 하나의 트리로 쓴다. 장치를 연결할 디렉터리를 **마운트 포인트**라고 하며 미리 만들어 두어야 한다. 비어 있지 않은 디렉터리에 마운트하면 원래 있던 파일은 가려졌다가 해제하면 다시 보인다.\n\n## mount\n형식은 `mount -t 형식 -o 옵션 장치 마운트포인트`이다. 옵션 없이 `mount`만 치면 현재 마운트 목록이 나온다. `-a`는 `/etc/fstab`에 적힌 것을 모두 마운트한다(noauto 제외).\n\n| -o 옵션 | 뜻 |\n|---|---|\n| `ro` / `rw` | 읽기 전용 / 읽기와 쓰기 |\n| `remount` | 마운트된 상태에서 옵션만 바꾼다 |\n| `loop` | ISO 같은 파일을 장치처럼 연결한다 |\n| `noexec` | 프로그램의 직접 실행을 막는다 |\n| `nosuid` | SetUID와 SetGID를 무시한다 |\n| `nodev` | 장치 파일을 장치로 해석하지 않는다 |\n\n| 대상 | 명령 예 |\n|---|---|\n| USB(FAT) | `mount -t vfat /dev/sdb1 /mnt/usb` |\n| CD/DVD | `mount -t iso9660 -o ro /dev/cdrom /mnt/cdrom` |\n| ISO 파일 | `mount -o loop rocky.iso /mnt/iso` |\n| `/`를 쓰기 가능으로 | `mount -o remount,rw /` |\n\n## umount와 \"target is busy\"\n`umount`에는 장치나 마운트 포인트 중 하나를 준다 (명령 이름에 n이 없다). 누가 그 안의 파일을 열고 있거나 현재 디렉터리로 쓰고 있으면 \"target is busy\" 오류가 난다.\n\n| 명령 | 하는 일 |\n|---|---|\n| `fuser -mv /mnt/usb` | 사용 중인 프로세스를 보여 준다 |\n| `fuser -km /mnt/usb` | 그 프로세스들을 강제로 끝낸다 |\n| `lsof /mnt/usb` | 그 파일 시스템에서 열린 파일과 프로세스를 보여 준다 |\n| `umount -l` | 지금 트리에서 떼어 내고 정리는 사용이 끝난 뒤에 한다 |\n\n`fuser -km`은 준 경로가 속한 파일 시스템을 쓰는 프로세스를 모두 끝낸다. 마운트되지 않은 디렉터리를 주면 `/`를 쓰는 프로세스까지 끝내므로 먼저 `-mv`로 확인한다.\n\n`eject`는 CD 같은 이동식 매체를 꺼낸다. 마운트되어 있으면 먼저 해제하며, `-t`는 트레이를 닫는다.\n\n## /etc/fstab의 여섯 필드\n부팅할 때 자동으로 마운트할 목록이다.\n\n`UUID=7bda1898-66e5-4dc2-ac66-21efcb802c95 /data ext4 defaults 0 2`\n\n| 순서 | 내용 | 설명 |\n|---|---|---|\n| 1 | 장치 | `/dev/sdb1`, `UUID=`, `LABEL=`. 장치 이름은 바뀔 수 있어 UUID를 권한다 |\n| 2 | 마운트 포인트 | 스왑은 `none` |\n| 3 | 파일 시스템 형식 | ext4, xfs, swap, nfs 등 |\n| 4 | 옵션 | 쉼표로 이어 쓴다 |\n| 5 | dump | dump 명령으로 백업할지. 0은 안 함 |\n| 6 | fsck 순서 | 0은 검사 안 함, 루트는 1, 나머지는 2 |\n\n**defaults**는 `rw, suid, dev, exec, auto, nouser, async`를 묶은 이름이다. `noauto`는 `mount -a`와 부팅 때 마운트하지 않고, `user`는 일반 사용자의 마운트를 허용하며, `nofail`은 장치가 없어도 오류로 치지 않는다.\n\n파일을 고친 뒤에는 재부팅하기 전에 `mount -a`로 오류가 없는지 확인한다.\n\n## 확인 명령\n| 명령 | 보여 주는 것 |\n|---|---|\n| `blkid` | 장치의 UUID와 파일 시스템 형식 |\n| `lsblk` | 디스크와 파티션의 나무 구조. `-f`는 형식과 UUID까지 |\n| `findmnt` | 마운트된 파일 시스템 |\n\n현재 마운트 상태는 `/etc/mtab`과 `/proc/mounts`에서도 볼 수 있다. Rocky 9와 Ubuntu 22.04에서 `/etc/mtab`은 `/proc` 아래의 파일로 이어진 심볼릭 링크다.",
   "keyPoints": [
    "마운트는 저장 장치의 파일 시스템을 디렉터리에 연결하는 일이고, 연결하는 디렉터리를 마운트 포인트라고 한다.",
    "/etc/fstab의 필드는 장치, 마운트 포인트, 형식, 옵션, dump, fsck 순서의 여섯 가지다.",
    "defaults는 rw, suid, dev, exec, auto, nouser, async를 뜻한다.",
    "umount에서 target is busy가 나오면 fuser나 lsof로 사용 중인 프로세스를 찾는다.",
    "mount -o remount,rw / 는 마운트를 풀지 않고 옵션만 바꾸고, mount -a는 fstab의 목록을 모두 마운트한다.",
    "UUID는 blkid나 lsblk -f로 확인한다."
   ],
   "sources": [
    {
     "title": "mount(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/mount.8.html"
    },
    {
     "title": "fstab(5) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man5/fstab.5.html"
    },
    {
     "title": "umount(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/umount.8.html"
    }
   ]
  },
  {
   "id": "lc1-u01-c05",
   "summary": "새 디스크는 파티션 나누기(fdisk) → 파일 시스템 만들기(mkfs) → 마운트 순서로 쓴다. fdisk의 대화식 명령과 파티션 코드, fsck 종료 코드, df와 du의 차이, 스왑 설정 명령이 자주 출제된다.",
   "body": "## 디스크를 쓰기까지\n1. `fdisk /dev/sdb`로 파티션을 만든다.\n2. `mkfs`로 파일 시스템을 만든다 (포맷).\n3. `mount`로 연결하고, 부팅 때도 쓰려면 `/etc/fstab`에 적는다.\n\n## fdisk\n`fdisk -l`은 디스크와 파티션 목록을 보여 준다. `fdisk /dev/sdb`로 들어가면 한 글자 명령을 쓴다.\n\n| 명령 | 뜻 | 명령 | 뜻 |\n|---|---|---|---|\n| `n` | 새 파티션 | `l` | 파티션 종류 코드 목록 |\n| `p` | 파티션 표 출력 | `w` | 저장하고 끝내기 |\n| `d` | 파티션 삭제 | `q` | 저장하지 않고 끝내기 |\n| `t` | 종류 코드 바꾸기 | `m` | 도움말 |\n\n`w`를 누르기 전까지는 실제 디스크가 바뀌지 않는다.\n\n| MBR 코드 | 종류 | MBR 코드 | 종류 |\n|---|---|---|---|\n| 83 | Linux (기본값) | 8e | Linux LVM |\n| 82 | Linux 스왑 | fd | Linux RAID 자동 감지 |\n\n## 파일 시스템 만들기\n| 명령 | 결과 |\n|---|---|\n| `mkfs -t ext4 /dev/sdb1`, `mkfs.ext4 /dev/sdb1` | ext4. 둘은 같은 일을 한다 |\n| `mkfs.xfs /dev/sdb1` | XFS. 기존 파일 시스템을 덮어쓰려면 `-f` |\n| `mke2fs /dev/sdb1` | ext2 |\n| `mke2fs -j /dev/sdb1` | 저널을 더한 ext3 |\n| `mke2fs -t ext4 -b 4096 /dev/sdb1` | 블록 크기 4096바이트인 ext4 |\n\n## 점검과 복구\n점검과 복구는 **마운트를 해제한 상태**에서 한다. `fsck`는 형식에 맞는 점검 프로그램을 불러 주고, ext 계열은 `e2fsck`가 처리한다. `-y`는 모든 질문에 예, `-f`는 정상으로 표시되어 있어도 강제로 검사한다.\n\n| fsck 종료 코드 | 뜻 |\n|---|---|\n| 0 | 오류 없음 |\n| 1 | 오류를 고쳤음 |\n| 2 | 시스템을 재부팅해야 함 |\n| 4 | 고치지 못한 오류가 남음 |\n| 8 | 실행 중 오류 |\n| 16 | 사용법이나 문법 오류 |\n| 32 | 사용자가 취소함 |\n| 128 | 공유 라이브러리 오류 |\n\n여러 상황이 겹치면 값을 더한다. 3은 1+2, 곧 오류를 고쳤고 재부팅이 필요하다는 뜻이다.\n\nXFS는 `xfs_repair`로 고친다. `-n`은 고치지 않고 검사만 한다. `fsck.xfs`는 아무 검사도 하지 않고 끝난다.\n\n| 명령 | 하는 일 |\n|---|---|\n| `tune2fs -l` | ext 파일 시스템의 설정 보기 |\n| `tune2fs -j` / `-L` / `-c` / `-i` | ext2에 저널 추가 / 레이블 / 검사할 마운트 횟수 / 검사 주기 |\n| `badblocks -v` | 배드 블록 검사. `-w`는 디스크에 써 보며 검사해 **데이터를 지운다** |\n| `sync` | 메모리에 남은 쓰기 내용을 디스크에 기록 |\n\n## 용량 확인\n| 명령 | 대상 | 주요 옵션 |\n|---|---|---|\n| `df` | 파일 시스템 전체의 사용량과 남은 양 | `-h` 읽기 쉬운 단위, `-T` 형식, `-i` 아이노드 |\n| `du` | 디렉터리나 파일이 쓰는 양 | `-s` 합계만, `-h`, `-a` 파일까지, `--max-depth=1` 한 단계까지 |\n\n공간이 남았는데도 파일을 못 만들면 `df -i`로 아이노드가 바닥났는지 본다. 작은 파일이 아주 많을 때 생긴다.\n\n## 스왑\n`mkswap /dev/sdb2`로 스왑 영역을 만들고 `swapon /dev/sdb2`로 켠다. `swapoff`는 끄기, `swapon --show`나 `free`는 확인이다. 부팅 때도 쓰려면 fstab에 `/dev/sdb2 none swap defaults 0 0`을 적는다.\n\n> df는 디스크 전체(disk free), du는 디렉터리별 사용량(disk usage)이다.",
   "keyPoints": [
    "fdisk에서 n은 새 파티션, d는 삭제, p는 출력, t는 종류 변경, w는 저장 후 종료, q는 저장 없이 종료다.",
    "MBR 파티션 코드는 83 리눅스, 82 스왑, 8e LVM, fd RAID다.",
    "mke2fs는 기본이 ext2이고, -j를 붙이면 ext3, -t ext4를 붙이면 ext4를 만든다.",
    "fsck 종료 코드는 0 오류 없음, 1 오류 수정, 2 재부팅 필요, 4 고치지 못한 오류 있음이며, 겹치면 더한다.",
    "df는 파일 시스템별 사용량을, du는 디렉터리와 파일이 쓰는 양을 보여 주며, df -i는 아이노드 사용량을 보여 준다.",
    "스왑은 mkswap으로 만들고 swapon으로 켜고 swapoff로 끈다."
   ],
   "sources": [
    {
     "title": "fdisk(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/fdisk.8.html"
    },
    {
     "title": "mke2fs(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/mke2fs.8.html"
    },
    {
     "title": "fsck(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/fsck.8.html"
    }
   ]
  },
  {
   "id": "lc1-u01-c06",
   "summary": "디스크 쿼터는 사용자나 그룹이 쓸 수 있는 디스크 용량과 파일 수를 제한하는 기능이다. 소프트 한도·하드 한도·유예 기간의 뜻과 ext4에서 쿼터를 설정하는 순서, 각 명령의 역할이 출제된다.",
   "body": "## 쿼터의 목적과 대상\n여러 사람이 쓰는 서버에서 한 사용자가 디스크를 다 써 버리지 못하게 한다. 쿼터는 **파일 시스템 단위**로 걸고, 사용자별 또는 그룹별로 정한다. 제한하는 것은 두 가지다.\n\n- 용량: 블록(block) 수로 정한다. 명령에서 1블록은 1KB로 센다.\n- 파일 수: 아이노드(inode) 수로 정한다.\n\n## 소프트 한도, 하드 한도, 유예 기간\n| 용어 | 뜻 |\n|---|---|\n| 소프트 한도(soft limit) | 유예 기간 동안은 넘을 수 있는 한도 |\n| 하드 한도(hard limit) | 어떤 경우에도 넘을 수 없는 한도 |\n| 유예 기간(grace period) | 소프트 한도를 넘긴 채 쓸 수 있는 기간. 기본 7일 |\n\n유예 기간이 지날 때까지 소프트 한도 아래로 줄이지 않으면 더는 쓸 수 없다. 한도를 0으로 두면 제한이 없다.\n\n예: 소프트 1000, 하드 2000블록일 때 1500블록을 쓰면 저장은 되고 유예 기간이 시작된다. 3000블록을 쓰려고 하면 2000블록에서 \"Disk quota exceeded\" 오류가 난다.\n\n## ext4에서 설정하는 순서\n1. `/etc/fstab`의 옵션에 `usrquota`(사용자), `grpquota`(그룹)를 더한다.\n2. `mount -o remount /home`으로 다시 마운트해 옵션을 적용한다.\n3. `quotacheck -cug /home`으로 사용량을 조사해 쿼터 파일을 만든다.\n4. `edquota -u kim`으로 한도를 정한다.\n5. `quotaon /home`으로 쿼터를 켠다.\n\n3번을 하면 파일 시스템의 맨 위 디렉터리에 `aquota.user`와 `aquota.group`이 생긴다. 4번과 5번은 순서를 바꿔도 된다.\n\n> 암기: 옵션 → 리마운트 → 체크(quotacheck) → 편집(edquota) → 켜기(quotaon).\n\n요즘 ext4는 쿼터 정보를 파일 시스템 안에 두는 방식을 권한다. 마운트를 해제하고 `tune2fs -O quota 장치`를 실행하면 `aquota` 파일 없이 쓸 수 있다.\n\n## 명령 정리\n| 명령 | 하는 일 |\n|---|---|\n| `quotacheck` | 사용량을 조사해 쿼터 파일을 만들거나 고친다. `-a` 전체, `-u` 사용자, `-g` 그룹, `-c` 새로 만들기 |\n| `quotaon` / `quotaoff` | 쿼터를 켠다 / 끈다 |\n| `edquota -u kim` | 편집기로 kim의 한도를 고친다. `-g`는 그룹 |\n| `edquota -t` | 유예 기간을 고친다 |\n| `edquota -p kim lee` | kim의 설정을 lee에게 복사한다 |\n| `setquota` | 편집기 없이 명령 한 줄로 한도를 정한다 |\n| `quota -u kim` | 한 사용자의 사용량과 한도 |\n| `repquota /home` | 그 파일 시스템의 모든 사용자를 표로. `-a`는 전체 |\n\n`setquota`는 값을 **용량 소프트, 용량 하드, 파일 수 소프트, 파일 수 하드** 순서로 쓴다.\n\n`setquota -u kim 51200 102400 0 0 /home`\n\n1블록이 1KB이므로 용량은 소프트 50MB(51200÷1024), 하드 100MB이고 파일 수는 제한이 없다.\n\n## XFS는 다르다\nXFS는 쿼터를 파일 시스템이 직접 관리한다. 그래서 `quotacheck`로 쿼터 파일을 만들 필요가 없다.\n\n- 마운트 옵션 `uquota`(사용자), `gquota`(그룹)를 쓴다. `usrquota`, `grpquota`도 같은 뜻이다.\n- remount로는 켜지지 않으므로 해제했다가 다시 마운트한다.\n- `xfs_quota`로 설정하고 확인한다. 예: `xfs_quota -x -c 'limit bsoft=50m bhard=100m kim' /home`, `xfs_quota -x -c report /home`",
   "keyPoints": [
    "쿼터는 파일 시스템 단위로 걸며, 사용자별·그룹별로 용량(block)과 파일 수(inode)를 제한한다.",
    "소프트 한도는 유예 기간 동안 넘을 수 있고, 하드 한도는 어떤 경우에도 넘을 수 없다.",
    "ext4의 순서는 fstab 옵션(usrquota, grpquota) → remount → quotacheck → edquota → quotaon이다.",
    "edquota는 편집기로 한도를 고치고, -t는 유예 기간, -p는 다른 사용자의 설정 복사다.",
    "quota는 한 사용자의 현황을, repquota는 파일 시스템의 모든 사용자 현황을 보여 준다.",
    "XFS는 uquota·gquota 옵션으로 마운트하고 xfs_quota로 관리한다."
   ],
   "sources": [
    {
     "title": "quotacheck(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/quotacheck.8.html"
    },
    {
     "title": "setquota(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/setquota.8.html"
    },
    {
     "title": "xfs_quota(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/xfs_quota.8.html"
    }
   ]
  },
  {
   "id": "lc1-u02-c01",
   "summary": "셸은 사용자가 입력한 명령을 해석해 커널에 전달하는 명령 해석기다. 본 셸 계열과 C 셸 계열의 구별, 셸과 만든 사람 짝짓기, chsh와 /etc/shells를 이용한 로그인 셸 변경이 자주 출제된다.",
   "body": "## 셸이 하는 일\n셸(shell)은 사용자와 커널 사이에서 명령을 받아 해석하고 실행하는 프로그램이다. 명령 해석 말고도 변수와 환경 관리, 입출력 방향 바꾸기, 파이프, 작업 제어, 여러 명령을 묶은 스크립트 실행을 맡는다. 셸도 하나의 프로그램이므로 사용자마다 다른 셸을 쓸 수 있다.\n\n## 두 계열\n| 구분 | 본 셸 계열 | C 셸 계열 |\n|---|---|---|\n| 종류 | sh, ksh, bash, zsh, dash | csh, tcsh |\n| 문법 | 본 셸 문법을 잇는다 | C 언어와 비슷한 문법 |\n| 환경 변수 설정 | `export 이름=값` | `setenv 이름 값` |\n| 일반 사용자 프롬프트 | `$` (zsh는 `%`) | `%` (tcsh의 기본값은 `>`) |\n| root 프롬프트 | `#` | `#` |\n\n## 셸과 만든 사람\n| 셸 | 만든 사람 | 특징 |\n|---|---|---|\n| sh (Bourne shell) | 스티븐 본(Stephen Bourne) | 벨 연구소에서 개발. 1979년 유닉스 버전 7의 기본 셸 |\n| csh (C shell) | 빌 조이(Bill Joy) | 버클리 대학에서 개발. 히스토리, 별칭, 작업 제어 |\n| ksh (Korn shell) | 데이비드 콘(David Korn) | 벨 연구소에서 개발. 본 셸과 호환되며 C 셸의 편리한 기능을 더함 |\n| tcsh | 켄 그리어(Ken Greer) 등 | C 셸에 명령 행 편집과 자동 완성을 더함 |\n| bash | 브라이언 폭스(Brian Fox) | GNU 프로젝트를 위해 1989년에 공개. 많은 리눅스의 기본 셸 |\n| zsh | 폴 팔스타드(Paul Falstad) | 1990년 공개. macOS의 기본 로그인 셸 |\n| dash | Kenneth Almquist가 만든 ash를 Herbert Xu가 데비안으로 옮김 | 가볍고 빠르다. 데비안과 우분투의 `/bin/sh` |\n\nbash는 Bourne Again SHell의 줄임말로, 본 셸과 호환되면서 csh와 ksh의 기능을 받아들였다.\n\nRocky Linux 9에서 `/bin/sh`는 bash로, `/bin/csh`는 tcsh로 이어진 심볼릭 링크다. 우분투의 `/bin/sh`는 dash로 이어진다.\n\n## 내 셸 확인하기\n| 방법 | 알 수 있는 것 |\n|---|---|\n| `echo $SHELL` | 로그인 셸 |\n| `/etc/passwd`의 일곱째 필드 | 사용자별 로그인 셸 |\n| `ps` 또는 `echo $0` | **지금 실행 중인** 셸 |\n\n로그인 셸이 bash인 사용자가 `tcsh`를 입력해 tcsh로 들어가도 `$SHELL`은 여전히 `/bin/bash`를 보여 준다. 지금 쓰는 셸은 `ps`로 확인한다. 원래 셸로 돌아가려면 `exit`를 입력한다.\n\n## 로그인 셸 바꾸기\n`/etc/shells`에는 로그인 셸로 쓸 수 있는 셸의 절대 경로가 적혀 있다.\n\n| 명령 | 뜻 |\n|---|---|\n| `cat /etc/shells` | 쓸 수 있는 셸 목록 보기 |\n| `chsh -l` | 같은 목록 보기 (Rocky Linux 계열. 우분투의 chsh에는 없다) |\n| `chsh -s /bin/zsh` | 자기 로그인 셸 바꾸기 |\n| `chsh -s /bin/zsh kim` | root가 kim의 셸 바꾸기 |\n| `usermod -s /bin/zsh kim` | root가 쓰는 다른 방법 |\n\n바꾼 내용은 `/etc/passwd`에 기록되고 **다음 로그인부터** 적용된다. 일반 사용자는 `/etc/shells`에 있는 셸로만 바꿀 수 있다.\n\n> 이름에 csh가 들어가면 C 셸 계열, 나머지는 본 셸 계열로 구별한다.",
   "keyPoints": [
    "셸은 사용자의 명령을 해석해 커널에 전달하는 명령 해석기다.",
    "본 셸 계열은 sh, ksh, bash, zsh, dash이고 C 셸 계열은 csh, tcsh다.",
    "sh는 스티븐 본, csh는 빌 조이, ksh는 데이비드 콘, bash는 브라이언 폭스, zsh는 폴 팔스타드가 만들었다.",
    "로그인 셸로 쓸 수 있는 셸 목록은 /etc/shells, 사용자별 로그인 셸은 /etc/passwd의 일곱째 필드에 있다.",
    "chsh -s 로 로그인 셸을 바꾸며 다음 로그인부터 적용된다.",
    "$SHELL은 로그인 셸을 보여 주므로, 지금 실행 중인 셸은 ps로 확인한다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Unix shell",
     "url": "https://en.wikipedia.org/wiki/Unix_shell"
    },
    {
     "title": "Wikipedia - Bash (Unix shell)",
     "url": "https://en.wikipedia.org/wiki/Bash_(Unix_shell)"
    },
    {
     "title": "chsh(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/chsh.1.html"
    }
   ]
  },
  {
   "id": "lc1-u02-c02",
   "summary": "셸 변수는 현재 셸에서만 쓰이고, export한 환경 변수는 자식 프로세스에도 전달된다. 변수 관련 명령의 구별, 주요 환경 변수의 뜻, 프롬프트를 정하는 PS1의 기호 해석이 자주 출제된다.",
   "body": "## 셸 변수와 환경 변수\n| 구분 | 셸 변수 | 환경 변수 |\n|---|---|---|\n| 쓰이는 범위 | 현재 셸 안 | 현재 셸과 거기서 실행한 자식 프로세스 |\n| 만들기 | `A=10` | `export A=10` 또는 `A=10` 뒤에 `export A` |\n\n예: `A=10`만 하고 `bash -c 'echo $A'`를 실행하면 빈 줄이 나온다. `export A`를 한 뒤에는 10이 나온다. 자식 셸에서 바꾼 값은 부모 셸에 돌아오지 않는다.\n\n## 변수 쓰는 규칙\n- 등호 앞뒤에 공백을 넣지 않는다. `A = 10`은 A라는 명령을 실행하려다 오류가 난다.\n- 대소문자를 구별한다. `A`와 `a`는 다른 변수다.\n- 이름은 글자나 밑줄로 시작한다. 숫자로 시작할 수 없다.\n- 값에 공백이 있으면 따옴표로 감싼다: `A='hello world'`\n- 값을 쓸 때는 `$A` 또는 `${A}`로 적는다.\n\n## 관련 명령\n| 명령 | 하는 일 |\n|---|---|\n| `set` | 셸 변수와 환경 변수를 모두 보여 준다 |\n| `env`, `printenv` | 환경 변수만 보여 준다. `printenv PATH`는 하나만 |\n| `export` | 셸 변수를 환경 변수로 만든다 |\n| `unset A` | 변수를 지운다 (`$`를 붙이지 않는다) |\n\nC 셸 계열은 셸 변수를 `set A=10`, 환경 변수를 `setenv A 10`으로 만든다. setenv에는 **등호를 쓰지 않는다**. 지울 때는 `unset`과 `unsetenv`를 쓴다.\n\n## 주요 변수\n| 변수 | 뜻 |\n|---|---|\n| `HOME` | 홈 디렉터리 |\n| `PATH` | 명령을 찾을 디렉터리 목록. 콜론(:)으로 나눈다 |\n| `USER`, `SHELL` | 사용자 이름, 로그인 셸 |\n| `PWD` | 현재 디렉터리 |\n| `LANG` | 언어와 문자 집합 (예: `ko_KR.UTF-8`) |\n| `TERM` | 터미널 종류 |\n| `DISPLAY` | X 윈도 프로그램을 표시할 화면 |\n| `MAIL` | 메일이 저장되는 파일 |\n| `PS1`, `PS2` | 기본 프롬프트, 명령이 다음 줄로 이어질 때의 프롬프트(기본값 `>`) |\n| `TMOUT` | 이 초 동안 입력이 없으면 셸을 끝낸다 |\n\n`PATH`에 디렉터리를 더할 때는 `PATH=$PATH:/opt/bin`처럼 기존 값을 앞에 둔다. `$PATH`를 빠뜨리면 다른 명령을 찾지 못한다.\n\n| 히스토리 변수 | 뜻 |\n|---|---|\n| `HISTSIZE` | 현재 셸이 기억하는 명령 수 |\n| `HISTFILE` | 명령 기록을 저장하는 파일 (기본 `~/.bash_history`) |\n| `HISTFILESIZE` | 그 파일에 남기는 최대 줄 수 |\n| `HISTTIMEFORMAT` | history 출력에 붙일 시각의 형식 (예: `\"%F %T \"`) |\n\n## PS1에 쓰는 기호\n| 기호 | 뜻 | 기호 | 뜻 |\n|---|---|---|---|\n| `\\u` | 사용자 이름 | `\\d` | 날짜 (요일 월 일) |\n| `\\h` | 호스트 이름 (첫 점 앞까지) | `\\t` | 24시간제 시:분:초 |\n| `\\w` | 현재 디렉터리 전체 경로 | `\\$` | root면 `#`, 아니면 `$` |\n| `\\W` | 현재 디렉터리의 마지막 이름만 | `\\!` | 히스토리 번호 |\n\nRocky Linux의 기본값은 `[\\u@\\h \\W]\\$ `이다. 사용자 kim이 호스트 web01의 /usr/local/src에 있으면 `[kim@web01 src]$ `로 보인다. `\\W` 자리에 `\\w`를 쓰면 `[kim@web01 /usr/local/src]$ `가 된다. 홈 디렉터리는 두 기호 모두 `~`로 줄여 표시한다.\n\n> 소문자 w는 전체 경로, 대문자 W는 마지막 이름만이다.",
   "keyPoints": [
    "셸 변수는 현재 셸에서만 쓰이고, export한 환경 변수는 자식 프로세스에도 전달된다.",
    "set은 셸 변수까지 모두, env와 printenv는 환경 변수만 보여 준다.",
    "변수에 값을 넣을 때 등호 앞뒤에 공백을 두지 않으며, 이름은 대소문자를 구별한다.",
    "C 셸에서 환경 변수는 setenv 이름 값 형식으로 정하며 등호를 쓰지 않는다.",
    "PS1에서 \\u는 사용자, \\h는 호스트, \\w는 전체 경로, \\W는 현재 디렉터리 이름이다.",
    "HISTSIZE는 현재 셸이 기억하는 명령 수, HISTFILESIZE는 기록 파일의 최대 줄 수, TMOUT은 입력이 없을 때 셸을 끝낼 초다."
   ],
   "sources": [
    {
     "title": "bash(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/bash.1.html"
    },
    {
     "title": "env(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/env.1.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "lb1-u03-c03-q1",
   "conceptId": "lb1-u03-c03",
   "type": "mc",
   "stem": "설정 파일의 일부가 다음과 같을 때 `id -Gn kim` 의 결과로 알맞은 것은?",
   "code": "/etc/passwd\n  kim:x:1000:2000::/home/kim:/bin/bash\n\n/etc/group\n  dev:x:2000:lee\n  web:x:2001:kim",
   "choices": [
    "web",
    "dev lee web",
    "dev web",
    "lee web"
   ],
   "answer": 2,
   "explanation": "kim의 주 그룹은 /etc/passwd의 네 번째 필드 2000, 곧 dev이고 보조 그룹은 /etc/group의 사용자 목록에 kim이 적힌 web이다. `id -Gn`은 주 그룹을 포함한 모든 그룹 이름을 출력한다. dev 줄의 목록에 kim이 없어도 주 그룹이므로 dev에 속한다. lee는 dev를 보조 그룹으로 쓰는 사용자 이름이지 그룹이 아니다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c03-q2",
   "conceptId": "lb1-u03-c03",
   "type": "mc",
   "stem": "사용자 kim은 보조 그룹 web에 속해 있다. web을 그대로 둔 채 dev 그룹에도 속하게 하는 명령으로 알맞은 것은?",
   "choices": [
    "`usermod -aG dev kim`",
    "`usermod -G dev kim`",
    "`usermod -g dev kim`",
    "`groupmod -n dev kim`"
   ],
   "answer": 0,
   "explanation": "`-aG`는 기존 보조 그룹을 유지하면서 새 그룹을 더한다. `-G`만 쓰면 보조 그룹 목록이 dev 하나로 바뀌어 web에서 빠진다. `-g`는 주 그룹을 바꾸는 옵션이고, `groupmod -n`은 그룹의 이름을 바꾸는 명령이다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c03-q3",
   "conceptId": "lb1-u03-c03",
   "type": "mc",
   "stem": "시스템 가동 시간과 평균 부하, 접속자별 유휴 시간과 현재 실행 중인 명령을 한 번에 보여 주는 명령은?",
   "choices": [
    "`who`",
    "`users`",
    "`logname`",
    "`w`"
   ],
   "answer": 3,
   "explanation": "`w`의 첫 줄에는 현재 시각, 가동 시간, 접속자 수, 평균 부하가 나오고 그 아래에 IDLE, WHAT 같은 접속자별 정보가 나온다. `who`는 이름·터미널·로그인 시각을, `users`는 이름만, `logname`은 처음 로그인한 자기 이름만 보여 준다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u03-c03-q4",
   "conceptId": "lb1-u03-c03",
   "type": "mc",
   "stem": "kim의 암호를 최대 90일까지만 쓰게 하고 만료 7일 전부터 경고하도록 설정하는 명령은?",
   "choices": [
    "`chage -m 90 -I 7 kim`",
    "`chage -M 90 -W 7 kim`",
    "`chage -E 90 -d 7 kim`",
    "`chage -l 90 -W 7 kim`"
   ],
   "answer": 1,
   "explanation": "`-M`은 암호의 최대 사용일, `-W`는 만료 전 경고일이다. `-m`은 최소 사용일, `-I`는 암호 만료 뒤 계정을 잠글 때까지의 일수, `-E`는 계정 만료일, `-d`는 마지막 암호 변경일, `-l`은 설정을 보여 주는 옵션이다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c03-q5",
   "conceptId": "lb1-u03-c03",
   "type": "mc",
   "stem": "su와 sudo에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "`su - kim` 을 실행하면 kim의 홈 디렉터리로 옮겨 간다",
    "사용자 이름 없이 `su -` 를 실행하면 root로 전환한다",
    "`su kim` 은 `su - kim` 과 똑같이 로그인 환경을 새로 만든다",
    "sudo 권한 설정 파일은 `visudo` 로 편집하는 것이 안전하다"
   ],
   "answer": 2,
   "explanation": "`-`가 없는 `su kim`은 현재 디렉터리와 PATH 등 기존 환경을 대부분 유지한다. 로그인한 것처럼 환경을 새로 만드는 것은 `su -` 또는 `su -l`이다. visudo는 저장할 때 문법을 검사해 잘못된 /etc/sudoers 때문에 sudo를 못 쓰게 되는 일을 막는다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c03-q6",
   "conceptId": "lb1-u03-c03",
   "type": "short",
   "stem": "/var/log/btmp 파일을 읽어 로그인에 실패한 기록을 보여 주는 명령을 쓰시오.",
   "answers": [
    [
     "lastb"
    ]
   ],
   "explanation": "`lastb`는 `last`와 사용법이 같지만 /var/log/btmp에 쌓인 로그인 실패 기록을 보여 준다. `last`는 /var/log/wtmp를 읽어 로그인·로그아웃 기록을, `lastlog`는 사용자별 마지막 로그인을 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c04-q1",
   "conceptId": "lb1-u03-c04",
   "type": "mc",
   "stem": "`ls -l` 결과가 다음과 같이 시작하는 파일의 종류는?",
   "code": "brw-rw---- 1 root disk 8, 0 Jan  1 09:15 /dev/sda",
   "choices": [
    "문자 장치 파일",
    "소켓 파일",
    "심볼릭 링크",
    "블록 장치 파일"
   ],
   "answer": 3,
   "explanation": "첫 글자 b는 block, 곧 블록 단위로 읽고 쓰는 블록 장치를 뜻하며 디스크가 대표적이다. 문자 장치는 c, 소켓은 s, 심볼릭 링크는 l로 표시된다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u03-c04-q2",
   "conceptId": "lb1-u03-c04",
   "type": "mc",
   "stem": "다음 명령을 차례로 실행한 결과로 옳은 것은? (f1, h1, s1은 처음에 없었다)",
   "code": "echo hi > f1\nln f1 h1\nln -s f1 s1\nrm f1",
   "choices": [
    "`cat h1` 과 `cat s1` 모두 hi를 출력한다",
    "`cat h1` 은 hi를 출력하고, `cat s1` 은 오류가 난다",
    "`cat h1` 은 오류가 나고, `cat s1` 은 hi를 출력한다",
    "`cat h1` 과 `cat s1` 모두 오류가 난다"
   ],
   "answer": 1,
   "explanation": "하드 링크 h1은 f1과 같은 아이노드를 가리키는 이름이라 f1을 지워도 내용이 남는다. 심볼릭 링크 s1은 f1이라는 경로만 담고 있으므로 f1이 사라지면 끊어진 링크가 되어 \"No such file or directory\" 오류가 난다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c04-q3",
   "conceptId": "lb1-u03-c04",
   "type": "mc",
   "stem": "현재 디렉터리에 아무것도 없을 때 `work/2027/jan` 을 한 번에 만드는 명령은?",
   "choices": [
    "`mkdir -p work/2027/jan`",
    "`mkdir -m work/2027/jan`",
    "`mkdir work/2027/jan`",
    "`touch work/2027/jan`"
   ],
   "answer": 0,
   "explanation": "`-p`는 없는 상위 디렉터리까지 함께 만든다. 옵션 없이 실행하면 work/2027이 없어서 오류가 난다. `-m`은 권한을 지정하는 옵션이라 뒤에 700 같은 권한 값이 와야 하고, `touch`는 파일을 만드는 명령이다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u03-c04-q4",
   "conceptId": "lb1-u03-c04",
   "type": "mc",
   "stem": "하드 링크에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "원본 파일과 아이노드 번호가 같다",
    "만들면 `ls -l` 에 보이는 링크 수가 늘어난다",
    "다른 파일 시스템에 있는 파일에도 만들 수 있다",
    "원본 이름을 지워도 내용을 읽을 수 있다"
   ],
   "answer": 2,
   "explanation": "아이노드 번호는 파일 시스템 안에서만 의미가 있으므로 하드 링크는 파일 시스템의 경계를 넘을 수 없다. 다른 파일 시스템의 파일을 가리키려면 `ln -s`로 심볼릭 링크를 만든다. 나머지는 모두 하드 링크의 성질이다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c04-q5",
   "conceptId": "lb1-u03-c04",
   "type": "mc",
   "stem": "`touch -t 202712251830 report.txt` 를 실행한 결과로 옳은 것은? (report.txt는 이미 있는 파일이다)",
   "choices": [
    "파일 내용이 지워지고 크기가 0이 된다",
    "2027년 12월 25일에 파일이 자동으로 지워진다",
    "파일 이름 뒤에 날짜가 붙는다",
    "접근 시각과 수정 시각이 2027년 12월 25일 18시 30분이 된다"
   ],
   "answer": 3,
   "explanation": "`-t`는 현재 시각 대신 쓸 시각을 연월일시분 순서로 준다. `-a`나 `-m`을 따로 쓰지 않았으므로 접근 시각과 수정 시각이 함께 바뀐다. touch는 이미 있는 파일의 내용이나 이름을 건드리지 않는다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c04-q6",
   "conceptId": "lb1-u03-c04",
   "type": "short",
   "stem": "`ls -l /etc` 는 /etc 안의 목록을 보여 준다. 내용이 아니라 /etc 디렉터리 자체의 권한과 소유자를 보려면 `-l` 과 함께 어떤 옵션을 써야 하는지 쓰시오. (한 글자 옵션)",
   "answers": [
    [
     "-d",
     "d",
     "-ld",
     "ld",
     "-dl",
     "dl"
    ]
   ],
   "explanation": "`ls -ld /etc`처럼 `-d`를 붙이면 디렉터리 안으로 들어가지 않고 디렉터리 자체의 정보를 보여 준다. 반대로 `-R`은 하위 디렉터리의 내용까지 모두 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c05-q1",
   "conceptId": "lb1-u03-c05",
   "type": "mc",
   "stem": "파일 a, b, c, d는 수정된 지 차례로 3일 1시간, 7일 1시간, 8일 1시간, 10일 1시간이 지났다. `find . -type f -mtime +7` 로 찾아지는 파일을 모두 고른 것은?",
   "choices": [
    "b, c, d",
    "c, d",
    "b",
    "a"
   ],
   "answer": 1,
   "explanation": "`-mtime`은 지난 시간을 24시간으로 나눈 뒤 소수점 아래를 버린다. b는 7이 되어 \"7보다 큼\"에 들지 않고, 8과 10이 되는 c와 d만 찾아진다. b만 찾으려면 `-mtime 7`, a만 찾으려면 `-mtime -7`을 쓴다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c05-q2",
   "conceptId": "lb1-u03-c05",
   "type": "mc",
   "stem": "파일의 권한이 다음과 같을 때 `find . -type f -perm -755` 로 찾아지는 파일을 모두 고른 것은?",
   "code": "a : 755\nb : 4755\nc : 644\nd : 700",
   "choices": [
    "a",
    "a, d",
    "a, b, c, d",
    "a, b"
   ],
   "answer": 3,
   "explanation": "모드 앞의 `-`는 적은 비트를 모두 가진 파일을 뜻한다. b(4755)는 755의 비트를 모두 갖고 SetUID가 더 있을 뿐이므로 함께 찾아진다. c는 실행 비트가, d는 그룹과 기타의 비트가 없어 빠진다. 정확히 755인 a만 찾으려면 `-perm 755`를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c05-q3",
   "conceptId": "lb1-u03-c05",
   "type": "mc",
   "stem": "현재 디렉터리 아래에서 이름이 .log로 끝나는 파일을 찾아 모두 지우는 명령으로 형식이 올바른 것은?",
   "choices": [
    "`find . -name \"*.log\" -exec rm {} \\;`",
    "`find . -name \"*.log\" -exec rm [] \\;`",
    "`find -name \"*.log\" . -exec {} rm;`",
    "`find . -exec rm -name \"*.log\" {}`"
   ],
   "answer": 0,
   "explanation": "`-exec` 뒤에는 명령, 파일 이름이 들어갈 자리인 `{}`, 끝을 알리는 `\\;`를 차례로 쓴다. 역슬래시는 셸이 세미콜론을 명령 구분자로 해석하지 않게 막는다. 대괄호는 자리 표시로 쓰이지 않고, 끝 표시가 없으면 오류가 난다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u03-c05-q4",
   "conceptId": "lb1-u03-c05",
   "type": "mc",
   "stem": "파일을 찾는 명령에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "`which` 는 PATH에 있는 디렉터리에서 명령의 경로를 찾는다",
    "`whereis` 는 명령의 실행 파일과 man 페이지 위치를 함께 보여 준다",
    "`locate` 는 디스크를 처음부터 뒤지므로 방금 만든 파일도 항상 찾는다",
    "`find` 는 크기, 소유자, 수정 시각을 조건으로 쓸 수 있다"
   ],
   "answer": 2,
   "explanation": "`locate`는 `updatedb`가 만들어 둔 데이터베이스를 검색한다. 그래서 빠르지만 데이터베이스를 갱신하기 전에 만든 파일은 찾지 못한다. 디스크를 실제로 뒤지는 명령은 `find`다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c05-q5",
   "conceptId": "lb1-u03-c05",
   "type": "mc",
   "stem": "현재 디렉터리에 a.txt, b.log, c.c 가 있다. 다음 명령의 출력은?",
   "code": "find . -name \"*.txt\" -o -name \"*.log\" -print",
   "choices": [
    "`./a.txt` 와 `./b.log`",
    "`./b.log`",
    "`./a.txt`",
    "아무것도 출력되지 않는다"
   ],
   "answer": 1,
   "explanation": "나란히 쓴 조건과 동작(-a)이 `-o`보다 먼저 묶이므로 `-print`는 `-name \"*.log\"`에만 붙는다. 그래서 b.log만 출력된다. 두 파일을 모두 출력하려면 `\\( -name \"*.txt\" -o -name \"*.log\" \\) -print`처럼 괄호로 묶는다.",
   "difficulty": 3
  },
  {
   "id": "lb1-u03-c05-q6",
   "conceptId": "lb1-u03-c05",
   "type": "short",
   "stem": "locate 명령이 검색하는 데이터베이스를 새로 만들거나 갱신하는 명령을 쓰시오.",
   "answers": [
    [
     "updatedb"
    ]
   ],
   "explanation": "`updatedb`는 파일 시스템을 훑어 locate가 쓰는 데이터베이스를 갱신한다. 새로 만든 파일이 locate 결과에 나오지 않으면 root 권한으로 updatedb를 실행한 뒤 다시 찾는다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u03-c06-q1",
   "conceptId": "lb1-u03-c06",
   "type": "mc",
   "stem": "파일 u의 내용이 아래와 같을 때 `uniq u` 의 출력 줄 수는?",
   "code": "a\nb\na\na",
   "choices": [
    "1",
    "2",
    "3",
    "4"
   ],
   "answer": 2,
   "explanation": "uniq는 바로 이웃한 같은 줄만 하나로 합친다. 셋째와 넷째 줄의 a만 합쳐져 a, b, a 세 줄이 나온다. 떨어져 있는 a까지 합쳐 두 줄로 만들려면 `sort u | uniq` 또는 `sort -u u`를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c06-q2",
   "conceptId": "lb1-u03-c06",
   "type": "mc",
   "stem": "1부터 10까지의 수가 한 줄에 하나씩 들어 있는 파일 s에 대해 `head -n 5 s | tail -n 2` 를 실행한 결과는?",
   "choices": [
    "1과 2",
    "9와 10",
    "5와 6",
    "4와 5"
   ],
   "answer": 3,
   "explanation": "head가 앞의 다섯 줄(1~5)을 넘기면 tail이 그 가운데 마지막 두 줄인 4와 5를 출력한다. 파일의 특정 범위 줄을 뽑을 때 자주 쓰는 방법이다.",
   "difficulty": 1
  },
  {
   "id": "lb1-u03-c06-q3",
   "conceptId": "lb1-u03-c06",
   "type": "mc",
   "stem": "정규식 `ro*t` 와 일치하는 문자열이 들어 있지 않은 것은?",
   "choices": [
    "rt",
    "r00t",
    "root",
    "rot"
   ],
   "answer": 1,
   "explanation": "`o*`는 바로 앞 글자 o가 0번 이상 반복된다는 뜻이다. 그래서 o가 없는 rt, 하나인 rot, 둘인 root가 모두 일치한다. r00t는 영문자 o가 아니라 숫자 0이 들어 있어 일치하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c06-q4",
   "conceptId": "lb1-u03-c06",
   "type": "mc",
   "stem": "/etc/passwd에서 사용자 이름과 로그인 셸(첫째와 일곱째 필드)만 뽑아 내는 명령은?",
   "choices": [
    "`cut -d: -f1,7 /etc/passwd`",
    "`cut -f: -d1,7 /etc/passwd`",
    "`cut -c1,7 /etc/passwd`",
    "`sort -t: -k1,7 /etc/passwd`"
   ],
   "answer": 0,
   "explanation": "cut에서 `-d`는 구분자, `-f`는 뽑을 필드 번호다. `-c1,7`은 줄의 첫째와 일곱째 글자를 뽑고, sort는 줄을 정렬할 뿐 필드를 뽑지 않는다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c06-q5",
   "conceptId": "lb1-u03-c06",
   "type": "mc",
   "stem": "텍스트 처리 명령에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "`tee` 는 입력받은 내용을 화면과 파일에 함께 내보낸다",
    "`grep -c` 는 패턴과 일치한 줄의 수를 출력한다",
    "`tac` 은 파일을 마지막 줄부터 거꾸로 출력한다",
    "`sort` 는 옵션 없이도 숫자의 크기 순서로 정렬한다"
   ],
   "answer": 3,
   "explanation": "sort는 기본으로 글자순으로 정렬하므로 100, 20, 3은 그 순서 그대로 나온다. 숫자의 크기로 비교해 3, 20, 100 순서로 만들려면 `-n`을 붙인다.",
   "difficulty": 2
  },
  {
   "id": "lb1-u03-c06-q6",
   "conceptId": "lb1-u03-c06",
   "type": "short",
   "stem": "설정 파일에서 #이 들어 있는 줄을 빼고 나머지 줄만 보려고 한다. 빈칸에 들어갈 grep의 옵션을 쓰시오. (한 글자 옵션)",
   "code": "grep ____ '#' app.conf",
   "answers": [
    [
     "-v",
     "v",
     "--invert-match"
    ]
   ],
   "explanation": "`-v`는 패턴과 일치하지 않는 줄만 출력한다. 주석을 빼고 볼 때 자주 쓴다. `-c`는 일치한 줄 수, `-n`은 줄 번호와 함께, `-i`는 대소문자를 무시하고 찾는 옵션이다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u01-c01-q1",
   "conceptId": "lc1-u01-c01",
   "type": "mc",
   "stem": "`ls -l` 에서 권한이 `-rwxr-x--x` 로 보이는 파일의 권한을 8진수로 나타내면?",
   "choices": [
    "715",
    "754",
    "751",
    "741"
   ],
   "answer": 2,
   "explanation": "소유자 rwx는 4+2+1=7, 그룹 r-x는 4+1=5, 기타 --x는 1이므로 751이다. 754라면 기타가 r--, 741이라면 그룹이 r--이어야 한다. 맨 앞의 `-`는 일반 파일이라는 종류 표시다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u01-c01-q2",
   "conceptId": "lc1-u01-c01",
   "type": "mc",
   "stem": "권한이 644인 파일 run.sh에 아래 명령을 실행한 뒤의 권한은?",
   "code": "chmod u+x,g+w,o-r run.sh",
   "choices": [
    "760",
    "764",
    "755",
    "720"
   ],
   "answer": 0,
   "explanation": "처음 권한은 rw-r--r--이다. 소유자에 x를 더해 rwx(7), 그룹에 w를 더해 rw-(6), 기타에서 r을 빼 ---(0)이 되므로 760이다. `+`는 기존 권한에 더하는 것이라 그룹의 r이 그대로 남는다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c01-q3",
   "conceptId": "lc1-u01-c01",
   "type": "mc",
   "stem": "사용자 lee가 디렉터리 data 안에 있는 다른 사용자의 파일을 지우려고 한다. 스티키 비트가 없을 때 lee에게 필요한 권한은?",
   "choices": [
    "그 파일의 쓰기(w) 권한",
    "그 파일의 읽기(r)와 쓰기(w) 권한",
    "data 디렉터리의 읽기(r) 권한",
    "data 디렉터리의 쓰기(w)와 실행(x) 권한"
   ],
   "answer": 3,
   "explanation": "파일을 지우는 일은 디렉터리의 목록에서 이름을 없애는 일이다. 그래서 디렉터리를 고칠 수 있는 w와 디렉터리에 접근할 수 있는 x가 필요하고, 파일 자체의 권한은 상관없다. 디렉터리의 r은 목록을 보는 권한일 뿐이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c01-q4",
   "conceptId": "lc1-u01-c01",
   "type": "mc",
   "stem": "파일 k의 정보가 다음과 같고, 사용자 kim은 dev 그룹에도 속해 있다. kim이 이 파일에 할 수 있는 일은?",
   "code": "-r--rw-rw- 1 kim dev 12 Jan  1 09:15 k",
   "choices": [
    "읽기와 쓰기 모두 할 수 있다",
    "읽기만 할 수 있다",
    "쓰기만 할 수 있다",
    "읽기와 쓰기 모두 할 수 없다"
   ],
   "answer": 1,
   "explanation": "kim은 소유자이므로 소유자 권한 r--만 적용된다. dev 그룹에 속해 있어도 그룹 권한 rw-를 더해 주지 않는다. 다만 소유자는 `chmod u+w k`로 권한을 직접 바꿀 수는 있다.",
   "difficulty": 3
  },
  {
   "id": "lc1-u01-c01-q5",
   "conceptId": "lc1-u01-c01",
   "type": "mc",
   "stem": "chmod에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "`-R` 은 하위 디렉터리와 파일에도 함께 적용한다",
    "`go=r` 은 그룹과 기타의 권한을 r만 남긴다",
    "파일에 쓰기 권한이 있는 사용자는 누구나 권한을 바꿀 수 있다",
    "`-c` 는 권한이 실제로 바뀐 파일만 알려 준다"
   ],
   "answer": 2,
   "explanation": "권한을 바꿀 수 있는 사람은 파일의 소유자와 root뿐이다. 쓰기 권한은 내용을 고칠 수 있다는 뜻이지 권한을 바꿀 수 있다는 뜻이 아니다. 나머지 옵션과 표기 설명은 맞다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c01-q6",
   "conceptId": "lc1-u01-c01",
   "type": "short",
   "stem": "권한이 `rw-r-----` 가 되게 하려고 한다. 빈칸에 들어갈 세 자리 8진수를 쓰시오.",
   "code": "chmod ____ report.txt",
   "answers": [
    [
     "640",
     "0640"
    ]
   ],
   "explanation": "소유자 rw-는 4+2=6, 그룹 r--는 4, 기타 ---는 0이므로 640이다. 소유자는 읽고 쓰고, 그룹은 읽기만 하며, 그 밖의 사용자는 접근할 수 없다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u01-c02-q1",
   "conceptId": "lc1-u01-c02",
   "type": "mc",
   "stem": "umask 값이 026일 때 새로 만든 일반 파일과 디렉터리의 권한을 차례로 적은 것은?",
   "choices": [
    "640, 750",
    "751, 640",
    "660, 771",
    "640, 751"
   ],
   "answer": 3,
   "explanation": "파일은 666에서 시작한다. 그룹은 w가 꺼져 4, 기타는 r과 w가 모두 꺼져 0이므로 640이다. 디렉터리는 777에서 시작해 그룹은 5, 기타는 x만 남아 1이므로 751이다. 640과 750은 umask가 027일 때의 결과다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c02-q2",
   "conceptId": "lc1-u01-c02",
   "type": "mc",
   "stem": "umask 값이 033일 때 새로 만든 일반 파일의 권한은?",
   "choices": [
    "633",
    "644",
    "744",
    "666"
   ],
   "answer": 1,
   "explanation": "그룹과 기타의 기준 권한 rw-에서 umask 3(-wx)의 w를 끄면 r--이 남는다. x는 처음부터 없으므로 빼도 달라지지 않아 644가 된다. 633은 자리마다 단순히 뺀 잘못된 값이고, 744는 새 디렉터리의 권한이다.",
   "difficulty": 3
  },
  {
   "id": "lc1-u01-c02-q3",
   "conceptId": "lc1-u01-c02",
   "type": "mc",
   "stem": "새로 만든 일반 파일의 권한이 664, 새로 만든 디렉터리의 권한이 775였다. 이때의 umask 값은?",
   "choices": [
    "002",
    "022",
    "020",
    "113"
   ],
   "answer": 0,
   "explanation": "디렉터리는 777에서 775가 되었으므로 기타의 w(2) 하나만 꺼졌다. 파일도 666에서 664가 되어 002와 맞다. 022라면 644와 755, 020이라면 646과 757이 된다. 113은 파일이 664가 되지만 디렉터리는 664가 되어 맞지 않는다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c02-q4",
   "conceptId": "lc1-u01-c02",
   "type": "mc",
   "stem": "파일 f의 소유자를 kim으로, 그룹을 dev로 한 번에 바꾸는 명령은?",
   "choices": [
    "`chgrp kim:dev f`",
    "`chown dev:kim f`",
    "`chown kim:dev f`",
    "`chown -h kim dev f`"
   ],
   "answer": 2,
   "explanation": "chown은 콜론 앞에 소유자, 뒤에 그룹을 쓴다. chgrp는 그룹만 바꾸는 명령이라 소유자를 함께 적을 수 없다. `-h`는 심볼릭 링크 자체의 소유자를 바꾸는 옵션이다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u01-c02-q5",
   "conceptId": "lc1-u01-c02",
   "type": "mc",
   "stem": "소유권과 umask에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "`chown :dev f` 는 `chgrp dev f` 와 같은 일을 한다",
    "일반 사용자는 자기가 소유한 파일을 다른 사용자의 소유로 바꿀 수 있다",
    "umask를 바꿔도 이미 있는 파일의 권한은 달라지지 않는다",
    "새로 만든 일반 파일에는 umask가 000이어도 실행 권한이 붙지 않는다"
   ],
   "answer": 1,
   "explanation": "소유자를 바꾸는 일은 root만 할 수 있어 일반 사용자가 시도하면 \"Operation not permitted\" 오류가 난다. 일반 파일의 기준 권한은 666이라 x가 없으므로 umask가 000이어도 666까지만 된다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c02-q6",
   "conceptId": "lc1-u01-c02",
   "type": "short",
   "stem": "`umask -S` 를 실행했더니 아래와 같이 나왔다. 현재 umask 값을 세 자리 8진수로 쓰시오.",
   "code": "u=rwx,g=rx,o=",
   "answers": [
    [
     "027",
     "0027"
    ]
   ],
   "explanation": "`umask -S`는 허용하는 권한을 보여 주므로 빠진 비트를 읽는다. 소유자는 빠진 것이 없어 0, 그룹은 w가 빠져 2, 기타는 모두 빠져 7이므로 027이다. 보이는 권한을 그대로 읽어 750이라고 쓰지 않도록 주의한다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c03-q1",
   "conceptId": "lc1-u01-c03",
   "type": "mc",
   "stem": "`ls -l` 에서 권한이 `-rwSr--r--` 로 보이는 파일에 대한 설명으로 옳은 것은?",
   "choices": [
    "권한 값은 4744이다",
    "SetGID가 설정되어 있다",
    "소유자에게 실행 권한이 있다",
    "SetUID가 설정되었지만 소유자의 실행 권한이 없다"
   ],
   "answer": 3,
   "explanation": "소유자의 x 자리에 있는 대문자 S는 SetUID는 있으나 실행 권한이 없다는 표시로, 권한 값은 4644이다. 실행 권한까지 있는 4744라면 소문자 s로 보인다. SetGID는 그룹의 x 자리에 표시된다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c03-q2",
   "conceptId": "lc1-u01-c03",
   "type": "mc",
   "stem": "권한이 `drwxrwxrwt` 인 /tmp 디렉터리에 대한 설명으로 옳은 것은?",
   "choices": [
    "일반 사용자는 다른 사용자가 소유한 파일을 지울 수 없다",
    "일반 사용자는 파일을 새로 만들 수 없다",
    "새로 만든 파일의 그룹이 항상 root가 된다",
    "안의 프로그램이 모두 root 권한으로 실행된다"
   ],
   "answer": 0,
   "explanation": "마지막 글자 t는 스티키 비트다. 누구나 파일을 만들 수 있지만 지우거나 이름을 바꾸는 일은 파일 소유자, 디렉터리 소유자, root만 할 수 있다. 그룹을 물려주는 것은 SetGID, 소유자의 권한으로 실행되는 것은 SetUID의 효과다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u01-c03-q3",
   "conceptId": "lc1-u01-c03",
   "type": "mc",
   "stem": "그룹이 dev인 공유 디렉터리 /srv/share에서, 누가 파일을 만들더라도 그 파일의 그룹이 dev가 되게 하는 명령은?",
   "choices": [
    "`chmod u+s /srv/share`",
    "`chmod o+t /srv/share`",
    "`chmod g+s /srv/share`",
    "`chmod g+w /srv/share`"
   ],
   "answer": 2,
   "explanation": "디렉터리에 SetGID를 걸면 그 안에 새로 만든 파일이 만든 사람의 주 그룹이 아니라 디렉터리의 그룹을 물려받는다. `o+t`는 남의 파일을 지우지 못하게 하고, `g+w`는 그룹에 쓰기 권한을 줄 뿐이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c03-q4",
   "conceptId": "lc1-u01-c03",
   "type": "mc",
   "stem": "시스템 전체에서 SetUID가 설정된 일반 파일을 권한의 나머지 값과 상관없이 모두 찾는 명령은?",
   "choices": [
    "`find / -type f -perm 4000`",
    "`find / -type f -perm -4000`",
    "`find / -type f -perm -1000`",
    "`find / -type f -name 4000`"
   ],
   "answer": 1,
   "explanation": "`-perm -4000`은 4000 비트를 가진 파일을 모두 찾으므로 4755, 4711 등이 걸린다. 앞에 `-`가 없는 `-perm 4000`은 권한이 정확히 4000인 파일만 찾아 4755인 파일을 놓친다. 1000은 스티키 비트다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c03-q5",
   "conceptId": "lc1-u01-c03",
   "type": "mc",
   "stem": "특수 권한에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "`chmod 6755 f` 는 SetUID와 SetGID를 함께 설정한다",
    "`nosuid` 로 마운트한 파일 시스템에서는 SetUID 비트가 효과를 내지 않는다",
    "/usr/bin/passwd는 SetUID 덕분에 일반 사용자가 실행해도 /etc/shadow를 고칠 수 있다",
    "SetUID가 설정된 프로그램은 항상 실행한 사용자의 권한으로만 동작한다"
   ],
   "answer": 3,
   "explanation": "SetUID 프로그램은 실행한 사용자가 아니라 파일 소유자의 권한으로 동작한다. 소유자가 root이면 실행하는 동안 root 권한을 갖기 때문에 결함이 있으면 위험하고, 그래서 주기적으로 점검한다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c03-q6",
   "conceptId": "lc1-u01-c03",
   "type": "short",
   "stem": "실행 파일의 권한이 `-rwsr-xr-x` 가 되게 하려고 한다. 빈칸에 들어갈 네 자리 8진수를 쓰시오.",
   "code": "chmod ____ prog",
   "answers": [
    [
     "4755"
    ]
   ],
   "explanation": "소유자의 x 자리에 소문자 s가 있으므로 SetUID(4000)와 소유자의 실행 권한이 함께 있다. 나머지는 rwx, r-x, r-x로 755이므로 4755이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c04-q1",
   "conceptId": "lc1-u01-c04",
   "type": "mc",
   "stem": "다음 /etc/fstab 줄에 대한 설명으로 옳지 않은 것은?",
   "code": "/dev/sdb1  /data  ext4  defaults,noexec  0  2",
   "choices": [
    "/data가 마운트 포인트다",
    "다섯째 필드가 0이므로 부팅할 때 마운트하지 않는다",
    "여섯째 필드의 2는 fsck 검사 순서를 뜻한다",
    "/data 안의 프로그램을 직접 실행할 수 없다"
   ],
   "answer": 1,
   "explanation": "다섯째 필드는 dump 명령으로 백업할지를 나타내며 마운트와는 상관없다. 부팅할 때 자동으로 마운트하지 않으려면 넷째 필드에 noauto를 쓴다. 여섯째 필드는 루트를 1, 다른 파일 시스템을 2로 적고, 검사하지 않으려면 0으로 둔다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c04-q2",
   "conceptId": "lc1-u01-c04",
   "type": "mc",
   "stem": "/etc/fstab의 옵션 defaults에 포함되지 않는 것은?",
   "choices": [
    "rw",
    "suid",
    "auto",
    "user"
   ],
   "answer": 3,
   "explanation": "defaults는 rw, suid, dev, exec, auto, nouser, async를 묶은 이름이다. 일반 사용자의 마운트를 허용하는 user가 아니라 허용하지 않는 nouser가 들어 있다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c04-q3",
   "conceptId": "lc1-u01-c04",
   "type": "mc",
   "stem": "`umount /mnt/usb` 를 실행했더니 \"target is busy\" 오류가 났다. 사용 중인 프로세스를 찾는 명령으로 알맞은 것은?",
   "choices": [
    "`fuser -mv /mnt/usb`",
    "`blkid /mnt/usb`",
    "`mount -a /mnt/usb`",
    "`eject -t /mnt/usb`"
   ],
   "answer": 0,
   "explanation": "`fuser -m`은 그 파일 시스템을 쓰는 프로세스를 찾고 `-v`는 자세히 보여 준다. `lsof /mnt/usb`로도 확인할 수 있다. blkid는 UUID와 형식을 확인하는 명령, `mount -a`는 fstab의 목록을 마운트하는 명령, `eject -t`는 CD 트레이를 닫는 명령이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c04-q4",
   "conceptId": "lc1-u01-c04",
   "type": "mc",
   "stem": "읽기 전용으로 마운트되어 있는 루트 파일 시스템을 해제하지 않고 읽기와 쓰기가 되도록 바꾸는 명령은?",
   "choices": [
    "`mount -a -o ro /`",
    "`umount -l /`",
    "`mount -o remount,rw /`",
    "`mount -t rw /`"
   ],
   "answer": 2,
   "explanation": "`remount`는 이미 마운트된 파일 시스템의 옵션만 바꾼다. `-t`는 파일 시스템 형식을 주는 옵션이라 rw를 쓸 수 없고, `umount -l`은 연결을 떼어 내는 명령이다. ro는 읽기 전용이라 원하는 것과 반대다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c04-q5",
   "conceptId": "lc1-u01-c04",
   "type": "mc",
   "stem": "내려받은 ISO 이미지 파일 rocky.iso의 내용을 CD로 굽지 않고 /mnt/iso에서 보려고 할 때 알맞은 명령은?",
   "choices": [
    "`mount -o nosuid,noauto /mnt/iso rocky.iso`",
    "`mount -t swap rocky.iso /mnt/iso`",
    "`eject rocky.iso /mnt/iso`",
    "`mount -o loop rocky.iso /mnt/iso`"
   ],
   "answer": 3,
   "explanation": "`loop` 옵션은 일반 파일을 블록 장치처럼 연결해 그 안의 파일 시스템을 마운트하게 해 준다. mount에는 원본을 먼저, 마운트 포인트를 나중에 쓴다. swap은 스왑 영역의 형식이라 디렉터리에 마운트할 수 없다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u01-c04-q6",
   "conceptId": "lc1-u01-c04",
   "type": "short",
   "stem": "/etc/fstab에 적을 UUID를 알아보려고 한다. 아래와 같은 형식으로 장치의 UUID와 파일 시스템 형식을 출력하는 명령을 쓰시오.",
   "code": "/dev/sdb1: UUID=\"7bda1898-66e5-4dc2-ac66-21efcb802c95\" TYPE=\"xfs\"",
   "answers": [
    [
     "blkid",
     "blkid /dev/sdb1"
    ]
   ],
   "explanation": "`blkid`는 블록 장치마다 UUID, 레이블, 파일 시스템 형식을 한 줄로 출력한다. `lsblk -f`도 UUID를 보여 주지만 나무 구조의 표 형식으로 나온다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c05-q1",
   "conceptId": "lc1-u01-c05",
   "type": "mc",
   "stem": "fdisk의 대화식 명령에서 파티션 종류를 LVM으로 바꾸려고 한다. 사용할 명령과 MBR 파티션 코드가 알맞게 짝지어진 것은?",
   "choices": [
    "l, 82",
    "n, 83",
    "t, 8e",
    "p, fd"
   ],
   "answer": 2,
   "explanation": "파티션 종류를 바꾸는 명령은 t이고 리눅스 LVM의 코드는 8e다. l은 코드 목록 보기, n은 새 파티션 만들기, p는 파티션 표 출력이다. 82는 스왑, 83은 일반 리눅스, fd는 RAID의 코드다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u01-c05-q2",
   "conceptId": "lc1-u01-c05",
   "type": "mc",
   "stem": "새로 단 디스크 /dev/sdb를 ext4로 쓰기 위한 작업 순서로 알맞은 것은?",
   "choices": [
    "`fdisk` → `mkfs.ext4` → `mount`",
    "`mkfs.ext4` → `mount` → `fdisk`",
    "`mount` → `fdisk` → `mkfs.ext4`",
    "`fdisk` → `mount` → `mkfs.ext4`"
   ],
   "answer": 0,
   "explanation": "파티션을 먼저 나누고, 그 파티션에 파일 시스템을 만든 다음 디렉터리에 연결한다. 파일 시스템이 없는 파티션은 마운트할 수 없고, 파일 시스템을 만든 뒤에 파티션을 다시 나누면 만든 것을 쓸 수 없게 된다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u01-c05-q3",
   "conceptId": "lc1-u01-c05",
   "type": "mc",
   "stem": "`fsck` 를 실행한 뒤 종료 코드가 3이었다. 그 뜻으로 알맞은 것은?",
   "choices": [
    "오류가 없었다",
    "오류가 있었지만 고치지 못했다",
    "명령의 문법이 틀렸다",
    "오류를 고쳤고 시스템을 재부팅해야 한다"
   ],
   "answer": 3,
   "explanation": "fsck의 종료 코드는 해당하는 상황의 값을 더한 것이다. 3은 1(오류를 고침)과 2(재부팅 필요)의 합이다. 오류가 없으면 0, 고치지 못한 오류가 남으면 4, 문법 오류는 16이다.",
   "difficulty": 3
  },
  {
   "id": "lc1-u01-c05-q4",
   "conceptId": "lc1-u01-c05",
   "type": "mc",
   "stem": "`df -h` 로 보면 /data에 빈 공간이 넉넉한데 \"No space left on device\" 오류가 나며 새 파일이 만들어지지 않는다. 원인을 확인하는 데 가장 알맞은 명령은?",
   "choices": [
    "`du -sh /data`",
    "`df -i /data`",
    "`df -T /data`",
    "`swapon --show`"
   ],
   "answer": 1,
   "explanation": "파일마다 아이노드가 하나씩 필요하므로 작은 파일이 아주 많으면 공간보다 아이노드가 먼저 바닥날 수 있다. `df -i`는 아이노드의 사용량과 남은 수를 보여 준다. `du -sh`는 디렉터리가 쓰는 양, `df -T`는 파일 시스템 형식, `swapon --show`는 스왑 상태를 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c05-q5",
   "conceptId": "lc1-u01-c05",
   "type": "mc",
   "stem": "파일 시스템을 만들고 점검하는 명령에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "`mke2fs -j` 는 저널이 있는 ext3 파일 시스템을 만든다",
    "`tune2fs -l` 은 ext 계열 파일 시스템의 설정을 보여 준다",
    "XFS가 손상되면 `e2fsck` 로 복구한다",
    "`fsck` 는 마운트를 해제한 상태에서 실행하는 것이 안전하다"
   ],
   "answer": 2,
   "explanation": "`e2fsck`는 ext2, ext3, ext4용이다. XFS는 마운트를 해제한 뒤 `xfs_repair`로 복구한다. 마운트된 파일 시스템을 점검하며 고치면 오히려 손상될 수 있으므로 먼저 해제한다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c05-q6",
   "conceptId": "lc1-u01-c05",
   "type": "short",
   "stem": "mkswap으로 만든 스왑 영역을 시스템이 쓰도록 켜는 명령을 쓰시오.",
   "code": "mkswap /dev/sdb2\n______ /dev/sdb2",
   "answers": [
    [
     "swapon"
    ]
   ],
   "explanation": "`mkswap`은 스왑 영역으로 쓸 수 있게 준비만 하고, 실제로 켜는 명령은 `swapon`이다. 끌 때는 `swapoff`를 쓴다. 부팅할 때마다 켜려면 /etc/fstab에 적는다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u01-c06-q1",
   "conceptId": "lc1-u01-c06",
   "type": "mc",
   "stem": "ext4 파일 시스템 /home에 쿼터를 설정하는 순서로 알맞은 것은?",
   "choices": [
    "quotacheck → fstab 옵션 추가 → quotaon → remount",
    "quotaon → quotacheck → remount → fstab 옵션 추가",
    "remount → fstab 옵션 추가 → quotaon → quotacheck",
    "fstab 옵션 추가 → remount → quotacheck → quotaon"
   ],
   "answer": 3,
   "explanation": "먼저 fstab에 usrquota, grpquota를 적고 remount로 적용해야 쿼터를 쓸 수 있는 상태가 된다. 그다음 quotacheck로 사용량을 조사해 쿼터 파일을 만들고, 마지막에 quotaon으로 켠다. 한도는 quotacheck를 한 뒤 edquota로 정한다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c06-q2",
   "conceptId": "lc1-u01-c06",
   "type": "mc",
   "stem": "다음 명령의 뜻으로 옳은 것은? (1블록은 1KB)",
   "code": "setquota -u kim 51200 102400 0 0 /home",
   "choices": [
    "kim은 /home에 파일을 하나도 만들 수 없다",
    "kim의 용량은 소프트 50MB, 하드 100MB이고 파일 수에는 제한이 없다",
    "kim 그룹의 용량은 소프트 100MB, 하드 50MB다",
    "kim은 파일을 51200개까지 만들 수 있고 용량에는 제한이 없다"
   ],
   "answer": 1,
   "explanation": "setquota의 값은 용량 소프트, 용량 하드, 파일 수 소프트, 파일 수 하드 순서다. 51200KB는 50MB, 102400KB는 100MB이고, 0은 쓸 수 없다는 뜻이 아니라 제한이 없다는 뜻이다. `-u`는 사용자이고 그룹은 `-g`를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c06-q3",
   "conceptId": "lc1-u01-c06",
   "type": "mc",
   "stem": "디스크 쿼터에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "유예 기간 안에는 하드 한도를 넘어서 쓸 수 있다",
    "용량뿐 아니라 파일 수도 제한할 수 있다",
    "사용자별로도 그룹별로도 설정할 수 있다",
    "소프트 한도를 넘으면 유예 기간이 시작된다"
   ],
   "answer": 0,
   "explanation": "유예 기간 동안 넘을 수 있는 것은 소프트 한도다. 하드 한도에 닿으면 유예 기간과 상관없이 \"Disk quota exceeded\" 오류가 나며 더 쓸 수 없다. 유예 기간이 끝나면 소프트 한도도 넘은 채로 더 쓸 수 없다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c06-q4",
   "conceptId": "lc1-u01-c06",
   "type": "mc",
   "stem": "/home에 걸린 쿼터에 대해 모든 사용자의 사용량과 한도를 표로 한꺼번에 보는 명령은?",
   "choices": [
    "`edquota -u kim`",
    "`quotacheck -cug /home`",
    "`repquota /home`",
    "`quotaoff /home`"
   ],
   "answer": 2,
   "explanation": "repquota(report quota)는 파일 시스템 전체의 사용자별 현황을 보고서로 보여 준다. edquota는 한도를 고치는 명령, quotacheck는 사용량을 조사해 쿼터 파일을 만드는 명령, quotaoff는 쿼터를 끄는 명령이다. 한 사람만 보려면 `quota -u 사용자`를 쓴다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u01-c06-q5",
   "conceptId": "lc1-u01-c06",
   "type": "mc",
   "stem": "XFS 파일 시스템의 쿼터에 대한 설명으로 옳은 것은?",
   "choices": [
    "quotacheck로 aquota.user 파일을 만들어야 한다",
    "uquota 옵션으로 마운트하고 xfs_quota 명령으로 한도를 정한다",
    "그룹 쿼터를 지원하지 않는다",
    "tune2fs로 쿼터 기능을 켠다"
   ],
   "answer": 1,
   "explanation": "XFS는 쿼터 정보를 파일 시스템이 직접 관리하므로 quotacheck로 쿼터 파일을 만들지 않는다. uquota(사용자)나 gquota(그룹) 옵션으로 마운트한 뒤 xfs_quota로 설정하고 확인한다. tune2fs는 ext 계열용 명령이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u01-c06-q6",
   "conceptId": "lc1-u01-c06",
   "type": "short",
   "stem": "소프트 한도를 넘긴 뒤의 유예 기간(grace period)을 편집기로 고치려고 한다. 빈칸에 들어갈 옵션을 쓰시오. (한 글자 옵션)",
   "code": "edquota ____",
   "answers": [
    [
     "-t",
     "t",
     "--edit-period"
    ]
   ],
   "explanation": "`edquota -t`는 파일 시스템별 용량과 파일 수의 유예 기간을 고친다. `-u`와 `-g`는 사용자와 그룹의 한도를 고치고, `-p`는 한 사용자의 설정을 다른 사용자에게 복사한다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u02-c01-q1",
   "conceptId": "lc1-u02-c01",
   "type": "mc",
   "stem": "다음 중 계열이 나머지와 다른 셸은?",
   "choices": [
    "bash",
    "ksh",
    "tcsh",
    "dash"
   ],
   "answer": 2,
   "explanation": "tcsh는 csh를 확장한 C 셸 계열이다. bash, ksh, dash는 모두 본 셸(sh)의 문법을 잇는 본 셸 계열이다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u02-c01-q2",
   "conceptId": "lc1-u02-c01",
   "type": "mc",
   "stem": "셸과 만든 사람이 알맞게 짝지어진 것은?",
   "choices": [
    "csh - 빌 조이",
    "bash - 데이비드 콘",
    "ksh - 브라이언 폭스",
    "zsh - 스티븐 본"
   ],
   "answer": 0,
   "explanation": "C 셸은 빌 조이가 버클리 대학에서 만들었다. bash는 브라이언 폭스, ksh는 데이비드 콘, zsh는 폴 팔스타드가 만들었고, 스티븐 본은 본 셸(sh)을 만들었다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u02-c01-q3",
   "conceptId": "lc1-u02-c01",
   "type": "mc",
   "stem": "로그인 셸이 /bin/bash인 사용자가 터미널에서 `tcsh` 를 입력해 tcsh를 실행했다. 이때의 설명으로 옳은 것은?",
   "choices": [
    "`echo $SHELL` 은 지금 실행 중인 tcsh의 경로를 출력한다",
    "/etc/passwd에 적힌 로그인 셸이 tcsh로 바뀐다",
    "다음에 로그인하면 tcsh가 실행된다",
    "`ps` 로 보면 tcsh 프로세스가 실행 중이다"
   ],
   "answer": 3,
   "explanation": "셸 이름을 입력하면 현재 셸 안에서 새 셸이 실행될 뿐 로그인 셸은 바뀌지 않는다. SHELL 변수는 로그인 셸을 담고 있어 /bin/bash 그대로다. 로그인 셸을 바꾸려면 `chsh -s`를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u02-c01-q4",
   "conceptId": "lc1-u02-c01",
   "type": "mc",
   "stem": "사용자 kim이 자신의 로그인 셸을 /bin/zsh로 바꾸려고 할 때 알맞은 명령은?",
   "choices": [
    "`chsh -l /bin/zsh`",
    "`chsh -s /bin/zsh`",
    "`export SHELL=/bin/zsh`",
    "`cat /etc/shells /bin/zsh`"
   ],
   "answer": 1,
   "explanation": "`chsh -s`는 /etc/passwd에 적힌 로그인 셸을 바꾼다. `-l`은 쓸 수 있는 셸의 목록을 보여 주는 옵션이다. SHELL 변수의 값을 바꾸는 것만으로는 로그인 셸이 달라지지 않는다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u02-c01-q5",
   "conceptId": "lc1-u02-c01",
   "type": "mc",
   "stem": "셸에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "bash는 GNU 프로젝트를 위해 만들어졌고 본 셸과 호환된다",
    "로그인 셸은 /etc/passwd의 마지막 필드에 적힌다",
    "셸은 커널의 일부라서 사용자마다 다른 셸을 쓸 수 없다",
    "우분투의 /bin/sh는 dash로 이어져 있다"
   ],
   "answer": 2,
   "explanation": "셸은 커널과 따로 동작하는 응용 프로그램이므로 사용자마다 다른 셸을 골라 쓸 수 있다. 사용자별 로그인 셸이 /etc/passwd의 일곱째, 곧 마지막 필드에 적히는 것도 이 때문이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u02-c01-q6",
   "conceptId": "lc1-u02-c01",
   "type": "short",
   "stem": "로그인 셸로 쓸 수 있는 셸의 절대 경로가 한 줄에 하나씩 적혀 있는 파일의 절대 경로를 쓰시오.",
   "answers": [
    [
     "/etc/shells"
    ]
   ],
   "explanation": "`/etc/shells`에는 /bin/bash, /bin/sh 같은 셸의 경로가 적혀 있고, 일반 사용자는 chsh로 이 목록에 있는 셸만 고를 수 있다. 사용자별로 지금 지정된 로그인 셸은 /etc/passwd에 있다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u02-c02-q1",
   "conceptId": "lc1-u02-c02",
   "type": "mc",
   "stem": "bash에서 다음을 차례로 실행했을 때 출력은? (A는 처음에 없던 변수다)",
   "code": "A=10\nbash -c 'echo \"[$A]\"'\nexport A\nbash -c 'echo \"[$A]\"'",
   "choices": [
    "`[10]` 다음에 `[10]`",
    "`[10]` 다음에 `[]`",
    "`[]` 다음에 `[]`",
    "`[]` 다음에 `[10]`"
   ],
   "answer": 3,
   "explanation": "처음의 A는 셸 변수라 자식 프로세스로 실행된 bash에 전달되지 않아 빈 값이 나온다. export로 환경 변수가 된 뒤에는 자식 bash에도 전달되어 10이 나온다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u02-c02-q2",
   "conceptId": "lc1-u02-c02",
   "type": "mc",
   "stem": "PS1이 `[\\u@\\h \\W]\\$ ` 일 때, 일반 사용자 kim이 호스트 web01의 /usr/local/src 디렉터리에 있으면 프롬프트는?",
   "choices": [
    "`[kim@web01 src]$`",
    "`[kim@web01 /usr/local/src]$`",
    "`[web01@kim src]$`",
    "`[kim@web01 src]#`"
   ],
   "answer": 0,
   "explanation": "`\\u`는 사용자 이름, `\\h`는 호스트 이름, `\\W`는 현재 디렉터리의 마지막 이름이다. 전체 경로는 소문자 `\\w`를 쓸 때 나온다. `\\$`는 root일 때만 `#`으로 보이므로 일반 사용자 kim에게는 `$`가 나온다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u02-c02-q3",
   "conceptId": "lc1-u02-c02",
   "type": "mc",
   "stem": "C 셸(csh, tcsh)에서 환경 변수 LANG의 값을 ko_KR.UTF-8로 정하는 명령은?",
   "choices": [
    "`export LANG=ko_KR.UTF-8`",
    "`setenv LANG=ko_KR.UTF-8`",
    "`setenv LANG ko_KR.UTF-8`",
    "`set LANG ko_KR.UTF-8`"
   ],
   "answer": 2,
   "explanation": "C 셸 계열은 `setenv 이름 값` 형식으로 환경 변수를 정하며 등호를 쓰지 않는다. `export`는 본 셸 계열의 명령이고, C 셸의 `set`은 환경 변수가 아니라 셸 변수를 정할 때 쓴다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u02-c02-q4",
   "conceptId": "lc1-u02-c02",
   "type": "mc",
   "stem": "일정한 시간(초) 동안 입력이 없으면 bash가 자동으로 끝나게 하는 변수는?",
   "choices": [
    "TERM",
    "TMOUT",
    "HISTTIMEFORMAT",
    "PS2"
   ],
   "answer": 1,
   "explanation": "TMOUT에 300을 넣으면 프롬프트에서 300초 동안 입력이 없을 때 셸이 끝난다. 자리를 비운 사이 다른 사람이 쓰는 것을 막는 데 쓴다. TERM은 터미널 종류, HISTTIMEFORMAT은 히스토리의 시각 형식, PS2는 이어지는 줄의 프롬프트다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u02-c02-q5",
   "conceptId": "lc1-u02-c02",
   "type": "mc",
   "stem": "bash의 변수에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "`env` 는 환경 변수만, `set` 은 셸 변수까지 보여 준다",
    "`unset A` 는 변수 A를 지운다",
    "PATH의 디렉터리들은 콜론(:)으로 구분한다",
    "`A = 10` 처럼 등호 앞뒤에 공백을 넣어도 값이 저장된다"
   ],
   "answer": 3,
   "explanation": "등호 앞뒤에 공백이 있으면 셸은 A를 명령으로, =와 10을 인자로 해석해 \"command not found\" 오류를 낸다. `A=10`처럼 붙여 써야 한다. 나머지 설명은 모두 맞다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u02-c02-q6",
   "conceptId": "lc1-u02-c02",
   "type": "short",
   "stem": "현재 실행 중인 bash가 기억하는 명령의 최대 개수를 정하는 변수의 이름을 쓰시오. (기록 파일에 남기는 줄 수를 정하는 변수가 아니다)",
   "answers": [
    [
     "HISTSIZE",
     "$HISTSIZE"
    ]
   ],
   "explanation": "HISTSIZE는 셸이 메모리의 히스토리 목록에 기억하는 명령 수다. 기록 파일인 ~/.bash_history에 남기는 최대 줄 수는 HISTFILESIZE가 정하고, 그 파일의 위치는 HISTFILE이 정한다.",
   "difficulty": 2
  }
 ]
}
);
