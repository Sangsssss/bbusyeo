window.BB_CONTENT.push(
{
 "file": "lx-c",
 "concepts": [
  {
   "id": "lc1-u02-c03",
   "summary": "bash는 로그인 셸인지 아닌지에 따라 읽는 설정 파일이 다르다. 설정 파일의 적용 범위와 순서, 별칭(alias), 히스토리 확장(!!, !번호, !문자열), 명령행 편집 키가 자주 출제된다.",
   "body": "## 로그인 셸과 비로그인 셸\n**로그인 셸**은 콘솔이나 SSH로 아이디와 암호를 넣고 들어왔을 때, 또는 `su - kim`처럼 바꿨을 때 뜨는 셸이다. 이미 로그인한 상태에서 `bash`나 `su kim`을 실행하면 **비로그인 셸**이 뜬다.\n\n## 설정 파일\n| 파일 | 적용 범위 | 읽는 때 |\n|---|---|---|\n| `/etc/profile` | 모든 사용자 | 로그인할 때. `/etc/profile.d/*.sh`도 함께 읽는다 |\n| `/etc/bashrc` | 모든 사용자 | 별칭과 함수. `~/.bashrc`가 불러 읽는다 (Ubuntu는 `/etc/bash.bashrc`) |\n| `~/.bash_profile` | 해당 사용자 | 로그인할 때 |\n| `~/.bashrc` | 해당 사용자 | 비로그인 대화형 셸을 시작할 때 |\n| `~/.bash_logout` | 해당 사용자 | 로그인 셸을 끝낼 때 |\n| `~/.bash_history` | 해당 사용자 | 입력한 명령을 저장하는 파일 |\n\n- **로그인 셸**: `/etc/profile`을 읽은 뒤 `~/.bash_profile`, `~/.bash_login`, `~/.profile` 순서로 찾아 **처음 발견한 하나만** 읽는다.\n- **비로그인 셸**: `~/.bashrc`를 읽는다.\n\nRocky Linux 9는 `~/.bash_profile` 안에서 `~/.bashrc`를, `~/.bashrc` 안에서 `/etc/bashrc`를 부른다. 그래서 로그인할 때도 `~/.bashrc`의 별칭이 적용된다.\n\n파일을 고친 뒤 로그아웃하지 않고 지금 셸에 적용하려면 `source ~/.bashrc` 또는 `. ~/.bashrc`를 쓴다. `bash 파일`로 실행하면 자식 셸에서 돌기 때문에 지금 셸의 변수는 바뀌지 않는다.\n\n## 별칭(alias)\n| 명령 | 뜻 |\n|---|---|\n| `alias` | 현재 별칭 목록 |\n| `alias ll='ls -l'` | 별칭 만들기 (`=` 양쪽에 공백 없음) |\n| `unalias ll` | 별칭 지우기. `unalias -a`는 모두 지우기 |\n| `\\rm a.txt` | 별칭을 무시하고 원래 명령 실행 |\n\n명령행에서 만든 별칭은 셸을 끝내면 사라진다. 계속 쓰려면 `~/.bashrc`에 적는다.\n\n## 히스토리\n`history`는 번호를 붙여 지난 명령을 보여 준다. `history 5`는 최근 5개, `history -c`는 현재 셸의 목록 비우기다.\n\n| 표기 | 실행되는 명령 |\n|---|---|\n| `!!` | 바로 앞 명령 |\n| `!10` | 히스토리 10번 명령 |\n| `!-2` | 두 번째 전 명령 |\n| `!ls` | `ls`로 **시작하는** 가장 최근 명령 |\n| `!?host?` | `host`가 **들어 있는** 가장 최근 명령 |\n| `^a^b` | 바로 앞 명령에서 첫 a를 b로 바꿔 실행 |\n\n예를 들어 `ls /etc/hosts`, `cat /etc/hostname`, `pwd`를 차례로 실행했다면 `!ls`는 `ls /etc/hosts`를, `!?host?`는 `cat /etc/hostname`을 실행한다.\n\n## 명령행 편집 키\n| 키 | 기능 | 키 | 기능 |\n|---|---|---|---|\n| Tab | 명령·파일 이름 자동 완성 | Ctrl+r | 히스토리 거꾸로 검색 |\n| Ctrl+a | 줄 맨 앞으로 | Ctrl+l | 화면 지우기 |\n| Ctrl+e | 줄 맨 끝으로 | Ctrl+c | 실행 중인 명령 중단 |\n| Ctrl+u | 커서 앞부분 삭제 | Ctrl+z | 실행 중인 명령 일시 정지 |\n| Ctrl+k | 커서부터 줄 끝까지 삭제 | Ctrl+d | 입력 끝(EOF). 빈 줄에서는 셸 종료 |\n\n> 암기: profile은 로그인할 때, bashrc는 셸을 열 때. `/etc`에 있으면 모두에게, `~`에 있으면 나에게만 적용된다.",
   "keyPoints": [
    "로그인 셸은 /etc/profile을 읽고 ~/.bash_profile, ~/.bash_login, ~/.profile 가운데 처음 발견한 하나를 읽는다.",
    "로그인하지 않고 연 대화형 셸은 ~/.bashrc를 읽고, ~/.bash_logout은 로그인 셸을 끝낼 때 읽는다.",
    "source 파일 또는 . 파일은 설정을 현재 셸에 바로 적용한다.",
    "alias로 만든 별칭은 셸을 끝내면 사라지며, unalias로 지우고, 명령 앞에 \\를 붙이면 별칭을 무시한다.",
    "!!는 바로 앞 명령, !번호는 그 번호의 명령, !문자열은 그 문자열로 시작하는 최근 명령, !?문자열?는 포함하는 최근 명령이다.",
    "Ctrl+a는 줄 맨 앞, Ctrl+e는 줄 맨 끝, Ctrl+u는 커서 앞부분 삭제, Ctrl+k는 커서부터 끝까지 삭제다."
   ],
   "sources": [
    {
     "title": "bash(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/bash.1.html"
    }
   ]
  },
  {
   "id": "lc1-u02-c04",
   "summary": "명령의 입력과 출력 방향을 바꾸는 리다이렉션, 명령을 잇는 파이프, 셸이 특별하게 해석하는 메타문자와 따옴표를 다룬다. 여러 명령을 이은 줄의 결과를 구하는 문제가 자주 나온다.",
   "body": "## 표준 입출력\n| 이름 | 번호 | 기본 연결 |\n|---|---|---|\n| 표준 입력(stdin) | 0 | 키보드 |\n| 표준 출력(stdout) | 1 | 화면 |\n| 표준 에러(stderr) | 2 | 화면 |\n\n## 리다이렉션(Redirection)\n| 기호 | 뜻 |\n|---|---|\n| `>` | 표준 출력을 파일에 저장 (있던 내용은 지워진다) |\n| `>>` | 표준 출력을 파일 끝에 이어 쓰기 |\n| `<` | 파일을 표준 입력으로 |\n| `<< EOF` | EOF라고 적은 줄이 나올 때까지 입력받기 |\n| `2>` | 표준 에러만 파일에 저장 |\n| `2>&1` | 표준 에러를 표준 출력이 가는 곳으로 |\n| `&>` | 표준 출력과 표준 에러를 함께 파일에 저장 |\n\n`/dev/null`은 들어온 것을 모두 버리는 장치다. `2> /dev/null`은 에러 메시지를 버린다.\n\n리다이렉션은 왼쪽부터 처리한다. `ls /none > a 2>&1`은 에러도 파일 a에 들어가지만, `ls /none 2>&1 > a`는 에러가 화면에 나온다. 뒤의 경우는 2번을 1번(아직 화면)에 맞춘 다음 1번만 파일로 돌렸기 때문이다.\n\n## 파이프와 tee\n`명령1 | 명령2`는 명령1의 **표준 출력**을 명령2의 표준 입력으로 넘긴다. 표준 에러는 넘어가지 않는다. `ls | tee list.txt | wc -l`처럼 tee를 끼우면 중간 결과를 파일에도 남길 수 있다.\n\n## 파일 이름 메타문자\n| 기호 | 뜻 | 예 |\n|---|---|---|\n| `*` | 0개 이상의 아무 글자 | `a*`는 a, a1, abc |\n| `?` | 아무 글자 **하나** | `a?`는 a1, ab |\n| `[ ]` | 괄호 안의 글자 중 하나 | `[ab]1`은 a1, b1 |\n| `[! ]` | 괄호 안에 없는 글자 하나 | `[!a]1`은 b1 |\n| `{ }` | 나열한 것을 모두 펼침 | `{x,y}1`은 x1 y1 |\n| `~` | 홈 디렉터리 | `~kim`은 kim의 홈 |\n\n## 명령을 잇는 기호\n| 기호 | 뜻 |\n|---|---|\n| `A ; B` | A가 끝나면 성공 여부와 관계없이 B 실행 |\n| `A && B` | A가 **성공**하면 B 실행 |\n| `A \\|\\| B` | A가 **실패**하면 B 실행 |\n| `A &` | A를 백그라운드로 실행 |\n| `(A; B)` | 서브셸에서 실행. 안에서 바꾼 디렉터리와 변수는 밖에 남지 않는다 |\n\n## 따옴표\n| 기호 | 뜻 |\n|---|---|\n| `' '` | 안의 모든 글자를 그대로 |\n| `\" \"` | `$`, 백틱, `\\`는 해석하고 `*`, 공백은 그대로 |\n| `\\` | 바로 뒤 한 글자의 특별한 뜻을 없앰 |\n| `$( )` 또는 백틱 | 안의 명령을 실행한 결과로 바꿈 |\n\n`A=kim`일 때 `echo \"$A\"`는 kim, `echo '$A'`와 `echo \\$A`는 $A를 출력한다.\n\n## 풀이 예\n```\nmkdir t && cd t\ntouch a1 a2 b1\nls a* > out ; ls zz 2> /dev/null || echo none\nwc -l < out\n```\n`ls a*`의 결과 두 줄이 out에 저장된다. `ls zz`는 실패하고 에러는 버려지므로 `||` 뒤의 none이 화면에 나온다. 마지막 명령은 out의 줄 수 2를 출력한다.\n\n> 암기: `>`는 덮어쓰기, `>>`는 이어 쓰기. `&&`는 성공하면, `||`는 실패하면.",
   "keyPoints": [
    "표준 입력은 0, 표준 출력은 1, 표준 에러는 2번이다.",
    ">는 파일을 덮어쓰고 >>는 끝에 이어 쓰며, 2>는 표준 에러만 파일로 보낸다.",
    "명령 > 파일 2>&1은 표준 출력과 표준 에러를 모두 파일에 저장하고, &> 파일도 같은 뜻이다.",
    "파이프(|)는 앞 명령의 표준 출력을 뒤 명령의 표준 입력으로 넘긴다.",
    "A && B는 A가 성공할 때, A || B는 A가 실패할 때 B를 실행하고, A ; B는 결과와 관계없이 차례로 실행한다.",
    "작은따옴표는 모든 글자를 그대로 두고, 큰따옴표 안에서는 $, 백틱, \\가 해석된다."
   ],
   "sources": [
    {
     "title": "bash(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/bash.1.html"
    }
   ]
  },
  {
   "id": "lc1-u03-c01",
   "summary": "프로세스는 실행 중인 프로그램이며 PID로 구별한다. fork와 exec의 차이, 좀비·고아 프로세스, 데몬 방식, 작업 제어(jobs, fg, bg), 주요 시그널 번호가 자주 출제된다.",
   "body": "## 프로세스와 PID\n**프로세스(Process)**는 실행 중인 프로그램이다. 각 프로세스에는 고유 번호 PID와, 자신을 만든 부모의 번호 PPID가 있다. 부팅 때 커널이 처음 띄우는 사용자 프로세스는 **PID 1**이며, 예전에는 init, 지금은 systemd다.\n\n## fork와 exec\n| 구분 | fork | exec |\n|---|---|---|\n| 하는 일 | 자신을 복제해 **새 프로세스**를 만든다 | 현재 프로세스의 내용을 다른 프로그램으로 **바꾼다** |\n| PID | 자식은 새 PID를 받는다 | 바뀌지 않는다 |\n| 원래 프로세스 | 그대로 남아 있다 | 새 프로그램으로 덮인다 |\n\n셸은 보통 fork로 자식을 만들고 그 자식이 exec로 명령을 실행한다.\n\n## 좀비와 고아\n- **좀비(zombie) 프로세스**: 실행은 끝났지만 부모가 종료 상태를 거두지 않아 프로세스 목록에 남은 것. 이미 끝난 상태라 kill로 없앨 수 없고, 부모가 거두거나 부모가 끝나면 정리된다.\n- **고아(orphan) 프로세스**: 부모가 먼저 끝난 프로세스. 보통 1번 프로세스가 새 부모가 된다.\n\n## 데몬(Daemon)\n백그라운드에서 돌며 서비스를 제공하는 프로세스다. 이름이 d로 끝나는 것이 많다(sshd, crond).\n\n| 방식 | 설명 | 알맞은 서비스 |\n|---|---|---|\n| standalone | 늘 메모리에 떠서 직접 요청을 받는다. 응답이 빠르다 | 웹처럼 요청이 잦은 서비스 |\n| inetd (xinetd) | 슈퍼 데몬이 대신 기다리다가 요청이 오면 해당 서비스를 띄운다. 메모리를 아낀다 | telnet처럼 가끔 쓰는 서비스 |\n\nxinetd는 inetd에 접근 제어 등을 더한 것이다. 두 가지 모두 옛 방식이며, 지금은 systemd의 소켓 유닛이 비슷한 일을 한다.\n\n## 작업 제어\n| 명령·키 | 기능 |\n|---|---|\n| `명령 &` | 백그라운드로 실행. `[작업번호] PID`가 나온다 |\n| `jobs` | 현재 셸의 작업 목록 (`-l`은 PID까지) |\n| Ctrl+z | 포그라운드 작업을 **일시 정지** |\n| Ctrl+c | 포그라운드 작업을 **종료** |\n| `bg %1` | 멈춘 1번 작업을 백그라운드에서 계속 실행 |\n| `fg %1` | 1번 작업을 포그라운드로 가져오기 |\n| `kill %1` | 1번 작업에 종료 시그널 보내기 |\n\n```\n[1]-  Running    sleep 500 &\n[2]+  Stopped    vi a.txt\n```\njobs 목록에서 `+`는 현재 작업, `-`는 그다음 작업이다. 번호 없이 `fg`만 쓰면 `+`가 붙은 작업이 나온다.\n\n**nohup**은 로그아웃해도 작업이 끊기지 않게 한다(HUP 시그널 무시). 터미널에서 실행하면 출력은 현재 디렉터리의 `nohup.out`에 쌓인다. 스스로 백그라운드로 가지는 않으므로 `nohup ./job.sh &`처럼 `&`를 함께 쓴다.\n\n## 주요 시그널\n| 번호 | 이름 | 뜻 |\n|---|---|---|\n| 1 | SIGHUP | 터미널 연결 끊김. 데몬은 설정을 다시 읽는 데 많이 쓴다 |\n| 2 | SIGINT | Ctrl+c |\n| 3 | SIGQUIT | Ctrl+\\ (코어 덤프를 남기며 종료) |\n| 9 | SIGKILL | 강제 종료 |\n| 15 | SIGTERM | 정상 종료 요청. kill의 기본값 |\n| 18 | SIGCONT | 멈춘 프로세스 계속 실행 |\n| 19 | SIGSTOP | 강제 정지 |\n| 20 | SIGTSTP | Ctrl+z |\n\n번호는 x86·ARM 리눅스 기준이다. **SIGKILL과 SIGSTOP은 프로세스가 무시하거나 가로챌 수 없다.**\n\n> 암기: fork는 복제(새 PID), exec는 교체(같은 PID). Ctrl+c는 2번, Ctrl+z는 20번.",
   "keyPoints": [
    "fork는 새 PID를 가진 자식 프로세스를 만들고, exec는 PID를 유지한 채 현재 프로세스를 다른 프로그램으로 바꾼다.",
    "좀비 프로세스는 실행이 끝났지만 부모가 종료 상태를 거두지 않아 목록에 남은 프로세스다.",
    "standalone 데몬은 늘 떠 있어 응답이 빠르고, inetd(xinetd) 방식은 요청이 올 때 슈퍼 데몬이 서비스를 띄운다.",
    "Ctrl+z는 일시 정지, bg는 백그라운드에서 계속 실행, fg는 포그라운드로 가져오기, jobs는 작업 목록이다.",
    "nohup은 로그아웃해도 작업을 계속 실행하게 하고 출력을 nohup.out에 남긴다.",
    "1 HUP, 2 INT, 3 QUIT, 9 KILL, 15 TERM, 18 CONT, 19 STOP, 20 TSTP이며 KILL과 STOP은 무시할 수 없다."
   ],
   "sources": [
    {
     "title": "fork(2) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man2/fork.2.html"
    },
    {
     "title": "signal(7) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man7/signal.7.html"
    },
    {
     "title": "bash(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/bash.1.html"
    }
   ]
  },
  {
   "id": "lc1-u03-c02",
   "summary": "ps와 top으로 프로세스의 상태를 읽고, kill·killall·pkill로 시그널을 보내며, nice·renice로 우선순위를 바꾼다. ps의 STAT 기호와 NI 값의 범위, 일반 사용자의 제한이 자주 출제된다.",
   "body": "## ps\n| 명령 | 특징 |\n|---|---|\n| `ps aux` | BSD 방식. 모든 프로세스의 CPU·메모리 사용률과 상태 |\n| `ps -ef` | 유닉스 방식. 모든 프로세스를 PPID와 함께 |\n| `ps -l` | NI, PRI 등을 길게 |\n| `pstree` | 부모·자식 관계를 나무 모양으로 (`-p`는 PID도) |\n\n`ps aux`의 항목은 다음과 같다.\n\n| 항목 | 뜻 |\n|---|---|\n| USER, PID | 실행한 사용자, 프로세스 번호 |\n| %CPU, %MEM | CPU, 메모리 사용률 |\n| VSZ / RSS | 가상 메모리 크기 / 실제로 올라간 물리 메모리 크기 (KB) |\n| TTY | 연결된 터미널. `?`는 터미널 없음(데몬 등) |\n| STAT | 프로세스 상태 |\n| START, TIME, COMMAND | 시작 시각, 사용한 CPU 시간, 명령 |\n\n## STAT 기호\n| 기호 | 뜻 | 기호 | 뜻 |\n|---|---|---|---|\n| R | 실행 중이거나 실행 대기 | `<` | 우선순위가 높음 |\n| S | 잠듦 (깨울 수 있음) | N | 우선순위가 낮음 |\n| D | 깨울 수 없는 잠듦 (주로 입출력) | s | 세션 리더 |\n| T | 정지됨 (Ctrl+z 등) | l | 멀티 스레드 |\n| Z | 좀비 | + | 포그라운드 프로세스 그룹 |\n\n`Ss`는 잠들어 있는 세션 리더, `SN`은 잠들어 있고 우선순위가 낮은 프로세스다.\n\n## top\n프로세스 상태를 일정 간격으로 새로 보여 준다. 첫 다섯 줄은 요약이다.\n\n1. 현재 시각, 가동 시간, 접속자 수, 평균 부하(1분·5분·15분)\n2. 프로세스 수 (전체, 실행, 잠듦, 정지, 좀비)\n3. CPU 사용률 (us 사용자, sy 커널, ni, id 유휴, wa 입출력 대기)\n4. 물리 메모리\n5. 스왑\n\n| 키 | 기능 | 키 | 기능 |\n|---|---|---|---|\n| k | 시그널 보내기 (PID 입력) | P | CPU 사용률순 정렬 |\n| r | nice 값 바꾸기 | M | 메모리 사용률순 정렬 |\n| q | 끝내기 | T | CPU 사용 시간순 정렬 |\n\n## 시그널 보내기\n| 명령 | 대상 |\n|---|---|\n| `kill -9 1234` | PID. 시그널을 생략하면 15(TERM) |\n| `killall httpd` | 이름이 httpd인 모든 프로세스 |\n| `pkill -u kim` | 패턴이나 사용자 등 조건에 맞는 프로세스 |\n| `pgrep -u kim` | 시그널을 보내지 않고 조건에 맞는 PID만 출력 |\n| `kill -l` | 시그널 목록 |\n\n`kill -9 1234`, `kill -KILL 1234`, `kill -SIGKILL 1234`는 같은 뜻이다. 정리할 기회를 주는 15번을 먼저 보내고, 끝나지 않을 때 9번을 쓴다.\n\n## nice와 renice\nNI(nice) 값은 **-20~19**이고 기본은 0이다. **작을수록 우선순위가 높다.** top의 PR은 일반 프로세스에서 20 + NI다.\n\n| 명령 | 뜻 |\n|---|---|\n| `nice ./a.sh` | NI를 10 늘려 실행 (증가 값을 생략하면 10) |\n| `nice -n 5 ./a.sh`, `nice -5 ./a.sh` | NI를 5 늘려 실행 |\n| `nice -n -5 ./a.sh`, `nice --5 ./a.sh` | NI를 5 줄여 실행 (root) |\n| `renice 5 1234`, `renice -n 5 -p 1234` | 실행 중인 PID 1234의 NI를 5로 **바꿈** |\n| `renice 5 -u kim` | kim의 모든 프로세스 |\n\nnice는 명령을 새로 **실행할 때**, renice는 **이미 실행 중인** 프로세스에 쓴다. 일반 사용자는 자기 프로세스의 NI를 **늘릴 수만**(우선순위를 낮출 수만) 있다. NI를 낮추려면 보통 root 권한이 필요하다.\n\n예를 들어 NI가 0인 셸에서 `nice -7 ./a.sh &`로 실행하면 NI는 7, top의 PR은 27이 된다.\n\n> 함정: `nice -5`의 `-`는 음수가 아니라 옵션 표시다. 그래서 NI가 5 늘어난다. 음수는 `nice --5`나 `nice -n -5`다.",
   "keyPoints": [
    "ps aux의 VSZ는 가상 메모리, RSS는 실제 물리 메모리 사용량이고 TTY의 ?는 터미널이 없다는 뜻이다.",
    "STAT에서 R 실행, S 잠듦, D 깨울 수 없는 잠듦, T 정지, Z 좀비이며 <는 높은 우선순위, N은 낮은 우선순위다.",
    "top에서 k는 시그널 보내기, r은 nice 값 바꾸기, P는 CPU순, M은 메모리순, q는 끝내기다.",
    "kill은 PID로, killall은 이름으로, pkill은 패턴이나 조건으로 시그널을 보내며 기본 시그널은 15(TERM)다.",
    "NI 값은 -20~19이고 작을수록 우선순위가 높다.",
    "nice는 새로 실행할 때, renice는 실행 중인 프로세스에 쓰며 일반 사용자는 NI 값을 늘릴 수만 있다."
   ],
   "sources": [
    {
     "title": "ps(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/ps.1.html"
    },
    {
     "title": "top(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/top.1.html"
    },
    {
     "title": "renice(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/renice.1.html"
    }
   ]
  },
  {
   "id": "lc1-u03-c03",
   "summary": "cron은 정해진 시각마다 되풀이할 작업을, at은 한 번만 실행할 작업을 예약한다. crontab의 시간 필드 다섯 개를 해석하는 문제와 옵션, cron.allow·cron.deny의 적용 순서가 자주 출제된다.",
   "body": "## crontab 명령\n| 옵션 | 기능 |\n|---|---|\n| `crontab -e` | 편집 |\n| `crontab -l` | 내용 보기 |\n| `crontab -r` | **전체 삭제** (`-i`를 함께 쓰면 지우기 전에 묻는다) |\n| `crontab -u kim -l` | kim의 crontab 다루기 (root) |\n| `crontab 파일` | 파일 내용을 자신의 crontab으로 등록 |\n\n등록한 내용은 Rocky Linux에서는 `/var/spool/cron/사용자이름`, Ubuntu에서는 `/var/spool/cron/crontabs/사용자이름`에 저장된다. crond 데몬이 1분마다 확인해 실행한다.\n\n## 시간 필드\n```\n분  시  일  월  요일  명령\n30  4   1   *   *     /root/backup.sh\n```\n\n| 필드 | 범위 | 기호 | 뜻 |\n|---|---|---|---|\n| 분 | 0~59 | `*` | 모든 값 |\n| 시 | 0~23 | `,` | 나열 (`1,15`) |\n| 일 | 1~31 | `-` | 범위 (`1-5`) |\n| 월 | 1~12 | `/` | 간격 (`*/10`) |\n| 요일 | 0~7 (0과 7은 일요일) | | |\n\n| 예 | 실행 시각 |\n|---|---|\n| `30 4 1 * *` | 매월 1일 4시 30분 |\n| `0 22 * * 1-5` | 월~금 22시 |\n| `*/10 * * * *` | 10분마다 |\n| `0 */2 * * *` | 짝수 시(0, 2, 4시 …) 정각 |\n| `0 9,18 * * 0` | 일요일 9시와 18시 |\n| `0 0 1,15 * 5` | 매월 1일과 15일, **그리고** 금요일마다 0시 |\n\n마지막 예처럼 **일과 요일을 둘 다 지정하면** 둘 가운데 하나만 맞아도 실행한다. 두 번째 예에서 분을 `*`로 쓰면 22시 내내 1분마다 실행된다는 점도 조심한다.\n\n## 시스템 cron\n`/etc/crontab`과 `/etc/cron.d/`의 파일은 시간 필드 뒤에 **사용자 이름 필드**가 하나 더 있다.\n\n```\n10 3 * * * root /usr/local/bin/clean.sh\n```\n\n`/etc/cron.hourly`, `cron.daily`, `cron.weekly`, `cron.monthly` 디렉터리에는 시간 필드 없이 실행할 스크립트를 넣어 둔다.\n\n## 사용 제한\n| 상황 | crontab을 쓸 수 있는 사람 |\n|---|---|\n| `/etc/cron.allow`가 있다 | allow에 적힌 사용자만 (deny는 보지 않는다) |\n| allow는 없고 `/etc/cron.deny`만 있다 | deny에 적힌 사용자를 뺀 모두 |\n| 둘 다 없다 | Rocky Linux는 root만 (Debian 계열은 모든 사용자) |\n\n## at: 한 번만 실행\n`at 시각`을 입력하고 명령을 적은 뒤 Ctrl+d로 끝낸다. 실행은 atd 데몬이 맡는다.\n\n| 명령 | 기능 |\n|---|---|\n| `at 4pm tomorrow`, `at now + 3 hours` | 시각 지정 |\n| `at -f job.sh 23:00` | 파일에 적힌 명령을 예약 |\n| `atq` = `at -l` | 대기 중인 작업 목록 |\n| `atrm 3` = `at -d 3` | 3번 작업 삭제 |\n| `batch` | 시스템 부하가 기준보다 낮아지면 실행 |\n\nat도 `/etc/at.allow`, `/etc/at.deny`를 같은 순서로 본다. 둘 다 없으면 root만 쓸 수 있다.\n\n## anacron\ncron은 시각이 됐을 때 컴퓨터가 꺼져 있으면 그 작업을 건너뛴다. **anacron**은 시각이 아니라 **일 단위 주기**로 관리해, 꺼져 있어 놓친 작업을 켜진 뒤에 실행한다. 설정 파일은 `/etc/anacrontab`이다.\n\n> 암기: 필드 순서는 \"분 시 일 월 요일\". 반복은 cron, 한 번은 at, 꺼져 있던 동안 놓친 것은 anacron.",
   "keyPoints": [
    "crontab의 시간 필드는 분, 시, 일, 월, 요일 순서이고 요일의 0과 7은 일요일이다.",
    "crontab -e는 편집, -l은 보기, -r은 전체 삭제, -u는 사용자 지정이다.",
    "*/10은 10 간격, 1-5는 범위, 1,15는 나열을 뜻하며, 일과 요일을 둘 다 지정하면 하나만 맞아도 실행된다.",
    "/etc/crontab과 /etc/cron.d의 파일에는 시간 필드 다음에 사용자 이름 필드가 있다.",
    "/etc/cron.allow가 있으면 거기 적힌 사용자만 쓸 수 있고 cron.deny는 보지 않는다.",
    "at은 한 번만 실행하며 atq(at -l)로 목록을 보고 atrm(at -d)으로 지운다."
   ],
   "sources": [
    {
     "title": "crontab(5) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man5/crontab.5.html"
    },
    {
     "title": "crontab(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/crontab.1.html"
    },
    {
     "title": "at(1) - Debian Manpages",
     "url": "https://manpages.debian.org/bookworm/at/at.1.en.html"
    }
   ]
  },
  {
   "id": "lc1-u04-c01",
   "summary": "리눅스에는 콘솔에서 쓰는 vi·vim·emacs·pico·nano·joe와 X 윈도에서 쓰는 gedit·kwrite·kate가 있다. 편집기와 개발자·특징을 짝짓는 문제, emacs와 nano의 단축키가 출제된다.",
   "body": "## 콘솔용 편집기\n| 편집기 | 만든 사람 | 특징 |\n|---|---|---|\n| vi | 빌 조이(Bill Joy) | 1976년에 만든 유닉스의 대표적인 화면 편집기. BSD 유닉스와 함께 퍼졌다 |\n| vim | 브람 무레나르(Bram Moolenaar) | Vi IMproved. vi와 호환되며 문법 강조, 여러 단계 되돌리기, 비주얼 모드 등을 더했다 |\n| emacs | 리처드 스톨만(Richard Stallman, GNU Emacs) | LISP로 기능을 확장할 수 있다. 편집 말고도 파일 관리, 메일 등을 할 수 있다 |\n| pico | 워싱턴 대학교 | 메일 프로그램 Pine의 글쓰기 도구에서 나온 쉬운 편집기 |\n| nano | 크리스 알레그레타(Chris Allegretta) | pico를 본떠 만든 자유 소프트웨어. GNU 프로젝트에 속한다 |\n| joe | 조지프 앨런(Joseph Allen) | Joe's Own Editor. 단축키가 WordStar와 비슷하다 |\n\nvim에는 X 윈도용 gvim이 있고, emacs도 X 윈도에서 그래픽 창으로 쓸 수 있다.\n\n## X 윈도용 편집기\n| 편집기 | 데스크톱 환경 | 특징 |\n|---|---|---|\n| gedit | GNOME | 메모장처럼 쓰기 쉬운 편집기 |\n| kwrite | KDE | 가벼운 텍스트 편집기 |\n| kate | KDE | 여러 문서 열기, 문법 강조, 코드 접기 등 개발용 기능이 많다 |\n\n이름이 k로 시작하는 것은 KDE, g로 시작하는 gedit은 GNOME으로 구분하면 쉽다. X 윈도용은 글자만 나오는 콘솔에서는 쓸 수 없다.\n\n## 라이선스\n| 라이선스 | 편집기 |\n|---|---|\n| GPL | GNU Emacs, nano, joe, gedit |\n| Vim 라이선스 | vim. GPL과 함께 쓸 수 있고, 우간다 어린이를 돕는 기부를 권한다 |\n\npico는 자유 소프트웨어 라이선스가 아니었고, 이것이 nano를 만든 이유다.\n\n## emacs 단축키\nemacs는 모드를 오가지 않고 Ctrl(C)과 Alt(M)를 조합한다. `C-x C-s`는 Ctrl+x를 누른 다음 Ctrl+s를 누른다는 뜻이다.\n\n| 키 | 기능 | 키 | 기능 |\n|---|---|---|---|\n| Ctrl+x Ctrl+f | 파일 열기 | Ctrl+a / Ctrl+e | 줄 맨 앞 / 맨 끝 |\n| Ctrl+x Ctrl+s | 저장 | Ctrl+k | 커서부터 줄 끝까지 잘라내기 |\n| Ctrl+x Ctrl+w | 다른 이름으로 저장 | Ctrl+y | 붙여넣기 |\n| Ctrl+x Ctrl+c | 끝내기 | Ctrl+s | 앞으로 검색 |\n| Ctrl+x u | 되돌리기 | Ctrl+g | 입력하던 명령 취소 |\n\n## nano 단축키\n화면 아래에 단축키가 나온다. `^`는 Ctrl이다. 아래는 Rocky Linux 9와 Ubuntu 22.04의 nano 기준이다.\n\n| 키 | 기능 | 키 | 기능 |\n|---|---|---|---|\n| Ctrl+o | 저장 (Write Out) | Ctrl+k | 줄 잘라내기 |\n| Ctrl+x | 끝내기 | Ctrl+u | 붙여넣기 |\n| Ctrl+w | 검색 (Where Is) | Ctrl+r | 다른 파일 내용 넣기 |\n| Ctrl+g | 도움말 | Ctrl+\\ | 바꾸기 |\n\n파일을 고친 뒤 Ctrl+x를 누르면 저장할지 묻는다.\n\n> 암기: vi는 빌 조이, vim은 무레나르, emacs는 스톨만과 LISP, pico는 워싱턴 대학교, nano는 pico의 자유 소프트웨어판.",
   "keyPoints": [
    "vi는 빌 조이, vim은 브람 무레나르, GNU Emacs는 리처드 스톨만이 만들었다.",
    "emacs는 LISP로 기능을 확장할 수 있는 편집기다.",
    "pico는 워싱턴 대학교의 메일 프로그램 Pine에서 나왔고, nano는 pico를 본떠 만든 GPL 자유 소프트웨어다.",
    "gedit은 GNOME, kwrite와 kate는 KDE의 X 윈도용 편집기다.",
    "emacs에서 저장은 Ctrl+x Ctrl+s, 끝내기는 Ctrl+x Ctrl+c다.",
    "nano에서 저장은 Ctrl+o, 끝내기는 Ctrl+x, 검색은 Ctrl+w다."
   ],
   "sources": [
    {
     "title": "Wikipedia - vi (text editor)",
     "url": "https://en.wikipedia.org/wiki/Vi_(text_editor)"
    },
    {
     "title": "Wikipedia - Emacs",
     "url": "https://en.wikipedia.org/wiki/Emacs"
    },
    {
     "title": "Wikipedia - GNU nano",
     "url": "https://en.wikipedia.org/wiki/GNU_nano"
    }
   ]
  },
  {
   "id": "lc1-u04-c02",
   "summary": "vi는 명령 모드, 입력 모드, ex 모드를 오가며 쓰는 편집기다. 입력 모드로 들어가는 키의 차이, 커서 이동, 삭제·복사·붙이기 키를 묻는 문제와 여러 키를 누른 뒤의 결과를 구하는 문제가 나온다.",
   "body": "## 세 가지 모드\n| 모드 | 하는 일 | 들어가는 방법 |\n|---|---|---|\n| 명령 모드 | 이동, 삭제, 복사, 붙이기 | vi를 시작하면 이 모드다. 다른 모드에서는 Esc |\n| 입력 모드 | 글자 입력 | `i` `a` `o` `I` `A` `O` 등 |\n| ex 모드 | 저장, 끝내기, 치환, 설정 | 명령 모드에서 `:` |\n\n입력 모드에서 ex 모드로 가려면 먼저 Esc를 눌러 명령 모드로 돌아와야 한다.\n\n## 입력 모드로 바꾸는 키\n| 키 | 입력이 시작되는 곳 | 키 | 입력이 시작되는 곳 |\n|---|---|---|---|\n| i | 커서 **앞** | I | 줄의 맨 앞(첫 글자 앞) |\n| a | 커서 **뒤** | A | 줄의 맨 끝 |\n| o | 커서 **아래**에 새 줄 | O | 커서 **위**에 새 줄 |\n\n## 커서 이동\n| 키 | 이동 | 키 | 이동 |\n|---|---|---|---|\n| h j k l | 왼쪽, 아래, 위, 오른쪽 | gg | 첫 줄 |\n| w / b | 다음 단어 / 이전 단어의 첫 글자 | G | 마지막 줄 |\n| e | 단어의 끝 글자 | 5G, `:5` | 5번째 줄 |\n| 0 | 줄의 맨 앞 칸 | H / M / L | 화면의 맨 위 / 가운데 / 맨 아래 줄 |\n| ^ | 공백이 아닌 첫 글자 | Ctrl+f / Ctrl+b | 한 화면 아래 / 위 |\n| $ | 줄의 끝 | Ctrl+d / Ctrl+u | 반 화면 아래 / 위 |\n\n## 삭제, 복사, 붙이기\n| 키 | 기능 | 키 | 기능 |\n|---|---|---|---|\n| x | 커서 위치의 글자 삭제 | yy | 한 줄 복사 |\n| X | 커서 앞 글자 삭제 | yw | 한 단어 복사 |\n| dw | 한 단어 삭제 | p | 커서 뒤(줄 단위면 **아래 줄**)에 붙이기 |\n| dd | 한 줄 삭제 | P | 커서 앞(줄 단위면 **위 줄**)에 붙이기 |\n| D | 커서부터 줄 끝까지 삭제 | J | 아래 줄을 현재 줄 끝에 이어 붙이기 |\n\n앞에 숫자를 붙이면 그만큼 되풀이한다. `3dd`는 세 줄 삭제, `2yy`는 두 줄 복사, `5x`는 다섯 글자 삭제다. `dG`는 현재 줄부터 마지막 줄까지 지운다. 지운 내용은 `p`로 다시 붙일 수 있으므로 `dd`와 `p`로 줄을 옮긴다.\n\n## 바꾸기와 되돌리기\n| 키 | 기능 |\n|---|---|\n| r | 글자 하나만 바꾸기 (명령 모드에 그대로 남는다) |\n| R | Esc를 누를 때까지 덮어쓰기 |\n| cw / cc | 단어 / 줄을 지우고 입력 모드로 |\n| s | 글자 하나를 지우고 입력 모드로 |\n| u | 되돌리기 |\n| Ctrl+r | 되돌린 것을 다시 실행 (vim) |\n| . | 바로 앞의 편집 되풀이 |\n\n## 비주얼 모드(vim)\n`v`는 글자 단위, `V`는 줄 단위, Ctrl+v는 사각형 블록으로 범위를 고른다. 고른 뒤 `d`는 삭제, `y`는 복사다.\n\n## 파일을 여는 방법\n| 명령 | 뜻 |\n|---|---|\n| `vi +10 a.txt` | 10번째 줄에서 열기 |\n| `vi + a.txt` | 마지막 줄에서 열기 |\n| `vi +/root a.txt` | root가 처음 나오는 줄에서 열기 |\n| `vi -R a.txt` (`view a.txt`) | 읽기 전용으로 열기 |\n| `vi -r a.txt` | 비정상 종료된 파일을 스왑 파일(`.a.txt.swp`)로 복구 |\n\n## 풀이 예\nA, B, C 세 줄이 있고 커서가 첫 줄에 있을 때 `dd`, `p`를 차례로 누르면 A가 지워지고 커서는 B로 간다. `p`는 B의 아래에 붙이므로 B, A, C가 된다.\n\n> 암기: 대문자는 더 넓게. i와 a는 커서 옆, I와 A는 줄의 양 끝. o는 아래, O는 위.",
   "keyPoints": [
    "vi를 시작하면 명령 모드이고 i, a, o 등으로 입력 모드, :으로 ex 모드에 들어가며 Esc로 명령 모드에 돌아온다.",
    "i는 커서 앞, a는 커서 뒤, o는 아래 새 줄, O는 위 새 줄, I는 줄의 맨 앞, A는 줄의 맨 끝에서 입력을 시작한다.",
    "h j k l은 왼쪽, 아래, 위, 오른쪽 이동이고 gg는 첫 줄, G는 마지막 줄, nG는 n번째 줄이다.",
    "x는 글자, dw는 단어, dd는 줄, D는 커서부터 줄 끝까지 삭제하며 yy는 줄 복사, p는 아래(뒤)에 붙이기다.",
    "u는 되돌리기, Ctrl+r은 되돌린 것을 다시 실행하기다.",
    "vi -R은 읽기 전용, vi -r은 스왑 파일로 복구, vi +n은 n번째 줄에서 열기다."
   ],
   "sources": [
    {
     "title": "Vim: change.txt (Vim 공식 도움말)",
     "url": "https://vimhelp.org/change.txt.html"
    },
    {
     "title": "Vim: motion.txt (Vim 공식 도움말)",
     "url": "https://vimhelp.org/motion.txt.html"
    },
    {
     "title": "Vim: insert.txt (Vim 공식 도움말)",
     "url": "https://vimhelp.org/insert.txt.html"
    }
   ]
  },
  {
   "id": "lc1-u04-c03",
   "summary": "vi의 ex 모드에서는 콜론(:) 뒤에 명령을 적어 저장·종료, 범위 지정, 치환, 환경 설정을 한다. 특히 :%s/a/b/g 형식의 치환 결과와 :set 옵션의 뜻이 자주 출제된다.",
   "body": "## 저장과 종료\n| 명령 | 기능 |\n|---|---|\n| `:w` / `:w 이름` | 저장 / 다른 이름으로 저장 |\n| `:q` / `:q!` | 끝내기 / 저장하지 않고 강제로 끝내기 |\n| `:wq` | 저장하고 끝내기 |\n| `:x`, 명령 모드의 `ZZ` | 바뀐 내용이 있을 때만 저장하고 끝내기 |\n| `:e 이름` / `:e!` | 다른 파일 열기 / 마지막으로 저장한 상태로 다시 열기 |\n| `:r 이름` | 파일 내용을 커서 아래에 넣기 |\n| `:!명령` | vi를 끝내지 않고 셸 명령 실행 |\n| `:r !명령` | 셸 명령의 결과를 커서 아래에 넣기 |\n\n## 범위 지정\n| 표기 | 범위 | 예 |\n|---|---|---|\n| `1,10` | 1~10번째 줄 | `:1,10d`는 1~10번째 줄 삭제 |\n| `.` | 현재 줄 | `:.,$d`는 현재 줄부터 끝까지 삭제 |\n| `$` | 마지막 줄 | `:$d`는 마지막 줄 삭제 |\n| `%` | 파일 전체 (`1,$`와 같다) | `:%d`는 모두 삭제 |\n\n`:1,5w b.txt`는 1~5번째 줄만 b.txt로 저장한다.\n\n## 검색\n| 키 | 기능 |\n|---|---|\n| `/문자열` | 아래쪽으로 검색 |\n| `?문자열` | 위쪽으로 검색 |\n| n / N | 같은 방향 / 반대 방향으로 계속 찾기 |\n\n## 치환\n형식은 `:범위s/찾을 것/바꿀 것/옵션`이다.\n\n| 옵션 | 뜻 |\n|---|---|\n| 없음 | 줄마다 **첫 번째** 것만 바꾼다 |\n| `g` | 줄 안의 **모든** 것을 바꾼다 |\n| `c` | 바꿀 때마다 물어본다 |\n| `i` | 대소문자를 구별하지 않는다 |\n\n| 예 | 뜻 |\n|---|---|\n| `:s/a/b/` | 현재 줄의 첫 번째 a만 |\n| `:%s/a/b/g` | 파일 전체의 모든 a |\n| `:1,5s/a/b/g` | 1~5번째 줄의 모든 a |\n| `:%s/^/#/` | 모든 줄의 맨 앞에 # 붙이기 |\n| `:%s/a$/b/` | 줄 끝에 있는 a만 |\n| `:%s/\\<cat\\>/dog/g` | 단어 cat만 (category는 그대로) |\n\n`^`는 줄의 시작, `$`는 줄의 끝, `\\<`와 `\\>`는 단어의 시작과 끝이다. 경로처럼 `/`가 들어 있으면 `\\/`로 쓰거나 `:%s#/usr#/opt#g`처럼 구분자를 바꾼다.\n\n### 풀이 예\n`a b a`와 `b a` 두 줄에 `:%s/a/X/`를 실행하면 줄마다 첫 번째 a만 바뀌어 `X b a`와 `b X`가 된다. `g`를 붙이면 첫 줄이 `X b X`가 된다.\n\n## 환경 설정\n| 설정 | 뜻 |\n|---|---|\n| `:set nu` / `:set nonu` | 줄 번호 표시 / 해제 |\n| `:set ai` | 새 줄을 앞줄과 같은 들여쓰기로 (autoindent) |\n| `:set ts=4` | 탭 문자를 4칸 너비로 표시 (tabstop) |\n| `:set sw=4` | 자동 들여쓰기 한 단계의 너비 (shiftwidth) |\n| `:set ic` | 검색할 때 대소문자 무시 (ignorecase) |\n| `:set hlsearch` | 검색한 문자열 강조 (vim) |\n| `:set list` | 탭(`^I`)과 줄 끝(`$`) 같은 보이지 않는 문자 표시 |\n\n해제는 앞에 no를 붙인다 (`:set noic`). `:set`으로 바꾼 설정은 vi를 끝내면 사라진다. 계속 쓰려면 홈 디렉터리의 `~/.vimrc`(옛 vi는 `~/.exrc`)에 콜론 없이 `set nu`처럼 적는다.\n\n## 줄임말, 키 지정, 창 나누기\n| 명령 | 기능 |\n|---|---|\n| `:ab kr Korea` | 입력 모드에서 kr을 치고 공백을 넣으면 Korea로 바뀐다 (해제 `:unab kr`) |\n| `:map q dd` | 명령 모드에서 q를 누르면 dd 실행 (해제 `:unmap q`) |\n| `:sp` / `:vs` | 창을 위아래 / 좌우로 나누기 (vim). Ctrl+w w로 창 이동 |\n\n> 함정: `%`는 파일 전체 줄, `g`는 줄 안의 모든 것이다. 둘 다 있어야 파일 전체의 모든 문자열이 바뀐다.",
   "keyPoints": [
    ":wq는 저장하고 끝내기, :q!는 저장하지 않고 끝내기, :x와 ZZ는 바뀐 내용이 있을 때만 저장하고 끝내기다.",
    "범위에서 .은 현재 줄, $는 마지막 줄, %는 파일 전체다.",
    ":%s/a/b/g는 파일 전체의 모든 a를 b로 바꾸고, g가 없으면 줄마다 첫 번째만 바꾼다.",
    "치환에서 ^는 줄의 시작, $는 줄의 끝, \\<와 \\>는 단어의 시작과 끝이며, c 옵션은 바꿀 때마다 묻는다.",
    ":set nu는 줄 번호, ai는 자동 들여쓰기, ts는 탭 너비, ic는 대소문자 무시다.",
    "vi 설정을 계속 쓰려면 ~/.vimrc(옛 vi는 ~/.exrc)에 적는다."
   ],
   "sources": [
    {
     "title": "Vim: editing.txt (Vim 공식 도움말)",
     "url": "https://vimhelp.org/editing.txt.html"
    },
    {
     "title": "Vim: change.txt (Vim 공식 도움말)",
     "url": "https://vimhelp.org/change.txt.html"
    },
    {
     "title": "Vim: options.txt (Vim 공식 도움말)",
     "url": "https://vimhelp.org/options.txt.html"
    }
   ]
  },
  {
   "id": "lc1-u05-c01",
   "summary": "rpm은 레드햇 계열의 기본 패키지 관리 도구다. 패키지 파일 이름 읽기, 설치·업그레이드·삭제 옵션, -q와 함께 쓰는 질의 옵션, -V 검증 결과의 글자 뜻이 자주 출제된다.",
   "body": "## 소스 설치와 패키지 설치\n| 구분 | 소스 설치 | 패키지 설치 |\n|---|---|---|\n| 방법 | 소스 코드를 직접 컴파일 | 미리 컴파일된 파일을 설치 |\n| 장점 | 설치 위치와 기능을 고를 수 있다 | 빠르고 쉽다. 조회·업그레이드·삭제가 간단하다 |\n| 단점 | 시간이 걸리고 관리가 번거롭다 | 만든 사람이 정한 구성을 따른다 |\n\n어떤 패키지가 동작하는 데 다른 패키지가 필요한 관계를 **의존성(dependency)**이라 한다. rpm은 의존성이 맞지 않으면 알려 주고 멈출 뿐, 필요한 패키지를 대신 받아 오지 않는다.\n\n## 패키지 파일 이름\n`tree-1.8.0-10.el9.x86_64.rpm`은 **이름-버전-릴리스.아키텍처.rpm** 형식이다.\n\n| 부분 | 값 | 뜻 |\n|---|---|---|\n| 이름 | tree | 패키지 이름 |\n| 버전 | 1.8.0 | 프로그램의 버전 |\n| 릴리스 | 10.el9 | 같은 버전을 패키지로 다시 만든 횟수와 배포판 |\n| 아키텍처 | x86_64 | CPU 종류. `noarch`는 CPU와 무관, `src`는 소스 패키지 |\n\n## 설치, 업그레이드, 삭제\n| 옵션 | 기능 |\n|---|---|\n| `-i` | 설치 |\n| `-U` | 업그레이드. 설치되어 있지 않으면 **새로 설치** |\n| `-F` | 이전 버전이 **설치되어 있을 때만** 업그레이드 |\n| `-e` | 삭제 |\n| `-v` / `-h` | 자세한 정보 / 진행 상황을 #으로 표시 |\n| `--nodeps` | 의존성 검사를 하지 않는다 |\n| `--force` | 이미 설치된 패키지나 파일을 덮어쓰고, 낮은 버전으로도 바꾼다 |\n| `--test` | 실제로 설치하지 않고 문제가 있는지만 검사 |\n\n설치는 `rpm -ivh 파일이름.rpm`, 삭제는 `rpm -e 패키지이름`이다. 삭제할 때는 **파일 이름이 아니라 패키지 이름**을 쓴다. 다른 패키지가 필요로 하는 것은 의존성 때문에 삭제되지 않는다.\n\n## 질의(-q)\n| 옵션 | 보여 주는 것 |\n|---|---|\n| `-q 패키지` | 설치 여부와 버전 |\n| `-qa` | 설치된 **모든** 패키지 |\n| `-qi 패키지` | 상세 정보 (버전, 크기, 라이선스 등) |\n| `-ql 패키지` | 설치된 파일 목록 |\n| `-qc` / `-qd` | 설정 파일 / 문서 파일 |\n| `-qf 파일` | 그 **파일이 속한** 패키지 |\n| `-qR 패키지` | 필요로 하는 것(의존성) |\n| `-qp 파일.rpm` | 설치하지 않은 rpm 파일을 조사. `-qpi`, `-qpl`처럼 함께 쓴다 |\n\n예를 들어 `rpm -qf /usr/bin/tree`는 `tree-1.8.0-10.el9.x86_64`를 출력한다.\n\n## 검증(-V)\n`rpm -V`는 설치된 파일이 처음 설치할 때와 달라졌는지 검사한다. 달라진 것이 없으면 아무것도 출력하지 않는다.\n\n```\nSM5....T.  c /etc/crontab\n```\n\n| 글자 | 달라진 것 | 글자 | 달라진 것 |\n|---|---|---|---|\n| S | 파일 크기 | U | 소유자 |\n| M | 권한과 파일 종류 | G | 그룹 |\n| 5 | 내용의 해시(digest) | T | 수정 시각 |\n| D | 장치 번호 | P | capability |\n| L | 심볼릭 링크 경로 | `.` | 달라지지 않음 |\n\n가운데의 `c`는 설정 파일이라는 표시다. 위 예는 crontab의 크기, 권한, 내용, 수정 시각이 바뀌었다는 뜻이다.\n\n## 서명 확인\n`rpm --import 키파일`로 배포자의 공개키를 등록하고, `rpm -K 파일.rpm`으로 패키지의 해시와 서명을 확인한다.\n\n> 암기: 파일로 패키지를 찾으면 f(file), 패키지로 파일 목록을 보면 l(list), 설치 전 rpm 파일이면 p(package).",
   "keyPoints": [
    "rpm 파일 이름은 이름-버전-릴리스.아키텍처.rpm 형식이고 noarch는 CPU와 무관한 패키지다.",
    "-i는 설치, -U는 업그레이드(없으면 설치), -F는 설치되어 있을 때만 업그레이드, -e는 삭제다.",
    "-qa는 전체 목록, -qi는 상세 정보, -ql은 파일 목록, -qf는 파일이 속한 패키지, -qc는 설정 파일이다.",
    "설치하지 않은 rpm 파일을 조사할 때는 -qpl, -qpi처럼 p를 함께 쓴다.",
    "--nodeps는 의존성 검사를 하지 않고, --force는 덮어쓰기와 낮은 버전으로 바꾸기를 허용한다.",
    "rpm -V에서 S는 크기, M은 권한, 5는 해시, U는 소유자, G는 그룹, T는 수정 시각이 달라졌다는 뜻이다."
   ],
   "sources": [
    {
     "title": "rpm(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/rpm.8.html"
    }
   ]
  },
  {
   "id": "lc1-u05-c02",
   "summary": "yum과 dnf는 저장소에서 패키지를 받아 의존성까지 해결해 주는 레드햇 계열의 도구다. 하위 명령의 뜻, 저장소 설정 파일의 위치, rpm과의 차이, yum과 dnf의 관계가 출제된다.",
   "body": "## rpm과 다른 점\n| 구분 | rpm | yum / dnf |\n|---|---|---|\n| 설치 대상 | 가지고 있는 rpm 파일 | 인터넷 **저장소(repository)**의 패키지 |\n| 의존성 | 부족하면 알려 주고 멈춘다 | 필요한 패키지를 **함께 설치**한다 |\n| 지정 방법 | 파일 이름 전체 | 패키지 이름 (`dnf install tree`) |\n\nyum은 오랫동안 쓰인 도구이고, dnf는 yum의 후속 도구다. RHEL 8과 Rocky Linux 8부터 dnf가 기본이며, Rocky Linux 9의 `/usr/bin/yum`은 dnf를 가리키는 심볼릭 링크다. 그래서 `yum install`이라고 입력해도 dnf가 실행된다.\n\n## 설정 파일\n| 경로 | 내용 |\n|---|---|\n| `/etc/dnf/dnf.conf` | dnf의 기본 설정. Rocky 9의 `/etc/yum.conf`는 이 파일을 가리키는 링크다 |\n| `/etc/yum.repos.d/*.repo` | 저장소 목록 |\n| `/var/cache/dnf` | 내려받은 저장소 정보와 패키지 |\n| `/var/log/dnf.log` | 실행 기록 |\n\n저장소 파일의 주요 항목은 다음과 같다.\n\n| 항목 | 뜻 |\n|---|---|\n| `[baseos]` | 저장소 ID |\n| `name` | 저장소 설명 |\n| `baseurl`, `mirrorlist` | 저장소 주소, 미러 목록의 주소 |\n| `enabled=1` | 저장소 사용 (0이면 쓰지 않음) |\n| `gpgcheck=1` | 패키지 서명 확인 |\n| `gpgkey` | 서명을 확인할 공개키의 위치 |\n\n## 하위 명령\n| 명령 | 기능 |\n|---|---|\n| `install 패키지` | 설치 |\n| `remove 패키지` | 삭제 |\n| `update` (= `upgrade`) | 업그레이드. 이름을 생략하면 전체 |\n| `check-update` | 업그레이드할 수 있는 패키지 **목록만** 보기 |\n| `list` | 패키지 목록 (`list installed`는 설치된 것만) |\n| `info 패키지` | 상세 정보 |\n| `search 단어` | 이름과 설명에서 단어로 찾기 |\n| `provides 파일` | 그 파일을 제공하는 패키지 찾기 |\n| `group list` / `group install 그룹` | 패키지 그룹 목록 / 그룹 설치 |\n| `history` | 작업 기록. `history undo 번호`로 되돌리기 |\n| `repolist` | 사용 중인 저장소 목록 |\n| `autoremove` | 의존성 때문에 설치됐다가 필요 없어진 패키지 삭제 |\n| `clean all` | 캐시 비우기 |\n\n`-y`를 붙이면 묻는 말에 모두 yes로 답한다. 그룹 명령은 `groupinstall`, `grouplist`처럼 붙여 써도 된다.\n\n## 예\n설치되지 않은 `htpasswd` 명령을 쓰고 싶은데 패키지 이름을 모를 때는 다음과 같이 한다.\n\n```\ndnf provides '*/bin/htpasswd'   → httpd-tools 가 나온다\ndnf -y install httpd-tools\n```\n\n`search`는 이름과 설명에서 찾고, `provides`는 **파일 경로**로 찾는다. 이미 설치된 파일이라면 `rpm -qf`로도 알 수 있다.\n\n> 암기: 저장소 설정은 dnf에서도 `/etc/yum.repos.d`에 있다. `check-update`는 보기만 하고 `update`가 실제로 올린다.",
   "keyPoints": [
    "yum과 dnf는 저장소에서 패키지를 받아 의존성 있는 패키지까지 함께 설치한다.",
    "저장소 설정은 /etc/yum.repos.d의 .repo 파일에, dnf의 기본 설정은 /etc/dnf/dnf.conf에 있다.",
    "Rocky Linux 9에서 yum 명령은 dnf로 연결된 심볼릭 링크다.",
    "check-update는 업그레이드할 수 있는 목록만 보여 주고, update(upgrade)가 실제로 업그레이드한다.",
    "provides는 파일을 제공하는 패키지를, search는 이름과 설명에서 단어를 찾는다.",
    "-y는 모든 물음에 yes로 답하고, history undo는 작업을 되돌리며, clean all은 캐시를 비운다."
   ],
   "sources": [
    {
     "title": "DNF Command Reference",
     "url": "https://dnf.readthedocs.io/en/latest/command_ref.html"
    },
    {
     "title": "DNF Configuration Reference",
     "url": "https://dnf.readthedocs.io/en/latest/conf_ref.html"
    }
   ]
  },
  {
   "id": "lc1-u05-c03",
   "summary": "데비안 계열(Ubuntu 포함)은 deb 패키지를 쓰며, dpkg는 rpm에, apt는 dnf에 해당한다. dpkg의 옵션, apt-get update와 upgrade의 차이, remove와 purge의 차이가 자주 출제된다.",
   "body": "## deb 파일 이름\n`tree_2.0.2-1_amd64.deb`는 **이름_버전-리비전_아키텍처.deb** 형식이다. rpm과 달리 밑줄(`_`)로 나눈다. `amd64`는 64비트 x86, `all`은 CPU와 무관한 패키지다.\n\n## dpkg\n가지고 있는 deb 파일을 설치하고 설치된 패키지를 조회한다. rpm처럼 의존성을 자동으로 해결하지는 않는다.\n\n| 옵션 | 기능 | 비슷한 rpm 옵션 |\n|---|---|---|\n| `-i 파일.deb` | 설치 | `-i` |\n| `-r 패키지` | 삭제. **설정 파일은 남긴다** | `-e` |\n| `-P 패키지` | 설정 파일까지 완전히 삭제(purge) | |\n| `-l` | 설치된 패키지 목록 | `-qa` |\n| `-L 패키지` | 패키지가 설치한 파일 목록 | `-ql` |\n| `-S 파일` | 파일이 속한 패키지 | `-qf` |\n| `-s 패키지` | 상태와 상세 정보 | `-qi` |\n| `-c 파일.deb` | deb 파일 안의 내용 목록 | `-qpl` |\n\n`dpkg -l`의 맨 앞 두 글자가 상태다. `ii`는 정상 설치, `rc`는 삭제했지만 설정 파일이 남은 상태다.\n\n## apt와 apt-get\n저장소에서 패키지를 받고 의존성까지 해결한다. 저장소 주소는 `/etc/apt/sources.list`와 `/etc/apt/sources.list.d/`에 있고(Ubuntu 22.04 기준), 내려받은 deb 파일은 `/var/cache/apt/archives`에 쌓인다.\n\n| 명령 | 기능 |\n|---|---|\n| `apt-get update` | 저장소의 패키지 **목록 정보**를 새로 받는다 |\n| `apt-get upgrade` | 설치된 패키지를 새 버전으로 **업그레이드** |\n| `apt-get install 패키지` | 설치 |\n| `apt-get remove 패키지` | 삭제 (설정 파일은 남긴다) |\n| `apt-get purge 패키지` | 설정 파일까지 삭제 |\n| `apt-get autoremove` | 의존성 때문에 설치됐다가 필요 없어진 패키지 삭제 |\n| `apt-get clean` | 내려받은 deb 파일 지우기 |\n| `apt-get download 패키지` | 설치하지 않고 deb 파일만 현재 디렉터리에 받기 |\n| `apt-cache search 단어` | 패키지 찾기 |\n| `apt-cache show 패키지` | 상세 정보 |\n\n`apt`는 apt-get과 apt-cache에서 자주 쓰는 기능을 모은 명령이다. `apt install`, `apt search`, `apt show`처럼 쓴다.\n\n> 함정: `apt-get update`는 프로그램을 업그레이드하지 않는다. 목록만 새로 받으며, 실제 업그레이드는 `upgrade`다. dnf의 `update`와 뜻이 다르다.\n\n## 그 밖의 도구\n| 도구 | 설명 |\n|---|---|\n| aptitude | 메뉴 화면을 제공하는 apt 계열 도구. `aptitude install`처럼 명령행에서도 쓴다 |\n| dselect | 메뉴 방식의 오래된 dpkg 프런트엔드 |\n| alien | 패키지 **형식을 바꾸는** 도구. `-d`(기본)는 deb로, `-r`은 rpm으로, `-t`는 tgz로 |\n\n## 레드햇 계열과 짝짓기\n| 할 일 | 레드햇 계열 | 데비안 계열 |\n|---|---|---|\n| 파일로 설치 | `rpm -ivh` | `dpkg -i` |\n| 저장소에서 설치 | `dnf install` | `apt install` |\n| 전체 업그레이드 | `dnf upgrade` | `apt update` 후 `apt upgrade` |\n| 저장소 설정 | `/etc/yum.repos.d/` | `/etc/apt/sources.list` |\n\n> 암기: dpkg에서 소문자 l은 패키지 목록, 대문자 L은 파일 목록. 소문자 s는 상태(status), 대문자 S는 파일로 찾기(search). 소문자 r은 삭제, 대문자 P는 완전 삭제.",
   "keyPoints": [
    "deb 파일 이름은 이름_버전-리비전_아키텍처.deb 형식이다.",
    "dpkg에서 -i는 설치, -r은 설정 파일을 남기는 삭제, -P는 설정 파일까지 삭제다.",
    "dpkg -l은 패키지 목록, -L은 패키지의 파일 목록, -S는 파일이 속한 패키지, -s는 상태를 보여 준다.",
    "apt-get update는 패키지 목록 정보만 새로 받고, apt-get upgrade가 실제로 업그레이드한다.",
    "apt의 저장소 설정 파일은 /etc/apt/sources.list이고 내려받은 deb 파일은 /var/cache/apt/archives에 저장된다.",
    "alien은 rpm과 deb 같은 패키지 형식을 서로 바꾸는 도구다."
   ],
   "sources": [
    {
     "title": "dpkg(1) - Debian Manpages",
     "url": "https://manpages.debian.org/bookworm/dpkg/dpkg.1.en.html"
    },
    {
     "title": "apt-get(8) - Debian Manpages",
     "url": "https://manpages.debian.org/bookworm/apt/apt-get.8.en.html"
    }
   ]
  },
  {
   "id": "lc1-u05-c04",
   "summary": "소스 설치는 configure, make, make install 순서로 한다. 소스 파일은 보통 tar로 묶고 압축해서 배포하므로 tar의 옵션 조합, 확장자와 압축 도구의 짝, 압축률 순서가 함께 출제된다.",
   "body": "## 소스 설치 순서\n| 단계 | 하는 일 |\n|---|---|\n| 1. 압축 풀기 | `tar xzf 프로그램.tar.gz` 후 그 디렉터리로 이동 |\n| 2. `./configure` | 시스템 환경을 검사하고 **Makefile을 만든다** |\n| 3. `make` | Makefile에 따라 소스를 **컴파일**한다 |\n| 4. `make install` | 만들어진 파일을 정해진 위치에 **복사**한다 |\n\n- `./configure --prefix=/usr/local/app`: 설치할 위치를 정한다. 생략하면 보통 `/usr/local`이다.\n- `make clean`: 컴파일하면서 생긴 파일을 지운다. 다시 컴파일하기 전에 쓴다.\n\n`make`는 바뀐 소스만 골라 다시 컴파일한다. **cmake**는 configure처럼 Makefile을 만들어 주는 도구다. `CMakeLists.txt`를 읽어 여러 운영체제에 맞는 빌드 파일을 만들며, 그다음에는 `make`, `make install`로 이어진다. 설치 위치는 `-DCMAKE_INSTALL_PREFIX=경로`로 정한다.\n\n## tar\n여러 파일을 하나로 **묶는** 도구다. 압축은 옵션을 붙여 다른 도구에 맡긴다.\n\n| 옵션 | 뜻 | 옵션 | 뜻 |\n|---|---|---|---|\n| c | 묶기 (create) | z | gzip 압축 |\n| x | 풀기 (extract) | j | bzip2 압축 |\n| t | 내용 목록 보기 | J | xz 압축 |\n| r | 묶음 끝에 파일 추가 | Z | compress 압축 |\n| u | 묶음 속 파일보다 새로운 것만 추가 | p | 권한을 그대로 유지 |\n| v | 처리하는 파일 이름 표시 | C | 지정한 디렉터리로 옮겨 작업 |\n| f | 묶음 파일 이름 지정 | `--exclude` | 지정한 파일 빼기 |\n\n| 할 일 | 명령 |\n|---|---|\n| gzip으로 압축해 묶기 | `tar cvzf a.tar.gz dir` |\n| 풀지 않고 목록만 보기 | `tar tvf a.tar.gz` |\n| /opt에 풀기 | `tar xzf a.tar.gz -C /opt` |\n| log 파일 빼고 묶기 | `tar cf a.tar --exclude='*.log' dir` |\n\nf 바로 뒤에는 묶음 파일 이름이 와야 한다. GNU tar는 풀거나 목록을 볼 때 압축 방식을 스스로 알아내므로 `tar xf a.tar.xz`처럼 z, j, J를 빼도 된다. 이미 압축된 묶음에는 r이나 u로 파일을 추가할 수 없다.\n\n## 압축 도구\n| 도구 | 확장자 | 푸는 명령 | tar와 함께 쓴 확장자 |\n|---|---|---|---|\n| compress | .Z | uncompress | .tar.Z |\n| gzip | .gz | gunzip, `gzip -d` | .tar.gz, .tgz |\n| bzip2 | .bz2 | bunzip2, `bzip2 -d` | .tar.bz2 |\n| xz | .xz | unxz, `xz -d` | .tar.xz |\n| zip | .zip | unzip | |\n\n일반적인 압축률은 **compress < gzip < bzip2 < xz** 순서로 높아진다. 압축률이 높을수록 시간은 대체로 더 걸린다. 파일 내용에 따라 차이가 있어서, 긴 글만 담긴 텍스트 파일은 bzip2가 xz보다 작아지기도 한다.\n\ngzip, bzip2, xz에 공통인 옵션은 다음과 같다.\n\n| 옵션 | 뜻 |\n|---|---|\n| `-d` | 압축 풀기 |\n| `-k` | 원본을 남긴다 (없으면 **원본은 사라지고** 압축 파일만 남는다) |\n| `-c` | 결과를 표준 출력으로 보낸다 (원본은 그대로) |\n| `-1` ~ `-9` | 빠르게 ~ 더 작게 |\n\ngzip은 디렉터리를 하나의 파일로 묶지 못하므로 먼저 tar로 묶는다. zip은 묶기와 압축을 함께 하고 원본을 남기며, 디렉터리는 `zip -r a.zip dir`로 압축한다. `zcat a.gz`는 압축을 푼 내용을 화면에 보여 주고 파일은 그대로 둔다(`bzcat`, `xzcat`도 같다).\n\n> 암기: c는 묶기, x는 풀기, t는 보기. 소문자 z는 gzip, 소문자 j는 bzip2, 대문자 J는 xz.",
   "keyPoints": [
    "소스 설치 순서는 ./configure(Makefile 생성) → make(컴파일) → make install(설치)이다.",
    "./configure --prefix=경로로 설치 위치를 정하고, make clean은 컴파일로 생긴 파일을 지운다.",
    "tar에서 c는 묶기, x는 풀기, t는 목록 보기, f는 묶음 파일 이름, C는 디렉터리 지정이다.",
    "tar의 압축 옵션은 z가 gzip, j가 bzip2, J가 xz, Z가 compress다.",
    "일반적인 압축률은 compress, gzip, bzip2, xz 순서로 높아진다.",
    "gzip, bzip2, xz는 압축하면 원본이 사라지며 -k를 붙이면 남고, zcat은 압축 파일의 내용을 바로 보여 준다."
   ],
   "sources": [
    {
     "title": "tar(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/tar.1.html"
    },
    {
     "title": "cmake(1) - CMake 공식 문서",
     "url": "https://cmake.org/cmake/help/latest/manual/cmake.1.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "lc1-u02-c03-q1",
   "conceptId": "lc1-u02-c03",
   "type": "mc",
   "stem": "bash를 로그인 셸로 시작할 때 가장 먼저 읽는, 모든 사용자에게 적용되는 설정 파일은?",
   "choices": [
    "`/etc/shells`",
    "`~/.bash_profile`",
    "`/etc/profile`",
    "`~/.bashrc`"
   ],
   "answer": 2,
   "explanation": "로그인 셸은 `/etc/profile`을 먼저 읽고 그다음 홈 디렉터리의 `~/.bash_profile` 등을 찾는다. `~/.bash_profile`과 `~/.bashrc`는 해당 사용자에게만 적용된다. `/etc/shells`는 쓸 수 있는 로그인 셸의 목록이지 셸이 시작할 때 실행하는 설정 파일이 아니다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u02-c03-q2",
   "conceptId": "lc1-u02-c03",
   "type": "mc",
   "stem": "`~/.bashrc`를 고친 뒤, 로그아웃하지 않고 현재 셸에 바로 적용하는 명령으로 알맞은 것은?",
   "choices": [
    "`source ~/.bashrc`",
    "`bash ~/.bashrc`",
    "`cat ~/.bashrc`",
    "`export ~/.bashrc`"
   ],
   "answer": 0,
   "explanation": "`source`(또는 점 `.`)는 파일의 내용을 현재 셸에서 실행하므로 변수와 별칭이 바로 적용된다. `bash 파일`은 자식 셸에서 실행되어 현재 셸에 영향을 주지 않는다. `cat`은 내용을 보여 줄 뿐이고, `export`는 셸 변수를 환경 변수로 내보내는 명령이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u02-c03-q3",
   "conceptId": "lc1-u02-c03",
   "type": "mc",
   "stem": "다음 순서로 명령을 실행한 직후 `!ca`를 입력했을 때 실행되는 명령은?",
   "code": "$ cat /etc/passwd\n$ cal\n$ cat /etc/group\n$ ls /var/cache\n$ pwd",
   "choices": [
    "`cat /etc/passwd`",
    "`ls /var/cache`",
    "`cal`",
    "`cat /etc/group`"
   ],
   "answer": 3,
   "explanation": "`!문자열`은 그 문자열로 시작하는 명령 가운데 가장 최근 것을 실행한다. ca로 시작하는 명령은 `cat /etc/passwd`, `cal`, `cat /etc/group` 세 개인데 가장 최근 것은 `cat /etc/group`이다. `ls /var/cache`는 ca가 들어 있지만 ca로 시작하지 않는다. 포함하는 명령을 찾으려면 `!?ca?`를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u02-c03-q4",
   "conceptId": "lc1-u02-c03",
   "type": "mc",
   "stem": "bash 명령행에서 커서를 줄의 맨 앞으로 옮기는 키는?",
   "choices": [
    "Ctrl+e",
    "Ctrl+a",
    "Ctrl+u",
    "Ctrl+r"
   ],
   "answer": 1,
   "explanation": "Ctrl+a는 줄의 맨 앞으로 이동한다. Ctrl+e는 맨 끝으로 이동, Ctrl+u는 커서 앞부분 삭제, Ctrl+r은 히스토리를 거꾸로 검색하는 키다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u02-c03-q5",
   "conceptId": "lc1-u02-c03",
   "type": "mc",
   "stem": "bash의 별칭(alias)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "`unalias` 명령으로 별칭을 지울 수 있다",
    "명령행에서 만든 별칭은 로그아웃한 뒤 다시 로그인해도 그대로 남아 있다",
    "`alias`만 입력하면 현재 설정된 별칭 목록이 나온다",
    "명령 앞에 `\\`를 붙이면 별칭이 아닌 원래 명령이 실행된다"
   ],
   "answer": 1,
   "explanation": "명령행에서 만든 별칭은 그 셸에서만 쓸 수 있고 셸이 끝나면 사라진다. 계속 쓰려면 `~/.bashrc` 같은 설정 파일에 적어야 한다. 나머지는 모두 별칭의 올바른 사용법이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u02-c03-q6",
   "conceptId": "lc1-u02-c03",
   "type": "short",
   "stem": "해당 사용자가 로그인 셸을 끝낼 때 실행할 명령을 적어 두는, 홈 디렉터리의 bash 설정 파일 이름을 쓰시오.",
   "answers": [
    [
     "~/.bash_logout",
     ".bash_logout",
     "bash_logout",
     "$HOME/.bash_logout"
    ]
   ],
   "explanation": "`~/.bash_logout`은 로그인 셸이 끝날 때 읽는다. 화면을 지우거나 임시 파일을 정리하는 명령을 적어 둔다. 로그인할 때 읽는 파일은 `~/.bash_profile`이다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u02-c04-q1",
   "conceptId": "lc1-u02-c04",
   "type": "mc",
   "stem": "`find` 명령의 정상 결과는 화면에 그대로 보고 에러 메시지만 버리려고 한다. 빈칸에 알맞은 것은?",
   "code": "find /etc -name hosts ________",
   "choices": [
    "`1> /dev/null`",
    "`&> /dev/null`",
    "`< /dev/null`",
    "`2> /dev/null`"
   ],
   "answer": 3,
   "explanation": "표준 에러의 번호는 2이므로 `2> /dev/null`로 에러만 버린다. `1>`은 정상 출력을 버리고, `&>`는 둘 다 버린다. `<`는 입력 방향을 바꾸는 기호다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u02-c04-q2",
   "conceptId": "lc1-u02-c04",
   "type": "mc",
   "stem": "현재 디렉터리에 a1, a2, ab, abc, b1 파일만 있을 때 `echo a?`의 출력은?",
   "choices": [
    "a1 a2 ab",
    "a1 a2",
    "a1 a2 ab abc",
    "a1 a2 ab abc b1"
   ],
   "answer": 0,
   "explanation": "`?`는 아무 글자 하나와 일치하므로 a로 시작하는 두 글자 이름 a1, a2, ab가 나온다. abc는 세 글자라 빠지고 b1은 a로 시작하지 않는다. a1과 a2만 고르려면 `a[0-9]`를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u02-c04-q3",
   "conceptId": "lc1-u02-c04",
   "type": "mc",
   "stem": "다음 명령을 차례로 실행한 뒤 `cat f`의 출력으로 알맞은 것은?",
   "code": "echo one > f\necho two > f\necho three >> f\ncat f",
   "choices": [
    "one, two, three가 한 줄씩 나온다",
    "three만 나온다",
    "two와 three가 한 줄씩 나온다",
    "one과 three가 한 줄씩 나온다"
   ],
   "answer": 2,
   "explanation": "둘째 줄의 `>`는 f를 덮어쓰므로 one은 지워지고 two만 남는다. 셋째 줄의 `>>`는 끝에 이어 쓰므로 f의 내용은 two, three 두 줄이 된다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u02-c04-q4",
   "conceptId": "lc1-u02-c04",
   "type": "mc",
   "stem": "NAME 변수에 kim이 들어 있을 때 다음 명령의 출력은?",
   "code": "NAME=kim\necho \"$NAME\" '$NAME'",
   "choices": [
    "kim kim",
    "$NAME kim",
    "$NAME $NAME",
    "kim $NAME"
   ],
   "answer": 3,
   "explanation": "큰따옴표 안에서는 `$`가 해석되어 kim으로 바뀌고, 작은따옴표 안에서는 모든 글자가 그대로 남아 $NAME이 출력된다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u02-c04-q5",
   "conceptId": "lc1-u02-c04",
   "type": "mc",
   "stem": "다음 명령 줄을 실행했을 때 화면에 출력되는 것은? (`true`는 항상 성공하고 `false`는 항상 실패하는 명령이다)",
   "code": "false && echo A || echo B\ntrue && echo C ; echo D",
   "choices": [
    "A, B, C, D가 차례로 나온다",
    "B, C, D가 차례로 나온다",
    "A와 D만 나온다",
    "C와 D만 나온다"
   ],
   "answer": 1,
   "explanation": "`false`가 실패했으므로 `&&` 뒤의 A는 실행되지 않고 `||` 뒤의 B가 실행된다. `true`가 성공했으므로 `&&` 뒤의 C가 출력된다. `;` 뒤의 명령은 앞의 결과와 관계없이 실행되므로 D도 출력된다.",
   "difficulty": 3
  },
  {
   "id": "lc1-u02-c04-q6",
   "conceptId": "lc1-u02-c04",
   "type": "short",
   "stem": "표준 출력과 표준 에러를 모두 all.log 파일에 저장하려고 한다. 빈칸에 들어갈 표기를 쓰시오. (표준 에러를 표준 출력이 가는 곳으로 보내는 표기)",
   "code": "./run.sh > all.log ________",
   "answers": [
    [
     "2>&1",
     "2>& 1"
    ]
   ],
   "explanation": "`> all.log`로 표준 출력(1)을 파일에 연결한 다음 `2>&1`로 표준 에러(2)를 1번이 가는 곳에 맞춘다. 순서를 바꿔 `2>&1 > all.log`로 쓰면 에러는 화면에 나온다. 같은 일을 `&> all.log`로 줄여 쓸 수 있다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u03-c01-q1",
   "conceptId": "lc1-u03-c01",
   "type": "mc",
   "stem": "fork와 exec에 대한 설명으로 옳은 것은?",
   "choices": [
    "fork와 exec는 모두 새 PID를 가진 프로세스를 만든다",
    "fork는 현재 프로세스를 다른 프로그램으로 바꾸고, exec는 자신을 복제한다",
    "fork는 새 PID를 가진 자식 프로세스를 만들고, exec는 PID를 그대로 둔 채 실행 내용을 바꾼다",
    "fork를 부르면 부모 프로세스는 바로 종료되고 자식만 남는다"
   ],
   "answer": 2,
   "explanation": "fork는 자신을 복제해 자식을 만들며 부모도 그대로 남는다. exec는 새 프로세스를 만들지 않고 현재 프로세스의 내용을 새 프로그램으로 덮어쓰므로 PID가 유지된다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u03-c01-q2",
   "conceptId": "lc1-u03-c01",
   "type": "mc",
   "stem": "실행은 끝났지만 부모 프로세스가 종료 상태를 거두지 않아 프로세스 목록에 남아 있는 프로세스는?",
   "choices": [
    "좀비 프로세스",
    "고아 프로세스",
    "데몬 프로세스",
    "포그라운드 프로세스"
   ],
   "answer": 0,
   "explanation": "끝난 자식의 종료 상태를 부모가 거두지 않으면 좀비로 남는다. 고아 프로세스는 부모가 먼저 끝난 프로세스로, 자신은 아직 실행 중이다. 데몬은 백그라운드에서 서비스를 제공하는 프로세스다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u03-c01-q3",
   "conceptId": "lc1-u03-c01",
   "type": "mc",
   "stem": "포그라운드에서 실행 중인 작업을 멈춘 뒤 백그라운드에서 계속 실행되게 하는 순서로 알맞은 것은?",
   "choices": [
    "Ctrl+c를 누른 뒤 `bg` 실행",
    "Ctrl+z를 누른 뒤 `fg` 실행",
    "Ctrl+z를 누른 뒤 `bg` 실행",
    "Ctrl+d를 누른 뒤 `jobs` 실행"
   ],
   "answer": 2,
   "explanation": "Ctrl+z로 일시 정지한 작업을 `bg`가 백그라운드에서 이어서 실행한다. Ctrl+c는 작업을 끝내 버리므로 이어서 실행할 수 없고, `fg`는 포그라운드로 다시 가져온다. `jobs`는 목록만 보여 준다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u03-c01-q4",
   "conceptId": "lc1-u03-c01",
   "type": "mc",
   "stem": "시그널 번호와 이름이 바르게 짝지어지지 않은 것은?",
   "choices": [
    "2 - SIGQUIT",
    "1 - SIGHUP",
    "9 - SIGKILL",
    "15 - SIGTERM"
   ],
   "answer": 0,
   "explanation": "2번은 Ctrl+c를 눌렀을 때 가는 SIGINT이고, SIGQUIT는 3번이다. 1번 SIGHUP, 9번 SIGKILL, 15번 SIGTERM은 바른 짝이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u03-c01-q5",
   "conceptId": "lc1-u03-c01",
   "type": "mc",
   "stem": "데몬의 실행 방식 가운데 standalone 방식에 대한 설명으로 알맞은 것은?",
   "choices": [
    "요청이 올 때만 슈퍼 데몬이 서비스를 띄운다",
    "xinetd의 설정 파일로 서비스를 관리한다",
    "가끔 쓰는 서비스의 메모리 사용을 줄이려고 쓴다",
    "늘 메모리에 떠 있으면서 직접 요청을 받으므로 요청이 잦은 서비스에 알맞다"
   ],
   "answer": 3,
   "explanation": "standalone 데몬은 스스로 계속 실행되면서 요청을 받기 때문에 응답이 빠르고, 웹 서버처럼 요청이 잦은 서비스에 쓴다. 슈퍼 데몬이 대신 기다리다가 서비스를 띄우고 메모리를 아끼는 것은 inetd(xinetd) 방식이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u03-c01-q6",
   "conceptId": "lc1-u03-c01",
   "type": "short",
   "stem": "사용자가 로그아웃해도 작업이 계속 실행되도록 하려고 한다. 빈칸에 들어갈 명령을 쓰시오.",
   "code": "$ ________ ./backup.sh &",
   "answers": [
    [
     "nohup",
     "/usr/bin/nohup"
    ]
   ],
   "explanation": "nohup은 SIGHUP을 무시하게 해서 터미널 연결이 끊겨도 작업이 계속되게 한다. 터미널에서 실행하면 출력은 `nohup.out` 파일에 쌓인다. 백그라운드 실행은 nohup이 해 주지 않으므로 `&`를 함께 쓴다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u03-c02-q1",
   "conceptId": "lc1-u03-c02",
   "type": "mc",
   "stem": "`ps aux` 결과의 STAT 항목에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "R: 실행 중이거나 실행을 기다린다",
    "T: 터미널 없이 실행되는 데몬이다",
    "D: 주로 입출력을 기다리는, 깨울 수 없는 잠든 상태다",
    "Z: 실행은 끝났지만 부모가 거두지 않은 좀비 상태다"
   ],
   "answer": 1,
   "explanation": "T는 Ctrl+z 같은 작업 제어 시그널로 정지된 상태다. 터미널이 없다는 것은 STAT가 아니라 TTY 항목의 `?`로 나타난다. R, D, Z의 설명은 모두 맞다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u03-c02-q2",
   "conceptId": "lc1-u03-c02",
   "type": "mc",
   "stem": "현재 셸의 nice 값이 0일 때, 일반 사용자가 `nice -10 ./job.sh &`로 작업을 실행했다. 이 작업의 NI 값과 우선순위로 알맞은 것은?",
   "choices": [
    "NI는 -10이 되고 우선순위가 높아진다",
    "NI는 10이 되고 우선순위가 낮아진다",
    "NI는 10이 되고 우선순위가 높아진다",
    "권한 오류가 나서 NI는 0으로 남는다"
   ],
   "answer": 1,
   "explanation": "`nice -10`의 `-`는 옵션 표시이므로 NI를 10 늘린다는 뜻이다. NI가 클수록 우선순위는 낮아진다. NI를 10 줄이려면 `nice --10` 또는 `nice -n -10`으로 쓰며, 일반 사용자에게는 보통 허용되지 않는다.",
   "difficulty": 3
  },
  {
   "id": "lc1-u03-c02-q3",
   "conceptId": "lc1-u03-c02",
   "type": "mc",
   "stem": "top을 실행한 상태에서 프로세스를 메모리 사용률이 큰 순서로 정렬하는 키는?",
   "choices": [
    "P",
    "k",
    "r",
    "M"
   ],
   "answer": 3,
   "explanation": "대문자 M은 메모리 사용률순, P는 CPU 사용률순으로 정렬한다. k는 프로세스에 시그널을 보내고, r은 nice 값을 바꾸는 키다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u03-c02-q4",
   "conceptId": "lc1-u03-c02",
   "type": "mc",
   "stem": "이미 실행 중인 PID 1234 프로세스의 NI 값을 5로 바꾸는 명령은?",
   "choices": [
    "`renice 5 1234`",
    "`nice -n 5 1234`",
    "`kill -5 1234`",
    "`pgrep -n 5 1234`"
   ],
   "answer": 0,
   "explanation": "`renice`는 실행 중인 프로세스의 NI를 바꾼다. `nice`는 명령을 새로 실행할 때 쓰므로 PID를 대상으로 하지 않는다. `kill -5`는 5번 시그널을 보내는 명령이고, `pgrep`은 조건에 맞는 PID를 찾아 출력한다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u03-c02-q5",
   "conceptId": "lc1-u03-c02",
   "type": "mc",
   "stem": "프로세스에 시그널을 보내는 명령에 대한 설명으로 옳은 것은?",
   "choices": [
    "`kill 1234`는 PID 1234에 KILL(9) 시그널을 보낸다",
    "`kill -l`은 로그인한 사용자의 모든 프로세스를 끝낸다",
    "`killall httpd`는 이름이 httpd인 프로세스 모두에 TERM 시그널을 보낸다",
    "`pgrep -u kim`은 kim의 프로세스를 모두 강제 종료한다"
   ],
   "answer": 2,
   "explanation": "killall은 프로세스 이름으로 시그널을 보내고, 시그널을 지정하지 않으면 TERM(15)을 보낸다. kill도 기본값은 9가 아니라 15다. `kill -l`은 시그널 목록을 보여 주고, pgrep은 PID를 출력할 뿐 시그널을 보내지 않는다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u03-c02-q6",
   "conceptId": "lc1-u03-c02",
   "type": "short",
   "stem": "nice 값(NI)이 가질 수 있는 범위에서 우선순위가 가장 높은 값과 가장 낮은 값을 차례로 쓰시오.",
   "labels": [
    "가장 높은 우선순위",
    "가장 낮은 우선순위"
   ],
   "answers": [
    [
     "-20"
    ],
    [
     "19",
     "+19"
    ]
   ],
   "explanation": "NI의 범위는 -20부터 19까지다. 값이 작을수록 CPU를 먼저 받으므로 -20이 가장 높은 우선순위, 19가 가장 낮은 우선순위다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u03-c03-q1",
   "conceptId": "lc1-u03-c03",
   "type": "mc",
   "stem": "crontab에 다음과 같이 등록했을 때 실행되는 시각으로 알맞은 것은?",
   "code": "30 2 * * 1-5 /root/backup.sh",
   "choices": [
    "매월 1일부터 5일까지 오전 2시 30분",
    "1월부터 5월까지 매일 오전 2시 30분",
    "매주 월요일부터 금요일까지 오후 2시 30분",
    "매주 월요일부터 금요일까지 오전 2시 30분"
   ],
   "answer": 3,
   "explanation": "필드 순서는 분, 시, 일, 월, 요일이다. 30분, 2시이고 다섯째 필드 1-5는 월요일부터 금요일까지다. 시는 24시간제이므로 오후 2시라면 14로 적는다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u03-c03-q2",
   "conceptId": "lc1-u03-c03",
   "type": "mc",
   "stem": "매월 1일과 15일 오전 5시 정각에 작업을 실행하도록 하는 crontab 항목은?",
   "choices": [
    "`5 0 1,15 * * /root/job.sh`",
    "`0 5 1,15 * * /root/job.sh`",
    "`0 5 1-15 * * /root/job.sh`",
    "`0 5 * 1,15 * /root/job.sh`"
   ],
   "answer": 1,
   "explanation": "분 0, 시 5, 일 1,15, 월과 요일은 `*`로 적는다. `5 0`으로 시작하면 0시 5분에 실행된다. `1-15`는 1일부터 15일까지 매일이고, 넷째 필드는 월이므로 15를 쓸 수 없다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u03-c03-q3",
   "conceptId": "lc1-u03-c03",
   "type": "mc",
   "stem": "/etc/cron.allow 파일에는 kim만, /etc/cron.deny 파일에는 kim과 lee가 적혀 있다. crontab 명령을 쓸 수 있는 일반 사용자는?",
   "choices": [
    "lee만 쓸 수 있다",
    "kim과 lee를 뺀 모든 사용자가 쓸 수 있다",
    "kim만 쓸 수 있다",
    "아무도 쓸 수 없다"
   ],
   "answer": 2,
   "explanation": "cron.allow가 있으면 그 파일에 적힌 사용자만 허용하고 cron.deny는 보지 않는다. 그래서 deny에도 적혀 있는 kim은 쓸 수 있고, allow에 없는 나머지 일반 사용자는 모두 쓸 수 없다.",
   "difficulty": 3
  },
  {
   "id": "lc1-u03-c03-q4",
   "conceptId": "lc1-u03-c03",
   "type": "mc",
   "stem": "`/etc/crontab` 파일에 대한 설명으로 알맞은 것은?",
   "choices": [
    "시간 필드 다섯 개 다음에 명령을 실행할 사용자 이름을 적는다",
    "첫 번째 필드에 사용자 이름을 적고 그 뒤에 시간 필드를 적는다",
    "시간 필드는 시, 분, 일, 월, 요일 순서로 적는다",
    "at 명령으로 예약한 일회성 작업이 저장된다"
   ],
   "answer": 0,
   "explanation": "시스템용 crontab인 /etc/crontab과 /etc/cron.d의 파일은 분, 시, 일, 월, 요일 다음에 사용자 이름, 그다음에 명령을 적는다. 사용자가 `crontab -e`로 만드는 개인 crontab에는 사용자 이름 필드가 없다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u03-c03-q5",
   "conceptId": "lc1-u03-c03",
   "type": "mc",
   "stem": "at으로 예약한 작업의 목록을 확인한 뒤 작업 번호 3번을 취소하려고 한다. 차례로 쓸 명령으로 알맞은 것은?",
   "choices": [
    "`atrm`, `atq 3`",
    "`at -d`, `at -l 3`",
    "`atq`, `atrm 3`",
    "`batch`, `at -f 3`"
   ],
   "answer": 2,
   "explanation": "`atq`(또는 `at -l`)는 대기 중인 작업과 번호를 보여 주고, `atrm`(또는 `at -d`)은 지정한 번호의 작업을 지운다. `batch`는 시스템 부하가 낮아지면 실행하도록 예약하고, `at -f`는 명령이 적힌 파일을 지정한다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u03-c03-q6",
   "conceptId": "lc1-u03-c03",
   "type": "short",
   "stem": "현재 사용자의 crontab에 등록된 내용을 화면에 출력하려고 한다. 빈칸에 들어갈 옵션을 쓰시오.",
   "code": "$ crontab ____",
   "answers": [
    [
     "-l",
     "l"
    ]
   ],
   "explanation": "`crontab -l`은 등록된 내용을 보여 준다. `-e`는 편집, `-r`은 전체 삭제, `-u`는 대상 사용자를 지정하는 옵션이다. `-r`은 확인 없이 모두 지우므로 조심한다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u04-c01-q1",
   "conceptId": "lc1-u04-c01",
   "type": "mc",
   "stem": "편집기와 만든 사람의 연결이 옳지 않은 것은?",
   "choices": [
    "nano - 빌 조이(Bill Joy)",
    "vim - 브람 무레나르(Bram Moolenaar)",
    "GNU Emacs - 리처드 스톨만(Richard Stallman)",
    "joe - 조지프 앨런(Joseph Allen)"
   ],
   "answer": 0,
   "explanation": "nano는 크리스 알레그레타가 pico를 본떠 만들었다. 빌 조이는 vi를 만든 사람이다. vim, GNU Emacs, joe의 연결은 모두 맞다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u04-c01-q2",
   "conceptId": "lc1-u04-c01",
   "type": "mc",
   "stem": "다음 설명에 해당하는 편집기는?",
   "code": "- GNU 프로젝트의 편집기로 리처드 스톨만이 만들었다\n- LISP로 기능을 확장할 수 있다\n- 텍스트 편집 외에 파일 관리, 메일 등도 할 수 있다",
   "choices": [
    "vim",
    "pico",
    "gedit",
    "emacs"
   ],
   "answer": 3,
   "explanation": "emacs는 대부분의 기능이 LISP로 만들어져 있고 사용자가 LISP 코드로 확장할 수 있다. vim은 vi를 개선한 편집기이고, pico는 메일 프로그램 Pine에서 나온 단순한 편집기, gedit은 GNOME의 그래픽 편집기다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u04-c01-q3",
   "conceptId": "lc1-u04-c01",
   "type": "mc",
   "stem": "X 윈도가 실행되지 않은 텍스트 콘솔에서는 쓸 수 없는 편집기는?",
   "choices": [
    "nano",
    "kate",
    "joe",
    "vi"
   ],
   "answer": 1,
   "explanation": "kate는 KDE의 그래픽 편집기라 X 윈도 같은 그래픽 환경이 필요하다. nano, joe, vi는 모두 텍스트 콘솔에서 쓸 수 있다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u04-c01-q4",
   "conceptId": "lc1-u04-c01",
   "type": "mc",
   "stem": "emacs에서 편집한 내용을 저장한 뒤 프로그램을 끝내는 키 순서로 알맞은 것은?",
   "choices": [
    "Ctrl+x Ctrl+c, 이어서 Ctrl+x Ctrl+f",
    "Ctrl+x Ctrl+s, 이어서 Ctrl+x Ctrl+c",
    "Ctrl+o, 이어서 Ctrl+x",
    "Ctrl+x Ctrl+w, 이어서 Ctrl+g"
   ],
   "answer": 1,
   "explanation": "emacs의 저장은 Ctrl+x Ctrl+s, 끝내기는 Ctrl+x Ctrl+c다. Ctrl+x Ctrl+f는 파일 열기, Ctrl+x Ctrl+w는 다른 이름으로 저장, Ctrl+g는 명령 취소다. Ctrl+o로 저장하고 Ctrl+x로 끝내는 것은 nano의 방법이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u04-c01-q5",
   "conceptId": "lc1-u04-c01",
   "type": "mc",
   "stem": "nano 편집기에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "pico를 본떠 만든 자유 소프트웨어다",
    "Ctrl+x로 끝내며, 고친 내용이 있으면 저장할지 묻는다",
    "화면 아래에 주요 단축키가 표시된다",
    "명령 모드와 입력 모드를 오가며 편집한다"
   ],
   "answer": 3,
   "explanation": "nano는 모드 구분이 없어서 실행하자마자 글자를 입력할 수 있다. 명령 모드와 입력 모드를 오가는 것은 vi 계열의 특징이다. 나머지는 nano의 특징이 맞다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u04-c01-q6",
   "conceptId": "lc1-u04-c01",
   "type": "short",
   "stem": "워싱턴 대학교에서 메일 프로그램 Pine의 글쓰기 도구로 만들었으며, nano의 본보기가 된 편집기의 이름을 쓰시오.",
   "answers": [
    [
     "pico",
     "피코",
     "Pico editor"
    ]
   ],
   "explanation": "pico는 Pine composer에서 온 이름이다. 자유 소프트웨어 라이선스가 아니어서, 이를 대신하려고 비슷한 사용법의 nano가 만들어졌다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u04-c02-q1",
   "conceptId": "lc1-u04-c02",
   "type": "mc",
   "stem": "vi의 명령 모드에서 커서가 있는 줄의 바로 아래에 새 줄을 만들고 입력 모드로 바꾸는 키는?",
   "choices": [
    "o",
    "O",
    "A",
    "i"
   ],
   "answer": 0,
   "explanation": "소문자 o는 현재 줄의 아래에, 대문자 O는 위에 새 줄을 만들고 입력 모드로 바꾼다. A는 현재 줄의 끝에서, i는 커서 앞에서 입력을 시작하며 새 줄을 만들지 않는다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u04-c02-q2",
   "conceptId": "lc1-u04-c02",
   "type": "mc",
   "stem": "다음 네 줄이 있는 파일을 vi로 열어 커서가 첫 줄에 있다. 명령 모드에서 `2dd`, `p`를 차례로 눌렀을 때 줄의 순서는?",
   "code": "A\nB\nC\nD",
   "choices": [
    "A, B, C, D",
    "C, D, A, B",
    "C, A, B, D",
    "C, D"
   ],
   "answer": 2,
   "explanation": "`2dd`로 A, B 두 줄이 지워지고 커서는 C로 간다. `p`는 지운 두 줄을 현재 줄 C의 아래에 붙이므로 C, A, B, D가 된다. C의 위에 붙여 원래대로 만들려면 대문자 `P`를 쓴다.",
   "difficulty": 3
  },
  {
   "id": "lc1-u04-c02-q3",
   "conceptId": "lc1-u04-c02",
   "type": "mc",
   "stem": "vi에서 커서를 파일의 마지막 줄로 옮기는 키는?",
   "choices": [
    "gg",
    "L",
    "$",
    "G"
   ],
   "answer": 3,
   "explanation": "G는 마지막 줄, gg는 첫 줄로 이동한다. L은 파일이 아니라 현재 화면의 맨 아래 줄로, $는 현재 줄의 끝으로 이동한다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u04-c02-q4",
   "conceptId": "lc1-u04-c02",
   "type": "mc",
   "stem": "vi의 명령 모드에서 쓰는 키에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "`D`는 커서부터 줄 끝까지 지운다",
    "`r`은 Esc를 누를 때까지 여러 글자를 계속 덮어쓴다",
    "`J`는 아래 줄을 현재 줄의 끝에 이어 붙인다",
    "`3yy`는 현재 줄부터 세 줄을 복사한다"
   ],
   "answer": 1,
   "explanation": "소문자 r은 글자 하나만 바꾸고 명령 모드에 남는다. Esc를 누를 때까지 계속 덮어쓰는 것은 대문자 R이다. D, J, 3yy의 설명은 모두 맞다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u04-c02-q5",
   "conceptId": "lc1-u04-c02",
   "type": "mc",
   "stem": "vi로 편집하다가 시스템이 비정상적으로 꺼졌다. 남아 있는 스왑 파일을 이용해 report.txt를 복구하는 명령은?",
   "choices": [
    "`vi -R report.txt`",
    "`vi + report.txt`",
    "`vi -r report.txt`",
    "`view report.txt`"
   ],
   "answer": 2,
   "explanation": "소문자 `-r`은 스왑 파일(.report.txt.swp)로 편집 내용을 복구(recover)한다. 대문자 `-R`은 읽기 전용(read only)이며 view와 같다. `+`는 마지막 줄에서 여는 옵션이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u04-c02-q6",
   "conceptId": "lc1-u04-c02",
   "type": "short",
   "stem": "vi의 명령 모드에서 `dd`를 이용해 현재 줄부터 다섯 줄을 한 번에 지우려고 한다. 눌러야 할 키를 차례로 쓰시오.",
   "answers": [
    [
     "5dd",
     "d5d"
    ]
   ],
   "explanation": "`dd`는 한 줄을 지우고, 앞에 숫자를 붙이면 그 수만큼 되풀이한다. 지운 내용은 `p`로 다시 붙일 수 있다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u04-c03-q1",
   "conceptId": "lc1-u04-c03",
   "type": "mc",
   "stem": "vi에서 파일 전체의 모든 `http`를 `https`로 바꾸는 명령은?",
   "choices": [
    "`:%s/http/https/g`",
    "`:s/http/https/g`",
    "`:%s/http/https/`",
    "`:$s/http/https/g`"
   ],
   "answer": 0,
   "explanation": "`%`는 파일 전체 줄, `g`는 한 줄 안의 모든 문자열을 뜻한다. `%`가 없으면 현재 줄만, `g`가 없으면 줄마다 첫 번째만 바뀐다. 범위 자리의 `$`는 마지막 줄만 뜻한다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u04-c03-q2",
   "conceptId": "lc1-u04-c03",
   "type": "mc",
   "stem": "다음 두 줄이 있는 파일에서 `:%s/a/X/`를 실행한 결과는? (보기에서는 두 줄을 / 로 구분해 적었다)",
   "code": "a b a\na c",
   "choices": [
    "X b X / X c",
    "X b a / a c",
    "X b a / X c",
    "a b X / X c"
   ],
   "answer": 2,
   "explanation": "`%`가 있으므로 두 줄 모두 대상이지만 `g`가 없으므로 줄마다 첫 번째 a만 바뀐다. 그래서 첫 줄은 X b a, 둘째 줄은 X c가 된다. `g`를 붙이면 첫 줄이 X b X가 된다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u04-c03-q3",
   "conceptId": "lc1-u04-c03",
   "type": "mc",
   "stem": "vi에서 편집한 내용을 저장하지 않고 강제로 끝내는 명령은?",
   "choices": [
    "`:q!`",
    "`:wq`",
    "`:x`",
    "`:e!`"
   ],
   "answer": 0,
   "explanation": "`:q!`는 바뀐 내용을 버리고 끝낸다. `:wq`와 `:x`는 저장하고 끝낸다. `:e!`는 마지막으로 저장한 상태로 파일을 다시 열 뿐 vi를 끝내지 않는다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u04-c03-q4",
   "conceptId": "lc1-u04-c03",
   "type": "mc",
   "stem": "vi의 `:set` 설정에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "`:set nu`는 줄 번호를 표시한다",
    "`:set ts=4`는 탭 문자를 4칸 너비로 표시한다",
    "`:set list`는 탭과 줄 끝 같은 보이지 않는 문자를 표시한다",
    "`:set ai`는 검색할 때 대소문자를 구별하지 않게 한다"
   ],
   "answer": 3,
   "explanation": "ai는 autoindent의 줄임말로 새 줄을 앞줄과 같은 들여쓰기로 시작하게 한다. 검색할 때 대소문자를 구별하지 않게 하는 설정은 `:set ic`(ignorecase)다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u04-c03-q5",
   "conceptId": "lc1-u04-c03",
   "type": "mc",
   "stem": "vi에서 현재 줄부터 파일의 마지막 줄까지 모두 지우는 명령은?",
   "choices": [
    "`:1,.d`",
    "`:.,$d`",
    "`:%d`",
    "`:$d`"
   ],
   "answer": 1,
   "explanation": "범위에서 `.`은 현재 줄, `$`는 마지막 줄이다. `:1,.d`는 첫 줄부터 현재 줄까지, `:%d`는 파일 전체, `:$d`는 마지막 한 줄만 지운다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u04-c03-q6",
   "conceptId": "lc1-u04-c03",
   "type": "short",
   "stem": "vi에서 모든 줄의 맨 앞에 `#`을 붙이려고 한다. 빈칸에 들어갈 기호 하나를 쓰시오.",
   "code": ":%s/____/#/",
   "answers": [
    [
     "^"
    ]
   ],
   "explanation": "`^`는 줄의 시작을 뜻하므로 그 자리에 #이 들어가 모든 줄이 #으로 시작한다. 여러 줄을 한꺼번에 주석으로 만들 때 쓴다. 줄의 끝에 붙이려면 `$`를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u05-c01-q1",
   "conceptId": "lc1-u05-c01",
   "type": "mc",
   "stem": "`/usr/bin/passwd` 파일이 어느 패키지에 속하는지 알아보는 명령은?",
   "choices": [
    "`rpm -ql /usr/bin/passwd`",
    "`rpm -qf /usr/bin/passwd`",
    "`rpm -qi /usr/bin/passwd`",
    "`rpm -e /usr/bin/passwd`"
   ],
   "answer": 1,
   "explanation": "`-qf`는 설치된 파일의 경로를 주면 그 파일이 속한 패키지를 알려 준다. `-ql`은 패키지의 파일 목록, `-qi`는 패키지의 상세 정보를 보는 옵션이며 둘 다 패키지 이름을 적는다. `-e`는 패키지를 삭제한다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u05-c01-q2",
   "conceptId": "lc1-u05-c01",
   "type": "mc",
   "stem": "패키지의 이전 버전이 설치되어 있을 때만 업그레이드하고, 설치되어 있지 않으면 아무것도 하지 않는 rpm 옵션은?",
   "choices": [
    "`-U`",
    "`-i`",
    "`-V`",
    "`-F`"
   ],
   "answer": 3,
   "explanation": "`-F`(freshen)는 이전 버전이 설치된 패키지만 업그레이드한다. `-U`는 설치되어 있지 않으면 새로 설치한다. `-i`는 설치, `-V`는 설치된 파일의 변경 여부를 검증하는 옵션이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u05-c01-q3",
   "conceptId": "lc1-u05-c01",
   "type": "mc",
   "stem": "패키지 파일 `bc-1.07.1-14.el9.x86_64.rpm`에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "1.07.1은 릴리스 번호다",
    "bc는 패키지 이름이다",
    "14.el9는 릴리스다",
    "x86_64는 아키텍처다"
   ],
   "answer": 0,
   "explanation": "형식은 이름-버전-릴리스.아키텍처.rpm이므로 1.07.1은 버전이고 14.el9가 릴리스다. x86_64는 이 패키지가 64비트 x86 CPU용이라는 뜻이다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u05-c01-q4",
   "conceptId": "lc1-u05-c01",
   "type": "mc",
   "stem": "`rpm -V crontabs`의 결과가 다음과 같을 때 알맞은 해석은?",
   "code": "S.5....T.  c /etc/crontab",
   "choices": [
    "설정 파일의 소유자와 그룹이 설치 때와 달라졌다",
    "설정 파일의 권한만 설치 때와 달라졌다",
    "설정 파일의 크기와 내용, 수정 시각이 설치 때와 달라졌다",
    "설정 파일이 설치 때와 같아서 문제가 없다"
   ],
   "answer": 2,
   "explanation": "S는 크기, 5는 내용의 해시, T는 수정 시각이 달라졌다는 뜻이고 c는 설정 파일이라는 표시다. 소유자가 바뀌면 U, 그룹은 G, 권한은 M이 나온다. 달라진 것이 없으면 아무것도 출력되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u05-c01-q5",
   "conceptId": "lc1-u05-c01",
   "type": "mc",
   "stem": "아직 설치하지 않은 `tree-1.8.0-10.el9.x86_64.rpm` 파일에 어떤 파일들이 들어 있는지 보는 명령은?",
   "choices": [
    "`rpm -ql tree`",
    "`rpm -qa tree-1.8.0-10.el9.x86_64.rpm`",
    "`rpm -qR tree`",
    "`rpm -qpl tree-1.8.0-10.el9.x86_64.rpm`"
   ],
   "answer": 3,
   "explanation": "`-p`는 설치된 패키지가 아니라 rpm 파일을 직접 조사하라는 옵션이고 `-l`은 파일 목록이다. `rpm -ql tree`와 `rpm -qR tree`는 이미 설치된 패키지를 조사하므로 설치 전에는 쓸 수 없다. `-qa`는 설치된 패키지 전체에서 찾는다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u05-c01-q6",
   "conceptId": "lc1-u05-c01",
   "type": "short",
   "stem": "rpm으로 패키지를 지울 때 의존성 검사를 하지 않게 하는 옵션을 쓰시오.",
   "code": "rpm -e ________ 패키지이름",
   "answers": [
    [
     "--nodeps",
     "nodeps"
    ]
   ],
   "explanation": "`rpm -e --nodeps 패키지이름`은 다른 패키지가 필요로 하더라도 지운다. 그 패키지에 의존하던 프로그램이 동작하지 않을 수 있으므로 조심해서 쓴다. `--force`는 설치할 때 덮어쓰기 등을 허용하는 옵션이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u05-c02-q1",
   "conceptId": "lc1-u05-c02",
   "type": "mc",
   "stem": "rpm과 비교한 dnf의 특징으로 알맞은 것은?",
   "choices": [
    "의존성이 부족하면 알려 주기만 하고 설치를 멈춘다",
    "의존성 있는 패키지를 저장소에서 찾아 함께 설치한다",
    "인터넷에 연결된 저장소를 쓰지 않는다",
    "deb 형식의 패키지를 설치할 때 쓴다"
   ],
   "answer": 1,
   "explanation": "dnf는 저장소의 정보를 이용해 필요한 패키지를 찾아 함께 설치한다. 의존성이 부족할 때 알려 주고 멈추는 것은 rpm이다. deb 형식은 데비안 계열의 dpkg와 apt가 다룬다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u05-c02-q2",
   "conceptId": "lc1-u05-c02",
   "type": "mc",
   "stem": "Rocky Linux 9에서 dnf가 사용할 저장소의 주소를 적은 파일을 두는 디렉터리는?",
   "choices": [
    "`/etc/apt/sources.list.d`",
    "`/var/cache/dnf`",
    "`/etc/yum.repos.d`",
    "`/var/lib/rpm`"
   ],
   "answer": 2,
   "explanation": "dnf도 yum과 같은 `/etc/yum.repos.d`의 `.repo` 파일에서 저장소 주소를 읽는다. `/etc/apt/sources.list.d`는 데비안 계열의 apt가 쓰고, `/var/cache/dnf`는 내려받은 정보를 두는 곳, `/var/lib/rpm`은 설치된 패키지의 데이터베이스가 있는 곳이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u05-c02-q3",
   "conceptId": "lc1-u05-c02",
   "type": "mc",
   "stem": "`/usr/sbin/httpd` 파일이 어떤 패키지에 들어 있는지 저장소에서 찾는 명령은?",
   "choices": [
    "`dnf provides /usr/sbin/httpd`",
    "`dnf info /usr/sbin/httpd`",
    "`dnf check-update /usr/sbin/httpd`",
    "`dnf history /usr/sbin/httpd`"
   ],
   "answer": 0,
   "explanation": "`provides`는 파일 경로로 그 파일을 제공하는 패키지를 찾으며, 설치하지 않은 패키지도 찾을 수 있다. `info`는 패키지의 상세 정보, `check-update`는 업그레이드할 수 있는 목록, `history`는 작업 기록을 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u05-c02-q4",
   "conceptId": "lc1-u05-c02",
   "type": "mc",
   "stem": "dnf의 하위 명령에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "`remove`는 패키지를 삭제한다",
    "`history`는 dnf로 한 작업의 기록을 보여 준다",
    "`check-update`는 설치된 모든 패키지를 최신 버전으로 업그레이드한다",
    "`clean all`은 내려받아 둔 캐시를 비운다"
   ],
   "answer": 2,
   "explanation": "`check-update`는 업그레이드할 수 있는 패키지의 목록만 보여 주고 실제로 바꾸지 않는다. 업그레이드는 `update` 또는 `upgrade`가 한다. 나머지 설명은 모두 맞다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u05-c02-q5",
   "conceptId": "lc1-u05-c02",
   "type": "mc",
   "stem": "저장소 설정 파일의 일부가 다음과 같을 때 알맞은 설명은?",
   "code": "[local]\nname=Local Repository\nbaseurl=file:///mnt/repo\nenabled=0\ngpgcheck=1",
   "choices": [
    "이 저장소는 사용하지 않도록 설정되어 있다",
    "이 저장소의 패키지는 서명을 확인하지 않는다",
    "`name`에 적힌 값이 저장소의 주소로 쓰인다",
    "저장소 ID는 Local Repository다"
   ],
   "answer": 0,
   "explanation": "`enabled=0`은 저장소를 쓰지 않는다는 뜻이다. `gpgcheck=1`은 서명을 확인한다는 뜻이고, 주소는 `baseurl`에 적는다. 저장소 ID는 대괄호 안의 local이며 name은 사람이 읽는 설명이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u05-c02-q6",
   "conceptId": "lc1-u05-c02",
   "type": "short",
   "stem": "dnf로 패키지를 설치할 때 확인 질문에 모두 yes로 답하게 하는 옵션을 쓰시오.",
   "code": "dnf ____ install httpd",
   "answers": [
    [
     "-y",
     "y",
     "--assumeyes"
    ]
   ],
   "explanation": "`-y`를 붙이면 설치할지 묻지 않고 진행한다. 스크립트에서 자동으로 설치할 때 주로 쓴다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u05-c03-q1",
   "conceptId": "lc1-u05-c03",
   "type": "mc",
   "stem": "dpkg로 nginx-common 패키지를 지우면서 설정 파일까지 모두 삭제하는 명령은?",
   "choices": [
    "`dpkg -r nginx-common`",
    "`dpkg -L nginx-common`",
    "`dpkg -s nginx-common`",
    "`dpkg -P nginx-common`"
   ],
   "answer": 3,
   "explanation": "`-P`(purge)는 설정 파일까지 지운다. `-r`(remove)은 패키지를 지우지만 설정 파일은 남긴다. `-L`은 패키지가 설치한 파일의 목록, `-s`는 패키지의 상태를 보여 준다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u05-c03-q2",
   "conceptId": "lc1-u05-c03",
   "type": "mc",
   "stem": "`apt-get update` 명령이 하는 일로 알맞은 것은?",
   "choices": [
    "설치된 패키지를 모두 최신 버전으로 업그레이드한다",
    "저장소의 패키지 목록 정보를 새로 받는다",
    "더 이상 필요 없는 패키지를 삭제한다",
    "내려받은 deb 파일을 지운다"
   ],
   "answer": 1,
   "explanation": "`update`는 `/etc/apt/sources.list`에 적힌 저장소에서 패키지 목록 정보를 새로 받을 뿐 설치된 패키지는 바꾸지 않는다. 업그레이드는 `upgrade`, 필요 없는 패키지 삭제는 `autoremove`, deb 파일 지우기는 `clean`이 한다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u05-c03-q3",
   "conceptId": "lc1-u05-c03",
   "type": "mc",
   "stem": "`/usr/bin/tree` 파일이 어느 패키지에 속하는지 dpkg로 확인하는 명령은?",
   "choices": [
    "`dpkg -s /usr/bin/tree`",
    "`dpkg -S /usr/bin/tree`",
    "`dpkg -l /usr/bin/tree`",
    "`dpkg -c /usr/bin/tree`"
   ],
   "answer": 1,
   "explanation": "대문자 `-S`(search)는 파일이 속한 패키지를 찾으며 rpm의 `-qf`에 해당한다. 소문자 `-s`는 패키지의 상태, `-l`은 패키지 목록, `-c`는 deb 파일 안의 내용을 보는 옵션이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u05-c03-q4",
   "conceptId": "lc1-u05-c03",
   "type": "mc",
   "stem": "레드햇 계열과 데비안 계열에서 같은 일을 하는 명령을 짝지은 것으로 옳지 않은 것은?",
   "choices": [
    "`rpm -ivh` - `dpkg -i`",
    "`rpm -qf` - `dpkg -S`",
    "`dnf install` - `apt install`",
    "`rpm -ql` - `dpkg -l`"
   ],
   "answer": 3,
   "explanation": "`rpm -ql`은 패키지가 설치한 파일 목록을 보여 주므로 대문자 `dpkg -L`과 짝이다. 소문자 `dpkg -l`은 설치된 패키지 목록이며 `rpm -qa`와 짝이다. 나머지는 모두 바른 짝이다.",
   "difficulty": 3
  },
  {
   "id": "lc1-u05-c03-q5",
   "conceptId": "lc1-u05-c03",
   "type": "mc",
   "stem": "Ubuntu에서 app.rpm 파일을 deb 형식의 패키지로 바꾸려고 할 때 쓰는 도구는?",
   "choices": [
    "alien",
    "aptitude",
    "dselect",
    "apt-cache"
   ],
   "answer": 0,
   "explanation": "alien은 rpm, deb, tgz 같은 패키지 형식을 서로 바꾼다. aptitude와 dselect는 패키지를 고르고 설치하는 메뉴 방식의 도구이고, apt-cache는 저장소의 패키지 정보를 찾는 명령이다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u05-c03-q6",
   "conceptId": "lc1-u05-c03",
   "type": "short",
   "stem": "Ubuntu 22.04에서 apt가 사용할 저장소의 주소를 적어 두는 기본 설정 파일의 절대 경로를 쓰시오.",
   "answers": [
    [
     "/etc/apt/sources.list"
    ]
   ],
   "explanation": "apt와 apt-get은 `/etc/apt/sources.list`에 적힌 저장소에서 패키지를 받는다. 저장소를 추가로 적은 파일은 `/etc/apt/sources.list.d/` 디렉터리에 둔다. 이 파일을 고친 뒤에는 `apt-get update`로 목록을 새로 받아야 한다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u05-c04-q1",
   "conceptId": "lc1-u05-c04",
   "type": "mc",
   "stem": "소스 코드로 프로그램을 설치할 때의 일반적인 순서로 알맞은 것은?",
   "choices": [
    "`make` → `./configure` → `make install`",
    "`./configure` → `make install` → `make clean`",
    "`./configure` → `make` → `make install`",
    "`make install` → `make` → `./configure`"
   ],
   "answer": 2,
   "explanation": "configure가 환경을 검사해 Makefile을 만들고, make가 그에 따라 컴파일하고, make install이 결과물을 설치 위치로 복사한다. `make clean`은 컴파일로 생긴 파일을 지우는 명령이라 설치 과정의 필수 단계가 아니다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u05-c04-q2",
   "conceptId": "lc1-u05-c04",
   "type": "mc",
   "stem": "backup.tar.xz를 현재 위치가 아닌 `/data` 디렉터리에 푸는 명령은?",
   "choices": [
    "`tar cJf backup.tar.xz -C /data`",
    "`tar xjf backup.tar.xz -C /data`",
    "`tar tJf backup.tar.xz -C /data`",
    "`tar xJf backup.tar.xz -C /data`"
   ],
   "answer": 3,
   "explanation": "x는 풀기, 대문자 J는 xz, `-C`는 작업할 디렉터리 지정이다. c는 새로 묶는 옵션이고 t는 목록만 보여 준다. 소문자 j는 bzip2용이라 xz 파일과 맞지 않는다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u05-c04-q3",
   "conceptId": "lc1-u05-c04",
   "type": "mc",
   "stem": "압축 도구와 확장자, tar 옵션의 연결이 옳지 않은 것은?",
   "choices": [
    "gzip - .gz - z",
    "xz - .xz - j",
    "bzip2 - .bz2 - j",
    "compress - .Z - Z"
   ],
   "answer": 1,
   "explanation": "xz에 해당하는 tar 옵션은 대문자 J다. 소문자 j는 bzip2의 옵션이다. gzip은 z, compress는 대문자 Z를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u05-c04-q4",
   "conceptId": "lc1-u05-c04",
   "type": "mc",
   "stem": "같은 파일을 압축할 때 일반적으로 압축률이 가장 높다고(크기가 가장 작아진다고) 보는 도구는?",
   "choices": [
    "compress",
    "gzip",
    "xz",
    "bzip2"
   ],
   "answer": 2,
   "explanation": "일반적인 압축률은 compress, gzip, bzip2, xz 순서로 높아진다. 대신 압축률이 높은 도구는 압축하는 데 시간이 대체로 더 걸린다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u05-c04-q5",
   "conceptId": "lc1-u05-c04",
   "type": "mc",
   "stem": "data.txt를 `gzip data.txt`로 압축한 직후의 상태에 대한 설명으로 옳은 것은?",
   "choices": [
    "data.txt는 없어지고 data.txt.gz만 남는다",
    "data.txt와 data.txt.gz가 함께 남는다",
    "data.txt는 그대로 있고 압축 결과는 화면에 출력된다",
    "data.txt는 없어지고 data.tgz만 남는다"
   ],
   "answer": 0,
   "explanation": "gzip은 기본으로 원본을 압축 파일로 바꾸므로 data.txt.gz만 남는다. 원본도 남기려면 `-k`를 붙인다. 결과를 표준 출력으로 보내는 것은 `-c`이고, .tgz는 tar로 묶은 뒤 gzip으로 압축한 파일의 확장자다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u05-c04-q6",
   "conceptId": "lc1-u05-c04",
   "type": "short",
   "stem": "a.tar 묶음을 풀지 않고 안에 든 파일의 목록만 보려고 한다. 빈칸에 들어갈 한 글자 옵션을 쓰시오.",
   "code": "tar ____vf a.tar",
   "answers": [
    [
     "t",
     "-t"
    ]
   ],
   "explanation": "t는 묶음의 내용 목록을 보여 준다. v를 함께 쓰면 권한, 소유자, 크기까지 나온다. c는 묶기, x는 풀기다.",
   "difficulty": 1
  }
 ]
}
);
