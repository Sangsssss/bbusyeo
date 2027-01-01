window.BB_CONTENT.push(
{
 "file": "ly-b",
 "concepts": [
  {
   "id": "la2-u02-c01",
   "summary": "새 디스크를 달아 부팅 때도 자동으로 마운트되게 하기까지의 전체 순서와, 스왑 파티션·스왑 파일로 스왑을 늘리는 순서를 다룬다. 2TB가 넘는 디스크에 GPT를 쓰는 이유, dd로 만드는 파일의 크기 계산, fstab 줄 쓰기가 자주 나온다.",
   "body": "## 새 디스크를 추가하는 순서\n두 번째 디스크 `/dev/sdb`를 달았다고 하자.\n\n| 순서 | 하는 일 | 명령 예 |\n|---|---|---|\n| 1 | 디스크가 인식됐는지 확인 | `lsblk`, `fdisk -l` |\n| 2 | 파티션 만들기 | `fdisk /dev/sdb` (또는 `gdisk`, `parted`) |\n| 3 | 커널에 바뀐 파티션 표 알리기 | `partprobe /dev/sdb` |\n| 4 | 파일 시스템 만들기 | `mkfs.xfs /dev/sdb1` |\n| 5 | 마운트 포인트를 만들고 마운트 | `mkdir /data`, `mount /dev/sdb1 /data` |\n| 6 | UUID 확인 | `blkid /dev/sdb1` |\n| 7 | `/etc/fstab`에 등록하고 시험 | `UUID=... /data xfs defaults 0 0`, `mount -a` |\n\n**partprobe**는 파티션 표가 바뀐 것을 운영체제에 알려 재부팅 없이 새 파티션을 쓰게 한다. 디스크가 사용 중이라 커널이 옛 파티션 표를 계속 쓸 때 필요하다.\n\n`/dev/sdb1` 같은 이름은 디스크를 더하거나 빼면 바뀔 수 있다. 그래서 fstab에는 UUID를 적는다.\n\n## 2TB가 넘는 디스크는 GPT\nMBR(msdos) 파티션 표는 512바이트 섹터에서 2TiB까지만 다룬다. 더 큰 디스크를 다 쓰려면 GPT로 만든다.\n\n| 도구 | GPT로 만드는 법 | 디스크에 기록되는 때 |\n|---|---|---|\n| `parted` | `mklabel gpt` → `mkpart` | 명령을 내리는 **즉시** |\n| `gdisk` | GPT 전용. 명령은 fdisk와 비슷하다 (`n`, `t`, `p`, `w`) | `w`를 누를 때 |\n| `fdisk` | `g`로 새 GPT 표를 만든다 | `w`를 누를 때 |\n\n```\nparted /dev/sdb mklabel gpt\nparted /dev/sdb mkpart data xfs 1MiB 100%\nmkfs.xfs /dev/sdb1\n```\n\nparted의 `mkpart`에 적은 xfs는 파티션에 붙는 표시일 뿐이다. 파일 시스템은 `mkfs`로 따로 만들어야 한다. gdisk의 종류 코드는 8300(Linux), 8200(스왑), 8e00(LVM), fd00(RAID)이다.\n\n## 스왑 파일로 늘리기\n남는 파티션이 없으면 파일을 스왑으로 쓴다.\n\n```\ndd if=/dev/zero of=/swapfile bs=1M count=2048\nchmod 600 /swapfile\nmkswap /swapfile\nswapon /swapfile\nswapon --show\n```\n\n- `dd`의 파일 크기는 **bs × count**다. 위 예는 1MiB × 2048 = 2GiB다.\n- `chmod 600`은 스왑에 내려간 메모리 내용을 다른 사용자가 읽지 못하게 한다. 권한이 느슨하면 `mkswap`이 insecure permissions 경고를 낸다.\n- `cp`나 `truncate`로 만든 빈 구멍이 있는 파일은 swapon이 거부하므로 `dd`로 만든다.\n\n부팅 때도 켜지게 하려면 fstab에 적는다. `swapon -a`는 fstab에 적힌 스왑을 모두 켠다.\n\n```\n/swapfile  none  swap  defaults  0 0\n```\n\n스왑 파티션은 `fdisk`에서 종류를 82로 바꾼 뒤 `mkswap` → `swapon` 순서로 쓴다. 없앨 때는 `swapoff /swapfile` → fstab 줄 삭제 → 파일 삭제 순서다.\n\n스왑이 여럿이면 우선순위 **숫자가 큰 것**부터 쓴다. `swapon -p 10`이나 fstab의 `pri=10`으로 정한다.\n\n## 레이블 붙이기\n| 파일 시스템 | 붙이기 | 보기 | 최대 길이 |\n|---|---|---|---|\n| ext 계열 | `e2label /dev/sdb1 DATA` | `e2label /dev/sdb1` | 16자 |\n| XFS | `xfs_admin -L DATA /dev/sdb1` (해제한 상태) | `xfs_admin -l /dev/sdb1` | 12자 |\n\nfstab에는 `LABEL=DATA`로도 적을 수 있다.\n\n> 디스크는 파티션 → mkfs → mount → fstab, 스왑은 dd → chmod → mkswap → swapon → fstab.",
   "keyPoints": [
    "디스크 추가 순서는 파티션 만들기 → partprobe → mkfs → mount → blkid로 UUID 확인 → /etc/fstab 등록이다.",
    "512바이트 섹터에서 2TiB가 넘는 디스크를 다 쓰려면 MBR이 아니라 GPT로 파티션 표를 만든다.",
    "parted는 명령을 내리는 즉시 기록하고, fdisk와 gdisk는 w를 눌러야 기록한다.",
    "스왑 파일 순서는 dd → chmod 600 → mkswap → swapon → fstab이다.",
    "dd로 만드는 파일의 크기는 bs × count다. bs=1M count=2048이면 2GiB다.",
    "레이블은 ext 계열은 e2label, XFS는 xfs_admin -L로 붙인다."
   ],
   "sources": [
    {
     "title": "swapon(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/swapon.8.html"
    },
    {
     "title": "mkswap(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/mkswap.8.html"
    },
    {
     "title": "parted(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/parted.8.html"
    }
   ]
  },
  {
   "id": "la2-u02-c02",
   "summary": "LVM을 실제로 만들고, 공간이 모자랄 때 늘리고, 디스크를 빼는 명령과 순서를 다룬다. lvextend의 `-L +크기`와 `-L 크기`의 차이, 파일 시스템별 확장 명령, 줄이는 순서, PE 수로 하는 용량 계산이 자주 나온다.",
   "body": "## 만들기\n```\npvcreate /dev/sdb1 /dev/sdc1\nvgcreate -s 8M vg0 /dev/sdb1 /dev/sdc1\nlvcreate -L 20G -n data vg0\nmkfs.xfs /dev/vg0/data\nmount /dev/vg0/data /data\n```\n\n| 명령과 옵션 | 뜻 |\n|---|---|\n| `vgcreate -s 8M` | PE 크기를 8MiB로 정한다 (기본 4MiB) |\n| `lvcreate -L 20G` | 크기로 지정 |\n| `lvcreate -l 100` | LE 개수로 지정 |\n| `lvcreate -l 100%FREE` | VG의 남은 공간 전부 |\n| `lvcreate -n data` | LV 이름 |\n\nLV의 장치 이름은 `/dev/VG이름/LV이름`이며 `/dev/mapper/vg0-data`로도 보인다.\n\n**계산 예**: PE가 8MiB인 VG에서 `lvcreate -l 300`을 쓰면 300 × 8 = 2,400MiB다. 거꾸로 20GiB를 만들려면 20 × 1024 ÷ 8 = 2,560개가 필요하다.\n\n## 상태 보기\n| 대상 | 한 줄 요약 | 자세히 |\n|---|---|---|\n| PV | `pvs` | `pvdisplay` |\n| VG | `vgs` | `vgdisplay` |\n| LV | `lvs` | `lvdisplay` |\n\n`lvscan`은 모든 LV를 활성 상태와 함께 한 줄씩 보여 준다.\n\n## 늘리기\nVG에 남은 공간이 없으면 새 PV부터 더한다.\n\n```\npvcreate /dev/sdd1\nvgextend vg0 /dev/sdd1\nlvextend -L +10G /dev/vg0/data\nxfs_growfs /data\n```\n\n- `-L +10G`는 **10GiB를 더한다**. `+` 없이 `-L 10G`라고 쓰면 전체를 10GiB로 만들겠다는 뜻이다.\n- lvextend는 그릇만 키운다. 파일 시스템도 따로 늘려야 `df`에 보인다.\n- `lvextend -r`(--resizefs)은 파일 시스템까지 함께 늘린다.\n\n| 파일 시스템 | 늘리는 명령 | 줄이기 |\n|---|---|---|\n| ext4 | `resize2fs /dev/vg0/data` (장치) | 해제한 상태에서 가능 |\n| XFS | `xfs_growfs /data` (마운트된 상태) | LV를 줄이는 용도로는 쓸 수 없다 |\n\n## 줄이기 (ext4)\n반드시 **파일 시스템을 먼저, LV를 나중에** 줄인다. 거꾸로 하면 데이터가 잘린다.\n\n1. `umount /data`\n2. `e2fsck -f /dev/vg0/data` (먼저 하지 않으면 resize2fs가 거부한다)\n3. `resize2fs /dev/vg0/data 10G`\n4. `lvreduce -L 10G /dev/vg0/data`\n5. `mount /dev/vg0/data /data`\n\nXFS 볼륨을 줄이려면 백업한 뒤 새로 만들어 복원한다.\n\n## 디스크 빼기와 삭제\n고장이 의심되는 `/dev/sdb1`을 VG에서 빼는 순서다.\n\n1. `pvmove /dev/sdb1` : 그 PV의 데이터를 다른 PV의 빈 공간으로 옮긴다.\n2. `vgreduce vg0 /dev/sdb1` : VG에서 뺀다. 쓰지 않는 PV만 뺄 수 있다.\n3. `pvremove /dev/sdb1` : PV 표시를 지운다.\n\n전체를 지울 때는 만들 때와 반대로 `umount` → `lvremove` → `vgremove` → `pvremove` 순서다.\n\n## 스냅샷\n```\nlvcreate -s -L 2G -n snap /dev/vg0/data\n```\n`-s`는 그 순간의 모습을 담은 스냅샷을 만든다. 이때의 크기는 이후 **바뀌는 내용을 담을 공간**이므로 원본보다 작아도 된다. 원본을 계속 쓰면서 스냅샷을 마운트해 백업할 수 있고, `lvconvert --merge`로 원본을 되돌릴 수 있다.\n\n> 늘릴 때는 LV 먼저, 줄일 때는 파일 시스템 먼저.",
   "keyPoints": [
    "만드는 순서는 pvcreate → vgcreate → lvcreate → mkfs → mount이고, 지우는 순서는 그 반대다.",
    "vgcreate -s는 PE 크기, lvcreate -L은 크기, -l은 LE 개수나 100%FREE, -n은 이름을 정한다.",
    "늘리는 순서는 pvcreate → vgextend → lvextend → resize2fs(ext4) 또는 xfs_growfs(XFS)다.",
    "lvextend -L +10G는 10GiB를 더하고, -L 10G는 전체 크기를 10GiB로 정한다. -r은 파일 시스템까지 함께 늘린다.",
    "ext4를 줄일 때는 umount → e2fsck -f → resize2fs → lvreduce 순서이고, XFS 볼륨은 줄일 수 없다.",
    "PV를 뺄 때는 pvmove → vgreduce → pvremove 순서다."
   ],
   "sources": [
    {
     "title": "lvcreate(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/lvcreate.8.html"
    },
    {
     "title": "lvextend(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/lvextend.8.html"
    },
    {
     "title": "resize2fs(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/resize2fs.8.html"
    }
   ]
  },
  {
   "id": "la2-u02-c03",
   "summary": "mdadm으로 소프트웨어 RAID를 만들고, /proc/mdstat으로 상태를 읽고, 고장 난 디스크를 바꾸는 순서를 다룬다. 만들 때 쓰는 -C·-l·-n·-x와 관리할 때 쓰는 -f·-r·-a의 뜻을 묻는 문제가 많다.",
   "body": "## 만들기\n먼저 `fdisk`로 각 디스크에 파티션을 만들고 종류를 **fd**(Linux raid autodetect)로 바꾼다. GPT 디스크를 `gdisk`로 나눌 때는 fd00이다.\n\n```\nmdadm --create /dev/md0 --level=5 --raid-devices=3 /dev/sdb1 /dev/sdc1 /dev/sdd1\nmdadm -C /dev/md0 -l 5 -n 3 -x 1 /dev/sdb1 /dev/sdc1 /dev/sdd1 /dev/sde1\n```\n\n| 옵션 | 뜻 |\n|---|---|\n| `-C`, `--create` | 배열을 새로 만든다 |\n| `-l`, `--level` | RAID 레벨 (0, 1, 5, 6, 10, linear 등) |\n| `-n`, `--raid-devices` | 실제로 쓰는(활성) 장치 수 |\n| `-x`, `--spare-devices` | 예비(spare) 장치 수 |\n\n명령 끝에 적는 장치의 수는 **-n과 -x를 더한 수**와 같아야 한다. 둘째 줄은 3 + 1 = 4개다. 예비 디스크는 평소에 쓰이지 않다가 활성 디스크가 고장 나면 그 자리를 채운다.\n\n## 파일 시스템과 설정 저장\n```\nmkfs.xfs /dev/md0\nmkdir /raid\nmount /dev/md0 /raid\nmdadm --detail --scan >> /etc/mdadm.conf\n```\n\n`--detail --scan`은 지금 동작하는 배열을 설정 파일 형식(`ARRAY /dev/md0 ... UUID=...`)으로 출력한다. 이것을 `/etc/mdadm.conf`에 저장해 두면 `mdadm --assemble --scan`이 이 파일을 보고 배열을 다시 조립한다. 우분투의 위치는 `/etc/mdadm/mdadm.conf`다. 부팅 때 마운트하려면 `/etc/fstab`에도 적는다.\n\n## 상태 확인\n| 방법 | 대상 |\n|---|---|\n| `cat /proc/mdstat` | 모든 배열의 상태와 복구 진행률 |\n| `mdadm -D /dev/md0` (`--detail`) | 배열의 자세한 정보 |\n| `mdadm -E /dev/sdb1` (`--examine`) | 장치 하나에 기록된 RAID 정보 |\n\n```\nmd0 : active raid5 sdd1[3] sdc1[1](F) sdb1[0]\n      20953088 blocks super 1.2 level 5, 512k chunk, algorithm 2 [3/2] [U_U]\n```\n\n- `[3/2]`: 3개로 이루어진 배열에서 지금 2개가 동작한다.\n- `[U_U]`: 자리마다 U는 정상(up), `_`는 빠진 자리(down)다. 여기서는 두 번째 장치가 빠졌다.\n- `(F)`는 고장으로 표시된 장치, `(S)`는 예비 장치다.\n- 다시 채우는 동안에는 `recovery = 12.6%`처럼 진행률이 나온다.\n\n## 고장 난 디스크 바꾸기\n1. `mdadm /dev/md0 -f /dev/sdc1` : 고장(faulty)으로 표시한다.\n2. `mdadm /dev/md0 -r /dev/sdc1` : 배열에서 뺀다. 고장이나 예비 상태인 장치만 뺄 수 있다.\n3. 디스크를 바꾸고 같은 크기 이상으로 파티션을 만든다.\n4. `mdadm /dev/md0 -a /dev/sdf1` : 새 장치를 더한다. 빠진 자리가 있으면 바로 복구가 시작된다.\n5. `cat /proc/mdstat`으로 진행률을 본다.\n\n| 옵션 | 긴 이름 | 뜻 |\n|---|---|---|\n| `-f` | `--fail` | 고장으로 표시 |\n| `-r` | `--remove` | 빼기 |\n| `-a` | `--add` | 더하기 |\n| `-S` | `--stop` | 배열 중지 |\n\nRAID 0과 Linear는 여분의 데이터가 없어 이렇게 복구할 수 없다.\n\n## 배열 없애기\n`umount /raid` → `mdadm -S /dev/md0` → `mdadm --zero-superblock /dev/sdb1 ...` 순서다. 마지막 명령은 각 장치에 남은 RAID 정보를 지운다. 설정 파일과 fstab의 줄도 지운다.\n\n> 교체는 fail → remove → add. 표시하고, 빼고, 넣는다.",
   "keyPoints": [
    "mdadm -C는 만들기, -l은 레벨, -n은 활성 장치 수, -x는 예비 장치 수다.",
    "명령에 적는 장치 수는 -n과 -x를 더한 수와 같다.",
    "mdadm --detail --scan의 출력을 /etc/mdadm.conf에 저장한다.",
    "/proc/mdstat의 [3/2] [U_U]는 3개 중 2개만 동작하며 두 번째 장치가 빠졌다는 뜻이다.",
    "디스크 교체는 -f(고장 표시) → -r(빼기) → -a(더하기) 순서다.",
    "배열 중지는 mdadm -S, 장치에 남은 RAID 정보 삭제는 --zero-superblock이다."
   ],
   "sources": [
    {
     "title": "mdadm(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/mdadm.8.html"
    },
    {
     "title": "Linux Raid Wiki - Mdstat (보존본)",
     "url": "https://archive.kernel.org/oldwiki/raid.wiki.kernel.org/index.php/Mdstat.html"
    },
    {
     "title": "mdadm.conf(5) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man5/mdadm.conf.5.html"
    }
   ]
  },
  {
   "id": "la2-u02-c04",
   "summary": "커널 모듈은 커널을 다시 만들지 않고 필요할 때 넣고 빼는 커널의 부품이다. insmod와 modprobe의 차이, lsmod 출력 읽기, depmod와 modules.dep, /etc/modprobe.d와 /etc/modules-load.d의 구별이 자주 출제된다.",
   "body": "## 모듈이란\n**커널 모듈**은 드라이버나 파일 시스템 같은 기능을 따로 떼어 둔 파일(`.ko`)이다. 커널이 동작하는 중에 넣고 뺄 수 있다.\n\n- 커널을 다시 컴파일하거나 재부팅하지 않고 기능을 더한다.\n- 필요한 것만 올리므로 커널 크기와 메모리를 아낀다.\n\n모듈은 `/lib/modules/커널버전/` 아래에 있다. 지금 커널의 것은 `/lib/modules/$(uname -r)`이다. Rocky 9의 모듈은 압축되어 있어 이름이 `.ko.xz`로 끝난다.\n\n## 명령\n| 명령 | 하는 일 |\n|---|---|\n| `lsmod` | 올라와 있는 모듈 목록 (`/proc/modules`의 내용) |\n| `insmod 파일경로` | 모듈 **파일** 하나를 넣는다. 의존성은 처리하지 않는다 |\n| `modprobe 이름` | 의존하는 모듈까지 함께 넣는다 |\n| `rmmod 이름` | 모듈 하나를 뺀다 |\n| `modprobe -r 이름` | 모듈을 빼고, 쓰이지 않게 된 의존 모듈도 뺀다 |\n| `modinfo 이름` | 설명, 파일 위치, 라이선스, 의존성, 매개변수 |\n| `depmod` | 모듈의 의존성을 조사해 `modules.dep`을 만든다 |\n\nRocky 9에서 이 명령들은 모두 `kmod`라는 프로그램 하나를 가리키는 링크다.\n\n## insmod와 modprobe\nvfat 모듈은 fat 모듈이 있어야 동작한다. 둘을 차례로 넣는 일을 modprobe는 알아서 한다.\n\n```\n# modprobe --show-depends vfat\ninsmod /lib/modules/5.14.0-.../kernel/fs/fat/fat.ko.xz\ninsmod /lib/modules/5.14.0-.../kernel/fs/fat/vfat.ko.xz\n```\n\n| 구분 | insmod | modprobe |\n|---|---|---|\n| 주는 것 | 파일 경로 | 모듈 이름 |\n| 의존성 | 처리하지 않음 | `modules.dep`을 바탕으로 처리 |\n| 설정 파일 | 보지 않음 | `/etc/modprobe.d/*.conf` 적용 |\n\n매개변수는 이름 뒤에 쓴다. 예: `modprobe dummy numdummies=2`. 쓸 수 있는 매개변수는 `modinfo -p dummy`로 본다.\n\n## lsmod 출력\n```\nModule                  Size  Used by\nquota_v2               12288  0\nquota_tree             16384  1 quota_v2\n```\nSize는 바이트 단위의 크기, Used by는 이 모듈을 쓰는 곳의 수와 모듈 이름이다. quota_tree는 quota_v2가 쓰고 있으므로 먼저 quota_v2를 빼야 한다.\n\n## depmod와 modules.dep\n`modules.dep`은 `/lib/modules/커널버전/`에 있는 **의존성 목록**이다. 모듈 파일을 새로 복사해 넣었다면 `depmod`를 실행해 목록을 고쳐야 modprobe가 찾는다. modprobe가 실제로 읽는 것은 함께 만들어지는 이진 파일 `modules.dep.bin`이다.\n\n## 설정 파일\n| 위치 | 쓰임 | 적는 내용 |\n|---|---|---|\n| `/etc/modprobe.d/*.conf` | 모듈을 **어떻게** 올릴지 | `options`, `alias`, `blacklist`, `install` |\n| `/etc/modules-load.d/*.conf` | 부팅할 때 **무엇을** 올릴지 | 모듈 이름을 한 줄에 하나씩 |\n\n| 지시어 | 예 | 뜻 |\n|---|---|---|\n| `options` | `options dummy numdummies=2` | 올릴 때마다 줄 매개변수 |\n| `alias` | `alias mynet dummy` | 다른 이름 붙이기 |\n| `blacklist` | `blacklist pcspkr` | 장치에 맞춰 자동으로 올라오는 것을 막는다 |\n\nblacklist는 모듈에 들어 있는 별칭을 무시하게 할 뿐이다. `modprobe 이름`으로 직접 올리거나 다른 모듈의 의존성으로 올라오는 것까지 막지는 못한다.\n\n> insmod는 파일, modprobe는 이름. 의존성을 챙기는 쪽은 modprobe다.",
   "keyPoints": [
    "모듈은 /lib/modules/$(uname -r) 아래에 있으며 커널을 다시 만들지 않고 넣고 뺄 수 있다.",
    "insmod는 파일 하나만 넣고 의존성을 처리하지 않으며, modprobe는 의존하는 모듈까지 함께 넣는다.",
    "lsmod는 /proc/modules의 내용을 보여 주며 Used by는 그 모듈을 쓰는 곳이다.",
    "depmod는 모듈의 의존성을 조사해 modules.dep을 만든다.",
    "/etc/modprobe.d에는 options·alias·blacklist를, /etc/modules-load.d에는 부팅할 때 올릴 모듈 이름을 적는다.",
    "blacklist는 자동으로 올라오는 것만 막고 직접 올리는 것은 막지 못한다."
   ],
   "sources": [
    {
     "title": "modprobe(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/modprobe.8.html"
    },
    {
     "title": "depmod(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/depmod.8.html"
    },
    {
     "title": "modprobe.d(5) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man5/modprobe.d.5.html"
    }
   ]
  },
  {
   "id": "la2-u02-c05",
   "summary": "커널 소스를 받아 설정하고 컴파일해 설치하는 순서와, 단계마다 쓰는 make 대상을 다룬다. mrproper와 clean의 차이, 설정 도구의 구별, modules_install과 install의 결과, EXTRAVERSION이 자주 출제된다.",
   "body": "## 전체 순서\n1. 컴파일 도구(gcc, make, flex, bison 등)와 ncurses 개발 패키지를 설치한다.\n2. kernel.org에서 소스(`linux-버전.tar.xz`)를 받아 푼다. 시험에서는 흔히 `/usr/src` 아래에 푼다.\n3. 소스 디렉터리에서 아래를 차례로 실행한다.\n\n```\nmake mrproper\nmake menuconfig\nmake bzImage\nmake modules\nmake modules_install\nmake install\nreboot\n```\n\n`make`만 실행하면 커널 이미지와 모듈을 함께 만든다. `make -j 4`는 작업 4개를 동시에 돌려 시간을 줄인다. 컴파일은 일반 사용자도 할 수 있지만 설치하는 두 단계에는 root 권한이 필요하다.\n\n## 정리하는 대상\n| 대상 | 지우는 것 | `.config` |\n|---|---|---|\n| `make clean` | 컴파일로 생긴 파일 대부분 | 남긴다 |\n| `make mrproper` | 생긴 파일 전부와 설정 파일, 백업 파일 | 지운다 |\n| `make distclean` | mrproper가 지우는 것에 더해 편집기 백업과 패치 파일 | 지운다 |\n\n쓰던 설정이 있다면 mrproper를 하기 전에 `.config`를 다른 곳에 복사해 둔다.\n\n## 설정하는 대상\n설정 결과는 소스 디렉터리의 **`.config`** 파일에 저장된다.\n\n| 대상 | 방식 |\n|---|---|\n| `make config` | 한 항목씩 묻고 답하는 글자 방식 |\n| `make menuconfig` | 텍스트 메뉴 (ncurses) |\n| `make nconfig` | ncurses를 쓰는 또 다른 텍스트 메뉴 |\n| `make xconfig` | Qt를 쓰는 그래픽 화면 |\n| `make gconfig` | GTK를 쓰는 그래픽 화면 |\n| `make oldconfig` | 기존 `.config`를 바탕으로 **새로 생긴 항목만** 묻는다 |\n\n항목마다 `y`(커널에 포함, `[*]`), `m`(모듈로 만들기, `<M>`), `n`(제외) 중에서 고른다.\n\n지금 쓰는 커널의 설정을 이어받으려면 `cp /boot/config-$(uname -r) .config`를 한 뒤 `make oldconfig`를 실행한다.\n\n## 만들고 설치하는 대상\n| 대상 | 결과 |\n|---|---|\n| `make bzImage` | 압축된 커널 이미지 `arch/x86/boot/bzImage` |\n| `make modules` | `m`으로 고른 항목을 모듈로 컴파일 |\n| `make modules_install` | 모듈을 `/lib/modules/커널버전/`에 설치 |\n| `make install` | 커널과 System.map을 `/boot`에 설치. Rocky 9에서는 initramfs와 부트 메뉴 항목까지 만든다 |\n\ninitramfs에는 모듈이 들어가므로 **modules_install을 install보다 먼저** 한다.\n\n| `/boot`의 파일 | 내용 |\n|---|---|\n| `vmlinuz-버전` | 압축된 커널. bzImage를 복사한 것 |\n| `initramfs-버전.img` | 루트 파일 시스템을 붙이기 전에 쓰는 임시 파일 시스템. 필요한 드라이버가 들어 있다 |\n| `System.map-버전` | 커널 심벌(함수, 변수)과 주소의 대응표 |\n\n부트 메뉴는 `grubby --info=ALL`로 확인하고, 재부팅한 뒤 `uname -r`로 새 커널인지 본다.\n\n## 버전 번호\n소스의 `Makefile` 첫머리에 적혀 있다.\n\n```\nVERSION = 5\nPATCHLEVEL = 14\nSUBLEVEL = 0\nEXTRAVERSION = -test1\n```\n\n위와 같으면 커널 버전은 `5.14.0-test1`이 된다. **EXTRAVERSION**에 이름을 붙이면 같은 버전을 다시 만들어도 모듈 디렉터리가 나뉘어 기존 커널을 덮어쓰지 않는다.\n\n## 패치\n내려받은 패치는 소스 디렉터리 안에서 적용한다.\n\n```\nxz -cd ../patch-6.1.xz | patch -p1\n```\n\n`-p1`은 패치에 적힌 경로에서 맨 앞 디렉터리 한 단계를 떼라는 뜻이다. `patch -R`은 적용한 패치를 되돌린다.\n\n> 순서는 청소(mrproper) → 설정(menuconfig) → 이미지(bzImage) → 모듈(modules) → 모듈 설치 → 커널 설치.",
   "keyPoints": [
    "순서는 make mrproper → menuconfig → bzImage → modules → modules_install → install이다.",
    "make clean은 .config를 남기고, make mrproper와 distclean은 .config까지 지운다.",
    "설정 결과는 .config에 저장되며 menuconfig는 텍스트 메뉴, xconfig는 Qt, gconfig는 GTK 화면이다.",
    "make oldconfig는 기존 .config를 바탕으로 새로 생긴 항목만 묻는다.",
    "모듈은 /lib/modules/커널버전에, 커널 이미지는 /boot에 vmlinuz로 설치된다.",
    "소스 Makefile의 EXTRAVERSION으로 커널 버전 뒤에 이름을 붙인다."
   ],
   "sources": [
    {
     "title": "The Linux kernel user's and administrator's guide - README",
     "url": "https://docs.kernel.org/admin-guide/README.html"
    },
    {
     "title": "Linux kernel documentation - Kconfig make config",
     "url": "https://docs.kernel.org/kbuild/kconfig.html"
    }
   ]
  },
  {
   "id": "la2-u03-c01",
   "summary": "rsyslog는 커널과 데몬이 보낸 메시지를 종류(facility)와 심각도(priority)에 따라 파일, 사용자, 다른 서버로 나누어 보내는 로그 서비스다. 규칙 한 줄을 읽고 쓰는 문제와 원격 로그 설정(@와 @@)이 자주 출제된다.",
   "body": "## 설정 파일의 구조\n설정 파일은 `/etc/rsyslog.conf`이고, `/etc/rsyslog.d/*.conf`도 함께 읽는다.\n\n| 부분 | 하는 일 |\n|---|---|\n| 모듈(MODULES) | 기능을 불러온다. imjournal(저널에서 읽기), imudp, imtcp 등 |\n| 전역(GLOBAL) | 작업 디렉터리 같은 전체 설정 |\n| 규칙(RULES) | 어떤 메시지를 어디에 남길지 정한다 |\n\n## 규칙 한 줄\n```\nfacility.priority        동작\nauthpriv.*               /var/log/secure\n```\n\nfacility는 메시지를 보낸 곳(kern, user, mail, daemon, auth, authpriv, cron, syslog, lpr, news, uucp, local0~local7), priority는 심각도다. 심각한 순서로 emerg, alert, crit, err, warning, notice, info, debug다.\n\n| 표기 | 뜻 |\n|---|---|\n| `mail.err` | mail의 err와 **그보다 심각한** 것 모두 (err, crit, alert, emerg) |\n| `mail.=err` | mail의 err **만** |\n| `mail.*;mail.!err` | mail에서 err 이상을 뺀 것 (warning, notice, info, debug) |\n| `mail.*;mail.!=err` | mail에서 err만 뺀 것 |\n| `mail.none` | mail은 남기지 않는다 |\n| `mail,cron.err` | 쉼표: 여러 facility에 같은 priority |\n| `*.info;mail.none` | 세미콜론: 선택자를 잇는다. 뒤의 것이 앞의 것을 고쳐 쓴다 |\n\n`!`는 앞에서 고른 것에서 빼는 표시다. `mail.!err`만 홀로 쓰면 아무것도 남지 않으므로 앞에 고르는 선택자를 둔다.\n\n**읽기 예**: `*.info;mail.none;authpriv.none;cron.none  /var/log/messages`는 모든 facility의 info 이상을 messages에 남기되 mail, authpriv, cron은 뺀다.\n\n## 동작\n| 표기 | 보내는 곳 |\n|---|---|\n| `/var/log/app.log` | 파일 |\n| `-/var/log/app.log` | 파일. 쓸 때마다 디스크에 동기화하지 않는다 |\n| `:omusrmsg:root,kim` | 로그인해 있는 사용자 root와 kim의 터미널 |\n| `:omusrmsg:*` | 로그인한 모든 사용자 |\n| `/dev/console` | 콘솔 |\n| `@192.168.10.5` | 다른 서버로 **UDP** 전송 |\n| `@@192.168.10.5:514` | 다른 서버로 **TCP** 전송 |\n\n`root,kim`이나 `*`처럼 사용자 이름만 적는 옛 표기도 통하지만 rsyslog가 경고를 낸다.\n\nRocky 9의 기본 파일은 `authpriv.* action(type=\"omfile\" file=\"/var/log/secure\")`처럼 새 형식으로 적혀 있다. 파일 경로만 적는 표기와 같은 뜻이며 둘 다 쓸 수 있다.\n\n## 원격 로그 서버\n| 역할 | 설정 |\n|---|---|\n| 보내는 쪽 | `*.* @@192.168.10.5:514` |\n| 받는 쪽 (UDP) | `module(load=\"imudp\")` 와 `input(type=\"imudp\" port=\"514\")` |\n| 받는 쪽 (TCP) | `module(load=\"imtcp\")` 와 `input(type=\"imtcp\" port=\"514\")` |\n\n받는 쪽은 기본 설정에 주석으로 들어 있는 줄의 `#`을 지우면 된다. 옛 표기는 `$ModLoad imudp`, `$UDPServerRun 514`다. 방화벽에서 514번 포트도 열어야 한다.\n\n## 시험하고 적용하기\n| 명령 | 하는 일 |\n|---|---|\n| `rsyslogd -N1` | 설정 파일의 문법을 검사한다 |\n| `systemctl restart rsyslog` | 바꾼 설정을 적용한다 |\n| `logger -p local3.notice \"test\"` | 시험 메시지를 보낸다 |\n\n`logger`는 `-p`를 생략하면 **user.notice**로 보내고, `-t 이름`으로 꼬리표(태그)를 붙인다.\n\n> 점 뒤에 아무 표시가 없으면 '이상', `=`이면 '그것만', `!`이면 '빼기'. @는 하나면 UDP, 둘이면 TCP.",
   "keyPoints": [
    "mail.err는 err 이상 모두, mail.=err는 err만 뜻한다.",
    "none은 그 facility를 남기지 않는다는 뜻이고, 선택자는 세미콜론으로, facility는 쉼표로 잇는다.",
    "@서버는 UDP, @@서버는 TCP로 보낸다.",
    "원격 로그를 받으려면 imudp나 imtcp 모듈을 불러오고 514번 포트를 연다.",
    ":omusrmsg:*는 로그인한 모든 사용자에게 메시지를 보낸다.",
    "logger로 시험 메시지를 보내며 -p를 생략하면 user.notice다."
   ],
   "sources": [
    {
     "title": "rsyslog.conf(5) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man5/rsyslog.conf.5.html"
    },
    {
     "title": "rsyslog documentation - Filter Conditions",
     "url": "https://www.rsyslog.com/doc/configuration/filters.html"
    },
    {
     "title": "logger(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/logger.1.html"
    }
   ]
  },
  {
   "id": "la2-u03-c02",
   "summary": "로그 파일을 조회하는 last·lastb·lastlog·journalctl과, 로그가 커지지 않게 나누어 보관하는 logrotate를 다룬다. 명령의 옵션과 출력 읽기, 저널을 재부팅 뒤에도 남기는 설정, logrotate 지시어의 뜻이 자주 출제된다.",
   "body": "## 로그 파일\n| 파일 (`/var/log/`) | 내용 |\n|---|---|\n| `messages` | 시스템 전반의 메시지 |\n| `secure` | 로그인, su, sudo, sshd 같은 인증 기록 |\n| `cron` | cron이 실행한 작업 |\n| `maillog` | 메일 서버 |\n| `boot.log` | 부팅할 때 서비스가 시작된 결과 |\n\n이 파일들은 텍스트이므로 `tail -f /var/log/messages`처럼 새로 쌓이는 줄을 지켜볼 수 있다. 부팅 때의 하드웨어 인식 같은 커널 메시지는 `dmesg`로 본다.\n\n## 로그인 기록\n아래 파일은 이진 파일이라 전용 명령으로 본다.\n\n| 파일 | 내용 | 명령 |\n|---|---|---|\n| `/var/run/utmp` | 지금 로그인한 사용자 | `who`, `w` |\n| `/var/log/wtmp` | 로그인·로그아웃과 재부팅 이력 | `last` |\n| `/var/log/btmp` | 실패한 로그인 | `lastb` (root만) |\n| `/var/log/lastlog` | 사용자별 마지막 로그인 | `lastlog` |\n\n```\n# last\nlee      pts/1        192.168.10.9     Wed Dec 30 02:00    gone - no logout\nkim      pts/0        192.168.10.7     Wed Dec 30 01:00 - 01:45  (00:45)\nreboot   system boot  5.14.0-741.el9   Wed Dec 30 00:00   still running\n```\n\n맨 위가 가장 최근이다. 괄호 안은 접속해 있던 시간으로, kim은 45분 동안 접속했다.\n\n| 명령과 옵션 | 뜻 |\n|---|---|\n| `last -n 5` 또는 `last -5` | 5줄만 |\n| `last kim` / `last reboot` | kim의 기록 / 재부팅 기록 |\n| `last -f 파일` | 다른 파일(예: 순환된 wtmp) 읽기 |\n| `last -a` / `-F` | 접속한 곳을 맨 끝 칸에 / 날짜와 시각을 모두 표시 |\n| `lastlog -u kim` | kim의 마지막 로그인 |\n| `lastlog -t 7` / `-b 30` | 최근 7일 안 / 30일보다 오래된 것 |\n\n`lastb`도 last와 같은 옵션을 쓴다. `utmpdump /var/log/wtmp`는 이진 파일을 글자로 풀어 보여 준다.\n\n## journalctl\nsystemd-journald가 모은 저널을 조회한다.\n\n| 옵션 | 뜻 |\n|---|---|\n| `-u sshd` | 특정 유닛 |\n| `-f` / `-n 20` | 계속 지켜보기 / 마지막 20줄 |\n| `-b` / `-b -1` | 이번 부팅 / 바로 앞 부팅 |\n| `-p err` | err와 그보다 심각한 것 |\n| `-k` | 커널 메시지 |\n| `--since \"2027-01-01 09:00\"` | 그 시각부터. `yesterday`, `today`도 된다 |\n| `--disk-usage` | 저널이 쓰는 용량 |\n| `--vacuum-size=500M` | 오래된 보관 파일을 지워 500M 아래로 줄인다 |\n\n저널은 기본 설정(`Storage=auto`)에서 `/var/log/journal` 디렉터리가 있을 때만 디스크에 남는다. 없으면 `/run/log/journal`에 두어 **재부팅하면 사라진다**. 계속 남기려면 `/etc/systemd/journald.conf`에 `Storage=persistent`를 적고 systemd-journald를 다시 시작하거나, 그 디렉터리를 만든다.\n\n## logrotate\n로그를 일정한 주기로 이름을 바꿔 보관하고 오래된 것은 지운다. 전체 설정은 `/etc/logrotate.conf`, 서비스별 설정은 `/etc/logrotate.d/`에 둔다. Rocky 9에서는 `logrotate.timer`가 하루에 한 번 실행한다.\n\n```\n/var/log/app.log {\n    weekly\n    rotate 4\n    compress\n    missingok\n    notifempty\n    create 0640 root root\n    postrotate\n        /usr/bin/systemctl reload app\n    endscript\n}\n```\n\n| 지시어 | 뜻 |\n|---|---|\n| `daily`, `weekly`, `monthly` | 순환 주기 |\n| `rotate 4` | 지난 파일을 4개까지 남긴다 |\n| `create 모드 소유자 그룹` | 순환한 뒤 빈 파일을 새로 만든다 |\n| `compress` / `delaycompress` | gzip으로 압축 / 한 번 미뤄 다음 순환 때 압축 |\n| `size 100M` | 주기 대신 크기가 100M을 넘으면 순환 |\n| `missingok` / `notifempty` | 파일이 없어도 넘어감 / 비어 있으면 순환하지 않음 |\n| `dateext` | 번호 대신 날짜를 붙인다 |\n| `postrotate` ~ `endscript` | 순환한 뒤 실행할 명령 |\n\n| 실행 | 뜻 |\n|---|---|\n| `logrotate -f 설정파일` | 때가 아니어도 강제로 순환 |\n| `logrotate -d 설정파일` | 실제로 바꾸지 않고 무엇을 할지만 보여 준다 |\n\n마지막으로 순환한 날짜는 `/var/lib/logrotate/logrotate.status`에 적힌다.\n\n> last는 wtmp, lastb는 btmp(bad), lastlog는 사람마다 마지막 한 번.",
   "keyPoints": [
    "last는 wtmp, lastb는 btmp, lastlog는 lastlog 파일을 읽는다.",
    "lastlog -u는 사용자, -t는 최근 며칠 안, -b는 며칠보다 오래된 기록을 고른다.",
    "journalctl -u는 유닛, -p는 심각도, -b는 부팅, -k는 커널 메시지, -f는 계속 보기다.",
    "저널을 재부팅 뒤에도 남기려면 journald.conf에 Storage=persistent를 적거나 /var/log/journal을 만든다.",
    "logrotate의 rotate 4는 지난 파일을 4개까지 남긴다는 뜻이다.",
    "logrotate -f는 강제 순환, -d는 바꾸지 않고 시험만 한다."
   ],
   "sources": [
    {
     "title": "journalctl(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/journalctl.1.html"
    },
    {
     "title": "logrotate(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/logrotate.8.html"
    },
    {
     "title": "last(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/last.1.html"
    }
   ]
  },
  {
   "id": "la2-u03-c03",
   "summary": "sudo로 관리자 권한을 나누어 주는 방법과, 인증을 맡는 PAM의 구조를 다룬다. /etc/sudoers 규칙 읽기, PAM의 네 가지 모듈 유형과 제어 표시(required, requisite, sufficient), 주요 모듈의 역할이 자주 출제된다.",
   "body": "## sudo와 /etc/sudoers\nsudo는 root 암호를 알려 주지 않고 정해 둔 명령만 다른 사용자의 권한으로 실행하게 한다. 설정은 `/etc/sudoers`와 `/etc/sudoers.d/`에 둔다.\n\n`/etc/sudoers`는 **visudo**로 고친다. 동시에 고치는 것을 막고, 저장할 때 문법을 검사한다. `visudo -c`는 검사만 한다.\n\n```\n사용자   호스트=(대상 사용자)   명령\nkim      ALL=(root)   /usr/bin/systemctl restart httpd\n%web     ALL=(ALL)    NOPASSWD: /usr/bin/systemctl\n%wheel   ALL=(ALL)    ALL\n```\n\n- `%이름`은 그룹이다. Rocky 9에서는 wheel 그룹에 모든 명령이 허용되어 있어 `usermod -aG wheel kim`만으로 관리 권한을 줄 수 있다.\n- `NOPASSWD:`는 암호를 묻지 않는다. 기본으로는 **자기 자신의 암호**를 묻는다.\n- 명령 앞의 `!`는 금지다. 여러 규칙이 맞으면 **마지막 규칙**이 적용된다.\n- 별칭으로 묶을 수 있다: `User_Alias`, `Host_Alias`, `Runas_Alias`, `Cmnd_Alias`.\n\n`sudo -l`은 내가 쓸 수 있는 명령을, `sudo -u kim 명령`은 kim의 권한으로 실행한다.\n\n## PAM의 구조\nPAM(Pluggable Authentication Modules)은 프로그램에서 인증을 떼어 내 모듈이 맡게 한 구조다. 서비스마다 `/etc/pam.d/` 아래에 설정 파일이 있다 (login, sshd, su 등).\n\n```\n유형    제어 표시    모듈            인수\nauth    required    pam_wheel.so    use_uid\n```\n\n| 유형 | 맡는 일 |\n|---|---|\n| `auth` | 본인인지 확인한다 (암호 등) |\n| `account` | 계정을 써도 되는지 본다 (만료, 접속 시간 등) |\n| `password` | 암호를 바꿀 때 쓴다 |\n| `session` | 로그인 앞뒤의 작업 (기록, 자원 제한 등) |\n\n| 제어 표시 | 성공하면 | 실패하면 |\n|---|---|---|\n| `required` | 다음으로 | 나머지를 **끝까지 실행한 뒤** 거부 |\n| `requisite` | 다음으로 | **바로** 거부 |\n| `sufficient` | 앞선 required가 실패하지 않았다면 바로 통과 | 무시하고 다음으로 |\n| `optional` | 다른 모듈이 없을 때만 결과가 쓰인다 | 왼쪽과 같다 |\n| `include` | 다른 설정 파일의 같은 유형 줄을 끼워 넣는다 | |\n\n## 주요 모듈\n| 모듈 | 하는 일 | 설정 파일 |\n|---|---|---|\n| `pam_wheel` | wheel 그룹만 su를 쓰게 한다 | |\n| `pam_faillock` | 로그인 실패가 쌓이면 계정을 잠근다 | `/etc/security/faillock.conf` |\n| `pam_pwquality` | 새 암호의 길이와 복잡도를 검사한다 | `/etc/security/pwquality.conf` |\n| `pam_limits` | 열 수 있는 파일 수 등 자원을 제한한다 | `/etc/security/limits.conf` |\n| `pam_nologin` | `/etc/nologin`이 있으면 root만 로그인하게 한다 | |\n| `pam_listfile` | 파일에 적힌 사용자를 허용하거나 막는다 | 인수로 지정 |\n| `pam_securetty` | root는 적힌 터미널에서만 로그인하게 한다 | `/etc/securetty` |\n\n- faillock.conf의 `deny = 3`은 잠글 실패 횟수, `unlock_time = 600`은 풀릴 때까지의 초다. `faillock --user kim --reset`으로 바로 푼다. 옛 자료의 pam_tally2는 Rocky 9에 없다.\n- pwquality.conf의 `minlen`은 최소 길이이고, `dcredit = -1`은 숫자를 1자 이상 넣으라는 뜻이다 (`ucredit` 대문자, `lcredit` 소문자, `ocredit` 특수 문자).\n\n## su 제한하기\n`/etc/pam.d/su`에서 아래 줄의 주석을 풀면 wheel 그룹이 아닌 사용자는 root 암호를 알아도 su를 쓸 수 없다.\n\n```\nauth    required    pam_wheel.so use_uid\n```\n\n## 점검할 것\n| 점검 | 방법 |\n|---|---|\n| UID가 0인 계정이 root뿐인가 | `awk -F: '$3==0{print $1}' /etc/passwd` |\n| 로그인할 필요가 없는 계정 | 셸을 `/sbin/nologin`으로 바꾸거나 삭제 |\n| 불필요한 SetUID 파일 | `find / -perm -4000 -type f` |\n| 자리를 비운 터미널 | `/etc/profile`에 `TMOUT=300`. 300초 동안 입력이 없으면 셸이 끝난다 |\n\n> required는 끝까지 보고 거부, requisite는 즉시 거부, sufficient는 하나면 충분.",
   "keyPoints": [
    "sudoers 규칙은 '사용자 호스트=(대상 사용자) 명령' 형식이며 그룹은 앞에 %를 붙인다.",
    "/etc/sudoers는 문법을 검사해 주는 visudo로 고친다.",
    "PAM 모듈 유형은 auth(본인 확인), account(계정 상태), password(암호 변경), session(로그인 앞뒤 작업)이다.",
    "required는 실패해도 나머지를 끝까지 실행한 뒤 거부하고, requisite는 바로 거부한다.",
    "pam_faillock은 실패 횟수로 계정 잠금, pam_pwquality는 암호 복잡도, pam_limits는 자원 제한을 맡는다.",
    "/etc/pam.d/su에서 pam_wheel.so를 required로 쓰면 wheel 그룹만 su를 쓸 수 있다."
   ],
   "sources": [
    {
     "title": "sudoers(5) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man5/sudoers.5.html"
    },
    {
     "title": "pam.d(5) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man5/pam.d.5.html"
    },
    {
     "title": "pam_wheel(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/pam_wheel.8.html"
    }
   ]
  },
  {
   "id": "la2-u03-c04",
   "summary": "SELinux는 파일 권한과 별도로 커널이 정책에 따라 접근을 통제하는 강제 접근 통제 기능이다. 세 가지 모드와 바꾸는 명령, 보안 문맥 읽기, 문맥을 영구히 바꾸는 순서, 불리언이 자주 출제된다.",
   "body": "## 강제 접근 통제\n보통의 파일 권한(rwx)은 파일 소유자가 마음대로 정하는 **임의 접근 통제(DAC)** 다. SELinux는 관리자가 정한 정책을 커널이 강제하는 **강제 접근 통제(MAC)** 다. 권한이 777이어도 정책이 허용하지 않으면 접근할 수 없다. 그래서 웹 서버가 공격을 당해도 정책 밖의 파일에는 손대지 못한다.\n\n## 모드\n| 모드 | 동작 |\n|---|---|\n| `enforcing` | 정책에 어긋나는 접근을 **막고** 기록한다 |\n| `permissive` | 막지 않고 **기록만** 한다. 원인을 찾을 때 쓴다 |\n| `disabled` | SELinux를 쓰지 않는다 |\n\n| 명령 | 하는 일 |\n|---|---|\n| `getenforce` | 현재 모드를 한 단어로 출력 |\n| `sestatus` | 모드, 정책 이름 등 자세한 상태 |\n| `setenforce 0` | permissive로 바꾼다 |\n| `setenforce 1` | enforcing으로 바꾼다 |\n\n`setenforce`는 **재부팅하면 풀린다**. 계속 쓰려면 `/etc/selinux/config`를 고친다.\n\n```\nSELINUX=enforcing\nSELINUXTYPE=targeted\n```\n\n- `setenforce`로는 disabled로 바꾸거나 disabled에서 켤 수 없다.\n- Rocky 9에서는 `SELINUX=disabled`로 적어도 완전히 꺼지지 않고 정책만 불러오지 않는다. 완전히 끄려면 커널 매개변수 `selinux=0`을 준다.\n- 정책 **targeted**는 정해진 서비스만 가두는 기본 정책이고, **mls**는 모든 프로세스를 여러 보안 등급으로 나누는 정책이다.\n\n## 보안 문맥\n`ls -Z`는 파일의, `ps -Z`는 프로세스의 문맥을 보여 준다.\n\n```\nsystem_u:object_r:httpd_sys_content_t:s0\n사용자   역할      유형                수준\n```\n\ntargeted 정책에서는 세 번째의 **유형(type)** 이 접근을 결정한다. 웹 서버(`httpd_t`)는 `httpd_sys_content_t`가 붙은 파일을 읽을 수 있다.\n\n## 문맥 바꾸기\n| 명령 | 하는 일 |\n|---|---|\n| `chcon -t 유형 파일` | 바로 바꾼다. 정책에는 기록하지 않아 restorecon을 하면 되돌아간다 |\n| `semanage fcontext -a -t 유형 '경로'` | 경로의 기본 문맥을 **정책에 등록**한다 |\n| `restorecon -Rv 경로` | 등록된 기본 문맥을 파일에 적용한다 |\n\n웹 문서를 `/web`에 두는 예다. 등록만 해서는 파일이 바뀌지 않으므로 두 명령을 차례로 실행한다.\n\n```\nsemanage fcontext -a -t httpd_sys_content_t \"/web(/.*)?\"\nrestorecon -Rv /web\n```\n\n`mv`로 옮긴 파일은 원래 문맥을 그대로 가져오므로 `restorecon`으로 고친다.\n\n## 포트와 불리언\n서비스 포트를 바꾸면 SELinux에도 알려야 한다.\n\n```\nsemanage port -a -t ssh_port_t -p tcp 2222\nsemanage port -l\n```\n\n**불리언**은 정책의 일부를 켜고 끄는 스위치다.\n\n| 명령 | 하는 일 |\n|---|---|\n| `getsebool -a` | 모든 불리언의 상태 |\n| `setsebool httpd_enable_homedirs on` | 지금만 바꾼다 |\n| `setsebool -P httpd_enable_homedirs on` | 재부팅 뒤에도 유지한다 |\n\n## 감사 로그\n거부 기록은 `/var/log/audit/audit.log`에 `avc: denied`로 남는다. `ausearch -m AVC`로 찾아본다.\n\n> 잠깐은 chcon·setenforce·setsebool, 계속은 semanage+restorecon·config 파일·setsebool -P.",
   "keyPoints": [
    "SELinux는 커널이 정책을 강제하는 강제 접근 통제(MAC)로, rwx 권한이 있어도 정책이 막으면 접근할 수 없다.",
    "enforcing은 막고 기록, permissive는 기록만, disabled는 쓰지 않는다.",
    "setenforce는 재부팅하면 풀리고, 계속 유지하려면 /etc/selinux/config의 SELINUX를 고친다.",
    "보안 문맥은 사용자:역할:유형:수준 순서이며 targeted 정책에서는 유형이 접근을 결정한다.",
    "문맥을 영구히 바꾸려면 semanage fcontext로 등록하고 restorecon으로 적용한다.",
    "setsebool에 -P를 붙여야 재부팅 뒤에도 불리언이 유지된다."
   ],
   "sources": [
    {
     "title": "selinux(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/selinux.8.html"
    },
    {
     "title": "semanage-fcontext(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/semanage-fcontext.8.html"
    },
    {
     "title": "setsebool(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/setsebool.8.html"
    }
   ]
  },
  {
   "id": "la2-u03-c05",
   "summary": "커널 매개변수는 동작 중인 커널의 설정값으로, /proc/sys 아래의 파일이나 sysctl 명령으로 읽고 바꾼다. 임시 적용과 영구 적용의 구별, 점 표기와 파일 경로의 대응, 네트워크 보안 항목의 뜻과 값이 자주 출제된다.",
   "body": "## /proc/sys와 점 표기\n매개변수는 `/proc/sys/` 아래의 파일로 보인다. sysctl에서는 `/proc/sys/`를 떼고 `/`를 `.`으로 바꿔 쓴다.\n\n| 파일 | sysctl 이름 |\n|---|---|\n| `/proc/sys/net/ipv4/ip_forward` | `net.ipv4.ip_forward` |\n| `/proc/sys/fs/file-max` | `fs.file-max` |\n| `/proc/sys/kernel/hostname` | `kernel.hostname` |\n\n## sysctl\n| 명령 | 하는 일 |\n|---|---|\n| `sysctl -a` | 모든 매개변수 보기 |\n| `sysctl net.ipv4.ip_forward` | 하나 보기 |\n| `sysctl -n 이름` | 이름 없이 값만 보기 |\n| `sysctl -w 이름=값` | 바꾸기 (임시) |\n| `sysctl -p` | `/etc/sysctl.conf`를 읽어 적용 |\n| `sysctl -p 파일` | 지정한 파일을 읽어 적용 |\n| `sysctl --system` | `/etc/sysctl.d` 등 모든 설정 파일을 적용 |\n\n## 임시 적용과 영구 적용\n아래 두 줄은 같은 일을 하며, 바로 적용되지만 **재부팅하면 사라진다**.\n\n```\necho 1 > /proc/sys/net/ipv4/ip_forward\nsysctl -w net.ipv4.ip_forward=1\n```\n\n계속 유지하려면 `/etc/sysctl.conf`나 `/etc/sysctl.d/`의 `.conf` 파일에 적는다. 파일에 적기만 하면 다음 부팅 때 적용되므로, 지금 적용하려면 `sysctl -p`(또는 `sysctl --system`)를 실행한다.\n\n```\n# /etc/sysctl.d/90-router.conf\nnet.ipv4.ip_forward = 1\n```\n\n`sysctl -p`는 `/etc/sysctl.d/`의 파일을 읽지 않는다. 그쪽 파일은 `sysctl -p /etc/sysctl.d/90-router.conf`처럼 이름을 주거나 `--system`으로 적용한다.\n\n## 네트워크 항목\n모두 `net.ipv4.` 아래에 있으며 1은 켜기, 0은 끄기다.\n\n| 항목 | 뜻 | 보안을 위한 값 |\n|---|---|---|\n| `ip_forward` | 받은 패킷을 다른 인터페이스로 넘긴다. 라우터·NAT에 필요 | 라우터가 아니면 0 |\n| `icmp_echo_ignore_all` | 모든 ping에 응답하지 않는다 | 숨기려면 1 |\n| `icmp_echo_ignore_broadcasts` | 브로드캐스트 ping에 응답하지 않는다 (스머프 공격 방지) | 1 |\n| `tcp_syncookies` | SYN 백로그가 넘칠 때 SYN 쿠키를 쓴다 (SYN 플러딩 대응) | 1 |\n| `tcp_max_syn_backlog` | 연결이 완성되지 않은 SYN 요청을 기억하는 최대 수 | 늘린다 |\n| `conf.all.accept_redirects` | ICMP 리다이렉트를 받아들인다 | 0 |\n| `conf.all.accept_source_route` | 보낸 쪽이 경로를 정한 패킷을 받아들인다 | 0 |\n| `conf.all.rp_filter` | 출발지 주소가 들어온 인터페이스와 맞는지 검사한다 (IP 위조 방지) | 1 |\n\n`icmp_echo_ignore_all`은 이름에 ignore가 들어 있다. **1이면 무시**, 곧 ping에 답하지 않는다.\n\n## 그 밖의 항목\n| 항목 | 뜻 |\n|---|---|\n| `fs.file-max` | 시스템 전체에서 열 수 있는 파일 수의 한도 |\n| `kernel.hostname` | 호스트 이름 |\n| `kernel.shmmax` | 공유 메모리 조각 하나의 최대 크기(바이트) |\n| `vm.swappiness` | 스왑을 쓰려는 정도. 기본 60이며 낮출수록 스왑을 덜 쓴다 |\n\n`ulimit -n`은 프로세스 하나가 여는 파일 수의 한도이고, `fs.file-max`는 시스템 전체의 한도다.\n\n> -w는 지금(write), -p는 파일에서 읽어(load) 적용. 영구히 하려면 반드시 파일에 적는다.",
   "keyPoints": [
    "/proc/sys/net/ipv4/ip_forward는 sysctl에서 net.ipv4.ip_forward로 쓴다.",
    "sysctl -w와 /proc/sys에 직접 쓰기는 재부팅하면 사라진다.",
    "영구 적용은 /etc/sysctl.conf나 /etc/sysctl.d/*.conf에 적고 sysctl -p 또는 --system으로 바로 적용한다.",
    "icmp_echo_ignore_all이 1이면 모든 ping에 응답하지 않는다.",
    "tcp_syncookies=1은 SYN 플러딩, icmp_echo_ignore_broadcasts=1은 스머프 공격에 대응한다.",
    "fs.file-max는 시스템 전체의 열린 파일 한도, kernel.shmmax는 공유 메모리 조각의 최대 크기다."
   ],
   "sources": [
    {
     "title": "sysctl(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/sysctl.8.html"
    },
    {
     "title": "Linux kernel documentation - IP Sysctl",
     "url": "https://docs.kernel.org/networking/ip-sysctl.html"
    },
    {
     "title": "sysctl.d(5) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man5/sysctl.d.5.html"
    }
   ]
  },
  {
   "id": "la2-u03-c06",
   "summary": "SSH 서버(sshd)를 안전하게 쓰는 설정과 키 인증을 다룬다. /etc/ssh/sshd_config 지시자의 뜻, 키를 만들어 등록하는 순서와 권한(700·600), 호스트 키와 known_hosts의 관계가 자주 출제된다.",
   "body": "## /etc/ssh/sshd_config\n서버 설정은 `sshd_config`, 클라이언트 설정은 `ssh_config`다. 이름이 비슷하니 구별한다. Rocky 9은 `/etc/ssh/sshd_config.d/*.conf`도 함께 읽는다.\n\n| 지시자 | 뜻 | 기본값 |\n|---|---|---|\n| `Port` | 기다릴 포트 | 22 |\n| `ListenAddress` | 접속을 받을 서버의 주소 | 모든 주소 |\n| `PermitRootLogin` | root 로그인 허용 여부 | prohibit-password |\n| `PasswordAuthentication` | 암호 인증 | yes |\n| `PubkeyAuthentication` | 공개키 인증 | yes |\n| `AuthorizedKeysFile` | 등록된 공개키 파일 | `.ssh/authorized_keys` |\n| `MaxAuthTries` | 연결 하나에서 시도할 수 있는 인증 횟수 | 6 |\n| `LoginGraceTime` | 이 시간 안에 로그인하지 않으면 끊는다 | 120초 |\n| `ClientAliveInterval` | 응답이 없는 클라이언트를 확인하는 간격(초) | 0 (확인 안 함) |\n| `X11Forwarding` | X 윈도 화면 전달 | no (Rocky 9은 yes로 설정됨) |\n| `Banner` | 인증 전에 보여 줄 파일 | none |\n\n**PermitRootLogin**의 값은 네 가지다.\n\n| 값 | 뜻 |\n|---|---|\n| `yes` | 모든 방법으로 허용 |\n| `prohibit-password` | 암호로는 막고 키로는 허용 (옛 이름 without-password) |\n| `forced-commands-only` | 키에 명령이 지정된 경우만 허용 |\n| `no` | 허용하지 않음 |\n\n## 접속할 사용자 제한\n```\nAllowUsers kim lee@192.168.10.*\nDenyUsers guest\nAllowGroups sshusers\n```\n\n- 여러 이름은 **공백**으로 나눈다.\n- `AllowUsers`를 적으면 적힌 사용자만 접속할 수 있다.\n- **DenyUsers를 먼저** 본다. 두 곳에 모두 적힌 사용자는 접속할 수 없다.\n\n**ClientAliveInterval 300**에 `ClientAliveCountMax`가 기본값 3이면, 300초마다 확인해 세 번 답이 없는 약 900초 뒤에 연결을 끊는다.\n\n## 키 인증 순서\n1. 클라이언트에서 `ssh-keygen -t ed25519`로 키 쌍을 만든다. 개인키 `~/.ssh/id_ed25519`와 공개키 `~/.ssh/id_ed25519.pub`이 생긴다.\n2. `ssh-copy-id kim@서버`로 **공개키**를 서버의 `~/.ssh/authorized_keys`에 더한다.\n3. `ssh kim@서버`로 접속한다.\n4. 키로 접속되는 것을 확인한 뒤 `PasswordAuthentication no`로 암호 인증을 끈다.\n\n| 대상 | 권한 | 느슨하면 |\n|---|---|---|\n| `~/.ssh` | 700 | 다른 사용자가 쓸 수 있으면 서버가 키를 거부한다 |\n| `authorized_keys` | 600 | 위와 같다 |\n| 개인키 | 600 | 클라이언트가 UNPROTECTED PRIVATE KEY FILE 경고를 내고 쓰지 않는다 |\n\n개인키는 밖으로 내보내지 않는다. 키에 암호문(passphrase)을 걸었다면 `ssh-agent`에 `ssh-add`로 한 번 등록해 두고 다시 입력하지 않고 쓴다.\n\n## 호스트 키와 known_hosts\n호스트 키는 **서버가 진짜인지** 확인하는 열쇠로 서버의 `/etc/ssh/ssh_host_*_key`에 있다. 클라이언트는 처음 접속할 때 서버의 공개 호스트 키를 `~/.ssh/known_hosts`에 저장하고 다음부터 비교한다.\n\n서버를 다시 설치하면 키가 달라져 `REMOTE HOST IDENTIFICATION HAS CHANGED!` 경고와 함께 접속이 거부된다. 중간자 공격일 수도 있으므로 까닭을 확인한 뒤 `ssh-keygen -R 서버`로 옛 키를 지운다.\n\n| 파일 | 위치 | 내용 |\n|---|---|---|\n| `authorized_keys` | 서버의 사용자 홈 | 접속을 허용할 **사용자**의 공개키 |\n| `known_hosts` | 클라이언트의 사용자 홈 | 접속해 본 **서버**의 호스트 키 |\n\n## 적용하기\n```\nsshd -t\nsystemctl restart sshd\n```\n`sshd -t`는 설정의 문법과 키를 검사한다. 오류가 있는 채로 재시작하면 원격 접속이 끊길 수 있으므로 먼저 검사한다. 포트를 바꿨다면 방화벽과 SELinux에도 새 포트를 등록한다.\n\n> authorized_keys는 서버가 사용자를, known_hosts는 클라이언트가 서버를 알아보는 파일이다.",
   "keyPoints": [
    "SSH 서버 설정 파일은 /etc/ssh/sshd_config이고 고친 뒤 sshd -t로 검사하고 재시작한다.",
    "PermitRootLogin prohibit-password는 root의 암호 로그인만 막고 키 로그인은 허용하며, no는 모두 막는다.",
    "DenyUsers를 AllowUsers보다 먼저 보므로 두 곳에 모두 적힌 사용자는 접속할 수 없다.",
    "키 인증은 ssh-keygen으로 키 쌍을 만들고 ssh-copy-id로 공개키를 서버의 authorized_keys에 등록한다.",
    "~/.ssh는 700, authorized_keys와 개인키는 600으로 둔다.",
    "known_hosts에는 접속했던 서버의 호스트 키가 저장되며, 바뀐 키는 ssh-keygen -R로 지운다."
   ],
   "sources": [
    {
     "title": "sshd_config(5) - OpenBSD manual page",
     "url": "https://man.openbsd.org/sshd_config"
    },
    {
     "title": "ssh-copy-id(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/ssh-copy-id.1.html"
    },
    {
     "title": "ssh-keygen(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/ssh-keygen.1.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "la2-u02-c01-q1",
   "conceptId": "la2-u02-c01",
   "type": "mc",
   "stem": "새 디스크 /dev/sdb를 달아 /data에서 계속 쓰려고 한다. 작업 순서로 알맞은 것은?",
   "choices": [
    "파일 시스템 만들기 → 파티션 만들기 → UUID로 fstab 등록 → 마운트",
    "마운트 → 파티션 만들기 → 파일 시스템 만들기 → UUID로 fstab 등록",
    "파티션 만들기 → 파일 시스템 만들기 → 마운트 → UUID로 fstab 등록",
    "파티션 만들기 → 마운트 → 파일 시스템 만들기 → UUID로 fstab 등록"
   ],
   "answer": 2,
   "explanation": "파티션을 나눈 뒤 그 위에 mkfs로 파일 시스템을 만들어야 마운트할 수 있다. 파일 시스템의 UUID는 mkfs를 할 때 생기므로 fstab 등록은 그 뒤에 한다. 파일 시스템이 없는 파티션은 마운트되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c01-q2",
   "conceptId": "la2-u02-c01",
   "type": "mc",
   "stem": "512바이트 섹터를 쓰는 4TB 디스크 /dev/sdc 전체를 파티션 하나로 쓰려고 한다. 가장 먼저 실행할 명령으로 알맞은 것은?",
   "choices": [
    "`parted /dev/sdc mklabel gpt`",
    "`parted /dev/sdc mklabel msdos`",
    "`partprobe /dev/sdc`",
    "`mkswap /dev/sdc`"
   ],
   "answer": 0,
   "explanation": "MBR(msdos) 파티션 표는 512바이트 섹터에서 2TiB까지만 다루므로 4TB를 파티션 하나로 쓰려면 먼저 GPT 표를 만들어야 한다. mklabel msdos는 바로 그 MBR 표를 만드는 명령이다. partprobe는 이미 바뀐 파티션 표를 커널에 알릴 뿐 표를 만들지 않는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c01-q3",
   "conceptId": "la2-u02-c01",
   "type": "mc",
   "stem": "다음 명령으로 만든 스왑 파일의 크기는?",
   "code": "dd if=/dev/zero of=/swapfile bs=1024k count=4096",
   "choices": [
    "4MiB",
    "1GiB",
    "40GiB",
    "4GiB"
   ],
   "answer": 3,
   "explanation": "크기는 bs × count다. 1024k는 1MiB이고 1MiB × 4096 = 4096MiB = 4GiB다. bs를 1KiB로 잘못 읽으면 4MiB라고 답하기 쉽다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c01-q4",
   "conceptId": "la2-u02-c01",
   "type": "mc",
   "stem": "스왑 파일을 만드는 과정에서 `chmod 600 /swapfile` 을 실행하는 까닭으로 가장 알맞은 것은?",
   "choices": [
    "파일을 부팅 때 자동으로 스왑으로 켜지게 하려고",
    "스왑으로 내려간 메모리 내용을 다른 사용자가 읽지 못하게 하려고",
    "파일의 크기가 실행 중에 늘어나지 않게 하려고",
    "스왑 영역임을 나타내는 서명을 파일에 기록하려고"
   ],
   "answer": 1,
   "explanation": "스왑에는 프로세스의 메모리 내용이 그대로 기록되므로 소유자만 읽고 쓰게 해야 한다. 권한이 느슨하면 mkswap이 경고를 낸다. 자동으로 켜는 것은 fstab, 스왑 서명을 기록하는 것은 mkswap이 맡는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c01-q5",
   "conceptId": "la2-u02-c01",
   "type": "mc",
   "stem": "스왑 파일 /swapfile을 부팅할 때 자동으로 쓰게 하는 /etc/fstab 줄로 알맞은 것은?",
   "choices": [
    "`/swapfile swap none defaults 0 0`",
    "`/swapfile none swap defaults 0 0`",
    "`none /swapfile swap defaults 0 0`",
    "`/swapfile /swap ext4 defaults 1 2`"
   ],
   "answer": 1,
   "explanation": "fstab은 장치, 마운트 포인트, 형식, 옵션, dump, fsck 순서로 적는다. 스왑은 마운트 포인트가 없으므로 둘째 칸에 none, 셋째 칸에 swap을 적는다. 스왑은 ext4로 마운트하는 대상이 아니며 fsck 검사도 하지 않는다.",
   "difficulty": 3
  },
  {
   "id": "la2-u02-c01-q6",
   "conceptId": "la2-u02-c01",
   "type": "short",
   "stem": "사용 중인 디스크에 fdisk로 파티션을 더한 뒤, 재부팅하지 않고 바뀐 파티션 표를 커널에 알리려고 한다. 빈칸에 들어갈 명령을 쓰시오.",
   "code": "______ /dev/sdb",
   "answers": [
    [
     "partprobe", "partx -u"
    ]
   ],
   "explanation": "partprobe는 파티션 표가 바뀐 것을 운영체제에 알려 재부팅 없이 새 파티션을 쓰게 한다. 장치를 생략하면 모든 파티션을 살핀다. util-linux의 partx -u로도 같은 일을 할 수 있다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c02-q1",
   "conceptId": "la2-u02-c02",
   "type": "mc",
   "stem": "다음과 같이 만든 논리 볼륨 web의 크기는?",
   "code": "vgcreate -s 16M vg1 /dev/sdb1\nlvcreate -l 320 -n web vg1",
   "choices": [
    "320MiB",
    "1,280MiB",
    "20GiB",
    "5GiB"
   ],
   "answer": 3,
   "explanation": "-s 16M은 PE 크기를 16MiB로 정하고, 소문자 -l은 LE 개수를 정한다. 320 × 16MiB = 5,120MiB = 5GiB다. 기본값 4MiB로 계산하면 1,280MiB가 나오므로 -s를 확인해야 한다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c02-q2",
   "conceptId": "la2-u02-c02",
   "type": "mc",
   "stem": "XFS로 만들어 /data에 마운트한 /dev/vg0/data의 공간이 모자라고 vg0에도 남은 공간이 없다. 새 파티션 /dev/sdd1로 공간을 늘리는 순서로 알맞은 것은?",
   "choices": [
    "`pvcreate` → `vgextend` → `lvextend` → `xfs_growfs`",
    "`pvcreate` → `lvextend` → `vgextend` → `xfs_growfs`",
    "`vgextend` → `pvcreate` → `lvextend` → `resize2fs`",
    "`pvcreate` → `vgextend` → `xfs_growfs` → `lvextend`"
   ],
   "answer": 0,
   "explanation": "새 파티션을 PV로 만들어 VG에 더해야 빈 PE가 생기고, 그 공간으로 LV를 늘린 뒤 마지막에 파일 시스템을 늘린다. XFS는 마운트된 상태에서 xfs_growfs로 늘리며, resize2fs는 ext 계열용이다. LV보다 파일 시스템을 먼저 늘릴 수는 없다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c02-q3",
   "conceptId": "la2-u02-c02",
   "type": "mc",
   "stem": "크기가 20GiB인 /dev/vg0/home을 30GiB로 만들려고 한다. 알맞은 명령은?",
   "choices": [
    "`lvextend -L 10G /dev/vg0/home`",
    "`lvextend -L +30G /dev/vg0/home`",
    "`lvextend -L +10G /dev/vg0/home`",
    "`lvextend -l 30 /dev/vg0/home`"
   ],
   "answer": 2,
   "explanation": "+를 붙이면 지금 크기에 더하므로 20 + 10 = 30GiB가 된다. +30G는 50GiB를 만들고, + 없는 10G는 전체를 10GiB로 정하라는 뜻이라 늘리기가 되지 않는다. 소문자 -l은 GiB가 아니라 LE 개수다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c02-q4",
   "conceptId": "la2-u02-c02",
   "type": "mc",
   "stem": "ext4로 만든 논리 볼륨을 줄이는 순서로 알맞은 것은?",
   "choices": [
    "`umount` → `lvreduce` → `e2fsck -f` → `resize2fs`",
    "`lvreduce` → `resize2fs` → `umount` → `e2fsck -f`",
    "`umount` → `resize2fs` → `lvreduce` → `e2fsck -f`",
    "`umount` → `e2fsck -f` → `resize2fs` → `lvreduce`"
   ],
   "answer": 3,
   "explanation": "줄일 때는 파일 시스템을 먼저 줄이고 그다음 그릇인 LV를 줄인다. LV부터 줄이면 파일 시스템의 끝부분이 잘려 데이터가 망가진다. 해제한 ext4를 resize2fs로 줄이려면 그 전에 e2fsck -f로 검사해야 한다.",
   "difficulty": 3
  },
  {
   "id": "la2-u02-c02-q5",
   "conceptId": "la2-u02-c02",
   "type": "mc",
   "stem": "LVM 관리에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "`pvmove` 는 물리 볼륨에 있는 데이터를 같은 볼륨 그룹의 다른 물리 볼륨으로 옮긴다",
    "스냅샷의 크기는 항상 원본 논리 볼륨의 크기와 같게 지정해야 한다",
    "`vgreduce` 로 볼륨 그룹에서 뺄 수 있는 것은 쓰이지 않는 물리 볼륨이다",
    "`lvcreate -l 100%FREE` 는 볼륨 그룹에 남은 공간을 모두 쓴다"
   ],
   "answer": 1,
   "explanation": "스냅샷에 주는 크기는 만든 뒤에 바뀌는 내용을 담을 공간이므로 원본보다 작아도 된다. PV를 뺄 때는 pvmove로 데이터를 옮겨 비운 다음 vgreduce로 뺀다.",
   "difficulty": 3
  },
  {
   "id": "la2-u02-c02-q6",
   "conceptId": "la2-u02-c02",
   "type": "short",
   "stem": "논리 볼륨을 늘리면서 그 안의 파일 시스템까지 한 번에 늘리려고 한다. 빈칸에 들어갈 옵션을 쓰시오.",
   "code": "lvextend ____ -L +5G /dev/vg0/data",
   "answers": [
    [
     "-r",
     "--resizefs",
     "r",
     "resizefs"
    ]
   ],
   "explanation": "-r(--resizefs)을 주면 파일 시스템에 맞는 확장 명령까지 이어서 실행한다. 이 옵션이 없으면 resize2fs나 xfs_growfs를 따로 실행해야 늘어난 공간을 쓸 수 있다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c03-q1",
   "conceptId": "la2-u02-c03",
   "type": "mc",
   "stem": "파티션 4개로 RAID 5를 구성하되 3개는 바로 쓰고 1개는 예비로 두려고 한다. 알맞은 명령은?",
   "choices": [
    "`mdadm -C /dev/md0 -l 5 -n 4 -x 1 /dev/sd[b-e]1`",
    "`mdadm -C /dev/md0 -n 5 -l 3 -x 1 /dev/sd[b-e]1`",
    "`mdadm -C /dev/md0 -l 5 -n 3 -x 1 /dev/sd[b-e]1`",
    "`mdadm -A /dev/md0 -l 5 -n 1 -x 3 /dev/sd[b-e]1`"
   ],
   "answer": 2,
   "explanation": "-l은 레벨, -n은 활성 장치 수, -x는 예비 장치 수다. -n과 -x를 더한 값이 적은 장치 수(4개)와 같아야 하므로 -n 4 -x 1은 맞지 않는다. -A는 이미 있는 배열을 조립하는 옵션이다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c03-q2",
   "conceptId": "la2-u02-c03",
   "type": "mc",
   "stem": "/proc/mdstat의 다음 내용에 대한 설명으로 알맞은 것은?",
   "code": "md0 : active raid5 sde1[4] sdd1[2] sdc1[1](F) sdb1[0]\n      31429632 blocks super 1.2 level 5, 512k chunk, algorithm 2 [4/3] [U_UU]",
   "choices": [
    "장치 4개로 이루어진 배열에서 두 번째 장치가 빠져 3개만 동작한다",
    "장치 3개로 이루어진 배열에 예비 장치 4개가 더 있다",
    "장치 4개가 모두 정상이며 배열을 만드는 중이다",
    "장치 2개가 고장 나 데이터를 읽을 수 없는 상태다"
   ],
   "answer": 0,
   "explanation": "[4/3]은 4개로 이루어진 배열에서 3개가 동작한다는 뜻이고, [U_UU]의 밑줄은 두 번째 자리가 빠졌음을 나타낸다. sdc1의 (F)도 고장 표시다. RAID 5는 디스크 1개의 고장을 견디므로 데이터는 아직 읽을 수 있다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c03-q3",
   "conceptId": "la2-u02-c03",
   "type": "mc",
   "stem": "RAID 1로 구성한 /dev/md0에서 /dev/sdc1에 오류가 잦아 새 디스크의 /dev/sdd1로 바꾸려고 한다. mdadm 옵션을 쓰는 순서로 알맞은 것은?",
   "choices": [
    "`--fail` → `--remove` → `--add`",
    "`--remove` → `--fail` → `--add`",
    "`--stop` → `--create` → `--add`",
    "`--add` → `--stop` → `--remove`"
   ],
   "answer": 0,
   "explanation": "동작 중인 장치는 바로 뺄 수 없으므로 먼저 --fail로 고장 표시를 하고 --remove로 뺀 뒤 새 장치를 --add로 더한다. 배열을 멈추거나 새로 만들 필요 없이 쓰는 중에 바꿀 수 있다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c03-q4",
   "conceptId": "la2-u02-c03",
   "type": "mc",
   "stem": "지금 동작하는 RAID 배열의 정보를 설정 파일에 저장하려고 한다. 알맞은 명령은?",
   "choices": [
    "`mdadm --stop --scan >> /etc/mdadm.conf`",
    "`cat /proc/mdstat >> /etc/fstab`",
    "`mdadm --detail --scan >> /etc/mdadm.conf`",
    "`mdadm --zero-superblock /dev/md0 >> /etc/mdadm.conf`"
   ],
   "answer": 2,
   "explanation": "--detail --scan은 동작 중인 배열을 ARRAY로 시작하는 설정 파일 형식으로 출력한다. --stop --scan은 배열을 멈추고, --zero-superblock은 장치의 RAID 정보를 지우는 명령이다. /proc/mdstat은 상태를 보는 파일이라 그 내용을 fstab에 넣으면 안 된다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c03-q5",
   "conceptId": "la2-u02-c03",
   "type": "mc",
   "stem": "소프트웨어 RAID 관리에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "MBR 파티션을 RAID에 쓸 때는 종류 코드를 fd로 바꾼다",
    "배열을 멈출 때는 마운트한 상태에서 `mdadm -D /dev/md0` 를 실행한다",
    "예비 장치는 활성 장치가 고장 나면 그 자리를 대신한다",
    "`mdadm --zero-superblock` 은 장치에 남은 RAID 정보를 지운다"
   ],
   "answer": 1,
   "explanation": "-D(--detail)는 배열의 자세한 정보를 보는 옵션이다. 배열을 멈추려면 먼저 마운트를 해제하고 mdadm -S(--stop)를 쓴다.",
   "difficulty": 3
  },
  {
   "id": "la2-u02-c03-q6",
   "conceptId": "la2-u02-c03",
   "type": "short",
   "stem": "RAID 배열 /dev/md0에서 /dev/sdb1을 고장 난 장치로 표시하려고 한다. 빈칸에 들어갈 옵션을 쓰시오.",
   "code": "mdadm /dev/md0 ____ /dev/sdb1",
   "answers": [
    [
     "-f",
     "--fail",
     "--set-faulty",
     "f",
     "fail"
    ]
   ],
   "explanation": "-f(--fail)는 장치를 고장으로 표시한다. 그다음 -r로 빼고, 새 장치를 -a로 더한다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c04-q1",
   "conceptId": "la2-u02-c04",
   "type": "mc",
   "stem": "insmod와 modprobe의 차이에 대한 설명으로 알맞은 것은?",
   "choices": [
    "insmod는 모듈 이름을, modprobe는 모듈 파일의 경로를 받는다",
    "insmod는 /etc/modprobe.d의 설정을 적용하지만 modprobe는 적용하지 않는다",
    "modprobe는 모듈을 올릴 수만 있고 내리는 기능은 없다",
    "modprobe는 의존하는 모듈까지 함께 올리지만 insmod는 지정한 파일 하나만 올린다"
   ],
   "answer": 3,
   "explanation": "modprobe는 depmod가 만든 의존성 정보를 보고 필요한 모듈을 차례로 올린다. 파일 경로를 받는 쪽이 insmod이고, /etc/modprobe.d의 설정을 적용하는 쪽이 modprobe다. modprobe -r로 모듈을 내릴 수도 있다.",
   "difficulty": 1
  },
  {
   "id": "la2-u02-c04-q2",
   "conceptId": "la2-u02-c04",
   "type": "mc",
   "stem": "lsmod의 다음 출력에 대한 설명으로 알맞은 것은?",
   "code": "Module                  Size  Used by\nvfat                   24576  1\nfat                   102400  1 vfat",
   "choices": [
    "vfat은 fat이 쓰고 있으므로 fat을 먼저 내려야 내릴 수 있다",
    "fat의 크기는 102,400KB이다",
    "fat은 vfat이 쓰고 있으므로 vfat을 먼저 내려야 내릴 수 있다",
    "두 모듈은 아직 커널에 올라오지 않은 상태다"
   ],
   "answer": 2,
   "explanation": "Used by는 그 모듈을 쓰고 있는 곳을 보여 준다. fat 줄에 vfat이 적혀 있으므로 vfat이 fat에 의존한다. Size의 단위는 바이트이고, lsmod에는 이미 올라온 모듈만 나온다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c04-q3",
   "conceptId": "la2-u02-c04",
   "type": "mc",
   "stem": "새로 컴파일한 모듈 파일을 /lib/modules/$(uname -r)/extra/에 복사했더니 modprobe가 모듈을 찾지 못한다. 먼저 실행할 명령은?",
   "choices": [
    "`depmod`",
    "`lsmod`",
    "`modinfo`",
    "`rmmod`"
   ],
   "answer": 0,
   "explanation": "modprobe는 의존성 목록에 있는 모듈만 찾으므로 depmod로 목록(modules.dep과 modules.dep.bin)을 다시 만들어야 한다. lsmod는 올라온 모듈 보기, modinfo는 모듈 정보 보기, rmmod는 모듈 내리기다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c04-q4",
   "conceptId": "la2-u02-c04",
   "type": "mc",
   "stem": "부팅할 때마다 br_netfilter 모듈이 올라오게 하려고 한다. 알맞은 방법은?",
   "choices": [
    "/etc/modprobe.d/br.conf에 blacklist br_netfilter라고 적는다",
    "/proc/modules에 br_netfilter라고 적는다",
    "/lib/modules/$(uname -r)/modules.dep에 br_netfilter라고 적는다",
    "/etc/modules-load.d/br.conf에 br_netfilter라고 적는다"
   ],
   "answer": 3,
   "explanation": "/etc/modules-load.d의 .conf 파일에는 부팅할 때 올릴 모듈 이름을 한 줄에 하나씩 적는다. /etc/modprobe.d는 올리는 방식(options, alias, blacklist)을 정하는 곳이다. /proc/modules는 현재 상태를 보여 주는 파일이고 modules.dep은 depmod가 만드는 파일이라 직접 고치지 않는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c04-q5",
   "conceptId": "la2-u02-c04",
   "type": "mc",
   "stem": "/etc/modprobe.d/local.conf의 내용이 다음과 같다. 설명으로 옳지 않은 것은?",
   "code": "options dummy numdummies=2\nblacklist pcspkr",
   "choices": [
    "`modprobe dummy` 를 실행하면 numdummies=2가 함께 적용된다",
    "`modprobe pcspkr` 를 직접 실행해도 pcspkr 모듈은 올라오지 않는다",
    "pcspkr 모듈이 장치에 맞춰 자동으로 올라오는 것을 막는다",
    "`insmod` 로 dummy 모듈 파일을 올리면 이 설정이 적용되지 않는다"
   ],
   "answer": 1,
   "explanation": "blacklist는 모듈에 들어 있는 별칭을 무시하게 해 자동으로 올라오는 것을 막는다. 이름을 직접 적어 modprobe를 실행하면 모듈이 올라온다. /etc/modprobe.d는 modprobe의 설정이므로 insmod에는 적용되지 않는다.",
   "difficulty": 3
  },
  {
   "id": "la2-u02-c04-q6",
   "conceptId": "la2-u02-c04",
   "type": "short",
   "stem": "커널 모듈의 설명, 파일 위치, 라이선스, 의존성, 매개변수를 보여 주는 명령의 이름을 쓰시오.",
   "answers": [
    [
     "modinfo"
    ]
   ],
   "explanation": "modinfo는 모듈 파일에서 정보를 읽어 보여 준다. -p를 붙이면 매개변수만, -d를 붙이면 설명만 나온다. lsmod는 지금 올라온 모듈의 목록만 보여 준다.",
   "difficulty": 1
  },
  {
   "id": "la2-u02-c05-q1",
   "conceptId": "la2-u02-c05",
   "type": "mc",
   "stem": "커널을 컴파일하고 설치하는 순서로 알맞은 것은?",
   "choices": [
    "`make bzImage` → `make menuconfig` → `make modules` → `make install` → `make modules_install`",
    "`make menuconfig` → `make bzImage` → `make modules` → `make modules_install` → `make install`",
    "`make menuconfig` → `make modules_install` → `make modules` → `make bzImage` → `make install`",
    "`make install` → `make menuconfig` → `make bzImage` → `make modules` → `make modules_install`"
   ],
   "answer": 1,
   "explanation": "설정으로 .config를 만든 뒤 커널 이미지와 모듈을 컴파일하고, 모듈과 커널을 차례로 설치한다. 컴파일하지 않은 모듈은 설치할 수 없고, initramfs에 모듈이 들어가므로 modules_install을 install보다 먼저 한다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c05-q2",
   "conceptId": "la2-u02-c05",
   "type": "mc",
   "stem": "커널 소스를 정리하는 명령 가운데 쓰던 설정 파일 .config를 남기는 것은?",
   "choices": [
    "`make mrproper`",
    "`make distclean`",
    "`make distclean mrproper`",
    "`make clean`"
   ],
   "answer": 3,
   "explanation": "make clean은 컴파일로 생긴 파일 대부분을 지우지만 .config는 남긴다. mrproper는 생긴 파일과 함께 .config까지 지우고, distclean은 mrproper가 지우는 것에 더해 편집기 백업과 패치 파일까지 지운다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c05-q3",
   "conceptId": "la2-u02-c05",
   "type": "mc",
   "stem": "X 윈도가 없는 서버에서 ncurses를 쓰는 텍스트 메뉴로 커널 옵션을 고르려고 한다. 알맞은 명령은?",
   "choices": [
    "`make menuconfig`",
    "`make xconfig`",
    "`make gconfig`",
    "`make bzImage`"
   ],
   "answer": 0,
   "explanation": "menuconfig는 터미널에서 동작하는 텍스트 메뉴 방식이다. xconfig는 Qt, gconfig는 GTK를 쓰는 그래픽 화면이라 X 윈도가 필요하다. bzImage는 설정이 아니라 커널 이미지를 만드는 대상이다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c05-q4",
   "conceptId": "la2-u02-c05",
   "type": "mc",
   "stem": "커널 소스의 Makefile이 다음과 같을 때, 이 커널의 모듈이 설치되는 디렉터리는? (다른 버전 설정은 하지 않음)",
   "code": "VERSION = 6\nPATCHLEVEL = 1\nSUBLEVEL = 9\nEXTRAVERSION = -web",
   "choices": [
    "/lib/modules/6.1-web.9",
    "/lib/modules/6.1.9",
    "/lib/modules/6.1.9-web",
    "/usr/src/linux-6.1.9-web"
   ],
   "answer": 2,
   "explanation": "커널 버전은 VERSION.PATCHLEVEL.SUBLEVEL 뒤에 EXTRAVERSION을 붙인 6.1.9-web이고, 모듈은 /lib/modules/커널버전에 설치된다. EXTRAVERSION을 다르게 하면 같은 6.1.9 커널이 있어도 모듈 디렉터리가 섞이지 않는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u02-c05-q5",
   "conceptId": "la2-u02-c05",
   "type": "mc",
   "stem": "커널 컴파일과 관련된 파일에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    ".config에는 커널 옵션을 고른 결과가 저장된다",
    "bzImage는 컴파일로 만들어진 압축된 커널 이미지다",
    "vmlinuz는 /boot에 설치된 압축된 커널이다",
    "System.map은 부팅할 때 루트 파일 시스템을 붙이기 전에 쓰는 임시 파일 시스템이다"
   ],
   "answer": 3,
   "explanation": "루트 파일 시스템을 붙이기 전에 쓰는 임시 파일 시스템은 initramfs다. System.map은 커널의 함수와 변수 이름이 어느 주소에 있는지 적은 대응표다.",
   "difficulty": 3
  },
  {
   "id": "la2-u02-c05-q6",
   "conceptId": "la2-u02-c05",
   "type": "short",
   "stem": "기존 커널의 .config를 새 커널 소스에 복사해 두었다. 이 설정을 그대로 이어받으면서 새로 생긴 항목만 물어보게 하려고 한다. 빈칸에 들어갈 대상을 쓰시오.",
   "code": "cp /boot/config-$(uname -r) .config\nmake ________",
   "answers": [
    [
     "oldconfig",
     "make oldconfig"
    ]
   ],
   "explanation": "oldconfig는 기존 .config를 바탕으로 설정을 갱신하며 새 항목만 묻는다. 묻지 않고 새 항목을 기본값으로 채우는 olddefconfig와 구별한다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c01-q1",
   "conceptId": "la2-u03-c01",
   "type": "mc",
   "stem": "mail 메시지 가운데 심각도가 정확히 crit인 것만 /var/log/mail.crit에 남기는 규칙은?",
   "choices": [
    "`mail.crit /var/log/mail.crit`",
    "`mail.=crit /var/log/mail.crit`",
    "`mail.!=crit /var/log/mail.crit`",
    "`mail=crit /var/log/mail.crit`"
   ],
   "answer": 1,
   "explanation": "점 뒤에 =를 붙이면 그 심각도만 고른다. mail.crit은 crit뿐 아니라 더 심각한 alert와 emerg도 남긴다. !=는 그 심각도만 빼는 표시이고, facility와 priority 사이에는 반드시 점이 있어야 한다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c01-q2",
   "conceptId": "la2-u03-c01",
   "type": "mc",
   "stem": "다음 규칙에 따라 /var/log/messages에 기록되는 것은?",
   "code": "*.info;mail.none;authpriv.none;cron.none    /var/log/messages",
   "choices": [
    "cron.err",
    "daemon.debug",
    "daemon.warning",
    "authpriv.notice"
   ],
   "answer": 2,
   "explanation": "이 규칙은 모든 facility의 info 이상을 남기되 mail, authpriv, cron은 제외한다. daemon.warning은 info보다 심각하므로 남는다. daemon.debug는 info보다 덜 심각해 빠지고, cron과 authpriv는 none으로 제외되어 심각도와 상관없이 남지 않는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c01-q3",
   "conceptId": "la2-u03-c01",
   "type": "mc",
   "stem": "모든 로그를 192.168.10.5 서버의 514번 포트로 TCP를 써서 보내는 규칙은?",
   "choices": [
    "`*.* @@192.168.10.5:514`",
    "`*.* @192.168.10.5:514`",
    "`*.* :omusrmsg:192.168.10.5:514`",
    "`*.none @@192.168.10.5:514`"
   ],
   "answer": 0,
   "explanation": "@@는 TCP, @ 하나는 UDP로 보낸다는 표시다. :omusrmsg:는 로그인한 사용자의 터미널로 보내는 동작이고, none은 아무것도 고르지 않는다는 뜻이다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c01-q4",
   "conceptId": "la2-u03-c01",
   "type": "mc",
   "stem": "다음 규칙에 따라 /var/log/cron.low에 기록되는 cron 메시지의 심각도를 모두 나타낸 것은?",
   "code": "cron.info;cron.!err    /var/log/cron.low",
   "choices": [
    "info, notice, warning",
    "info, notice, warning, err",
    "debug, info, notice, warning",
    "err, crit, alert, emerg"
   ],
   "answer": 0,
   "explanation": "cron.info가 info 이상을 모두 고르고, 이어지는 cron.!err가 err와 그보다 심각한 crit, alert, emerg를 뺀다. 그래서 info, notice, warning이 남는다. debug는 처음부터 골라지지 않는다.",
   "difficulty": 3
  },
  {
   "id": "la2-u03-c01-q5",
   "conceptId": "la2-u03-c01",
   "type": "mc",
   "stem": "rsyslog 설정에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "imtcp 모듈은 다른 시스템이 TCP로 보낸 로그를 받을 때 쓴다",
    "`:omusrmsg:*` 는 로그인한 모든 사용자에게 메시지를 보낸다",
    "파일 경로 앞에 -를 붙이면 그 파일에는 로그를 남기지 않는다",
    "설정을 바꾼 뒤에는 rsyslog 서비스를 다시 시작해야 적용된다"
   ],
   "answer": 2,
   "explanation": "경로 앞의 -는 쓸 때마다 디스크에 동기화하지 않는다는 표시이며 로그는 그대로 남는다. 로그를 남기지 않으려면 priority 자리에 none을 쓴다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c01-q6",
   "conceptId": "la2-u03-c01",
   "type": "short",
   "stem": "facility가 local5이고 심각도가 crit 이상인 메시지를 모두 /var/log/app.crit에 남기려고 한다. 빈칸에 들어갈 선택자를 쓰시오. (facility.priority 형식)",
   "code": "____________    /var/log/app.crit",
   "answers": [
    [
     "local5.crit"
    ]
   ],
   "explanation": "priority만 적으면 그 심각도와 더 심각한 것을 모두 고르므로 local5.crit은 crit, alert, emerg를 남긴다. local5.=crit으로 쓰면 crit만 남는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c02-q1",
   "conceptId": "la2-u03-c02",
   "type": "mc",
   "stem": "last 명령의 다음 출력에 대한 설명으로 알맞은 것은?",
   "code": "park     pts/2        10.0.0.21        Mon Dec 28 14:10 - 15:40  (01:30)\nreboot   system boot  5.14.0-741.el9   Mon Dec 28 09:00   still running",
   "choices": [
    "park은 10.0.0.21에서 로그인에 실패한 뒤 1시간 30분 동안 잠겼다",
    "park은 10.0.0.21에서 로그인해 1시간 30분 동안 접속했다",
    "park은 지금도 로그인해 있다",
    "이 기록은 /var/log/btmp에서 읽은 것이다"
   ],
   "answer": 1,
   "explanation": "last는 /var/log/wtmp를 읽어 로그인과 로그아웃 이력을 보여 주며 괄호 안은 접속해 있던 시간이다. 15:40에 로그아웃했으므로 지금은 접속해 있지 않다. 로그인 실패는 btmp에 남고 lastb로 본다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c02-q2",
   "conceptId": "la2-u03-c02",
   "type": "mc",
   "stem": "최근 7일 안에 로그인한 적이 있는 사용자의 마지막 로그인 시각을 보려고 한다. 알맞은 명령은?",
   "choices": [
    "`lastlog -b 7`",
    "`lastlog -u 7`",
    "`lastb -n 7`",
    "`lastlog -t 7`"
   ],
   "answer": 3,
   "explanation": "-t는 지정한 일수보다 최근인 기록만 보여 준다. -b는 반대로 그보다 오래된 기록을, -u는 특정 사용자(또는 UID)를 고른다. lastb -n 7은 실패한 로그인 기록을 7줄 보여 준다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c02-q3",
   "conceptId": "la2-u03-c02",
   "type": "mc",
   "stem": "오늘 sshd 유닛이 남긴 저널 가운데 심각도가 err 이상인 것만 보는 명령은?",
   "choices": [
    "`journalctl -k sshd -p err --since today`",
    "`journalctl -u sshd -b err --since today`",
    "`journalctl -u sshd -p err --since today`",
    "`journalctl -f sshd -n err --since today`"
   ],
   "answer": 2,
   "explanation": "-u는 유닛, -p는 심각도를 고르며 -p err는 err와 그보다 심각한 것을 모두 보여 준다. -k는 커널 메시지, -b는 부팅, -n은 줄 수, -f는 계속 지켜보기를 뜻한다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c02-q4",
   "conceptId": "la2-u03-c02",
   "type": "mc",
   "stem": "재부팅할 때마다 이전 저널이 사라진다. 저널을 디스크에 계속 남기는 방법으로 알맞은 것은?",
   "choices": [
    "/etc/systemd/journald.conf에 Storage=persistent를 적고 systemd-journald를 다시 시작한다",
    "/etc/systemd/journald.conf에 Storage=volatile을 적고 systemd-journald를 다시 시작한다",
    "/etc/logrotate.conf의 rotate 값을 늘린다",
    "`journalctl --vacuum-size=1G` 를 실행한다"
   ],
   "answer": 0,
   "explanation": "persistent는 저널을 /var/log/journal에 저장하게 한다. volatile은 메모리(/run/log/journal)에만 두므로 재부팅하면 사라진다. logrotate는 텍스트 로그 파일의 순환을 맡고, --vacuum-size는 오래된 저널을 지우는 옵션이다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c02-q5",
   "conceptId": "la2-u03-c02",
   "type": "mc",
   "stem": "logrotate의 다음 설정에 대한 설명으로 옳지 않은 것은?",
   "code": "/var/log/shop.log {\n    daily\n    rotate 7\n    compress\n    missingok\n    create 0640 root root\n}",
   "choices": [
    "지난 로그 파일을 7개까지 남긴다",
    "로그 파일이 없어도 오류로 처리하지 않는다",
    "순환한 뒤 권한이 0640인 새 로그 파일을 만든다",
    "로그 파일의 크기가 7MB를 넘으면 순환한다"
   ],
   "answer": 3,
   "explanation": "rotate 7은 크기가 아니라 남겨 둘 지난 파일의 개수다. 크기를 기준으로 순환하려면 size를 쓴다. 이 설정은 하루에 한 번 순환하고 지난 파일을 gzip으로 압축한다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c02-q6",
   "conceptId": "la2-u03-c02",
   "type": "short",
   "stem": "순환할 때가 되지 않았어도 로그를 강제로 순환시키려고 한다. 빈칸에 들어갈 옵션을 쓰시오.",
   "code": "logrotate ____ /etc/logrotate.conf",
   "answers": [
    [
     "-f",
     "--force",
     "f",
     "force"
    ]
   ],
   "explanation": "-f(--force)는 주기와 상관없이 순환시킨다. -d(--debug)는 실제로 바꾸지 않고 무엇을 할지만 보여 주므로 새 설정을 시험할 때 쓴다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c03-q1",
   "conceptId": "la2-u03-c03",
   "type": "mc",
   "stem": "/etc/sudoers의 다음 줄에 대한 설명으로 알맞은 것은?",
   "code": "%dev  ALL=(root)  NOPASSWD: /usr/bin/systemctl restart nginx",
   "choices": [
    "이름이 dev인 사용자 한 명만 root 권한으로 nginx를 다시 시작할 수 있다",
    "dev 그룹의 사용자는 자기 암호를 입력하지 않고 root 권한으로 nginx를 다시 시작할 수 있다",
    "dev 그룹의 사용자는 root 암호를 입력하면 모든 명령을 실행할 수 있다",
    "dev 그룹의 사용자는 systemctl의 모든 하위 명령을 root 권한으로 실행할 수 있다"
   ],
   "answer": 1,
   "explanation": "%가 붙으면 그룹이고, 괄호 안은 어떤 사용자의 권한으로 실행할지를 나타낸다. NOPASSWD:는 암호를 묻지 않는다는 뜻이다. 명령을 인수까지 적었으므로 restart nginx만 허용되고 다른 하위 명령은 쓸 수 없다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c03-q2",
   "conceptId": "la2-u03-c03",
   "type": "mc",
   "stem": "/etc/sudoers를 고칠 때 vi로 직접 열지 않고 visudo를 쓰는 까닭으로 알맞은 것은?",
   "choices": [
    "일반 사용자도 root 권한 없이 파일을 고칠 수 있기 때문이다",
    "여러 사람이 동시에 고치는 것을 막고 저장할 때 문법을 검사해 주기 때문이다",
    "파일을 암호화해 저장해 주기 때문이다",
    "고친 내용을 다른 서버의 sudoers에도 함께 반영해 주기 때문이다"
   ],
   "answer": 1,
   "explanation": "sudoers에 문법 오류가 있으면 sudo를 쓰지 못하게 될 수 있다. visudo는 파일을 잠가 동시에 고치는 것을 막고 저장할 때 문법을 검사한다. 일반 사용자에게 권한을 주거나 파일을 암호화하는 기능은 없다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c03-q3",
   "conceptId": "la2-u03-c03",
   "type": "mc",
   "stem": "PAM의 제어 표시 가운데, 모듈이 실패하면 뒤의 모듈을 실행하지 않고 바로 거부하는 것은?",
   "choices": [
    "required",
    "sufficient",
    "optional",
    "requisite"
   ],
   "answer": 3,
   "explanation": "requisite는 실패하는 즉시 거부한다. required도 실패하면 결국 거부하지만 나머지 모듈을 끝까지 실행한 뒤에 거부한다. sufficient는 실패해도 무시하고 다음으로 넘어간다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c03-q4",
   "conceptId": "la2-u03-c03",
   "type": "mc",
   "stem": "wheel 그룹에 속한 사용자만 su 명령을 쓸 수 있게 하려고 한다. 알맞은 설정은?",
   "choices": [
    "/etc/pam.d/su에 `auth required pam_wheel.so use_uid` 를 적는다",
    "/etc/pam.d/su에 `auth required pam_nologin.so` 를 적는다",
    "/etc/pam.d/su에 `session required pam_limits.so` 를 적는다",
    "/etc/sudoers에 `%wheel ALL=(ALL) ALL` 을 적는다"
   ],
   "answer": 0,
   "explanation": "pam_wheel을 auth 유형의 required로 두면 wheel 그룹이 아닌 사용자는 root 암호를 알아도 거부된다. sudoers의 %wheel 줄은 sudo 사용을 허용할 뿐 su를 막지 않는다. pam_nologin은 로그인 제한, pam_limits는 자원 제한을 맡는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c03-q5",
   "conceptId": "la2-u03-c03",
   "type": "mc",
   "stem": "PAM 모듈과 하는 일을 짝지은 것으로 옳지 않은 것은?",
   "choices": [
    "pam_pwquality - 새 암호의 길이와 복잡도를 검사한다",
    "pam_nologin - /etc/nologin 파일이 있으면 일반 사용자의 로그인을 막는다",
    "pam_limits - 로그인 실패 횟수를 세어 계정을 잠근다",
    "pam_securetty - root가 로그인할 수 있는 터미널을 제한한다"
   ],
   "answer": 2,
   "explanation": "로그인 실패 횟수를 세어 계정을 잠그는 모듈은 pam_faillock이다. pam_limits는 /etc/security/limits.conf에 따라 열 수 있는 파일 수 같은 자원을 제한한다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c03-q6",
   "conceptId": "la2-u03-c03",
   "type": "short",
   "stem": "bash에서 600초 동안 입력이 없으면 셸이 자동으로 끝나게 하려고 /etc/profile에 다음 줄을 더했다. 빈칸에 들어갈 변수 이름을 쓰시오.",
   "code": "export ______=600",
   "answers": [
    [
     "TMOUT"
    ]
   ],
   "explanation": "TMOUT은 대화형 bash가 입력을 기다리는 시간(초)이다. 그 시간 동안 입력이 없으면 셸이 끝나므로, 자리를 비운 터미널을 다른 사람이 쓰는 것을 막는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c04-q1",
   "conceptId": "la2-u03-c04",
   "type": "mc",
   "stem": "SELinux의 모드를 바꾸는 방법에 대한 설명으로 알맞은 것은?",
   "choices": [
    "`setenforce 0` 을 실행하면 SELinux가 disabled 상태가 된다",
    "`getenforce 1` 을 실행하면 enforcing 모드로 바뀐다",
    "`setenforce 1` 을 실행하면 /etc/selinux/config의 내용도 함께 바뀐다",
    "`setenforce 0` 으로 바꾼 모드는 재부팅하면 /etc/selinux/config의 설정으로 돌아간다"
   ],
   "answer": 3,
   "explanation": "setenforce는 현재 동작만 바꾸며 설정 파일은 고치지 않는다. 0은 disabled가 아니라 permissive다. getenforce는 현재 모드를 출력하기만 한다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c04-q2",
   "conceptId": "la2-u03-c04",
   "type": "mc",
   "stem": "다음 보안 문맥에서 targeted 정책이 접근을 판단할 때 주로 쓰는 부분은?",
   "code": "system_u:object_r:httpd_sys_content_t:s0",
   "choices": [
    "system_u",
    "httpd_sys_content_t",
    "object_r",
    "s0"
   ],
   "answer": 1,
   "explanation": "문맥은 사용자:역할:유형:수준 순서다. targeted 정책에서는 프로세스의 유형과 파일의 유형을 맞추어 보고 접근을 허용할지 정한다.",
   "difficulty": 1
  },
  {
   "id": "la2-u03-c04-q3",
   "conceptId": "la2-u03-c04",
   "type": "mc",
   "stem": "웹 문서를 /web 디렉터리로 옮겼더니 rwx 권한은 맞는데 SELinux 때문에 접근이 거부된다. 파일 시스템의 문맥을 다시 적용해도 설정이 유지되게 하는 방법은?",
   "choices": [
    "`chcon -R -t httpd_sys_content_t /web` 만 실행한다",
    "`chmod -R 777 /web` 을 실행한다",
    "`semanage fcontext` 로 /web의 유형을 등록한 뒤 `restorecon -Rv /web` 을 실행한다",
    "`semanage port` 로 /web의 유형을 등록한 뒤 `getsebool -a` 를 실행한다"
   ],
   "answer": 2,
   "explanation": "semanage fcontext는 경로의 기본 문맥을 정책에 등록하고, restorecon이 그것을 파일에 적용한다. chcon은 정책에 기록하지 않아 restorecon을 하면 원래대로 돌아간다. SELinux는 rwx 권한과 별개라 chmod로는 풀리지 않는다.",
   "difficulty": 3
  },
  {
   "id": "la2-u03-c04-q4",
   "conceptId": "la2-u03-c04",
   "type": "mc",
   "stem": "SELinux 불리언 httpd_enable_homedirs를 켜고 재부팅한 뒤에도 유지되게 하는 명령은?",
   "choices": [
    "`setsebool -P httpd_enable_homedirs on`",
    "`setsebool httpd_enable_homedirs on`",
    "`getsebool -P httpd_enable_homedirs on`",
    "`setenforce -P httpd_enable_homedirs on`"
   ],
   "answer": 0,
   "explanation": "-P는 값을 디스크의 정책에 기록해 재부팅 뒤에도 유지한다. -P가 없으면 현재 값만 바뀐다. getsebool은 상태를 보는 명령이고 setenforce는 모드를 바꾸는 명령이다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c04-q5",
   "conceptId": "la2-u03-c04",
   "type": "short",
   "stem": "SELinux의 모드 가운데, 정책에 어긋나는 접근을 막지 않고 기록만 남겨 문제의 원인을 찾을 때 쓰는 모드의 이름을 영문으로 쓰시오.",
   "answers": [
    [
     "permissive",
     "permissive 모드",
     "permissive mode"
    ]
   ],
   "explanation": "permissive는 정책 위반을 허용하면서 감사 로그에 기록한다. enforcing은 막고 기록하며, disabled는 SELinux를 쓰지 않는 상태다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c05-q1",
   "conceptId": "la2-u03-c05",
   "type": "mc",
   "stem": "리눅스 서버를 라우터로 쓰기 위해 IP 포워딩을 재부팅한 뒤에도 켜진 상태로 유지하려고 한다. 알맞은 방법은?",
   "choices": [
    "/etc/sysctl.conf에 net.ipv4.ip_forward = 1을 적고 `sysctl -p` 를 실행한다",
    "`sysctl -w net.ipv4.ip_forward=1` 만 실행한다",
    "`echo 1 > /proc/sys/net/ipv4/ip_forward` 만 실행한다",
    "/etc/sysctl.conf에 net.ipv4.ip_forward = 0을 적고 `sysctl -a` 를 실행한다"
   ],
   "answer": 0,
   "explanation": "설정 파일에 적어야 부팅할 때마다 적용되고, sysctl -p를 실행하면 재부팅하지 않고도 바로 적용된다. sysctl -w와 /proc/sys에 쓰는 방법은 현재 커널에만 적용되어 재부팅하면 사라진다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c05-q2",
   "conceptId": "la2-u03-c05",
   "type": "mc",
   "stem": "sysctl 이름 `net.ipv4.conf.all.rp_filter` 에 대응하는 파일은?",
   "choices": [
    "/proc/net/ipv4/conf/all/rp_filter",
    "/etc/sysctl.d/net/ipv4/conf/all/rp_filter",
    "/proc/sys/net/ipv4/conf/all/rp_filter",
    "/sys/net/ipv4/conf/all/rp_filter"
   ],
   "answer": 2,
   "explanation": "점을 빗금으로 바꾸고 앞에 /proc/sys/를 붙이면 된다. /proc/net은 네트워크 상태를 보여 주는 곳이고, /etc/sysctl.d에는 부팅할 때 적용할 .conf 파일을 둔다.",
   "difficulty": 1
  },
  {
   "id": "la2-u03-c05-q3",
   "conceptId": "la2-u03-c05",
   "type": "mc",
   "stem": "서버가 모든 ping 요청에 응답하지 않게 하는 명령은?",
   "choices": [
    "`sysctl -w net.ipv4.icmp_echo_ignore_all=0`",
    "`sysctl -w net.ipv4.icmp_echo_ignore_all=1`",
    "`sysctl -w net.ipv4.icmp_echo_ignore_broadcasts=1`",
    "`sysctl -w net.ipv4.tcp_syncookies=1`"
   ],
   "answer": 1,
   "explanation": "icmp_echo_ignore_all은 무시하기를 켜는 항목이라 1이면 응답하지 않는다. icmp_echo_ignore_broadcasts는 브로드캐스트로 온 ping만 무시하며, 서버 주소로 직접 온 ping에는 응답한다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c05-q4",
   "conceptId": "la2-u03-c05",
   "type": "mc",
   "stem": "SYN 플러딩으로 연결 대기열이 넘칠 때를 대비하는 매개변수로 가장 알맞은 것은?",
   "choices": [
    "net.ipv4.ip_forward",
    "net.ipv4.conf.all.accept_source_route",
    "kernel.shmmax",
    "net.ipv4.tcp_syncookies"
   ],
   "answer": 3,
   "explanation": "tcp_syncookies를 1로 두면 SYN 백로그가 넘칠 때 SYN 쿠키를 보내 정상 연결을 받을 수 있다. ip_forward는 패킷 전달, accept_source_route는 보낸 쪽이 경로를 정한 패킷의 허용, shmmax는 공유 메모리 크기에 관한 항목이다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c05-q5",
   "conceptId": "la2-u03-c05",
   "type": "mc",
   "stem": "커널 매개변수에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "fs.file-max는 시스템 전체에서 열 수 있는 파일 수의 한도다",
    "vm.swappiness 값을 낮추면 커널이 스왑을 덜 쓰려고 한다",
    "`sysctl -p` 는 인수가 없으면 /etc/sysctl.d의 모든 .conf 파일을 읽어 적용한다",
    "`sysctl -a` 는 현재 쓸 수 있는 매개변수를 모두 보여 준다"
   ],
   "answer": 2,
   "explanation": "인수 없는 sysctl -p는 /etc/sysctl.conf만 읽는다. /etc/sysctl.d를 비롯한 모든 설정 파일을 적용하는 옵션은 --system이다.",
   "difficulty": 3
  },
  {
   "id": "la2-u03-c05-q6",
   "conceptId": "la2-u03-c05",
   "type": "short",
   "stem": "현재 커널에서 매개변수의 값을 바로 바꾸려고 한다. 빈칸에 들어갈 옵션을 쓰시오.",
   "code": "sysctl ____ vm.swappiness=10",
   "answers": [
    [
     "-w",
     "--write",
     "w",
     "write"
    ]
   ],
   "explanation": "-w(--write)는 이름=값으로 준 매개변수를 바로 바꾼다. 재부팅하면 사라지므로 유지하려면 /etc/sysctl.conf나 /etc/sysctl.d의 파일에 적는다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c06-q1",
   "conceptId": "la2-u03-c06",
   "type": "mc",
   "stem": "root가 공개키로는 SSH에 접속할 수 있지만 암호로는 접속하지 못하게 하는 sshd_config 설정은?",
   "choices": [
    "PermitRootLogin prohibit-password",
    "PermitRootLogin yes",
    "PermitRootLogin no",
    "PermitEmptyPasswords no"
   ],
   "answer": 0,
   "explanation": "prohibit-password는 root의 암호 인증을 막고 공개키 인증은 허용한다. no로 두면 키가 있어도 root로 접속할 수 없다. PermitEmptyPasswords는 빈 암호를 쓰는 계정의 로그인을 허용할지 정한다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c06-q2",
   "conceptId": "la2-u03-c06",
   "type": "mc",
   "stem": "sshd_config에 다음과 같이 적었다. SSH로 접속할 수 있는 사용자는? (그 밖의 제한은 없음)",
   "code": "AllowUsers kim lee\nDenyUsers lee park",
   "choices": [
    "kim과 lee만 접속할 수 있다",
    "lee와 park를 뺀 모든 사용자가 접속할 수 있다",
    "설정이 서로 어긋나 아무도 접속할 수 없다",
    "kim만 접속할 수 있다"
   ],
   "answer": 3,
   "explanation": "DenyUsers를 먼저 보므로 lee는 AllowUsers에 적혀 있어도 거부된다. AllowUsers가 있으면 거기에 적힌 사용자만 접속할 수 있으므로 kim만 남는다.",
   "difficulty": 3
  },
  {
   "id": "la2-u03-c06-q3",
   "conceptId": "la2-u03-c06",
   "type": "mc",
   "stem": "암호 없이 공개키로 접속하려고 `ssh-copy-id kim@server` 를 실행했다. 이 명령이 하는 일로 알맞은 것은?",
   "choices": [
    "클라이언트의 개인키를 서버에 있는 kim의 ~/.ssh/authorized_keys에 더한다",
    "클라이언트의 공개키를 서버에 있는 kim의 ~/.ssh/authorized_keys에 더한다",
    "서버의 호스트 키를 클라이언트의 ~/.ssh/known_hosts에서 지운다",
    "서버에 새 호스트 키를 만들어 /etc/ssh에 저장한다"
   ],
   "answer": 1,
   "explanation": "키 인증에서는 공개키만 서버로 보내고 개인키는 클라이언트에 남긴다. 등록한 공개키는 authorized_keys에 저장된다. known_hosts에서 옛 호스트 키를 지우는 명령은 ssh-keygen -R이다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c06-q4",
   "conceptId": "la2-u03-c06",
   "type": "mc",
   "stem": "서버를 다시 설치한 뒤 접속했더니 다음 메시지가 나오며 접속이 거부되었다. 재설치 때문임을 확인했을 때 알맞은 조치는?",
   "code": "WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!\nHost key verification failed.",
   "choices": [
    "클라이언트에서 개인키의 권한을 644로 바꾼다",
    "클라이언트에서 `ssh-keygen -R` 로 그 서버의 옛 호스트 키를 지운다",
    "서버에서 authorized_keys를 지운다",
    "서버에서 PasswordAuthentication을 no로 바꾼다"
   ],
   "answer": 1,
   "explanation": "이 메시지는 known_hosts에 저장된 호스트 키와 서버가 보낸 키가 다를 때 나온다. 재설치로 키가 바뀐 것이 확실하면 옛 키를 지우고 다시 접속해 새 키를 저장한다. 사용자를 확인하는 authorized_keys나 암호 인증 설정과는 관계가 없다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c06-q5",
   "conceptId": "la2-u03-c06",
   "type": "mc",
   "stem": "SSH 서버 설정에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "LoginGraceTime은 로그인을 마쳐야 하는 시간을 정한다",
    "Banner는 인증 전에 보여 줄 파일을 정한다",
    "`sshd -t` 는 설정 파일에 오류가 있는지 검사한다",
    "MaxAuthTries는 서버에 동시에 접속할 수 있는 사용자 수를 정한다"
   ],
   "answer": 3,
   "explanation": "MaxAuthTries는 연결 하나에서 시도할 수 있는 인증 횟수로 기본값은 6이다. 이 값을 줄이면 한 번 연결해 암호를 여러 번 넣어 보는 시도를 제한할 수 있다.",
   "difficulty": 2
  },
  {
   "id": "la2-u03-c06-q6",
   "conceptId": "la2-u03-c06",
   "type": "short",
   "stem": "SSH 키 인증에서 서버가 접속을 허용할 사용자의 공개키를 모아 두는 파일의 이름을 쓰시오. (사용자 홈의 .ssh 디렉터리 안, 기본값 기준)",
   "answers": [
    [
     "authorized_keys",
     "~/.ssh/authorized_keys",
     ".ssh/authorized_keys"
    ]
   ],
   "explanation": "공개키는 서버에 있는 사용자 홈의 ~/.ssh/authorized_keys에 한 줄에 하나씩 저장한다. 클라이언트의 known_hosts에는 접속했던 서버의 호스트 키가 저장된다.",
   "difficulty": 2
  }
 ]
}
);
