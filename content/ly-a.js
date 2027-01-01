window.BB_CONTENT.push(
{
 "file": "ly-a",
 "concepts": [
  {
   "id": "la1-u02-c01",
   "summary": "디스크를 연결하는 규격과 디스크의 구조, 리눅스에서 하드웨어 정보를 확인하는 명령과 /proc 파일을 다룬다. 설명에 맞는 인터페이스나 명령을 고르는 문제가 나온다.",
   "body": "## 디스크 인터페이스\n| 인터페이스 | 연결 방식과 쓰임 | 장치 이름 |\n|---|---|---|\n| IDE(PATA) | 병렬 케이블 하나에 두 대(마스터, 슬레이브)까지 연결. 옛 PC용 | 옛 커널은 `/dev/hda`, 지금은 `/dev/sda` |\n| SCSI | 한 버스에 여러 장치를 병렬로 연결. 옛 서버용 | `/dev/sda` |\n| SATA | IDE를 대신한 직렬 방식. PC용 | `/dev/sda` |\n| SAS | SCSI를 직렬로 바꾼 방식. 서버용 | `/dev/sda` |\n| NVMe | PCI Express로 연결하는 SSD용 규격 | `/dev/nvme0n1` |\n\n- SAS 컨트롤러에는 대개 SATA 디스크도 꽂아 쓸 수 있지만, **SATA 컨트롤러에 SAS 디스크는 쓸 수 없다.**\n- NVMe는 명령 대기열(queue)을 여러 개 두어 대기열이 하나뿐인 SATA(AHCI)보다 SSD의 속도를 잘 살린다.\n\n## HDD와 SSD\nHDD는 자성 원판인 **플래터**를 돌리며 **헤드**로 읽는다. 원판의 동심원이 **트랙**, 트랙을 나눈 조각이 **섹터**, 여러 플래터에서 같은 위치의 트랙을 모은 것이 **실린더**다.\n\n- 탐색 시간(seek time): 헤드가 원하는 트랙으로 움직이는 시간\n- 회전 지연(rotational latency): 원하는 섹터가 헤드 아래로 올 때까지의 시간. 평균은 **반 바퀴** 도는 시간이다.\n\n풀이 예: 7,200rpm이면 1초에 120바퀴, 한 바퀴에 약 8.33ms다. 평균 회전 지연은 그 절반인 약 4.17ms다.\n\nSSD는 플래시 메모리에 저장하고 움직이는 부품이 없어 무작위 접근이 빠르고 충격에 강하다. 대신 셀의 쓰기 횟수에 한도가 있다.\n\n## 하드웨어 확인 명령\n| 명령 | 보여 주는 것 |\n|---|---|\n| `lspci` | PCI 장치. `-v` 자세히, `-k` 사용 중인 커널 드라이버까지 |\n| `lsusb` | USB 장치. `-t` 나무 구조 |\n| `lscpu` | CPU 구조, 코어와 스레드 수 |\n| `lsblk` | 디스크와 파티션(블록 장치) |\n| `lshw` | 하드웨어 전체 목록. `-short` 요약 |\n| `dmidecode` | 펌웨어가 기록한 제조사, 일련번호, 메모리 슬롯 정보. `-t memory` 처럼 종류 지정 |\n| `dmesg` | 커널 메시지. 부팅할 때나 장치를 꽂을 때의 인식 기록 |\n| `hdparm` | 디스크 정보(`-i`, `-I`)와 읽기 속도 측정(`-t`) |\n\n| /proc 파일 | 내용 |\n|---|---|\n| `/proc/cpuinfo` | CPU 모델과 기능 |\n| `/proc/meminfo` | 메모리 사용 현황 |\n| `/proc/interrupts` | 인터럽트(IRQ) 사용 현황 |\n| `/proc/ioports` | 입출력 포트 주소 |\n| `/proc/dma` | 사용 중인 DMA 채널 |\n\n## 아키텍처 이름\n`uname -m` 이나 `arch` 로 확인한다. i386·i686은 32비트 인텔 계열, **x86_64(amd64)** 는 64비트 인텔·AMD 계열, **aarch64(arm64)** 는 64비트 ARM이다. 패키지 파일 이름에도 붙는다.\n\n## BIOS와 UEFI\n| 구분 | BIOS | UEFI |\n|---|---|---|\n| 부트 로더 위치 | 디스크 첫 섹터(MBR) | EFI 시스템 파티션의 파일 |\n| 부트 로더 서명 검사 | 없음 | 보안 부팅(Secure Boot) |\n\nUEFI로 부팅한 리눅스에는 `/sys/firmware/efi` 디렉터리가 있다.\n\n> 메모리를 얼마나 쓰는지는 /proc/meminfo, 어느 슬롯에 어떤 메모리가 꽂혔는지는 dmidecode.",
   "keyPoints": [
    "SAS는 SCSI를 직렬로 바꾼 서버용 규격이며, SAS 컨트롤러에는 SATA 디스크도 연결할 수 있지만 그 반대는 안 된다.",
    "NVMe는 PCI Express로 연결하는 SSD용 규격이고 장치 이름은 /dev/nvme0n1이다.",
    "평균 회전 지연은 반 바퀴 도는 시간으로, 7,200rpm이면 약 4.17ms다.",
    "lspci -k는 장치를 맡은 커널 드라이버, dmidecode는 제조사와 메모리 슬롯 정보, hdparm -t는 디스크 읽기 속도를 보여 준다.",
    "/proc/interrupts는 IRQ, /proc/ioports는 입출력 포트, /proc/dma는 DMA 채널의 사용 현황이다.",
    "x86_64는 64비트 인텔·AMD, aarch64는 64비트 ARM 아키텍처다."
   ],
   "sources": [
    {
     "title": "The Linux Kernel documentation - The /proc Filesystem",
     "url": "https://docs.kernel.org/filesystems/proc.html"
    },
    {
     "title": "Linux man-pages - hdparm(8)",
     "url": "https://man7.org/linux/man-pages/man8/hdparm.8.html"
    },
    {
     "title": "Wikipedia - Serial Attached SCSI",
     "url": "https://en.wikipedia.org/wiki/Serial_Attached_SCSI"
    }
   ]
  },
  {
   "id": "la1-u02-c07",
   "summary": "부팅할 때 커널 매개변수를 바꿔 복구 환경으로 들어가는 방법, root 암호 재설정 순서, GRUB 2와 initramfs를 고치는 명령을 다룬다. 순서와 명령의 쓰임을 묻는다.",
   "body": "## 한 번만 적용하는 커널 매개변수\n부팅 메뉴에서 `e` 를 누르고 **`linux` 로 시작하는 줄의 끝**에 적은 뒤 `Ctrl+x` 로 부팅한다. 이번 부팅에만 적용된다.\n\n| 매개변수 | 결과 |\n|---|---|\n| `systemd.unit=rescue.target` | rescue 타깃으로 부팅 (`rescue`, `single`, `1` 도 같다) |\n| `systemd.unit=emergency.target` | emergency 타깃으로 부팅 (`emergency` 도 같다) |\n| `rd.break` | initramfs 단계의 끝에서 멈추고 셸을 연다 |\n| `init=/bin/bash` | systemd 대신 bash를 첫 프로세스로 실행한다 |\n\n| 구분 | rescue | emergency |\n|---|---|---|\n| 파일 시스템 | `/etc/fstab` 의 것까지 마운트 | 루트만 읽기 전용으로 |\n| 서비스 | 기본적인 것만 | 거의 없음 |\n| 쓰임 | 서비스나 설정 오류 | fstab 오류, 파일 시스템 손상 |\n\n두 타깃은 모두 **root 암호를 묻는다.** 그래서 암호를 잊었을 때는 `rd.break` 를 쓴다.\n\n## root 암호 재설정 순서\n```\n1. 메뉴에서 e → linux 줄 끝에 rd.break → Ctrl+x\n2. mount -o remount,rw /sysroot\n3. chroot /sysroot\n4. passwd root\n5. touch /.autorelabel\n6. exit 를 두 번 입력해 부팅을 계속한다\n```\n\n- 이때 실제 루트 파일 시스템은 `/sysroot` 에 **읽기 전용**으로 붙어 있다. 그래서 먼저 쓰기 가능으로 다시 마운트한다.\n- `/.autorelabel` 은 다음 부팅 때 SELinux 문맥을 다시 붙이라는 표시다. SELinux가 켜진 시스템에서 빠뜨리면 `/etc/shadow` 의 문맥이 틀어져 새 암호로도 로그인하지 못할 수 있다.\n- `init=/bin/bash` 로 들어갔다면 chroot 없이 `mount -o remount,rw /` 부터 한다.\n\n콘솔 앞에 앉은 사람은 누구나 이 방법을 쓸 수 있다. 막으려면 `grub2-setpassword` 로 메뉴 편집에 암호를 건다.\n\n## 기본 항목과 커널 인자를 계속 바꾸기\n| 명령 | 하는 일 |\n|---|---|\n| `grub2-set-default 1` | 기본 항목을 바꾼다. `/etc/default/grub` 에 `GRUB_DEFAULT=saved` 가 있어야 한다 |\n| `grub2-reboot 1` | **다음 한 번만** 그 항목으로 부팅한다 |\n| `grubby --default-kernel` | 기본 커널을 보여 준다 |\n| `grubby --set-default=/boot/vmlinuz-버전` | 기본 커널을 바꾼다 |\n| `grubby --info=ALL` | 모든 항목의 커널과 인자를 보여 준다 |\n| `grubby --update-kernel=ALL --args=\"quiet\"` | 모든 커널에 인자를 더한다 (빼기는 `--remove-args`) |\n| `grub2-mkconfig -o /boot/grub2/grub.cfg` | 대기 시간 등 `/etc/default/grub` 의 변경을 반영한다 |\n| `grub2-install /dev/sda` | BIOS 시스템에서 **디스크**에 부트 로더를 다시 설치한다 |\n\n번호는 0부터 센다. Rocky Linux 9는 커널별 항목이 따로 있어서 이미 있는 커널의 인자는 `grub2-mkconfig -o` 만으로 바뀌지 않는다. 그래서 `grubby` 를 쓴다.\n\n## initramfs와 dracut\ninitramfs에 디스크 드라이버가 빠지면 루트 파일 시스템을 찾지 못해 부팅이 멈춘다. `dracut` 으로 다시 만든다.\n\n- `dracut -f` : 지금 커널의 `/boot/initramfs-버전.img` 를 덮어써 만든다. `-f` 가 없으면 파일이 이미 있을 때 오류가 난다.\n- `lsinitrd` : 안에 든 파일을 확인한다.\n\n> 암호 재설정: remount → chroot → passwd → autorelabel.",
   "keyPoints": [
    "부팅 메뉴에서 e를 눌러 linux 줄 끝에 적은 매개변수는 이번 부팅에만 적용된다.",
    "root 암호 재설정은 rd.break → mount -o remount,rw /sysroot → chroot /sysroot → passwd → touch /.autorelabel → exit 순서다.",
    "rescue는 파일 시스템을 마운트하고 기본 서비스만 띄우며, emergency는 루트만 읽기 전용으로 두는 가장 작은 환경이다.",
    "grub2-set-default는 GRUB_DEFAULT=saved일 때 기본 항목을 바꾸고, grub2-reboot는 다음 한 번만 바꾼다.",
    "Rocky Linux 9에서 커널 인자는 grubby --update-kernel=ALL --args로 더하고 --remove-args로 뺀다.",
    "dracut -f는 현재 커널의 initramfs를 다시 만든다."
   ],
   "sources": [
    {
     "title": "Linux man-pages - dracut.cmdline(7)",
     "url": "https://man7.org/linux/man-pages/man7/dracut.cmdline.7.html"
    },
    {
     "title": "Linux man-pages - systemd.special(7)",
     "url": "https://man7.org/linux/man-pages/man7/systemd.special.7.html"
    },
    {
     "title": "Oracle Linux 9 - About the GRUB 2 Bootloader",
     "url": "https://docs.oracle.com/en/operating-systems/oracle-linux/9/boot/boot-AbouttheGRUB2Bootloader.html"
    }
   ]
  },
  {
   "id": "la1-u02-c08",
   "summary": "systemd는 부팅과 서비스를 관리하는 첫 번째 프로세스(PID 1)이고, systemctl은 systemd에 명령을 내리는 도구다. 지금 시작하는 것과 부팅할 때 자동으로 시작하는 것을 구별하는 문제가 자주 나온다.",
   "body": "## 유닛(unit)\nsystemd는 관리 대상을 **유닛**으로 다루며 파일 확장자로 종류를 구별한다.\n\n| 종류 | 하는 일 |\n|---|---|\n| `.service` | 데몬(서비스) |\n| `.socket` | 소켓. 접속이 들어오면 연결된 서비스를 시작 |\n| `.target` | 유닛을 묶은 것. 옛 런레벨 역할 |\n| `.mount` | 마운트 |\n| `.timer` | 정해진 때에 다른 유닛 실행 (cron과 비슷) |\n| `.device` | 커널이 인식한 장치 |\n\n| 위치 | 내용 |\n|---|---|\n| `/usr/lib/systemd/system` | 패키지가 설치한 유닛 파일 |\n| `/etc/systemd/system` | 관리자가 만들거나 고친 파일. **우선순위가 더 높다** |\n\n## systemctl\n| 명령 | 하는 일 |\n|---|---|\n| `start` / `stop` / `restart` | **지금** 시작 / 중지 / 다시 시작 |\n| `reload` | 서비스를 멈추지 않고 그 서비스의 설정만 다시 읽기 |\n| `status` | 상태, 주 PID, 최근 로그 |\n| `enable` / `disable` | **부팅할 때** 자동 시작 등록 / 해제. 지금 상태는 그대로 |\n| `enable --now` | 등록하고 지금 시작까지 |\n| `is-active` / `is-enabled` | 실행 중인지 / 자동 시작인지 |\n| `mask` / `unmask` | `/dev/null` 로 링크해 수동 시작까지 막기 / 풀기 |\n| `list-units` | 메모리에 올라온 유닛. `--type=service` 로 거르기 |\n| `list-unit-files` | 설치된 유닛 파일과 enabled, disabled, static, masked 상태 |\n| `daemon-reload` | 유닛 파일을 고친 뒤 systemd가 다시 읽게 하기 |\n\nstatic은 `[Install]` 부분이 없어 직접 enable할 수 없는 유닛이다.\n\n## 유닛 파일\n```\n[Unit]\nDescription=My web app\nAfter=network.target\nWants=redis.service\n\n[Service]\nType=simple\nUser=web\nExecStart=/opt/app/run.sh\nRestart=on-failure\n\n[Install]\nWantedBy=multi-user.target\n```\n\n| 항목 | 뜻 |\n|---|---|\n| `After` / `Before` | 시작 **순서**만 정한다. 상대를 시작시키지는 않는다 |\n| `Requires` | 함께 시작하는 강한 의존. 상대를 중지하면 함께 중지된다 |\n| `Wants` | 함께 시작하지만 상대가 실패해도 계속하는 약한 의존 |\n| `Type` | `simple`(기본), `forking`(부모가 끝나고 자식이 남는 옛 데몬), `oneshot`(한 번 실행하고 끝) 등 |\n| `ExecStart` | 시작할 명령 (절대 경로로 쓴다) |\n| `Restart` | 다시 시작할 조건. 기본은 `no` |\n| `WantedBy` | enable할 때 링크를 걸 타깃 |\n\n위 파일을 `/etc/systemd/system/myapp.service` 로 저장하고 `systemctl daemon-reload` 뒤에 `systemctl enable --now myapp` 을 실행한다. enable은 `/etc/systemd/system/multi-user.target.wants/` 에 심볼릭 링크를 만드는 일이다.\n\n## 부팅 시간 분석\n`systemd-analyze` 는 부팅에 걸린 전체 시간, `systemd-analyze blame` 은 유닛별 시간을 오래 걸린 순서로, `critical-chain` 은 시간을 좌우한 유닛의 사슬을 보여 준다.\n\n## 옛 명령과 대응\n| SysV 방식 | systemd |\n|---|---|\n| `service httpd start` | `systemctl start httpd` |\n| `chkconfig httpd on` | `systemctl enable httpd` |\n| `chkconfig --list` | `systemctl list-unit-files` |\n| `ntsysv` | 텍스트 화면에서 자동 시작 서비스를 고르는 도구 |\n\n> start는 지금, enable은 다음 부팅부터. disable은 등록만 해제하고, mask는 시작 자체를 막는다.",
   "keyPoints": [
    "start와 stop은 지금 상태를, enable과 disable은 부팅할 때의 자동 시작을 바꾸며 enable --now는 둘을 함께 한다.",
    "mask는 유닛을 /dev/null로 링크해 수동 시작까지 막고 unmask로 푼다.",
    "유닛 파일을 고친 뒤에는 systemctl daemon-reload를 실행한다.",
    "관리자가 둔 /etc/systemd/system의 유닛 파일이 /usr/lib/systemd/system의 파일보다 우선한다.",
    "After는 순서만, Requires는 강한 의존, Wants는 약한 의존이다.",
    "systemd-analyze blame은 유닛별로 걸린 시간을 오래 걸린 순서로 보여 준다."
   ],
   "sources": [
    {
     "title": "Linux man-pages - systemctl(1)",
     "url": "https://man7.org/linux/man-pages/man1/systemctl.1.html"
    },
    {
     "title": "Linux man-pages - systemd.unit(5)",
     "url": "https://man7.org/linux/man-pages/man5/systemd.unit.5.html"
    },
    {
     "title": "Linux man-pages - systemd.service(5)",
     "url": "https://man7.org/linux/man-pages/man5/systemd.service.5.html"
    }
   ]
  },
  {
   "id": "la1-u02-c15",
   "summary": "셸 스크립트는 명령을 파일에 적어 차례로 실행하는 프로그램이다. 시험에는 짧은 스크립트의 출력이나 정규식에 걸리는 줄을 구하는 문제가 나오므로, 값이 바뀌는 과정을 손으로 따라가는 연습이 중요하다.",
   "body": "## 인수와 특수 변수\n| 변수 | 뜻 |\n|---|---|\n| `$0`, `$1` ~ `$9`, `${10}` | 스크립트 이름, 인수. 10번째부터는 중괄호가 필요하다 |\n| `$#` | 인수의 개수 |\n| `\"$@\"` | 인수를 **하나씩 따로** 펼친다 |\n| `\"$*\"` | 모든 인수를 **한 문자열로** 묶는다 |\n| `$?` | 직전 명령의 종료 상태 (0이 성공) |\n| `$$`, `$!` | 현재 셸의 PID, 마지막 백그라운드 작업의 PID |\n\n`shift` 는 인수를 왼쪽으로 한 칸 당긴다. `read a b` 는 입력한 한 줄을 나누어 변수에 넣는다.\n\n## 조건 검사: test와 [ ]\n`[ 조건 ]` 은 `test 조건` 과 같으며 **괄호 안쪽에 공백이 있어야 한다.**\n\n| 대상 | 식 |\n|---|---|\n| 문자열 | `-z s` 비어 있음, `-n s` 비어 있지 않음, `a = b`, `a != b` |\n| 숫자 | `-eq`, `-ne`, `-gt`, `-ge`, `-lt`, `-le` |\n| 파일 | `-e` 있음, `-f` 일반 파일, `-d` 디렉터리, `-r` `-w` `-x` 권한, `-s` 크기가 0보다 큼 |\n\n`!` 는 부정이다. 조건을 이을 때는 `[ 조건1 ] && [ 조건2 ]` 처럼 쓴다.\n\n## 산술과 배열\n- `$((7 / 2))` 는 3이다. 정수만 계산한다.\n- `expr 7 \\* 2` 는 연산자 양쪽에 공백이 필요하고 `*` 앞에 역슬래시를 붙인다. `let n=n+1` 도 쓴다.\n- `a=(10 20 30)` 에서 `${a[0]}` 은 10 (번호는 **0부터**), `${#a[@]}` 는 개수 3, `${a[@]}` 는 전체다.\n\n## 반복과 함수\n| 문법 | 동작 |\n|---|---|\n| `while 조건` | 조건이 **참인 동안** 반복 |\n| `until 조건` | 조건이 **참이 될 때까지** 반복 |\n| `select x in 목록` | 번호 메뉴를 보여 주고 입력받기를 반복 |\n| `continue` / `break` | 다음 바퀴로 / 반복문을 빠져나감 |\n| `case 값 in 패턴) … ;; esac` | 처음 맞는 패턴 하나만 실행. `*)` 는 나머지 |\n\n함수 안의 `$1` 은 함수에 준 인수다. `return 3` 은 함수만 끝내고 3을 `$?` 에 남긴다. `exit 3` 은 스크립트 전체를 끝낸다.\n\n## 풀이 예\n```\nn=0\nfor i in 1 2 3 4 5; do\n  [ $((i % 2)) -eq 0 ] && continue\n  n=$((n + i))\ndone\necho $n\n```\ni가 2, 4일 때는 continue로 건너뛰므로 1 + 3 + 5 = **9** 가 출력된다.\n\n## 정규식(Regular Expression)\n| 기호 | 뜻 |\n|---|---|\n| `^` / `$` | 줄의 시작 / 끝 |\n| `.` | 아무 글자 하나 |\n| `*` | 바로 앞 글자가 0번 이상 |\n| `[abc]` / `[^abc]` | 안의 글자 중 하나 / 안에 없는 글자 하나 |\n| `+` / `?` | 바로 앞이 1번 이상 / 0번 또는 1번 (확장) |\n| `{2,3}` | 바로 앞이 2~3번 (확장) |\n| `a\\|b` | a 또는 b (확장) |\n\n확장 정규식은 `grep -E`, `sed -E`, `awk` 에서 그대로 쓴다. 셸의 파일 이름 `*` 와 달리 정규식의 `*` 는 **앞 글자의 반복**이다.\n\n## sed와 awk 한 줄\n| 명령 | 결과 |\n|---|---|\n| `sed 's/old/new/g' f` | 줄마다 old를 모두 new로 바꿔 출력 (g가 없으면 줄마다 첫 번째만) |\n| `sed -n '2,4p' f` | 2~4번째 줄만 출력 |\n| `sed '/^#/d' f` | #으로 시작하는 줄을 빼고 출력 |\n| `awk '{print $2}' f` | 두 번째 필드 출력 (`$0` 은 줄 전체) |\n| `awk -F: '$3 >= 1000 {print $1}' /etc/passwd` | 구분자가 `:` 일 때 UID 1000 이상인 이름 |\n| `awk '{s+=$2} END{print s, NR}' f` | 두 번째 필드의 합과 줄 수 |\n\nsed는 원본을 바꾸지 않고 화면에 출력한다. 파일을 고치려면 `-i` 를 붙인다.",
   "keyPoints": [
    "\"$@\"는 인수를 하나씩 따로, \"$*\"는 한 문자열로 펼치며 $#은 인수의 개수, $?는 직전 명령의 종료 상태다.",
    "until은 조건이 참이 될 때까지, while은 조건이 참인 동안 반복한다.",
    "return은 함수만 끝내고 exit는 스크립트 전체를 끝낸다.",
    "배열 번호는 0부터이고 ${#a[@]}는 원소의 개수다.",
    "정규식의 *는 바로 앞 글자가 0번 이상, +는 1번 이상, ^는 줄의 시작, $는 줄의 끝이다.",
    "awk는 $1, $2로 필드를, NR로 줄 번호를, END에서 마지막 결과를 다룬다."
   ],
   "sources": [
    {
     "title": "Linux man-pages - bash(1)",
     "url": "https://man7.org/linux/man-pages/man1/bash.1.html"
    },
    {
     "title": "Linux man-pages - regex(7)",
     "url": "https://man7.org/linux/man-pages/man7/regex.7.html"
    }
   ]
  },
  {
   "id": "la1-u03-c07",
   "summary": "NetworkManager를 다루는 nmcli로 고정 IP, 여러 IP, 정적 경로를 설정하는 방법과 연결 파일의 구조를 다룬다. 본딩과 브리지의 뜻, 이름 해석 순서도 함께 정리한다.",
   "body": "## 장치와 연결\nNetworkManager는 **장치(device)** 와 **연결(connection)** 을 구별한다. 장치는 `enp0s3` 같은 인터페이스이고, 연결은 거기에 적용할 설정 묶음이다. 한 장치에 연결을 여러 개 만들어 둘 수 있지만 동시에 하나만 활성화된다.\n\n| 명령 | 하는 일 |\n|---|---|\n| `nmcli device status` | 장치별 상태와 연결 이름 |\n| `nmcli connection show` | 연결 목록. 이름을 붙이면 그 연결의 상세 정보 |\n| `nmcli connection add` | 새 연결 만들기 |\n| `nmcli connection modify` | 연결의 항목 바꾸기 |\n| `nmcli connection up` / `down` | 활성화 / 비활성화 |\n| `nmcli connection reload` | 손으로 고친 연결 파일을 다시 읽기 |\n\n`connection` 은 `con`, `device` 는 `dev` 로 줄여 쓸 수 있다.\n\n## 고정 IP 설정\n```\nnmcli con add type ethernet con-name lan1 ifname enp0s3\nnmcli con modify lan1 ipv4.addresses 192.168.10.5/24 \\\n  ipv4.gateway 192.168.10.1 ipv4.dns \"8.8.8.8 1.1.1.1\" \\\n  ipv4.method manual\nnmcli con up lan1\n```\n\n| 항목 | 값 |\n|---|---|\n| `ipv4.method` | `manual` 고정 IP, `auto` DHCP |\n| `ipv4.addresses` | 주소/프리픽스 길이 |\n| `ipv4.gateway`, `ipv4.dns` | 기본 게이트웨이, DNS 서버 |\n| `ipv4.routes` | 정적 경로 |\n| `connection.autoconnect` | 부팅할 때 자동 연결 여부 |\n\n- `modify` 는 저장만 하므로 `con up` 으로 다시 활성화해야 적용된다.\n- 항목 앞에 `+` 를 붙이면 기존 값에 **더하고** `-` 를 붙이면 뺀다. 아무것도 붙이지 않으면 값을 통째로 바꾼다.\n- IP 하나 더: `nmcli con modify lan1 +ipv4.addresses 192.168.10.6/24`\n- 정적 경로: `nmcli con modify lan1 +ipv4.routes \"10.20.0.0/16 192.168.10.254\"` (10.20.0.0/16으로 갈 때 192.168.10.254를 거친다)\n\n## 연결 파일\nRocky Linux 9는 연결을 `/etc/NetworkManager/system-connections/이름.nmconnection` 에 저장한다.\n\n```\n[connection]\nid=lan1\ntype=ethernet\ninterface-name=enp0s3\n\n[ipv4]\naddress1=192.168.10.5/24\naddress2=192.168.10.6/24\ndns=8.8.8.8;1.1.1.1;\ngateway=192.168.10.1\nmethod=manual\n```\n\n소유자가 root이고 다른 사용자가 읽을 수 없는 권한(**600**)이어야 한다. 그렇지 않으면 NetworkManager가 무시한다. 직접 고쳤으면 `nmcli con reload` 뒤에 `nmcli con up 이름` 을 실행한다.\n\n## 여러 인터페이스 묶기\n| 이름 | 뜻 |\n|---|---|\n| 본딩(bonding) | 여러 랜카드를 **하나처럼** 묶어 장애 대비나 대역폭 확대. `active-backup` 모드는 하나만 쓰다가 고장 나면 예비로 넘어간다 |\n| 팀(team) | 본딩과 목적이 같은 다른 구현. RHEL 9에서는 본딩을 권한다 |\n| 브리지(bridge) | 여러 인터페이스를 **스위치처럼** 이어 준다. 가상 머신을 외부 네트워크에 붙일 때 쓴다 |\n\n## MTU와 점보 프레임\nMTU는 한 번에 보낼 수 있는 가장 큰 패킷 크기로 이더넷 기본값은 1500바이트다. 이보다 큰 프레임이 **점보 프레임**이며 보통 9000을 쓴다. 통신하는 양쪽과 사이의 스위치가 모두 지원해야 한다.\n\n- 잠시 바꾸기: `ip link set dev enp0s3 mtu 9000`\n- 계속 쓰기: `nmcli con modify lan1 802-3-ethernet.mtu 9000`\n\n## 이름 해석 순서\n`/etc/nsswitch.conf` 의 `hosts:` 줄이 순서를 정한다. `hosts: files dns` 이면 먼저 `/etc/hosts` 를 보고, 없으면 `/etc/resolv.conf` 에 적힌 DNS 서버에 묻는다. `nameserver` 는 3개까지 쓰인다.\n\n> 고정 IP는 method가 manual, DHCP는 auto. 바꿨으면 con up.",
   "keyPoints": [
    "nmcli connection modify로 바꾼 값은 nmcli connection up으로 다시 활성화해야 적용된다.",
    "고정 IP는 ipv4.method manual, DHCP는 auto다.",
    "+ipv4.addresses는 주소를 더하고, +가 없으면 기존 주소를 새 값으로 바꾼다.",
    "연결 파일은 /etc/NetworkManager/system-connections의 .nmconnection이며 소유자 root, 권한 600이어야 한다.",
    "본딩은 여러 랜카드를 하나처럼 묶고, 브리지는 여러 인터페이스를 스위치처럼 잇는다.",
    "hosts: files dns이면 /etc/hosts를 DNS보다 먼저 본다."
   ],
   "sources": [
    {
     "title": "NetworkManager - nm-settings-keyfile",
     "url": "https://www.networkmanager.dev/docs/api/latest/nm-settings-keyfile.html"
    },
    {
     "title": "Linux man-pages - nsswitch.conf(5)",
     "url": "https://man7.org/linux/man-pages/man5/nsswitch.conf.5.html"
    },
    {
     "title": "Linux man-pages - resolv.conf(5)",
     "url": "https://man7.org/linux/man-pages/man5/resolv.conf.5.html"
    }
   ]
  },
  {
   "id": "la2-u01-c03",
   "summary": "/etc/shadow의 날짜 필드를 계산하고 chage로 암호 기간을 정하는 방법, 새 계정의 기본값 파일, 계정 잠금 방법의 차이를 다룬다. 날짜 계산과 명령 옵션 짝짓기가 자주 나온다.",
   "body": "## /etc/shadow의 날짜 계산\n날짜는 1970년 1월 1일부터 센 일수다. 2027-01-01은 20819다.\n\n`kim:$6$...:20819:7:90:14:5:21183:`\n\n| 필드 | 값 | 뜻 |\n|---|---|---|\n| 3 마지막 변경일 | 20819 | 2027-01-01 |\n| 4 최소 사용 일수 | 7 | 바꾼 뒤 7일 동안은 다시 바꿀 수 없다 |\n| 5 최대 사용 일수 | 90 | 20819 + 90 = 20909, 즉 **2027-04-01에 암호 만료** |\n| 6 경고 일수 | 14 | 만료 14일 전부터 알린다 |\n| 7 유예 일수 | 5 | 만료 뒤 5일(2027-04-06)이 지나면 암호로 로그인할 수 없다 |\n| 8 계정 만료일 | 21183 | 2027-12-31부터 계정을 쓸 수 없다 |\n\n세 번째 필드가 **0** 이면 다음 로그인 때 암호를 바꿔야 한다. 만료된 암호는 유예 기간 안에 로그인하면서 바꿀 수 있지만, 만료된 **계정**은 관리자가 풀어 주어야 한다.\n\n## chage\n| 옵션 | 뜻 | shadow 필드 |\n|---|---|---|\n| `-l` | 설정을 보여 준다 | - |\n| `-d` | 마지막 변경일. `-d 0` 은 다음 로그인 때 변경 강제 | 3 |\n| `-m` / `-M` | 최소 / 최대 사용 일수 | 4 / 5 |\n| `-W` | 만료 전 경고 일수 | 6 |\n| `-I` | 만료 뒤 유예 일수 | 7 |\n| `-E` | 계정 만료일(YYYY-MM-DD). `-1` 은 만료 없음 | 8 |\n\n위 예는 `chage -m 7 -M 90 -W 14 -I 5 -E 2027-12-31 kim` 으로 만든다.\n\n## 새 계정의 기본값\n| 파일 | 주요 항목 |\n|---|---|\n| `/etc/login.defs` | `PASS_MAX_DAYS`, `PASS_MIN_DAYS`, `PASS_WARN_AGE`, `UID_MIN`, `UID_MAX`, `UMASK`, `HOME_MODE`, `CREATE_HOME`, `ENCRYPT_METHOD` |\n| `/etc/default/useradd` | `HOME`(홈의 상위 디렉터리), `SHELL`, `SKEL`, `INACTIVE`, `EXPIRE` |\n\n- `useradd -D` 는 `/etc/default/useradd` 의 값을 보여 주고, `useradd -D -s /bin/sh` 처럼 쓰면 바꾼다.\n- `login.defs` 의 암호 기간은 **계정을 만들 때만** 쓰인다. 고쳐도 이미 있는 계정은 바뀌지 않으므로 `chage` 를 쓴다.\n- Rocky Linux 9는 `HOME_MODE 0700` 이라 새 홈 디렉터리의 권한이 700이다. 이 항목이 없으면 `UMASK` 로 정한다.\n\n## 파일 변환과 검사, 편집\n| 명령 | 하는 일 |\n|---|---|\n| `pwconv` / `pwunconv` | 암호를 `/etc/shadow` 로 분리 / `/etc/passwd` 로 되돌리고 shadow 삭제 |\n| `grpconv` / `grpunconv` | 그룹 암호를 `/etc/gshadow` 로 분리 / 되돌리기 |\n| `pwck` / `grpck` | passwd·shadow / group·gshadow의 형식 검사 |\n| `vipw` / `vigr` | 파일을 잠그고 passwd / group 편집. `-s` 는 shadow / gshadow |\n\n## 계정 잠금 비교\n| 방법 | 막는 범위 |\n|---|---|\n| `passwd -l`, `usermod -L` | 암호 로그인만 막는다. SSH 키 로그인은 될 수 있다 |\n| `usermod -e 1 kim` | 계정 자체를 만료시켜 SSH 키 로그인까지 막는다 |\n| `usermod -s /sbin/nologin` | 로그인 셸을 얻지 못하게 한다 |\n| `/etc/nologin` 파일 생성 | root를 뺀 모든 사용자의 로그인을 막는다 |\n\n## 여러 계정 한꺼번에\n- `newusers 파일` : `/etc/passwd` 와 같은 7필드 형식을 읽어 계정을 만든다. 암호 자리에는 **평문 암호**를 적는다.\n- `chpasswd` : `이름:암호` 형식을 표준 입력으로 받아 암호를 바꾼다.\n- `lslogins` : 계정별 UID, 암호 잠금, 마지막 로그인을 표로 보여 준다.\n\n> 대문자 M은 Max, 소문자 m은 min, I는 Inactive, E는 Expire.",
   "keyPoints": [
    "/etc/shadow의 날짜는 1970년 1월 1일부터 센 일수이고, 암호 만료일은 마지막 변경일에 최대 사용 일수를 더한 날이다.",
    "chage -M은 최대 사용 일수, -m은 최소, -W는 경고, -I는 만료 뒤 유예, -E는 계정 만료일이다.",
    "chage -d 0은 다음 로그인 때 암호를 바꾸게 한다.",
    "/etc/login.defs의 암호 기간을 고쳐도 이미 만든 계정에는 적용되지 않는다.",
    "pwconv는 암호를 /etc/shadow로 분리하고 pwunconv는 /etc/passwd로 되돌린다.",
    "passwd -l은 암호 로그인만 막으므로 계정 전체를 막으려면 usermod -e 1이나 chage -E로 만료시킨다."
   ],
   "sources": [
    {
     "title": "Linux man-pages - chage(1)",
     "url": "https://man7.org/linux/man-pages/man1/chage.1.html"
    },
    {
     "title": "Linux man-pages - shadow(5)",
     "url": "https://man7.org/linux/man-pages/man5/shadow.5.html"
    },
    {
     "title": "Linux man-pages - login.defs(5)",
     "url": "https://man7.org/linux/man-pages/man5/login.defs.5.html"
    }
   ]
  },
  {
   "id": "la2-u01-c07",
   "summary": "ACL은 소유자·그룹·기타로 나눌 수 없는 세밀한 권한을 사용자나 그룹마다 따로 주는 기능이고, 확장 속성은 삭제나 수정을 막는 파일의 성질이다. getfacl 출력에서 실제 권한을 읽는 문제와 chattr 기호가 자주 나온다.",
   "body": "## setfacl과 getfacl\n| 명령 | 하는 일 |\n|---|---|\n| `getfacl f` | ACL을 보여 준다 |\n| `setfacl -m u:kim:rw f` | kim에게 읽기와 쓰기를 준다 (`-m` 은 추가·수정) |\n| `setfacl -m g:dev:rx f` | dev 그룹에 권한을 준다 |\n| `setfacl -m m::r f` | 마스크를 r로 정한다 |\n| `setfacl -x u:kim f` | kim의 항목만 지운다 (권한은 쓰지 않는다) |\n| `setfacl -b f` | 추가한 ACL을 **모두** 지운다 |\n| `setfacl -k d` | 기본 ACL만 지운다 |\n| `setfacl -R -m u:kim:rX d` | 하위까지 적용. 대문자 X는 디렉터리와 이미 실행 권한이 있는 파일에만 x를 준다 |\n\nACL이 있는 파일은 `ls -l` 의 권한 끝에 **+** 가 붙는다.\n\next4는 `acl` 마운트 옵션이 있어야 하던 때가 있었지만, Rocky Linux 9의 ext4와 XFS는 따로 적지 않아도 ACL을 쓸 수 있다.\n\n## 마스크와 실제 권한(effective)\n마스크(mask)는 **추가한 사용자, 추가한 그룹, 소유 그룹**이 가질 수 있는 권한의 상한이다. 소유자와 기타에는 적용되지 않는다.\n\n```\n$ getfacl report\n# owner: root\n# group: root\nuser::rw-\nuser:kim:rw-     #effective:r--\ngroup::r--\ngroup:dev:rwx    #effective:r--\nmask::r--\nother::---\n```\n\nkim에게 rw를 주었지만 마스크가 r이므로 실제로는 읽기만 된다.\n\n- ACL이 있는 파일에서 `ls -l` 의 가운데 세 글자는 소유 그룹이 아니라 **마스크**를 보여 준다.\n- 그래서 `chmod g-w` 나 `chmod 640` 을 실행하면 마스크가 바뀌어 다른 사용자에게 준 권한까지 줄어든다.\n- `setfacl -m` 은 필요한 권한이 모두 들어가도록 마스크를 자동으로 다시 계산한다.\n\n검사 순서는 소유자 → 이름이 적힌 사용자 → 그룹 → 기타다. kim 항목이 r이면 kim이 속한 dev 그룹이 rw라도 kim은 읽기만 된다.\n\n## 기본 ACL\n디렉터리에 걸며, 그 안에 **새로 만드는** 파일과 디렉터리가 물려받는다.\n\n`setfacl -d -m u:kim:rwx /data` (또는 `setfacl -m d:u:kim:rwx /data`)\n\n- `getfacl` 에는 `default:user:kim:rwx` 처럼 나온다.\n- 기본 ACL만 걸면 그 디렉터리 자체에 대한 kim의 권한은 생기지 않고, 이미 있던 파일도 바뀌지 않는다.\n\n## 확장 속성: chattr와 lsattr\n`chattr +속성`, `-속성`, `=속성` 으로 바꾸고 `lsattr` 로 확인한다. `-R` 은 하위까지 적용한다.\n\n| 속성 | 뜻 |\n|---|---|\n| `i` (immutable) | 수정, 삭제, 이름 바꾸기, 링크 만들기를 모두 막는다 |\n| `a` (append only) | 뒤에 덧붙이기만 된다. 로그 파일 보호에 쓴다 |\n| `A` | 접근 시각(atime)을 기록하지 않는다 |\n| `c` | 압축해 저장한다 |\n| `d` | dump로 백업할 때 뺀다 |\n| `S` | 바뀐 내용을 곧바로 디스크에 쓴다 |\n\n모든 파일 시스템이 모든 속성을 지원하는 것은 아니다. 예를 들어 ext4는 `c` 를 지원하지 않는다.\n\n`i` 와 `a` 는 관리자만 걸고 풀 수 있다. `i` 가 걸린 파일은 **root도 지우거나 고치지 못하며** `Operation not permitted` 오류가 난다. `ls -l` 로는 이유가 보이지 않으므로 `lsattr` 로 확인하고 `chattr -i` 로 푼 뒤에 지운다.\n\n> -x는 하나만, -b는 전부, -k는 기본 ACL만 지운다.",
   "keyPoints": [
    "setfacl -m은 추가·수정, -x는 한 항목 삭제, -b는 추가한 ACL 전체 삭제, -d는 기본 ACL이다.",
    "ACL이 있는 파일은 ls -l의 권한 끝에 +가 붙는다.",
    "마스크는 추가한 사용자와 그룹, 소유 그룹의 권한 상한이며 실제 권한은 getfacl에 effective로 나온다.",
    "기본 ACL은 디렉터리에 걸며 그 안에 새로 만드는 파일과 디렉터리가 물려받는다.",
    "chattr +i가 걸린 파일은 root도 고치거나 지울 수 없고 chattr -i로 풀어야 한다.",
    "chattr +a는 파일 끝에 덧붙이기만 허용해 로그 보호에 쓴다."
   ],
   "sources": [
    {
     "title": "Linux man-pages - setfacl(1)",
     "url": "https://man7.org/linux/man-pages/man1/setfacl.1.html"
    },
    {
     "title": "Linux man-pages - acl(5)",
     "url": "https://man7.org/linux/man-pages/man5/acl.5.html"
    },
    {
     "title": "Linux man-pages - chattr(1)",
     "url": "https://man7.org/linux/man-pages/man1/chattr.1.html"
    }
   ]
  },
  {
   "id": "la2-u01-c12",
   "summary": "디스크 쿼터를 실제로 설정하는 명령과 결과 읽기를 다룬다. ext4는 quota 도구를, XFS는 xfs_quota를 쓰므로 둘의 명령을 구별하고 setquota와 limit의 값을 정확히 쓸 수 있어야 한다.",
   "body": "## ext4에서 쓰는 명령\n`/etc/fstab` 의 네 번째 필드에 옵션을 적는다.\n\n`/dev/sdb1 /home ext4 defaults,usrquota,grpquota 0 2`\n\n| 명령 | 하는 일 |\n|---|---|\n| `quotacheck -cug /home` | 사용량을 조사해 `aquota.user`, `aquota.group` 을 새로 만든다 |\n| `quotacheck -avug` | 쿼터를 쓰는 모든 파일 시스템(`-a`)을 진행 상황을 보이며(`-v`) 검사한다 |\n| `quotaon -avug` / `quotaoff -avug` | 모두 켜기 / 끄기 |\n| `edquota -u kim` / `-g dev` | 편집기로 사용자 / 그룹의 한도 수정 |\n| `edquota -t` | 파일 시스템의 유예 기간 수정 |\n| `edquota -p kim lee park` | kim의 한도를 lee와 park에 복사 |\n\n### setquota\n`setquota -u 사용자 블록소프트 블록하드 아이노드소프트 아이노드하드 파일시스템`\n\n블록 한도의 단위는 1KB다. lee에게 용량을 소프트 100MB, 하드 120MB, 파일 수를 소프트 1000개, 하드 1200개로 주려면 다음과 같다 (100 × 1024 = 102400, 120 × 1024 = 122880).\n\n`setquota -u lee 102400 122880 1000 1200 /home`\n\n`setquota -t 604800 604800 /home` 은 유예 기간을 초로 정한다 (604800초 = 7일).\n\n## repquota 출력 읽기\n```\n                    Block limits               File limits\nUser      used    soft    hard  grace    used  soft  hard  grace\nkim   +- 61440   51200  102400  6days      12     0     0\nlee   -- 20480   51200  102400             35     0     0\npark  -+  4096   51200  102400           1050  1000  1200  5days\n```\n\n- 이름 뒤의 두 기호 가운데 **첫째는 용량, 둘째는 파일 수**다. `+` 는 소프트 한도를 넘었다는 뜻이다.\n- kim은 용량 소프트 한도(50MB)를 넘어 60MB를 쓰고 있고 6일 안에 줄여야 한다.\n- park은 용량은 괜찮지만 파일 수가 소프트 한도를 넘었다.\n\n## XFS에서 쓰는 명령\n마운트 옵션은 `uquota`(사용자), `gquota`(그룹), `pquota`(프로젝트, 디렉터리 단위)다. XFS에서는 `quotacheck` 로 쿼터 파일을 만들지 않는다.\n\n`xfs_quota -x -c '명령' 마운트포인트` 로 쓴다. `-x` 는 관리자용 명령을 쓰는 전문가 모드, `-c` 는 실행할 명령이다.\n\n| 명령 | 하는 일 |\n|---|---|\n| `limit bsoft=100m bhard=120m lee` | 용량 한도 |\n| `limit isoft=1000 ihard=1200 lee` | 파일 수 한도 |\n| `limit -g bsoft=1g bhard=2g dev` | 그룹 한도 (`-p` 는 프로젝트) |\n| `report -h` | 전체 사용량과 한도를 읽기 쉬운 단위로 |\n| `state` | 쿼터가 켜져 있는지와 유예 기간 |\n| `timer -b 3days` | 용량 유예 기간을 3일로 (`-i` 는 파일 수) |\n\n예: `xfs_quota -x -c 'limit bsoft=100m bhard=120m lee' /home`\n\n`limit` 의 용량에 단위를 붙이지 않으면 **바이트**다. setquota의 기본 단위 1KB와 다르다.\n\n## 한도를 넘었을 때\n| 상황 | 결과 |\n|---|---|\n| 소프트를 넘고 하드보다 적음, 유예 기간 안 | 계속 쓸 수 있다 |\n| 하드 한도에 이름 | 곧바로 더 쓸 수 없다 |\n| 소프트를 넘은 채 유예 기간이 끝남 | 하드에 이르지 않았어도 더 쓸 수 없다 |\n| 소프트 한도 아래로 줄임 | 유예 기간 계산이 없어진다 |\n\n> setquota는 용량 소프트·하드, 파일 수 소프트·하드 순서. b는 block(용량), i는 inode(파일 수).",
   "keyPoints": [
    "setquota의 값은 블록 소프트, 블록 하드, 아이노드 소프트, 아이노드 하드 순서이고 블록 단위는 1KB다.",
    "edquota -t는 유예 기간 수정, edquota -p kim lee는 kim의 한도를 lee에게 복사한다.",
    "repquota의 두 기호는 차례로 용량과 파일 수이며 +는 소프트 한도를 넘었다는 뜻이다.",
    "XFS는 xfs_quota -x -c 'limit bsoft= bhard= isoft= ihard= 사용자' 마운트포인트로 한도를 정한다.",
    "xfs_quota의 report는 사용량과 한도, state는 쿼터 상태와 유예 기간을 보여 준다.",
    "소프트 한도를 넘은 채 유예 기간이 끝나면 하드 한도에 이르지 않았어도 더 쓸 수 없다."
   ],
   "sources": [
    {
     "title": "Linux man-pages - setquota(8)",
     "url": "https://man7.org/linux/man-pages/man8/setquota.8.html"
    },
    {
     "title": "Linux man-pages - repquota(8)",
     "url": "https://man7.org/linux/man-pages/man8/repquota.8.html"
    },
    {
     "title": "Linux man-pages - xfs_quota(8)",
     "url": "https://man7.org/linux/man-pages/man8/xfs_quota.8.html"
    }
   ]
  },
  {
   "id": "la2-u01-c15",
   "summary": "CPU, 메모리, 디스크, 프로세스의 상태를 보는 명령과 출력 항목의 뜻을 다룬다. 출력 예를 보고 시스템이 느려진 원인을 고르거나 상황에 맞는 명령을 고르는 문제가 나온다.",
   "body": "## 평균 부하(load average)\n`uptime`, `w`, `top` 의 첫 줄에 나온다. 실행 중이거나 CPU를 기다리는 프로세스와 디스크 입출력을 기다리며 멈춘 프로세스 수의 평균이고, 차례로 **최근 1분, 5분, 15분** 값이다.\n\n- CPU 코어 수와 견주어 읽는다. 4코어에서 4.0이면 꽉 찬 정도, 8.0이면 절반이 기다리는 정도다.\n- `9.5, 6.1, 2.3` 처럼 앞이 크면 부하가 늘고 있는 중이다.\n\n`htop` 은 top을 보기 쉽게 만든 도구로 Rocky Linux 9에서는 EPEL 저장소에 있다.\n\n## free와 vmstat\n`free -m` 의 **available** 은 스왑 없이 새 프로그램이 쓸 수 있는 메모리의 추정치다. 리눅스는 남는 메모리를 캐시로 쓰고 필요하면 돌려주므로, `free` 칸이 작아도 available이 넉넉하면 부족한 것이 아니다.\n\n`vmstat 2 5` 는 2초 간격으로 5번 출력한다. 첫 줄은 부팅 뒤의 평균이다.\n\n| 항목 | 뜻 |\n|---|---|\n| `r` | 실행 중이거나 CPU를 기다리는 프로세스 수 |\n| `b` | 입출력을 기다리며 멈춘 프로세스 수 |\n| `si` / `so` | 디스크(스왑)에서 메모리로 / 메모리에서 스왑으로 옮긴 양 |\n| `bi` / `bo` | 블록 장치에서 읽은 / 쓴 양 |\n| `us` / `sy` | 사용자 프로그램 / 커널이 쓴 CPU 비율 |\n| `id` / `wa` | 노는 비율 / 입출력을 기다린 비율 |\n\n## 느려진 원인 찾기\n| 증상 | 짐작할 원인 |\n|---|---|\n| `r` 이 코어 수보다 계속 크고 `id` 가 0에 가까움 | CPU 부족 |\n| `si`, `so` 가 계속 0보다 큼 | 메모리 부족으로 스왑을 들락거림 |\n| `b` 와 `wa` 가 크고 `si`, `so` 는 0 | 디스크가 느림 |\n\n## sysstat 도구\n| 명령 | 보여 주는 것 |\n|---|---|\n| `iostat -x` | 디스크별 대기 시간(await)과 사용률(%util) |\n| `mpstat -P ALL` | CPU 코어별 사용률 |\n| `pidstat` | 프로세스별 사용량 |\n| `sar` | 주기적으로 모아 둔 **과거 기록**. `-u` CPU, `-r` 메모리, `-q` 부하, `-d` 디스크, `-n DEV` 네트워크 |\n\n기록은 `/var/log/sa` 에 날짜별로 쌓이며 `sar -u -f 파일` 로 지난 날짜를 본다.\n\n## 열린 파일: lsof와 fuser\n| 명령 | 뜻 |\n|---|---|\n| `lsof -i :80` | 80번 포트를 쓰는 프로세스 |\n| `lsof -u kim` / `-p 1200` | kim이 / PID 1200이 연 파일 |\n| `lsof +D /data` | /data 아래에서 열린 파일 |\n| `fuser -v 파일` | 파일을 쓰는 프로세스 (`-k` 는 강제 종료) |\n\n파일을 지웠는데 `df` 의 사용량이 줄지 않으면 프로세스가 아직 그 파일을 열고 있는 것이다. `lsof` 에 `(deleted)` 로 나오며, 그 프로세스를 다시 시작하면 공간이 돌아온다.\n\n## 프로세스 간 통신 자원과 추적\n- `ipcs` : 공유 메모리(`-m`), 세마포어(`-s`), 메시지 큐(`-q`)를 본다. `ipcs -l` 은 한도다.\n- `ipcrm -m 공유메모리ID` : 남은 공유 메모리를 지운다. 세마포어는 `-s`, 메시지 큐는 `-q` 다.\n- `strace 명령`, `strace -p PID` : 프로그램이 부르는 **시스템 호출**을 보여 준다.\n- `/proc/PID/` : `cmdline`(실행 명령), `status`(상태), `fd`(열린 파일), `limits`(자원 한도)\n\n## 자원 한도: ulimit과 limits.conf\n`ulimit -a` 는 현재 셸의 한도를 모두 보여 주고, `ulimit -n 4096` 은 열 수 있는 파일 수를 바꾼다. 로그아웃하면 사라지므로 계속 쓰려면 `/etc/security/limits.conf` 에 `대상 종류 항목 값` 으로 적는다.\n\n```\nkim    soft  nofile  4096\n@dev   hard  nproc   200\n```\n\n`@` 는 그룹이고, soft는 지금 적용되는 값, hard는 사용자가 올릴 수 있는 상한이다. nofile은 열린 파일 수, nproc은 프로세스 수다. PAM을 거쳐 로그인한 사용자에게만 적용되고 systemd가 띄운 서비스에는 적용되지 않는다.",
   "keyPoints": [
    "평균 부하은 차례로 최근 1분, 5분, 15분의 값이며 CPU 코어 수와 견주어 읽는다.",
    "free의 available은 스왑 없이 새 프로그램이 쓸 수 있는 메모리의 추정치다.",
    "vmstat에서 si와 so가 계속 크면 메모리 부족, b와 wa만 크면 디스크 병목을 의심한다.",
    "iostat은 디스크, mpstat은 CPU 코어별, sar는 모아 둔 과거 기록을 본다.",
    "lsof -i :포트는 포트를 쓰는 프로세스를, lsof +D는 디렉터리 아래에서 열린 파일을 보여 준다.",
    "ipcs는 공유 메모리·세마포어·메시지 큐를 보고 ipcrm은 지우며, strace는 시스템 호출을 추적한다."
   ],
   "sources": [
    {
     "title": "Linux man-pages - vmstat(8)",
     "url": "https://man7.org/linux/man-pages/man8/vmstat.8.html"
    },
    {
     "title": "Linux man-pages - lsof(8)",
     "url": "https://man7.org/linux/man-pages/man8/lsof.8.html"
    },
    {
     "title": "Linux man-pages - limits.conf(5)",
     "url": "https://man7.org/linux/man-pages/man5/limits.conf.5.html"
    }
   ]
  },
  {
   "id": "la2-u01-c18",
   "summary": "dnf가 패키지를 가져오는 저장소를 직접 등록하거나 만들고, 이력을 되돌리고, 문제를 찾는 방법을 다룬다. .repo 파일의 항목과 상황에 맞는 dnf 하위 명령을 묻는다.",
   "body": "## .repo 파일\n저장소 설정은 `/etc/yum.repos.d/` 에 확장자 `.repo` 로 둔다.\n\n```\n[local]\nname=Local Repository\nbaseurl=file:///srv/repo\nenabled=1\ngpgcheck=1\ngpgkey=file:///etc/pki/rpm-gpg/RPM-GPG-KEY-Rocky-9\n```\n\n| 항목 | 뜻 |\n|---|---|\n| `[local]` | 저장소 ID. 서로 겹치면 안 된다 |\n| `name` | 설명 이름 |\n| `baseurl` | 저장소 주소. `http://`, `https://`, `ftp://`, `file://` |\n| `mirrorlist` | 미러 서버 목록을 받아 올 주소. baseurl 대신 쓴다 |\n| `enabled` | 1 사용, 0 사용 안 함 |\n| `gpgcheck` | 1이면 패키지의 GPG 서명을 검사한다 |\n| `gpgkey` | 검사에 쓸 공개 키의 위치 |\n\n`file://` 뒤에 절대 경로 `/srv/repo` 가 이어져 빗금이 세 개가 된다.\n\n## 로컬 저장소 만들기\n- rpm 파일을 모은 디렉터리: `createrepo /srv/repo` 로 목록 정보(`repodata` 디렉터리)를 만든 뒤 `.repo` 파일을 등록한다. rpm을 더 넣으면 `createrepo --update /srv/repo` 로 갱신한다.\n- 설치 DVD의 ISO: `mount -o loop Rocky-9-dvd.iso /mnt/iso` 로 연결하고 `baseurl` 에 `file:///mnt/iso/BaseOS` 와 `file:///mnt/iso/AppStream` 을 각각 등록한다. `repodata` 가 이미 들어 있어 createrepo는 필요 없다.\n\nRocky Linux 9의 기본 저장소는 BaseOS(기본 시스템), AppStream(응용 프로그램), Extras다.\n\n**EPEL**(Extra Packages for Enterprise Linux)은 기본 저장소에 없는 패키지를 모은 추가 저장소로, `dnf install epel-release` 로 등록한다. EPEL 패키지는 CRB 저장소에 의존하는 것이 많아 CRB도 켜는 것이 좋다.\n\n## 저장소 켜고 끄기\n| 명령 | 하는 일 |\n|---|---|\n| `dnf repolist` | 켜진 저장소. `disabled` 는 꺼진 것, `all` 은 모두 |\n| `dnf config-manager --set-enabled crb` | 계속 켜 둔다 (`--set-disabled` 는 끄기) |\n| `dnf config-manager --add-repo 주소` | 저장소를 추가한다 |\n| `dnf --enablerepo=crb install 패키지` | **이번 한 번만** 켠다 |\n\n`config-manager` 는 `dnf-plugins-core` 패키지가 주는 플러그인이다.\n\n## 이력과 되돌리기\n| 명령 | 하는 일 |\n|---|---|\n| `dnf history` | 작업(트랜잭션) 번호와 내용의 목록 |\n| `dnf history info 5` | 5번 작업의 자세한 내용 |\n| `dnf history undo 5` | **5번 작업만** 반대로 실행한다 |\n| `dnf history rollback 5` | 5번 작업을 마친 때로, **그 뒤의 작업을 모두** 되돌린다 |\n| `dnf downgrade 패키지` | 패키지를 이전 버전으로 내린다 |\n\n## 모듈, 그룹, 캐시\n- **모듈(module)**: 한 프로그램의 여러 버전(스트림)을 골라 쓰는 방식이다. `dnf module list nginx` 로 보고 `dnf module enable nginx:1.24` 로 고른다. 다른 스트림으로 바꾸려면 먼저 `dnf module reset nginx` 를 실행한다.\n- **그룹**: `dnf group list`, `dnf group install \"그룹 이름\"` 으로 여러 패키지를 한꺼번에 설치한다.\n- `dnf clean all` 은 받아 둔 정보와 패키지 캐시를 지우고, `dnf makecache` 는 저장소 정보를 새로 받는다.\n\n## 문제 찾기\n| 상황 | 명령 |\n|---|---|\n| 명령이나 파일이 어느 패키지에 있는지 모름 (설치 전) | `dnf provides \"*/semanage\"` |\n| 설치된 파일이 속한 패키지 | `rpm -qf /etc/httpd/conf/httpd.conf` |\n| 설치된 뒤 파일이 바뀌었는지 | `rpm -V httpd-core` |\n\n`rpm -V` 는 바뀐 것이 없으면 아무것도 출력하지 않는다. `S.5....T.  c /etc/httpd/conf/httpd.conf` 는 설정 파일(c)의 크기(S), 내용의 다이제스트(5), 수정 시각(T)이 달라졌다는 뜻이다.\n\n> undo는 그 작업 하나, rollback은 그 뒤 전부. --enablerepo는 한 번, config-manager는 계속.",
   "keyPoints": [
    "저장소 파일은 /etc/yum.repos.d의 .repo이며 baseurl, enabled, gpgcheck, gpgkey 항목을 쓴다.",
    "rpm을 모은 디렉터리를 저장소로 쓰려면 createrepo로 repodata를 만든다.",
    "dnf history undo는 지정한 작업 하나를, rollback은 지정한 작업 뒤의 모든 작업을 되돌린다.",
    "--enablerepo는 그 명령에서만, dnf config-manager --set-enabled는 계속 저장소를 켠다.",
    "dnf provides는 파일이나 명령이 들어 있는 패키지를 저장소에서 찾는다.",
    "rpm -V 출력에서 S는 크기, 5는 내용의 다이제스트, T는 수정 시각이 바뀌었다는 뜻이다."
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
   "id": "la2-u01-c21",
   "summary": "C 소스가 실행 파일이 되는 과정과 gcc 옵션, Makefile의 구조, 정적·공유 라이브러리의 차이를 다룬다. 공유 라이브러리를 찾지 못할 때의 해결 방법이 자주 나온다.",
   "body": "## 컴파일과 링크\n소스(`.c`)를 **컴파일**하면 목적 파일(`.o`)이 되고, 목적 파일과 라이브러리를 **링크**하면 실행 파일이 된다.\n\n```\ngcc -c main.c add.c        main.o, add.o 생성\ngcc -o app main.o add.o    링크해 app 생성\ngcc -o app main.c add.c    두 단계를 한 번에\n```\n\n| 옵션 | 뜻 |\n|---|---|\n| `-c` | 링크하지 않고 목적 파일까지만 만든다 |\n| `-o 이름` | 출력 파일 이름. 없으면 실행 파일은 `a.out` |\n| `-I 경로` | 헤더 파일(`.h`)을 찾을 디렉터리를 더한다 |\n| `-L 경로` | 라이브러리를 찾을 디렉터리를 더한다 |\n| `-l이름` | 라이브러리를 링크한다. `-lm` 은 `libm`, 즉 앞의 lib와 확장자를 뺀다 |\n| `-O2` | 최적화 수준 |\n| `-g` | 디버깅 정보를 넣는다 (gdb로 추적할 때) |\n| `-Wall` | 주요 경고를 보여 준다 |\n\n- `fatal error: ~.h: No such file` : 헤더를 찾지 못했다. 개발 패키지(`-devel`)나 `-I` 를 확인한다.\n- `undefined reference to ~` : 링크 단계에서 함수의 본체를 찾지 못했다. 빠진 `.o` 나 `-l` 을 더한다.\n\n## Makefile\n```\napp: main.o add.o\n\tgcc -o app main.o add.o\nmain.o: main.c\n\tgcc -c main.c\nadd.o: add.c\n\tgcc -c add.c\nclean:\n\trm -f app main.o add.o\n```\n\n`대상: 의존 파일` 아래에 실행할 명령을 적는다. 명령 줄은 **탭**으로 시작해야 하며, 공백으로 시작하면 `missing separator` 오류가 난다.\n\n- `make` 만 치면 맨 위의 대상을 만든다. `make clean` 처럼 대상을 고를 수도 있다.\n- 대상보다 **나중에 바뀐 의존 파일**이 있을 때만 다시 만든다. 위 예에서 add.c만 고치면 add.o와 app만 다시 만들고 main.o는 그대로 쓴다.\n- `-n` 은 실행하지 않고 명령만 보여 주고, `-j4` 는 작업 4개를 동시에 실행한다.\n\n## 정적 라이브러리와 공유 라이브러리\n| 구분 | 정적(static) | 공유(shared) |\n|---|---|---|\n| 파일 | `lib이름.a` | `lib이름.so` |\n| 만들기 | `ar rcs libadd.a add.o` | `gcc -shared -fPIC -o libadd.so add.c` |\n| 링크 | 코드가 실행 파일에 복사된다 | 실행할 때 메모리에 올려 함께 쓴다 |\n| 실행 파일 | 크다. 라이브러리 파일이 없어도 실행된다 | 작다. 라이브러리 파일이 있어야 한다 |\n| 라이브러리를 고치면 | 다시 링크해야 한다 | 파일만 바꾸면 되는 경우가 많다 |\n\n둘 다 있으면 gcc는 공유 라이브러리를 먼저 고른다.\n\n## 공유 라이브러리를 찾지 못할 때\n`ldd app` 은 필요한 공유 라이브러리와 찾은 위치를 보여 준다. 찾지 못하면 `not found` 로 나오고, 실행하면 `cannot open shared object file` 오류가 난다.\n\n해결 순서(모든 사용자에게 계속 적용):\n1. 라이브러리가 있는 디렉터리를 `/etc/ld.so.conf` 나 `/etc/ld.so.conf.d/` 의 `.conf` 파일에 적는다.\n2. `ldconfig` 를 실행한다. 이 명령이 캐시 파일 `/etc/ld.so.cache` 를 다시 만든다.\n\n- `ldconfig -p` 는 캐시에 든 목록을 보여 준다.\n- 잠시만 쓰려면 `LD_LIBRARY_PATH=/opt/mylib ./app` 처럼 환경 변수로 지정한다. 이 경로는 캐시보다 먼저 찾는다.\n\n> 대문자 I는 Include, 대문자 L은 Library 경로, 소문자 l은 library 이름.",
   "keyPoints": [
    "gcc -c는 목적 파일까지만 만들고, -o는 출력 이름, -I는 헤더 경로, -L은 라이브러리 경로, -l은 라이브러리 이름이다.",
    "Makefile의 명령 줄은 탭으로 시작하며, make는 의존 파일이 대상보다 나중에 바뀐 것만 다시 만든다.",
    "정적 라이브러리는 .a로 실행 파일에 복사되고, 공유 라이브러리는 .so로 실행할 때 불러온다.",
    "ldd는 실행 파일에 필요한 공유 라이브러리와 그 위치를 보여 준다.",
    "라이브러리 경로를 /etc/ld.so.conf.d에 더한 뒤에는 ldconfig로 /etc/ld.so.cache를 갱신한다.",
    "LD_LIBRARY_PATH는 공유 라이브러리를 찾을 경로를 잠시 지정하는 환경 변수다."
   ],
   "sources": [
    {
     "title": "GCC Manual - Options for Linking",
     "url": "https://gcc.gnu.org/onlinedocs/gcc/Link-Options.html"
    },
    {
     "title": "GNU Make Manual",
     "url": "https://www.gnu.org/software/make/manual/make.html"
    },
    {
     "title": "Linux man-pages - ldconfig(8)",
     "url": "https://man7.org/linux/man-pages/man8/ldconfig.8.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "la1-u02-c01-q1",
   "conceptId": "la1-u02-c01",
   "type": "mc",
   "stem": "디스크 인터페이스에 대한 설명으로 옳은 것은?",
   "choices": [
    "SATA 컨트롤러에는 SAS 디스크를 그대로 연결해 쓸 수 있다",
    "SAS는 SCSI를 직렬 방식으로 바꾼 것으로 주로 서버에 쓴다",
    "NVMe 디스크는 리눅스에서 `/dev/sda` 로 인식된다",
    "SATA는 케이블 하나에 마스터와 슬레이브 두 대를 연결한다"
   ],
   "answer": 1,
   "explanation": "SAS(Serial Attached SCSI)는 병렬 SCSI를 직렬로 바꾼 서버용 규격이다. SAS 쪽에는 SATA 디스크를 연결할 수 있지만 그 반대는 되지 않는다. NVMe 디스크는 `/dev/nvme0n1` 같은 이름을 쓰고, 마스터와 슬레이브는 IDE(PATA)의 방식이다.",
   "difficulty": 2
  },
  {
   "id": "la1-u02-c01-q2",
   "conceptId": "la1-u02-c01",
   "type": "mc",
   "stem": "서버를 열지 않고 메모리 슬롯별로 꽂힌 메모리의 용량과 제조사를 확인하려고 한다. 가장 알맞은 명령은?",
   "choices": [
    "`cat /proc/meminfo`",
    "`lsblk`",
    "`lscpu`",
    "`dmidecode -t memory`"
   ],
   "answer": 3,
   "explanation": "`dmidecode` 는 펌웨어가 기록해 둔 하드웨어 정보를 읽으며 `-t memory` 로 메모리 슬롯 정보만 볼 수 있다. `/proc/meminfo` 는 전체 용량과 사용 현황만 보여 주고 슬롯이나 제조사는 나오지 않는다. `lsblk` 는 디스크와 파티션, `lscpu` 는 CPU 정보를 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "la1-u02-c01-q3",
   "conceptId": "la1-u02-c01",
   "type": "mc",
   "stem": "장치가 사용하는 인터럽트(IRQ) 번호와 발생 횟수를 확인할 수 있는 파일은?",
   "choices": [
    "`/proc/interrupts`",
    "`/proc/ioports`",
    "`/proc/dma`",
    "`/proc/cpuinfo`"
   ],
   "answer": 0,
   "explanation": "`/proc/interrupts` 에는 IRQ 번호마다 CPU별 발생 횟수와 사용하는 장치가 나온다. `/proc/ioports` 는 입출력 포트 주소, `/proc/dma` 는 DMA 채널, `/proc/cpuinfo` 는 CPU 모델과 기능을 담고 있다.",
   "difficulty": 1
  },
  {
   "id": "la1-u02-c01-q4",
   "conceptId": "la1-u02-c01",
   "type": "mc",
   "stem": "회전 속도가 10,000rpm인 하드 디스크의 평균 회전 지연 시간은?",
   "choices": [
    "약 1.5ms",
    "약 6ms",
    "약 3ms",
    "약 10ms"
   ],
   "answer": 2,
   "explanation": "60초 ÷ 10,000 = 0.006초이므로 한 바퀴 도는 데 6ms가 걸린다. 평균 회전 지연은 반 바퀴 도는 시간이므로 6 ÷ 2 = 3ms이다. 6ms는 한 바퀴 전체 시간, 즉 최대 지연이다.",
   "difficulty": 3
  },
  {
   "id": "la1-u02-c01-q5",
   "conceptId": "la1-u02-c01",
   "type": "short",
   "stem": "PCI 장치 목록과 함께 각 장치를 맡고 있는 커널 드라이버를 보려고 한다. 빈칸에 들어갈 명령을 쓰시오.",
   "code": "# (      ) -k",
   "answers": [
    [
     "lspci",
     "/usr/sbin/lspci",
     "/sbin/lspci"
    ]
   ],
   "explanation": "`lspci` 는 PCI 장치를 보여 주는 명령이고 `-k` 를 붙이면 장치별로 사용 중인 커널 드라이버와 쓸 수 있는 모듈이 함께 나온다. USB 장치는 `lsusb` 로 본다.",
   "difficulty": 2
  },
  {
   "id": "la1-u02-c07-q1",
   "conceptId": "la1-u02-c07",
   "type": "mc",
   "stem": "`rd.break` 로 부팅해 root 암호를 재설정하려고 한다. 셸이 열린 뒤의 작업 순서로 알맞은 것은?",
   "code": "(가) passwd root\n(나) chroot /sysroot\n(다) touch /.autorelabel\n(라) mount -o remount,rw /sysroot",
   "choices": [
    "(나) → (라) → (가) → (다)",
    "(가) → (라) → (나) → (다)",
    "(라) → (가) → (나) → (다)",
    "(라) → (나) → (가) → (다)"
   ],
   "answer": 3,
   "explanation": "실제 루트는 `/sysroot` 에 읽기 전용으로 붙어 있으므로 먼저 쓰기 가능으로 다시 마운트하고, chroot로 들어간 다음 passwd를 실행한다. 마지막에 SELinux 문맥을 다시 붙이도록 `/.autorelabel` 을 만든다. chroot보다 passwd를 먼저 하면 실제 시스템이 아니라 initramfs 안에서 실행하게 된다.",
   "difficulty": 2
  },
  {
   "id": "la1-u02-c07-q2",
   "conceptId": "la1-u02-c07",
   "type": "mc",
   "stem": "rescue 타깃과 emergency 타깃에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "rescue 타깃은 로컬 파일 시스템을 마운트하고 기본적인 서비스만 띄운다",
    "emergency 타깃은 rescue 타깃보다 더 적은 것만 시작한다",
    "두 타깃은 root 암호를 묻지 않으므로 암호를 잊었을 때 쓴다",
    "커널 매개변수 `systemd.unit=` 으로 둘 중 하나를 골라 부팅할 수 있다"
   ],
   "answer": 2,
   "explanation": "두 타깃은 모두 셸을 열기 전에 root 암호를 묻는다. 암호를 잊었다면 `rd.break` 로 initramfs 단계에서 멈춰 재설정한다. emergency는 루트만 읽기 전용으로 두는 가장 작은 환경이라 fstab 오류를 고칠 때 알맞다.",
   "difficulty": 2
  },
  {
   "id": "la1-u02-c07-q3",
   "conceptId": "la1-u02-c07",
   "type": "mc",
   "stem": "Rocky Linux 9에서 설치된 모든 커널의 부팅 인자에 `quiet` 를 계속 적용되도록 추가하는 명령은?",
   "choices": [
    "`grub2-reboot quiet`",
    "`grubby --update-kernel=ALL --args=\"quiet\"`",
    "`grubby --info=ALL --args=\"quiet\"`",
    "`grub2-set-default \"quiet\"`"
   ],
   "answer": 1,
   "explanation": "`grubby --update-kernel=ALL --args=` 가 모든 부팅 항목의 커널 인자에 값을 더한다. `--info` 는 항목 정보를 보여 주는 옵션이다. `grub2-set-default` 와 `grub2-reboot` 는 인자가 아니라 부팅할 항목을 정하는 명령이다.",
   "difficulty": 3
  },
  {
   "id": "la1-u02-c07-q4",
   "conceptId": "la1-u02-c07",
   "type": "mc",
   "stem": "`/etc/default/grub` 에 `GRUB_DEFAULT=saved` 가 있는 서버에서, 새 커널(1번 항목)을 다음 부팅에 한 번만 시험하고 그 뒤에는 원래 기본 항목으로 돌아가게 하려고 한다. 알맞은 명령은?",
   "choices": [
    "`grub2-reboot 1`",
    "`grub2-set-default 1`",
    "`grub2-install 1`",
    "`grub2-setpassword 1`"
   ],
   "answer": 0,
   "explanation": "`grub2-reboot` 는 다음 부팅 한 번에만 쓸 항목을 정한다. `grub2-set-default` 는 그 뒤의 부팅에도 계속 적용된다. `grub2-install` 은 부트 로더 설치, `grub2-setpassword` 는 메뉴 편집 암호 설정에 쓴다.",
   "difficulty": 2
  },
  {
   "id": "la1-u02-c07-q5",
   "conceptId": "la1-u02-c07",
   "type": "short",
   "stem": "디스크 컨트롤러를 바꾼 뒤 필요한 드라이버가 들어가도록 현재 커널의 initramfs 파일을 덮어써 다시 만들려고 한다. 빈칸에 들어갈 명령을 쓰시오.",
   "code": "# (      ) -f",
   "answers": [
    [
     "dracut",
     "/usr/bin/dracut",
     "/sbin/dracut",
     "/usr/sbin/dracut"
    ]
   ],
   "explanation": "레드햇 계열에서 initramfs를 만드는 도구는 `dracut` 이다. 파일이 이미 있으면 오류가 나므로 `-f`(force)로 덮어쓴다. 만들어진 파일의 내용은 `lsinitrd` 로 확인한다.",
   "difficulty": 2
  },
  {
   "id": "la1-u02-c08-q1",
   "conceptId": "la1-u02-c08",
   "type": "mc",
   "stem": "httpd 서비스를 지금 바로 시작하고 부팅할 때도 자동으로 시작되게 하는 명령은?",
   "choices": [
    "`systemctl start httpd`",
    "`systemctl enable httpd`",
    "`systemctl enable --now httpd`",
    "`systemctl reload httpd`"
   ],
   "answer": 2,
   "explanation": "`enable` 은 부팅할 때의 자동 시작만 등록하고 지금 상태는 바꾸지 않는다. `--now` 를 붙이면 지금 시작까지 한다. `start` 는 지금만 시작하고, `reload` 는 실행 중인 서비스가 설정을 다시 읽게 한다.",
   "difficulty": 1
  },
  {
   "id": "la1-u02-c08-q2",
   "conceptId": "la1-u02-c08",
   "type": "mc",
   "stem": "다음 결과가 나온 원인을 없애고 서비스를 자동 시작으로 등록하려면 먼저 실행해야 하는 명령은?",
   "code": "# systemctl enable httpd\nFailed to enable unit: Unit file /etc/systemd/system/httpd.service is masked.",
   "choices": [
    "`systemctl unmask httpd`",
    "`systemctl daemon-reload`",
    "`systemctl disable httpd`",
    "`systemctl restart httpd`"
   ],
   "answer": 0,
   "explanation": "유닛이 mask되면 `/etc/systemd/system` 의 파일이 `/dev/null` 로 링크되어 enable도 start도 되지 않는다. `unmask` 로 풀고 나서 enable한다. `daemon-reload` 는 유닛 파일을 고친 뒤에 쓰며 mask를 풀지 못한다.",
   "difficulty": 2
  },
  {
   "id": "la1-u02-c08-q3",
   "conceptId": "la1-u02-c08",
   "type": "mc",
   "stem": "관리자가 `/etc/systemd/system/myapp.service` 의 `ExecStart` 를 고쳤다. 바뀐 내용으로 서비스를 다시 띄우는 순서로 알맞은 것은?",
   "choices": [
    "`systemctl reload myapp` 만 실행한다",
    "`systemctl daemon-reload` 를 실행한 뒤 `systemctl restart myapp` 을 실행한다",
    "`systemctl enable myapp` 을 실행한 뒤 `systemctl status myapp` 을 실행한다",
    "`systemctl mask myapp` 을 실행한 뒤 `systemctl start myapp` 을 실행한다"
   ],
   "answer": 1,
   "explanation": "유닛 파일이 바뀌면 `daemon-reload` 로 systemd가 파일을 다시 읽게 한 다음 서비스를 다시 시작한다. `reload` 는 서비스 프로그램이 자기 설정 파일을 다시 읽게 하는 명령이라 유닛 파일의 변경과는 다르다. mask된 서비스는 시작할 수 없다.",
   "difficulty": 2
  },
  {
   "id": "la1-u02-c08-q4",
   "conceptId": "la1-u02-c08",
   "type": "mc",
   "stem": "다음 유닛 파일에 대한 설명으로 옳지 않은 것은?",
   "code": "[Unit]\nDescription=Report\nAfter=mariadb.service\nWants=redis.service\n\n[Service]\nUser=report\nExecStart=/opt/report/run.sh\nRestart=on-failure\n\n[Install]\nWantedBy=multi-user.target",
   "choices": [
    "enable하면 `multi-user.target.wants` 디렉터리에 링크가 생긴다",
    "프로그램은 report 사용자의 권한으로 실행된다",
    "redis.service가 시작에 실패해도 이 서비스는 시작을 계속한다",
    "이 서비스를 시작하면 `After` 때문에 mariadb.service도 함께 시작된다"
   ],
   "answer": 3,
   "explanation": "`After` 는 둘 다 시작할 때의 순서만 정하고 상대를 시작시키지 않는다. 함께 시작하게 하려면 `Requires` 나 `Wants` 에 적어야 한다. `Wants` 는 약한 의존이므로 redis가 실패해도 이 서비스는 시작한다.",
   "difficulty": 3
  },
  {
   "id": "la1-u02-c08-q5",
   "conceptId": "la1-u02-c08",
   "type": "mc",
   "stem": "옛 명령 `chkconfig httpd on` 과 같은 일을 하는 것은?",
   "choices": [
    "`systemctl start httpd`",
    "`systemctl is-enabled httpd`",
    "`systemctl enable httpd`",
    "`systemctl list-units httpd`"
   ],
   "answer": 2,
   "explanation": "`chkconfig 서비스 on` 은 부팅할 때의 자동 시작을 켜는 명령이므로 `systemctl enable` 과 대응한다. `systemctl start` 는 옛 `service httpd start` 에 대응하며, `is-enabled` 는 자동 시작 여부를 확인만 한다.",
   "difficulty": 2
  },
  {
   "id": "la1-u02-c08-q6",
   "conceptId": "la1-u02-c08",
   "type": "short",
   "stem": "systemd에서 cron처럼 정해진 시각이나 간격에 다른 유닛을 실행하는 유닛의 종류(확장자 이름)를 쓰시오.",
   "answers": [
    [
     "timer",
     ".timer",
     "타이머",
     "timer unit",
     "timer 유닛",
     "타이머 유닛"
    ]
   ],
   "explanation": "`.timer` 유닛은 시각이나 간격을 정해 두고 때가 되면 연결된 유닛(보통 이름이 같은 `.service`)을 실행한다. `.socket` 은 접속이 들어올 때, `.target` 은 여러 유닛을 묶을 때 쓴다.",
   "difficulty": 2
  },
  {
   "id": "la1-u02-c15-q1",
   "conceptId": "la1-u02-c15",
   "type": "mc",
   "stem": "다음 스크립트를 `bash t.sh \"a b\" c` 로 실행한 결과는?",
   "code": "#!/bin/bash\nfor x in \"$@\"; do\n  echo -n \"[$x]\"\ndone\necho \" $#\"",
   "choices": [
    "`[a][b][c] 3`",
    "`[a b c] 1`",
    "`[a b][c] 2`",
    "`[a b][c] 3`"
   ],
   "answer": 2,
   "explanation": "큰따옴표로 묶은 `\"a b\"` 는 인수 하나이므로 인수는 모두 두 개다. `\"$@\"` 는 인수를 하나씩 그대로 펼치므로 `a b` 와 `c` 가 따로 출력된다. `\"$*\"` 였다면 `[a b c]` 로 한 번만 출력된다.",
   "difficulty": 2
  },
  {
   "id": "la1-u02-c15-q2",
   "conceptId": "la1-u02-c15",
   "type": "mc",
   "stem": "다음 스크립트의 출력은?",
   "code": "i=0; s=0\nuntil [ $i -ge 10 ]; do\n  i=$((i + 1))\n  [ $((i % 2)) -eq 0 ] && continue\n  [ $i -gt 7 ] && break\n  s=$((s + i))\ndone\necho \"$i $s\"",
   "choices": [
    "`10 25`",
    "`9 16`",
    "`7 16`",
    "`8 16`"
   ],
   "answer": 1,
   "explanation": "i가 짝수면 continue로 건너뛰고, 홀수 1, 3, 5, 7은 더해져 s는 16이 된다. i가 8이면 건너뛰고 9일 때 7보다 크므로 더하기 전에 break한다. 그래서 9와 16이 출력된다.",
   "difficulty": 3
  },
  {
   "id": "la1-u02-c15-q3",
   "conceptId": "la1-u02-c15",
   "type": "mc",
   "stem": "다음 스크립트의 출력은?",
   "code": "f() {\n  [ $(($1 % 3)) -eq 0 ] && return 0\n  return 4\n}\ns=0\nfor i in 1 2 3 4 5 6; do\n  f $i || s=$((s + i))\ndone\nf 5\necho \"$s $?\"",
   "choices": [
    "`12 4`",
    "`9 0`",
    "`12 0`",
    "`21 4`"
   ],
   "answer": 0,
   "explanation": "함수는 3의 배수면 0(성공), 아니면 4를 돌려준다. `||` 뒤는 앞이 실패했을 때만 실행되므로 1 + 2 + 4 + 5 = 12가 된다. 마지막에 부른 `f 5` 가 4를 돌려주므로 `$?` 는 4다.",
   "difficulty": 3
  },
  {
   "id": "la1-u02-c15-q4",
   "conceptId": "la1-u02-c15",
   "type": "mc",
   "stem": "`grep -E '^[0-9]{3}-?[A-Z]+$' list` 를 실행했을 때 출력되는 줄은?",
   "choices": [
    "`12-AB`",
    "`1234-AB`",
    "`123-`",
    "`123AB`"
   ],
   "answer": 3,
   "explanation": "숫자 정확히 세 개로 시작하고, `-` 는 없거나 한 번 나오며, 대문자가 한 개 이상 이어진 뒤 줄이 끝나야 한다. `123AB` 는 `-` 가 없는 경우로 맞는다. 숫자가 두 개나 네 개인 줄과, 대문자가 하나도 없는 `123-` 는 맞지 않는다.",
   "difficulty": 2
  },
  {
   "id": "la1-u02-c15-q5",
   "conceptId": "la1-u02-c15",
   "type": "mc",
   "stem": "파일 score의 내용이 아래와 같을 때 `awk '$3==\"seoul\"{s+=$2; n++} END{print n, s/n}' score` 의 출력은?",
   "code": "kim 80 seoul\nlee 65 busan\npark 90 seoul\nchoi 70 seoul",
   "choices": [
    "`4 76.25`",
    "`3 240`",
    "`3 80`",
    "`1 80`"
   ],
   "answer": 2,
   "explanation": "세 번째 필드가 seoul인 줄만 골라 두 번째 필드를 더하고 개수를 센다. 해당하는 줄은 80, 90, 70의 세 줄이므로 합은 240, 평균은 80이다. END 부분은 모든 줄을 읽은 뒤 한 번만 실행된다.",
   "difficulty": 2
  },
  {
   "id": "la1-u02-c15-q6",
   "conceptId": "la1-u02-c15",
   "type": "short",
   "stem": "다음 명령을 실행했을 때 출력되는 두 값을 차례로 쓰시오.",
   "code": "a=(10 20 30 40)\necho ${#a[@]}      # ①\necho ${a[2]}       # ②",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "4"
    ],
    [
     "30"
    ]
   ],
   "explanation": "`${#a[@]}` 는 배열 원소의 개수이므로 4다. 배열 번호는 0부터 시작하므로 `${a[2]}` 는 세 번째 원소인 30이다.",
   "difficulty": 2
  },
  {
   "id": "la1-u03-c07-q1",
   "conceptId": "la1-u03-c07",
   "type": "mc",
   "stem": "연결 lan1에는 192.168.10.5/24가 설정되어 있다. 이 주소를 그대로 두고 192.168.10.6/24를 더하는 명령은? (이어서 `nmcli con up lan1` 을 실행한다)",
   "choices": [
    "`nmcli con modify lan1 ipv4.addresses 192.168.10.6/24`",
    "`nmcli con modify lan1 -ipv4.addresses 192.168.10.6/24`",
    "`nmcli con modify lan1 ipv4.gateway 192.168.10.6`",
    "`nmcli con modify lan1 +ipv4.addresses 192.168.10.6/24`"
   ],
   "answer": 3,
   "explanation": "항목 이름 앞에 `+` 를 붙이면 기존 값에 새 값을 더한다. `+` 없이 쓰면 기존 주소가 192.168.10.6으로 바뀌고, `-` 를 붙이면 그 값을 뺀다. `ipv4.gateway` 는 기본 게이트웨이를 정하는 항목이다.",
   "difficulty": 2
  },
  {
   "id": "la1-u03-c07-q2",
   "conceptId": "la1-u03-c07",
   "type": "mc",
   "stem": "관리자가 편집기로 `/etc/NetworkManager/system-connections/lan1.nmconnection` 의 주소를 고쳤다. 재부팅하지 않고 적용하는 방법으로 알맞은 것은?",
   "choices": [
    "`nmcli con reload` 를 실행한 뒤 `nmcli con up lan1` 을 실행한다",
    "`nmcli dev status` 를 실행한 뒤 `nmcli con show lan1` 을 실행한다",
    "파일 권한을 644로 바꾸면 자동으로 적용된다",
    "`nmcli con add con-name lan1` 을 실행한다"
   ],
   "answer": 0,
   "explanation": "NetworkManager는 연결 파일의 변경을 스스로 감시하지 않으므로 `con reload` 로 다시 읽게 한 뒤 `con up` 으로 활성화한다. `dev status` 와 `con show` 는 상태를 보여 줄 뿐이다. 권한을 644로 바꾸면 다른 사용자가 읽을 수 있게 되어 오히려 파일이 무시된다.",
   "difficulty": 2
  },
  {
   "id": "la1-u03-c07-q3",
   "conceptId": "la1-u03-c07",
   "type": "mc",
   "stem": "아래와 같이 설정된 서버에서 `ping www.example.com` 을 실행하면 어느 주소로 보내는가?",
   "code": "# /etc/nsswitch.conf\nhosts: files dns\n\n# /etc/hosts\n10.0.0.9   www.example.com\n\n# /etc/resolv.conf\nnameserver 10.0.0.2\n\n(DNS 서버 10.0.0.2에 등록된 www.example.com 의 주소는 203.0.113.5)",
   "choices": [
    "203.0.113.5",
    "10.0.0.2",
    "10.0.0.9",
    "두 주소가 달라 이름 해석에 실패한다"
   ],
   "answer": 2,
   "explanation": "`hosts: files dns` 이므로 `/etc/hosts` 를 먼저 찾고, 거기에 있으면 DNS에 묻지 않는다. 그래서 10.0.0.9로 보낸다. 10.0.0.2는 DNS 서버의 주소이며, 순서가 `dns files` 라면 203.0.113.5가 된다.",
   "difficulty": 2
  },
  {
   "id": "la1-u03-c07-q4",
   "conceptId": "la1-u03-c07",
   "type": "mc",
   "stem": "랜카드 두 개를 하나의 인터페이스처럼 묶어, 평소에는 하나만 쓰고 그것이 고장 나면 다른 하나가 이어받게 하려고 한다. 알맞은 구성은?",
   "choices": [
    "브리지(bridge) 구성",
    "본딩(bonding)의 active-backup 모드",
    "점보 프레임 설정",
    "한 인터페이스에 IP 주소 두 개 설정"
   ],
   "answer": 1,
   "explanation": "본딩은 여러 랜카드를 하나처럼 묶는 기능이고 active-backup 모드는 하나만 활성으로 두고 나머지를 예비로 둔다. 브리지는 여러 인터페이스를 스위치처럼 이어 주는 것이라 목적이 다르다. 점보 프레임은 MTU를 키우는 것이고, IP를 두 개 주어도 랜카드 고장에는 대비하지 못한다.",
   "difficulty": 2
  },
  {
   "id": "la1-u03-c07-q5",
   "conceptId": "la1-u03-c07",
   "type": "short",
   "stem": "DHCP를 쓰지 않고 고정 IP를 쓰도록 하려고 한다. 빈칸에 들어갈 값을 쓰시오.",
   "code": "nmcli con modify lan1 ipv4.addresses 192.168.10.5/24 ipv4.method (      )",
   "answers": [
    [
     "manual"
    ]
   ],
   "explanation": "`ipv4.method` 가 `manual` 이면 적어 둔 주소를 쓰고, `auto` 이면 DHCP로 주소를 받는다. `manual` 은 주소가 하나 이상 있어야 설정할 수 있다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c03-q1",
   "conceptId": "la2-u01-c03",
   "type": "mc",
   "stem": "`/etc/shadow` 에 아래 줄이 있다. 20878이 2027년 3월 1일일 때, lee의 암호가 만료되는 날은?",
   "code": "lee:$6$Qx...:20878:0:60:7:10::",
   "choices": [
    "2027년 4월 23일",
    "2027년 4월 30일",
    "2027년 5월 10일",
    "만료되지 않는다"
   ],
   "answer": 1,
   "explanation": "다섯 번째 필드가 최대 사용 일수 60이므로 3월 1일에 60일을 더한 4월 30일에 암호가 만료된다. 4월 23일은 경고가 시작되는 날(7일 전), 5월 10일은 유예 일수 10일이 끝나는 날이다. 여덟 번째 필드가 비어 있는 것은 계정 만료일이 없다는 뜻이지 암호가 만료되지 않는다는 뜻이 아니다.",
   "difficulty": 3
  },
  {
   "id": "la2-u01-c03-q2",
   "conceptId": "la2-u01-c03",
   "type": "mc",
   "stem": "kim의 암호를 60일마다 바꾸게 하고, 만료 10일 전부터 경고하며, 계정은 2027년 12월 31일에 만료되도록 하는 명령은?",
   "choices": [
    "`chage -m 60 -W 10 -E 2027-12-31 kim`",
    "`chage -M 60 -I 10 -E 2027-12-31 kim`",
    "`chage -M 60 -W 10 -d 2027-12-31 kim`",
    "`chage -M 60 -W 10 -E 2027-12-31 kim`"
   ],
   "answer": 3,
   "explanation": "최대 사용 일수는 `-M`, 경고 일수는 `-W`, 계정 만료일은 `-E` 다. `-m` 은 최소 사용 일수, `-I` 는 만료 뒤 유예 일수, `-d` 는 마지막 변경일을 바꾸는 옵션이다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c03-q3",
   "conceptId": "la2-u01-c03",
   "type": "mc",
   "stem": "퇴사한 직원의 계정 kim을 지우지 않고 막으려고 한다. kim은 SSH 공개 키로도 로그인해 왔다. 암호와 SSH 키 로그인을 모두 막는 방법으로 가장 알맞은 것은?",
   "choices": [
    "`usermod -e 1 kim`",
    "`passwd -l kim`",
    "`usermod -L kim`",
    "`chage -W 0 kim`"
   ],
   "answer": 0,
   "explanation": "`usermod -e 1` 은 계정 만료일을 지난 날짜로 두어 계정 자체를 쓸 수 없게 한다. `passwd -l` 과 `usermod -L` 은 암호 앞에 `!` 를 붙여 암호 로그인만 막으므로 SSH 키 로그인이 남을 수 있다. `chage -W 0` 은 만료 경고 일수를 바꿀 뿐이다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c03-q4",
   "conceptId": "la2-u01-c03",
   "type": "mc",
   "stem": "`/etc/login.defs` 의 `PASS_MAX_DAYS` 를 99999에서 90으로 고쳤다. 이에 대한 설명으로 옳은 것은?",
   "choices": [
    "모든 기존 계정의 최대 사용 일수가 곧바로 90으로 바뀐다",
    "root 계정의 최대 사용 일수만 90으로 바뀐다",
    "이후에 새로 만드는 계정에 적용되고, 기존 계정은 `chage -M` 으로 따로 바꿔야 한다",
    "`pwconv` 를 실행할 때까지 새 계정에도 적용되지 않는다"
   ],
   "answer": 2,
   "explanation": "`login.defs` 의 암호 기간 항목은 계정을 만들 때 한 번만 쓰인다. 이미 만든 계정의 값은 `/etc/shadow` 에 적혀 있으므로 `chage -M 90 사용자` 로 바꾼다. `useradd` 는 따로 변환하지 않아도 바뀐 값을 읽는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c03-q5",
   "conceptId": "la2-u01-c03",
   "type": "mc",
   "stem": "계정 관리 명령과 하는 일의 연결로 옳지 않은 것은?",
   "choices": [
    "`pwck` - `/etc/passwd` 와 `/etc/shadow` 의 형식을 검사한다",
    "`pwunconv` - 암호를 `/etc/passwd` 에서 `/etc/shadow` 로 분리한다",
    "`vigr` - 파일을 잠그고 `/etc/group` 을 편집한다",
    "`newusers` - 파일에 적힌 여러 계정을 한꺼번에 만든다"
   ],
   "answer": 1,
   "explanation": "암호를 `/etc/shadow` 로 분리하는 것은 `pwconv` 다. `pwunconv` 는 반대로 암호를 `/etc/passwd` 로 되돌리고 `/etc/shadow` 를 없앤다. 그룹 파일에는 `grpconv` 와 `grpunconv` 를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c03-q6",
   "conceptId": "la2-u01-c03",
   "type": "short",
   "stem": "표준 입력으로 `이름:암호` 형식을 받아 암호를 바꾸는 명령이다. 빈칸에 들어갈 명령을 쓰시오.",
   "code": "# echo \"kim:New-Pass27\" | (      )",
   "answers": [
    [
     "chpasswd",
     "/usr/sbin/chpasswd",
     "/sbin/chpasswd"
    ]
   ],
   "explanation": "`chpasswd` 는 `이름:암호` 줄을 읽어 여러 사용자의 암호를 한꺼번에 바꾼다. `newusers` 는 `/etc/passwd` 와 같은 7필드 형식의 파일을 읽어 계정을 만드는 명령이다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c07-q1",
   "conceptId": "la2-u01-c07",
   "type": "mc",
   "stem": "다음은 `getfacl plan.txt` 의 결과에서 effective 표시를 지운 것이다. 사용자 lee가 이 파일에 대해 실제로 갖는 권한은? (lee는 소유자가 아니다)",
   "code": "# file: plan.txt\n# owner: root\n# group: root\nuser::rw-\nuser:lee:rwx\ngroup::r--\ngroup:dev:rw-\nmask::r-x\nother::---",
   "choices": [
    "`rwx`",
    "`r-x`",
    "`rw-`",
    "`r--`"
   ],
   "answer": 1,
   "explanation": "이름을 적어 추가한 사용자의 권한은 마스크를 넘을 수 없다. lee 항목 rwx와 마스크 r-x에 모두 있는 권한은 r과 x이므로 실제 권한은 r-x다. dev 그룹은 rw-와 r-x에서 겹치는 r만 갖는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c07-q2",
   "conceptId": "la2-u01-c07",
   "type": "mc",
   "stem": "`setfacl -m u:kim:rw data` 로 ACL을 건 파일에 `chmod 640 data` 를 실행했다. 그 결과로 옳은 것은?",
   "choices": [
    "소유 그룹의 권한만 바뀌고 kim은 계속 읽고 쓸 수 있다",
    "kim의 ACL 항목이 지워진다",
    "ACL이 있는 파일이므로 chmod가 오류를 낸다",
    "마스크가 `r--` 이 되어 kim은 실제로 읽기만 할 수 있다"
   ],
   "answer": 3,
   "explanation": "ACL이 있는 파일에서 chmod의 그룹 자리(640의 4)는 마스크를 바꾼다. 마스크가 r--이 되면 kim 항목은 rw-로 남아 있어도 실제 권한은 r--로 줄어든다. 다시 쓰게 하려면 `setfacl -m m::rw data` 로 마스크를 넓힌다.",
   "difficulty": 3
  },
  {
   "id": "la2-u01-c07-q3",
   "conceptId": "la2-u01-c07",
   "type": "mc",
   "stem": "앞으로 `/data` 안에 새로 만드는 파일과 디렉터리가 자동으로 kim의 읽기·쓰기·실행 ACL을 물려받게 하는 명령은?",
   "choices": [
    "`setfacl -R -m u:kim:rwx /data`",
    "`setfacl -k -m u:kim:rwx /data`",
    "`setfacl -d -m u:kim:rwx /data`",
    "`setfacl -x u:kim /data`"
   ],
   "answer": 2,
   "explanation": "`-d` 는 디렉터리에 기본 ACL을 걸어 새로 만드는 것이 물려받게 한다. `-R` 은 지금 있는 파일과 디렉터리에만 적용되고 나중에 만드는 것에는 영향을 주지 않는다. `-k` 는 기본 ACL을 지우고, `-x` 는 항목 하나를 지우는 옵션이다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c07-q4",
   "conceptId": "la2-u01-c07",
   "type": "mc",
   "stem": "root가 파일을 지우려는데 아래와 같이 실패했다. 지우려면 먼저 실행해야 하는 명령은?",
   "code": "# rm -f old.conf\nrm: cannot remove 'old.conf': Operation not permitted\n# lsattr old.conf\n----i---------e------- old.conf",
   "choices": [
    "`chattr -i old.conf`",
    "`chmod 777 old.conf`",
    "`setfacl -b old.conf`",
    "`chattr -e old.conf`"
   ],
   "answer": 0,
   "explanation": "`i`(immutable) 속성이 있으면 root도 파일을 고치거나 지울 수 없으므로 `chattr -i` 로 먼저 푼다. 이 오류는 rwx 권한이나 ACL 때문이 아니므로 `chmod` 와 `setfacl` 로는 해결되지 않는다. `e` 는 파일이 익스텐트(extent) 방식으로 저장된다는 표시다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c07-q5",
   "conceptId": "la2-u01-c07",
   "type": "mc",
   "stem": "로그 파일 `/var/log/app.log` 에 새 내용을 덧붙이는 것만 허용하고, 기존 내용을 고치거나 파일을 지우는 것은 막으려고 한다. 알맞은 명령은?",
   "choices": [
    "`chattr +i /var/log/app.log`",
    "`chattr +a /var/log/app.log`",
    "`chattr +A /var/log/app.log`",
    "`chattr +d /var/log/app.log`"
   ],
   "answer": 1,
   "explanation": "소문자 `a` 는 append only로 덧붙이기만 허용한다. `i` 를 걸면 덧붙이기까지 막혀 로그가 쌓이지 않는다. 대문자 `A` 는 접근 시각을 기록하지 않는 속성이고 `d` 는 dump 백업에서 빼는 속성이다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c07-q6",
   "conceptId": "la2-u01-c07",
   "type": "short",
   "stem": "파일 report에 추가했던 ACL을 모두 지워 원래의 기본 권한만 남기려고 한다. 빈칸에 들어갈 옵션을 쓰시오.",
   "code": "# setfacl (      ) report",
   "answers": [
    [
     "-b",
     "b",
     "--remove-all"
    ]
   ],
   "explanation": "`-b`(`--remove-all`)는 추가한 ACL 항목을 모두 지운다. `-x` 는 지정한 항목 하나만 지우고, `-k` 는 기본 ACL만 지운다.",
   "difficulty": 1
  },
  {
   "id": "la2-u01-c12-q1",
   "conceptId": "la2-u01-c12",
   "type": "mc",
   "stem": "ext4인 `/home` 에서 사용자 han의 용량을 소프트 200MB, 하드 250MB로 제한하고 파일 수는 제한하지 않으려고 한다. 알맞은 명령은?",
   "choices": [
    "`setquota -u han 200 250 0 0 /home`",
    "`setquota -u han 0 0 204800 256000 /home`",
    "`setquota -u han 204800 256000 0 0 /home`",
    "`setquota -u han 256000 204800 0 0 /home`"
   ],
   "answer": 2,
   "explanation": "값은 블록 소프트, 블록 하드, 아이노드 소프트, 아이노드 하드 순서이고 블록 단위는 1KB다. 200 × 1024 = 204800, 250 × 1024 = 256000이며 제한이 없으면 0을 쓴다. 200과 250을 그대로 쓰면 200KB와 250KB가 되고, 뒤의 두 자리에 쓰면 파일 수 한도가 된다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c12-q2",
   "conceptId": "la2-u01-c12",
   "type": "mc",
   "stem": "다음 `repquota /home` 결과에 대한 설명으로 옳은 것은?",
   "code": "                    Block limits               File limits\nUser      used    soft    hard  grace    used  soft  hard  grace\nyoon  +- 71680   61440   81920  2days      40   100   120\njang  -- 30720   61440   81920             99   100   120",
   "choices": [
    "yoon은 하드 한도를 넘어 더는 파일을 저장할 수 없다",
    "yoon은 용량 소프트 한도를 넘었고 2일 안에 줄이지 않으면 더 쓸 수 없게 된다",
    "yoon은 파일 수 소프트 한도를 넘었다",
    "jang은 파일을 하나도 더 만들 수 없다"
   ],
   "answer": 1,
   "explanation": "첫째 기호가 `+` 이므로 yoon은 용량의 소프트 한도(61440)를 넘었고, 하드 한도(81920)까지는 아직 쓸 수 있다. 유예 기간은 2일 남았다. 둘째 기호는 `-` 이므로 파일 수는 한도 안이다. jang은 파일이 99개라 하드 한도 120개까지 더 만들 수 있다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c12-q3",
   "conceptId": "la2-u01-c12",
   "type": "mc",
   "stem": "XFS인 `/data` 에서 사용자 min의 파일 수를 소프트 500개, 하드 600개로 제한하는 명령은?",
   "choices": [
    "`xfs_quota -x -c 'limit bsoft=500 bhard=600 min' /data`",
    "`xfs_quota -x -c 'report isoft=500 ihard=600 min' /data`",
    "`xfs_quota -x -c 'limit -g isoft=500 ihard=600 min' /data`",
    "`xfs_quota -x -c 'limit isoft=500 ihard=600 min' /data`"
   ],
   "answer": 3,
   "explanation": "파일 수는 아이노드(inode) 수로 제한하므로 `isoft` 와 `ihard` 를 쓴다. `bsoft` 와 `bhard` 는 용량 한도다. `report` 는 사용량을 보여 주는 명령이고, `-g` 를 붙이면 사용자가 아니라 그룹의 한도가 된다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c12-q4",
   "conceptId": "la2-u01-c12",
   "type": "mc",
   "stem": "이미 한도를 정해 둔 사용자 kim의 쿼터 설정을 새 사용자 choi와 jung에게 그대로 복사하는 명령은?",
   "choices": [
    "`edquota -p kim choi jung`",
    "`edquota -t kim choi jung`",
    "`repquota -p kim choi jung`",
    "`quotacheck -p kim choi jung`"
   ],
   "answer": 0,
   "explanation": "`edquota -p 원본 대상...` 은 원본 사용자의 한도를 대상 사용자들에게 복사한다. `edquota -t` 는 유예 기간을 고치고, `repquota` 는 사용량을 보고하며, `quotacheck` 는 사용량을 조사해 쿼터 파일을 만든다.",
   "difficulty": 1
  },
  {
   "id": "la2-u01-c12-q5",
   "conceptId": "la2-u01-c12",
   "type": "mc",
   "stem": "용량 한도가 소프트 500MB, 하드 600MB이고 유예 기간이 7일인 사용자가 3월 1일부터 550MB를 쓰고 있다. 파일을 지우지 않았다면 3월 10일에 이 사용자의 상태는?",
   "choices": [
    "하드 한도보다 적으므로 600MB까지 계속 저장할 수 있다",
    "소프트 한도를 넘긴 파일이 자동으로 지워진다",
    "유예 기간이 지났으므로 사용량을 소프트 한도 아래로 줄일 때까지 더 저장할 수 없다",
    "유예 기간이 7일 더 늘어난다"
   ],
   "answer": 2,
   "explanation": "소프트 한도를 넘은 채 유예 기간이 끝나면 소프트 한도가 하드 한도처럼 적용되어 더 쓸 수 없다. 500MB 아래로 줄이면 다시 쓸 수 있다. 쿼터는 저장을 막을 뿐 파일을 지우지 않으며, 유예 기간이 저절로 늘어나지도 않는다.",
   "difficulty": 3
  },
  {
   "id": "la2-u01-c12-q6",
   "conceptId": "la2-u01-c12",
   "type": "short",
   "stem": "XFS인 `/home` 의 사용자별 사용량과 한도를 표로 확인하려고 한다. 빈칸에 들어갈 xfs_quota의 하위 명령을 쓰시오.",
   "code": "# xfs_quota -x -c (      ) /home",
   "answers": [
    [
     "report",
     "'report'",
     "\"report\"",
     "report -h",
     "'report -h'",
     "\"report -h\"",
     "report -u",
     "'report -u'",
     "\"report -u\""
    ]
   ],
   "explanation": "`report` 는 파일 시스템 전체의 사용량과 한도를 사용자별로 보여 준다. `state` 는 쿼터가 켜져 있는지와 유예 기간을, `limit` 은 한도 설정을 맡는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c15-q1",
   "conceptId": "la2-u01-c15",
   "type": "mc",
   "stem": "CPU 코어가 4개인 서버에서 `uptime` 을 실행한 결과이다. 가장 알맞은 해석은?",
   "code": " 14:20:31 up 12 days,  3:02,  2 users,  load average: 9.52, 6.10, 2.30",
   "choices": [
    "CPU 사용률이 9.52%이므로 여유가 많다",
    "최근 1분의 부하가 코어 수를 넘었고, 부하가 늘어나는 중이다",
    "최근 15분의 부하가 가장 높고, 지금은 줄어드는 중이다",
    "메모리 사용량이 계속 늘어나고 있다"
   ],
   "answer": 1,
   "explanation": "평균 부하은 차례로 최근 1분, 5분, 15분의 값이다. 2.30에서 6.10, 9.52로 올라왔으므로 부하가 늘고 있고, 9.52는 코어 수 4보다 크므로 기다리는 프로세스가 많다. 평균 부하은 백분율이 아니며 메모리 사용량을 나타내지도 않는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c15-q2",
   "conceptId": "la2-u01-c15",
   "type": "mc",
   "stem": "서버가 느려져 `vmstat 2` 를 실행하니 아래와 비슷한 줄이 계속 나왔다. 가장 먼저 의심할 원인은?",
   "code": " r  b    swpd   free  buff  cache   si   so    bi    bo   in   cs us sy id wa st\n 1  6 1843200  81240  2044  90312 5120 6144  5380  6200 1890 2410  6  8 14 72  0",
   "choices": [
    "CPU 계산량이 많아 CPU가 모자란다",
    "네트워크 대역폭이 모자란다",
    "프로세스가 너무 적게 실행되고 있다",
    "메모리가 모자라 스왑을 계속 읽고 쓴다"
   ],
   "answer": 3,
   "explanation": "`si` 와 `so` 가 계속 크다는 것은 메모리와 스왑 사이에서 데이터가 들락거린다는 뜻이며, 그 때문에 입출력 대기(`wa`)도 커졌다. CPU가 모자랄 때는 `r` 이 코어 수보다 크고 `us` 나 `sy` 가 높게 나온다. vmstat에는 네트워크 사용량이 나오지 않는다.",
   "difficulty": 3
  },
  {
   "id": "la2-u01-c15-q3",
   "conceptId": "la2-u01-c15",
   "type": "mc",
   "stem": "다음 `free -m` 결과에 대한 설명으로 옳은 것은?",
   "code": "               total        used        free      shared  buff/cache   available\nMem:           15800        3900         300         120       11600       11400\nSwap:           4095           0        4095",
   "choices": [
    "캐시로 쓰는 메모리를 돌려받을 수 있어 새 프로그램이 약 11GB를 쓸 수 있다",
    "남은 메모리가 300MB뿐이므로 곧 스왑을 쓰게 된다",
    "buff/cache 11600MB는 프로그램을 끝내야만 돌려받을 수 있다",
    "스왑 영역이 만들어져 있지 않다"
   ],
   "answer": 0,
   "explanation": "`available` 은 캐시 가운데 돌려받을 수 있는 양까지 헤아려 새 프로그램이 스왑 없이 쓸 수 있는 메모리를 추정한 값이다. `free` 칸은 아무 데도 쓰지 않는 메모리일 뿐이라 작아도 문제가 아니다. 스왑은 4095MB가 있고 하나도 쓰지 않았다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c15-q4",
   "conceptId": "la2-u01-c15",
   "type": "mc",
   "stem": "용량이 큰 로그 파일을 `rm` 으로 지웠는데 `df` 의 사용량이 줄지 않았다. 원인을 확인하는 데 가장 알맞은 명령은?",
   "choices": [
    "`ipcs -m`",
    "`mpstat -P ALL`",
    "`lsof | grep deleted`",
    "`ulimit -a`"
   ],
   "answer": 2,
   "explanation": "프로세스가 파일을 열고 있으면 이름을 지워도 디스크 공간은 돌아오지 않는다. 이런 파일은 `lsof` 출력에 `(deleted)` 로 표시되므로 그 프로세스를 찾아 다시 시작하면 된다. `ipcs` 는 공유 메모리, `mpstat` 은 CPU, `ulimit` 은 자원 한도를 보는 명령이다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c15-q5",
   "conceptId": "la2-u01-c15",
   "type": "mc",
   "stem": "명령과 쓰임의 연결로 옳지 않은 것은?",
   "choices": [
    "`sar -u` - 모아 둔 기록에서 시간대별 CPU 사용률을 본다",
    "`iostat -x` - 디스크별 대기 시간과 사용률을 본다",
    "`strace -p 1200` - PID 1200인 프로세스가 부르는 시스템 호출을 본다",
    "`ipcrm -m 3` - 공유 메모리 가운데 크기가 큰 세 개를 보여 준다"
   ],
   "answer": 3,
   "explanation": "`ipcrm` 은 프로세스 간 통신 자원을 지우는 명령이고 `-m 3` 은 ID가 3인 공유 메모리를 지우라는 뜻이다. 목록을 보려면 `ipcs -m` 을 쓴다. `sar`, `iostat` 은 sysstat 패키지에 들어 있는 감시 도구다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c15-q6",
   "conceptId": "la2-u01-c15",
   "type": "short",
   "stem": "사용자 kim이 한 번에 열 수 있는 파일 수의 소프트 한도를 8192로 정하려고 `/etc/security/limits.conf` 에 적은 줄이다. 빈칸에 들어갈 항목 이름을 쓰시오.",
   "code": "kim    soft    (      )    8192",
   "answers": [
    [
     "nofile"
    ]
   ],
   "explanation": "`nofile` 은 열 수 있는 파일(파일 기술자)의 최대 개수다. `nproc` 은 프로세스 수를 제한하는 항목이다. 셸에서는 `ulimit -n` 으로 같은 값을 확인한다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c18-q1",
   "conceptId": "la2-u01-c18",
   "type": "mc",
   "stem": "`/srv/repo` 에 rpm 파일을 모아 두고 아래 저장소를 등록했지만 dnf가 저장소 정보(repomd.xml)를 찾지 못한다는 오류를 낸다. 해결 방법으로 알맞은 것은?",
   "code": "[local]\nname=Local Repository\nbaseurl=file:///srv/repo\nenabled=1\ngpgcheck=0",
   "choices": [
    "`gpgcheck=1` 로 바꾼다",
    "`rpm -V /srv/repo` 를 실행한다",
    "`createrepo /srv/repo` 를 실행한다",
    "`baseurl` 을 `file:/srv` 로 바꾼다"
   ],
   "answer": 2,
   "explanation": "저장소로 쓰려면 rpm 파일뿐 아니라 목록 정보를 담은 `repodata` 디렉터리가 있어야 하며 `createrepo` 가 이것을 만든다. `gpgcheck` 는 패키지 서명 검사 여부를 정할 뿐이다. `baseurl` 은 `file://` 뒤에 절대 경로를 쓴 바른 모양이다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c18-q2",
   "conceptId": "la2-u01-c18",
   "type": "mc",
   "stem": "`dnf history` 에 1번부터 8번까지의 작업이 있다. 6번 작업에서 설치한 패키지만 취소하고 7번과 8번 작업의 결과는 그대로 두려고 한다. 알맞은 명령은?",
   "choices": [
    "`dnf history undo 6`",
    "`dnf history rollback 6`",
    "`dnf history info 6`",
    "`dnf clean all`"
   ],
   "answer": 0,
   "explanation": "`undo 6` 은 6번 작업 하나만 반대로 실행한다. `rollback 6` 은 6번을 마친 상태로 돌아가므로 7번과 8번이 취소되고 6번은 남는다. `info` 는 내용을 보여 주고 `clean all` 은 캐시를 지운다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c18-q3",
   "conceptId": "la2-u01-c18",
   "type": "mc",
   "stem": "평소에는 꺼 두는 crb 저장소를 패키지 하나를 설치할 때 한 번만 사용하려고 한다. 알맞은 명령은?",
   "choices": [
    "`dnf config-manager --set-enabled crb`",
    "`dnf repolist disabled crb`",
    "`dnf config-manager --set-disabled crb`",
    "`dnf --enablerepo=crb install 패키지이름`"
   ],
   "answer": 3,
   "explanation": "`--enablerepo` 는 그 명령을 실행하는 동안만 저장소를 켠다. `config-manager --set-enabled` 는 저장소 설정의 `enabled` 를 1로 바꾸어 계속 켜 둔다. `repolist disabled` 는 꺼진 저장소의 목록을 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c18-q4",
   "conceptId": "la2-u01-c18",
   "type": "mc",
   "stem": "`semanage` 명령을 실행하니 명령을 찾을 수 없다고 나온다. 아직 설치하지 않은 패키지 가운데 이 명령이 들어 있는 것을 찾는 방법은?",
   "choices": [
    "`rpm -qf semanage`",
    "`dnf provides \"*/semanage\"`",
    "`dnf history info semanage`",
    "`rpm -V semanage`"
   ],
   "answer": 1,
   "explanation": "`dnf provides` 는 저장소의 파일 목록에서 그 파일을 가진 패키지를 찾으므로 설치하지 않은 패키지도 찾을 수 있다. `rpm -qf` 는 이미 설치되어 있는 파일이 어느 패키지의 것인지 알려 준다. `rpm -V` 는 설치된 패키지의 파일이 바뀌었는지 검사한다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c18-q5",
   "conceptId": "la2-u01-c18",
   "type": "mc",
   "stem": "`rpm -V httpd-core` 를 실행하니 아래와 같이 나왔다. 해석으로 옳은 것은?",
   "code": "S.5....T.  c /etc/httpd/conf/httpd.conf",
   "choices": [
    "패키지의 GPG 서명이 잘못되었다",
    "파일이 지워져 존재하지 않는다",
    "설정 파일의 크기, 내용, 수정 시각이 설치할 때와 다르다",
    "파일의 소유자와 그룹이 바뀌었다"
   ],
   "answer": 2,
   "explanation": "S는 크기, 5는 내용의 다이제스트, T는 수정 시각이 다르다는 표시이고 `c` 는 설정 파일이라는 뜻이다. 관리자가 설정을 고쳤다면 정상적인 결과다. 지워진 파일은 `missing` 으로 나오고, 소유자와 그룹이 바뀌면 U와 G가 표시된다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c18-q6",
   "conceptId": "la2-u01-c18",
   "type": "short",
   "stem": "저장소 파일에서 패키지의 GPG 서명을 검사하도록 하는 줄이다. 빈칸에 들어갈 항목 이름을 쓰시오.",
   "code": "(      )=1\ngpgkey=file:///etc/pki/rpm-gpg/RPM-GPG-KEY-Rocky-9",
   "answers": [
    [
     "gpgcheck"
    ]
   ],
   "explanation": "`gpgcheck=1` 이면 설치하기 전에 `gpgkey` 로 지정한 공개 키로 패키지의 서명을 검사한다. 서명이 없는 자체 제작 패키지를 모은 저장소에서는 0으로 두기도 한다.",
   "difficulty": 1
  },
  {
   "id": "la2-u01-c21-q1",
   "conceptId": "la2-u01-c21",
   "type": "mc",
   "stem": "`main.c` 가 `add.c` 에 있는 함수 add를 부른다. `gcc -o app main.c` 를 실행하니 아래 오류가 나왔다. 해결 방법으로 알맞은 것은?",
   "code": "main.c:(.text+0xf): undefined reference to `add'\ncollect2: error: ld returned 1 exit status",
   "choices": [
    "`gcc -g -o app main.c` 로 디버깅 정보를 넣는다",
    "`gcc -o app main.c add.c` 로 add.c도 함께 컴파일해 링크한다",
    "`gcc -I. -o app main.c` 로 헤더 경로를 더한다",
    "`gcc -O2 -o app main.c` 로 최적화한다"
   ],
   "answer": 1,
   "explanation": "`undefined reference` 는 링크할 때 함수의 본체를 찾지 못했다는 뜻이다. 함수가 들어 있는 `add.c`(또는 `add.o`)를 함께 주면 해결된다. `-I` 는 헤더 파일을 찾는 경로라 링크 오류와는 관계가 없다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c21-q2",
   "conceptId": "la2-u01-c21",
   "type": "mc",
   "stem": "`/opt/app/lib` 의 공유 라이브러리를 쓰는 프로그램이 `cannot open shared object file` 오류를 내며 실행되지 않는다. 모든 사용자에게 계속 적용되도록 해결하는 방법은?",
   "choices": [
    "`ldd /opt/app/lib` 를 실행한다",
    "`ar rcs /opt/app/lib` 를 실행한다",
    "프로그램을 `-g` 옵션으로 다시 컴파일한다",
    "`/etc/ld.so.conf.d/app.conf` 에 `/opt/app/lib` 를 적고 `ldconfig` 를 실행한다"
   ],
   "answer": 3,
   "explanation": "라이브러리 디렉터리를 `/etc/ld.so.conf.d` 의 설정 파일에 적고 `ldconfig` 를 실행하면 `/etc/ld.so.cache` 가 갱신되어 모든 프로그램이 찾을 수 있다. `ldd` 는 필요한 라이브러리와 위치를 보여 줄 뿐이고, `ar` 는 정적 라이브러리를 만드는 명령이다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c21-q3",
   "conceptId": "la2-u01-c21",
   "type": "mc",
   "stem": "아래 Makefile로 한 번 빌드를 마친 뒤 `add.c` 만 고치고 `make` 를 실행했다. 실행되는 명령은?",
   "code": "app: main.o add.o\n\tgcc -o app main.o add.o\nmain.o: main.c\n\tgcc -c main.c\nadd.o: add.c\n\tgcc -c add.c",
   "choices": [
    "`gcc -c add.c` 와 `gcc -o app main.o add.o`",
    "`gcc -c add.c` 만",
    "`gcc -c main.c` 와 `gcc -c add.c` 와 `gcc -o app main.o add.o`",
    "이미 app이 있으므로 아무 명령도 실행되지 않는다"
   ],
   "answer": 0,
   "explanation": "make는 대상보다 의존 파일이 나중에 바뀐 것만 다시 만든다. add.c가 바뀌었으므로 add.o를 만들고, add.o가 새로워졌으므로 app도 다시 링크한다. main.c는 바뀌지 않아 main.o는 그대로 쓴다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c21-q4",
   "conceptId": "la2-u01-c21",
   "type": "mc",
   "stem": "`/opt/calc/lib` 에 있는 `libcalc.so` 를 링크해 실행 파일을 만드는 명령은?",
   "choices": [
    "`gcc -o app main.c -I/opt/calc/lib -lcalc`",
    "`gcc -o app main.c -L/opt/calc/lib -llibcalc.so`",
    "`gcc -o app main.c -L/opt/calc/lib -lcalc`",
    "`gcc -c main.c -l/opt/calc/lib -Lcalc`"
   ],
   "answer": 2,
   "explanation": "대문자 `-L` 로 라이브러리가 있는 디렉터리를, 소문자 `-l` 로 이름을 준다. 이름은 앞의 `lib` 와 확장자를 빼고 `calc` 만 쓴다. `-I` 는 헤더 파일의 경로이고, `-c` 는 링크를 하지 않는 옵션이다.",
   "difficulty": 2
  },
  {
   "id": "la2-u01-c21-q5",
   "conceptId": "la2-u01-c21",
   "type": "short",
   "stem": "실행 파일 app이 필요로 하는 공유 라이브러리와 찾은 위치를 확인하려고 한다. 빈칸에 들어갈 명령을 쓰시오.",
   "code": "$ (      ) ./app\n\tlibcalc.so => not found\n\tlibc.so.6 => /lib64/libc.so.6 (0x00007f5c1a200000)",
   "answers": [
    [
     "ldd",
     "/usr/bin/ldd",
     "/bin/ldd"
    ]
   ],
   "explanation": "`ldd` 는 실행 파일에 필요한 공유 라이브러리를 나열하고 어디에서 찾았는지 보여 준다. `not found` 로 나온 라이브러리는 경로를 등록하고 `ldconfig` 를 실행하거나 `LD_LIBRARY_PATH` 로 위치를 알려 준다.",
   "difficulty": 1
  }
 ]
}
);
