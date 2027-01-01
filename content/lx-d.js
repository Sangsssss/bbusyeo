window.BB_CONTENT.push(
{
 "file": "lx-d",
 "concepts": [
  {
   "id": "lc1-u06-c01",
   "summary": "리눅스의 인쇄 시스템(LPRng, CUPS)과 인쇄 명령을 다룬다. BSD 계열(lpr, lpq, lprm, lpc)과 System V 계열(lp, lpstat, cancel) 명령을 짝짓고 옵션을 구별하는 문제가 자주 나온다.",
   "body": "## 프린터 장치 파일\n| 연결 방식 | 장치 파일 |\n|---|---|\n| 병렬 포트(LPT) | `/dev/lp0`, `/dev/lp1` |\n| USB | `/dev/usb/lp0` |\n\n네트워크 프린터는 장치 파일 대신 `ipp://192.0.2.10/ipp/print` 같은 주소(URI)로 등록한다.\n\n## 인쇄 시스템\n프로그램이 보낸 인쇄물은 바로 프린터로 가지 않고 **큐(queue)** 에 쌓였다가 차례로 나간다. 이렇게 임시로 쌓아 두고 처리하는 방식을 스풀링(spooling)이라 한다.\n\n| 구분 | LPRng | CUPS |\n|---|---|---|\n| 성격 | BSD의 lpr 인쇄 시스템을 개선한 옛 방식 | 현재 대부분의 배포판이 쓰는 표준 |\n| 데몬 | `lpd` | `cupsd` |\n| 프로토콜과 포트 | LPD, 515 | IPP(Internet Printing Protocol), 631 |\n| 프린터 정의 파일 | `/etc/printcap` | `/etc/cups/printers.conf` |\n\nCUPS는 웹 브라우저로 `http://localhost:631` 에 접속해 프린터를 추가하고 관리할 수 있다.\n\n| CUPS 파일 | 내용 |\n|---|---|\n| `/etc/cups/cupsd.conf` | 데몬 설정: 접속 허용 범위, 포트, 인증 |\n| `/etc/cups/printers.conf` | 등록된 프린터 정보 |\n| `/etc/cups/classes.conf` | 여러 프린터를 묶은 클래스 정보 |\n\nCUPS를 쓰는 시스템에도 `/etc/printcap` 이 있지만, 옛 프로그램을 위해 cupsd가 자동으로 만드는 파일이다. 직접 고쳐도 변경 내용이 사라진다.\n\n## 인쇄 명령 두 계열\nCUPS는 두 계열의 명령을 모두 제공한다.\n\n| 하는 일 | BSD 계열 | System V 계열 |\n|---|---|---|\n| 인쇄 | `lpr` | `lp` |\n| 큐와 작업 상태 보기 | `lpq` | `lpstat` |\n| 작업 취소 | `lprm` | `cancel` |\n| 프린터 제어 | `lpc` | |\n\n| 지정할 내용 | `lpr` | `lp` |\n|---|---|---|\n| 프린터 | `-P 이름` | `-d 이름` |\n| 매수 | `-#3` | `-n 3` |\n| 인쇄할 쪽 | | `-P 1-3` |\n\n`-P` 가 `lpr`에서는 프린터, `lp`에서는 쪽 범위라는 점이 함정이다.\n\n```\nlpr -P office -#3 a.txt    # office 프린터로 3부\nlp -d office -n 3 a.txt    # 같은 일\n```\n\n- `lpq -a` 는 모든 프린터의 작업을, `lpq -P office` 는 office의 작업을 보여 준다.\n- `lprm 12` 는 12번 작업을, `lprm -` 는 모든 작업을 취소한다. `cancel office-12`, `cancel -a` 도 같은 방식이다.\n- `lpstat -p` 는 프린터 상태, `-d` 는 기본 프린터, `-t` 는 전체 상태를 보여 준다.\n- `lpc` 는 원래 큐를 켜고 끄는 제어 명령이지만, CUPS판은 `status` 로 상태를 보는 정도만 지원한다.\n\n## lpadmin: 프린터 등록과 삭제\n| 옵션 | 뜻 |\n|---|---|\n| `-p 이름` | 프린터를 추가하거나 설정을 바꾼다 (`-v` 로 장치 주소, `-E` 로 사용 시작) |\n| `-d 이름` | 기본 프린터로 정한다 |\n| `-x 이름` | 프린터를 삭제한다 |\n\n> 암기: 이름이 lpr에서 나온 것(lpr, lpq, lprm, lpc)은 BSD, lp·lpstat·cancel은 System V.",
   "keyPoints": [
    "CUPS는 IPP를 쓰고 631번 포트에서 동작하며, http://localhost:631 웹 화면으로 관리할 수 있다.",
    "BSD 계열은 lpr, lpq, lprm, lpc이고 System V 계열은 lp, lpstat, cancel이다.",
    "lpr은 -P로 프린터, -#으로 매수를 정하고, lp는 -d로 프린터, -n으로 매수를 정한다.",
    "/etc/cups/cupsd.conf는 데몬 설정, /etc/cups/printers.conf는 프린터 정보 파일이다.",
    "lpadmin은 -p로 추가·수정, -d로 기본 프린터 지정, -x로 삭제한다.",
    "병렬 포트 프린터는 /dev/lp0, USB 프린터는 /dev/usb/lp0이다."
   ],
   "sources": [
    {
     "title": "CUPS man: lpr(1)",
     "url": "https://www.cups.org/doc/man-lpr.html"
    },
    {
     "title": "CUPS man: lp(1)",
     "url": "https://www.cups.org/doc/man-lp.html"
    },
    {
     "title": "CUPS man: lpadmin(8)",
     "url": "https://www.cups.org/doc/man-lpadmin.html"
    }
   ]
  },
  {
   "id": "lc1-u06-c02",
   "summary": "사운드(OSS, ALSA)와 스캐너(SANE)를 다루는 명령, 그리고 장치 파일과 커널 모듈을 확인하는 명령을 다룬다. 명령과 하는 일을 짝짓는 문제가 많이 나온다.",
   "body": "## 장치 파일\n리눅스는 하드웨어도 `/dev` 아래의 파일로 다룬다. `ls -l` 의 첫 글자로 종류를 구별한다.\n\n| 구분 | 첫 글자 | 특징 | 예 |\n|---|---|---|---|\n| 블록 장치 | `b` | 블록 단위로 읽고 쓴다 | 하드디스크, SSD, CD-ROM |\n| 문자 장치 | `c` | 바이트 흐름으로 차례로 주고받는다 | 터미널, 키보드, 프린터, 사운드 |\n\n```\ncrw-rw-rw- 1 root root 1, 3 Jan  1 11:02 /dev/null\n```\n\n크기 자리의 `1, 3` 은 장치 번호이다. 앞이 주 번호(major, 담당 드라이버), 뒤가 부 번호(minor, 그 드라이버가 구별하는 개별 장치)이다.\n\n## 사운드: OSS와 ALSA\n| 구분 | OSS(Open Sound System) | ALSA(Advanced Linux Sound Architecture) |\n|---|---|---|\n| 위치 | 초기 리눅스의 표준 | 커널 2.6부터 기본 |\n| 장치 파일 | `/dev/dsp`, `/dev/mixer` | `/dev/snd/` 아래 |\n| 특징 | 구조가 단순하다 | 여러 사운드 카드, 동시 녹음·재생, 다중 프로세서를 고려한 설계 |\n\nALSA는 OSS용 프로그램을 위한 호환 계층(에뮬레이션)을 제공할 수 있다.\n\n| 명령 | 하는 일 |\n|---|---|\n| `alsamixer` | 텍스트 화면(ncurses)에서 음량을 조절한다 |\n| `amixer` | 명령줄에서 음량을 조절한다 |\n| `aplay` | 소리 파일을 재생한다 (`-l` 은 장치 목록) |\n| `arecord` | 소리를 녹음한다 |\n| `alsactl` | 사운드 카드 설정을 저장(`store`)하고 복원(`restore`)한다. 기본 파일은 `/var/lib/alsa/asound.state` |\n| `cdparanoia` | 음악 CD의 트랙을 WAV 등의 파일로 추출한다 |\n\n## 스캐너: SANE\nSANE(Scanner Access Now Easy)는 스캐너를 다루는 표준 API이다. 하드웨어를 맡는 **백엔드**와 사용자가 쓰는 **프런트엔드**를 분리해, 네트워크로 연결된 다른 컴퓨터의 스캐너도 쓸 수 있다(데몬 `saned`).\n\n| 명령 | 하는 일 |\n|---|---|\n| `sane-find-scanner` | SCSI·USB 스캐너와 그 장치 파일을 찾는다 |\n| `scanimage` | 명령줄에서 이미지를 스캔한다. `-L` 은 쓸 수 있는 스캐너 목록 |\n| `scanadf` | 자동 급지 장치(ADF)가 있는 스캐너로 여러 장을 스캔한다 |\n| `xsane` | X 윈도용 그래픽 스캔 프로그램 |\n\n```\nscanimage --format=png > page.png\n```\n\n`sane-find-scanner` 는 SANE 백엔드가 지원하지 않는 스캐너도 찾아낸다. 그래서 여기에 나와도 `scanimage -L` 에 없으면 바로 쓸 수 없다.\n\n## 장치와 모듈 확인\n| 명령 | 하는 일 |\n|---|---|\n| `lspci` | PCI 장치 목록. `-k` 는 담당 드라이버도 표시 |\n| `lsusb` | USB 장치 목록. `-t` 는 트리 모양 |\n| `lsmod` | 지금 커널에 올라온 모듈 목록 (`/proc/modules` 를 보기 좋게 출력) |\n| `modprobe 모듈` | 모듈을 의존하는 모듈까지 함께 올린다. `-r` 은 제거 |\n| `insmod 파일` | 모듈 파일 하나만 올린다. 의존성은 처리하지 않는다 |\n| `modinfo` | 모듈의 정보를 본다 |\n\n> 암기: 이름이 a·alsa로 시작하면 사운드, scan·sane이 들어가면 스캐너. cdparanoia는 음악 CD 추출.",
   "keyPoints": [
    "블록 장치는 b, 문자 장치는 c로 표시되며, 장치 파일에는 크기 대신 주 번호와 부 번호가 나온다.",
    "OSS는 초기의 사운드 시스템이고, ALSA는 커널 2.6부터 기본이 된 사운드 시스템이다.",
    "alsamixer는 음량 조절, aplay는 재생, arecord는 녹음, alsactl은 설정 저장과 복원, cdparanoia는 음악 CD 추출이다.",
    "sane-find-scanner는 스캐너 찾기, scanimage는 명령줄 스캔, scanadf는 여러 장 연속 스캔, xsane은 그래픽 스캔 프로그램이다.",
    "lsmod는 적재된 모듈 목록을 보여 주고, modprobe는 의존성까지 처리해 모듈을 올리거나 내린다."
   ],
   "sources": [
    {
     "title": "Advanced Linux Sound Architecture - Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Advanced_Linux_Sound_Architecture"
    },
    {
     "title": "Scanner Access Now Easy - Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Scanner_Access_Now_Easy"
    },
    {
     "title": "modprobe(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/modprobe.8.html"
    }
   ]
  },
  {
   "id": "lc2-u01-c01",
   "summary": "X 윈도 시스템은 유닉스 계열에서 그래픽 화면을 제공하는 네트워크 기반 시스템이다. X 서버와 X 클라이언트의 역할을 뒤바꾼 보기, 라이브러리와 위젯 도구의 구별이 자주 나온다.",
   "body": "## X 윈도란\nX 윈도 시스템(X Window System)은 1984년 MIT의 아테나 프로젝트에서 시작된 그래픽 환경이다. 1987년에 나온 11번째 판 X11이 지금까지 쓰인다.\n\n- **네트워크 투명성**: 프로그램이 실행되는 컴퓨터와 화면이 표시되는 컴퓨터가 달라도 된다.\n- **장치 독립성**: 하드웨어는 X 서버가 맡으므로 응용 프로그램은 그래픽 카드 종류를 몰라도 된다.\n- 창의 모양과 동작은 X가 정하지 않는다. 그 일은 윈도 매니저가 맡는다.\n\n## X 서버와 X 클라이언트\n| 구분 | 하는 일 | 위치 |\n|---|---|---|\n| X 서버 | 화면에 그리고, 키보드·마우스 입력을 클라이언트에 전달한다 | 사용자 앞의 컴퓨터 |\n| X 클라이언트 | xterm, 웹 브라우저 같은 응용 프로그램. 그려 달라고 요청한다 | 같은 컴퓨터 또는 원격 컴퓨터 |\n| X 프로토콜 | 둘 사이의 요청, 응답, 이벤트를 주고받는 약속 | |\n\n> 일반적인 서버·클라이언트 감각과 반대이다. **모니터와 키보드가 있는 쪽이 X 서버**이다.\n\n```fig 모니터와 키보드가 있는 쪽이 X 서버이고, X 클라이언트는 같은 컴퓨터나 원격 컴퓨터에서 실행된다\n<svg viewBox=\"0 0 400 398\">\n  <rect x=\"8\" y=\"8\" width=\"384\" height=\"240\" class=\"f-soft\"/>\n  <rect x=\"8\" y=\"286\" width=\"384\" height=\"78\" class=\"f-soft\"/>\n  <text x=\"18\" y=\"304\" class=\"t-l t-b\">원격 컴퓨터</text>\n  <text x=\"18\" y=\"26\" class=\"t-l t-b\">사용자 앞의 컴퓨터</text>\n  <rect x=\"18\" y=\"56\" width=\"88\" height=\"40\" class=\"f-paper\"/>\n  <text x=\"62\" y=\"76\">모니터</text>\n  <rect x=\"18\" y=\"116\" width=\"88\" height=\"40\" class=\"f-paper\"/>\n  <text x=\"62\" y=\"136\" class=\"t-sm\">키보드·마우스</text>\n  <rect x=\"160\" y=\"46\" width=\"80\" height=\"120\" class=\"f-mark\"/>\n  <text x=\"200\" y=\"106\" class=\"t-b\">X 서버</text>\n  <line x1=\"160\" y1=\"76\" x2=\"106\" y2=\"76\" marker-end=\"url(#bb-ar)\"/>\n  <text x=\"134\" y=\"64\" class=\"t-sm\">그린다</text>\n  <line x1=\"106\" y1=\"136\" x2=\"160\" y2=\"136\" marker-end=\"url(#bb-ar)\"/>\n  <text x=\"132\" y=\"124\" class=\"t-sm\">입력</text>\n  <rect x=\"300\" y=\"46\" width=\"84\" height=\"120\" class=\"f-blue\"/>\n  <text x=\"342\" y=\"96\" class=\"t-sm t-b\">X 클라이언트</text>\n  <text x=\"342\" y=\"117\" class=\"t-sm\">xterm</text>\n  <line x1=\"300\" y1=\"76\" x2=\"240\" y2=\"76\" marker-end=\"url(#bb-ar)\"/>\n  <text x=\"270\" y=\"64\" class=\"t-sm\">요청</text>\n  <line x1=\"240\" y1=\"126\" x2=\"300\" y2=\"126\" marker-end=\"url(#bb-ar)\"/>\n  <text x=\"269\" y=\"114\" class=\"t-sm\">응답</text>\n  <text x=\"269\" y=\"139\" class=\"t-sm\">이벤트</text>\n  <rect x=\"18\" y=\"186\" width=\"140\" height=\"50\" class=\"f-paper\"/>\n  <text x=\"88\" y=\"202\" class=\"t-b\">윈도 매니저</text>\n  <text x=\"88\" y=\"221\" class=\"t-sm\">창의 모양과 동작</text>\n  <polyline points=\"172,166 172,211 158,211\"/>\n  <line x1=\"210\" y1=\"300\" x2=\"210\" y2=\"166\" marker-end=\"url(#bb-ar)\"/>\n  <text x=\"203\" y=\"232\" class=\"t-r t-sm\">요청</text>\n  <line x1=\"228\" y1=\"166\" x2=\"228\" y2=\"300\" marker-end=\"url(#bb-ar)\"/>\n  <text x=\"236\" y=\"232\" class=\"t-l t-sm\">응답, 이벤트</text>\n  <text x=\"236\" y=\"270\" class=\"t-l t-sm t-pencil\">네트워크</text>\n  <rect x=\"160\" y=\"300\" width=\"126\" height=\"50\" class=\"f-blue\"/>\n  <text x=\"223\" y=\"316\" class=\"t-sm t-b\">X 클라이언트</text>\n  <text x=\"223\" y=\"335\" class=\"t-sm\">웹 브라우저</text>\n  <text x=\"200\" y=\"384\" class=\"t-sm\">요청, 응답, 이벤트는 X 프로토콜로 주고받는다</text>\n</svg>\n```\n\n## 라이브러리와 위젯 도구\n| 이름 | 설명 |\n|---|---|\n| Xlib | X 프로토콜을 다루는 기본 C 라이브러리. 저수준 |\n| XCB | Xlib을 대체하려고 만든 작고 가벼운 라이브러리 |\n| Xt(X Toolkit Intrinsics) | Xlib 위에서 위젯을 만드는 틀을 제공 |\n| Motif | Xt 기반의 위젯 도구. 옛 상용 유닉스에서 널리 쓰였다 |\n| GTK | C로 작성. GNOME, Xfce가 쓴다 |\n| Qt | C++로 작성. KDE Plasma가 쓴다 |\n\n위젯(widget)은 버튼, 메뉴, 스크롤 막대처럼 화면을 이루는 부품이다.\n\n## XFree86, X.Org, Wayland\nXFree86은 PC용 유닉스 계열에서 널리 쓰이던 X 서버였다. 2004년 4.4판의 라이선스 변경을 계기로 대부분의 배포판이 여기서 갈라져 나온 **X.Org 서버**로 옮겼다.\n\n**Wayland**는 X를 대체하려는 새 디스플레이 프로토콜이다. 컴포지터가 디스플레이 서버와 윈도 매니저 역할을 함께 맡는다. Rocky Linux 9는 대개 Wayland 세션이 기본이고 X.Org 서버도 쓸 수 있다. Wayland에서 X용 프로그램은 Xwayland를 거쳐 실행한다.\n\n## 설정과 실행\n- 설정 파일은 `/etc/X11/xorg.conf` 이다. 지금은 하드웨어를 자동으로 인식하므로 파일이 없어도 되고, 필요한 부분만 `/etc/X11/xorg.conf.d/` 에 둔다.\n- 주요 섹션: InputDevice(입력 장치), Device(그래픽 카드), Monitor(모니터), Screen(카드와 모니터를 묶음), ServerLayout(화면과 입력 장치를 묶은 전체 배치)\n- `Xorg -configure` : root가 실행하면 하드웨어를 검사해 xorg.conf 초안을 만든다.\n- `startx` : 텍스트 화면에서 X를 시작하는 스크립트. 내부에서 `xinit` 을 부르고, 사용자의 `~/.xinitrc` 가 있으면 그것을 실행한다.\n\n부팅할 때부터 그래픽 로그인을 쓰려면 런레벨 5에 해당하는 타깃을 기본으로 정한다.\n\n```\nsystemctl set-default graphical.target   # 다음 부팅부터\nsystemctl isolate graphical.target       # 지금 바로 전환\n```",
   "keyPoints": [
    "X 서버는 화면 출력과 키보드·마우스 입력을 맡고, X 클라이언트는 응용 프로그램이다.",
    "X 윈도는 네트워크 투명성을 가져 원격에서 실행한 프로그램의 창을 내 화면에 띄울 수 있다.",
    "Xlib과 XCB는 X 프로토콜을 다루는 저수준 라이브러리이고, GTK·Qt·Motif는 위젯 도구이다.",
    "GNOME과 Xfce는 GTK, KDE Plasma는 Qt를 쓴다.",
    "XFree86의 라이선스 변경을 계기로 X.Org 서버가 갈라져 나왔고, Wayland는 X를 대체하려는 프로토콜이다.",
    "startx는 텍스트 환경에서 X를 시작하고, graphical.target은 런레벨 5에 해당한다."
   ],
   "sources": [
    {
     "title": "X Window System - Wikipedia",
     "url": "https://en.wikipedia.org/wiki/X_Window_System"
    },
    {
     "title": "Desktop - Considerations in adopting RHEL 9 (Red Hat)",
     "url": "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/considerations_in_adopting_rhel_9/assembly_desktop_considerations-in-adopting-rhel-9"
    },
    {
     "title": "xorg.conf(5) - X.Org",
     "url": "https://www.x.org/releases/current/doc/man/man5/xorg.conf.5.xhtml"
    }
   ]
  },
  {
   "id": "lc2-u01-c02",
   "summary": "윈도 매니저, 데스크톱 환경, 디스플레이 매니저는 이름이 비슷해 서로 바꾸어 묻는 문제가 많다. LibreOffice 구성 요소와 주요 X 응용 프로그램의 용도도 짝지어 외운다.",
   "body": "## 세 가지를 구별하기\n| 구분 | 하는 일 | 예 |\n|---|---|---|\n| 윈도 매니저(Window Manager) | 창의 배치, 크기 조절, 테두리와 제목 표시줄 | Mutter, KWin, Xfwm4, Openbox, Fluxbox, Window Maker, FVWM, twm |\n| 데스크톱 환경(Desktop Environment) | 윈도 매니저에 패널, 파일 관리자, 설정 도구, 기본 프로그램을 합친 전체 작업 환경 | GNOME, KDE Plasma, Xfce, LXDE, Cinnamon, MATE |\n| 디스플레이 매니저(Display Manager) | 그래픽 로그인 화면을 띄우고 사용자를 인증한 뒤 세션을 시작 | GDM, SDDM, LightDM, XDM |\n\n데스크톱 환경 없이 윈도 매니저만 써서 가볍게 구성할 수도 있다.\n\n## 주요 데스크톱 환경\n| 환경 | 윈도 매니저 | 도구 | 파일 관리자 | 특징 |\n|---|---|---|---|---|\n| GNOME | Mutter | GTK | Nautilus | Rocky Linux와 우분투의 기본. 로그인 화면은 GDM |\n| KDE Plasma | KWin | Qt | Dolphin | 세부 설정이 풍부하다. 로그인 화면은 SDDM |\n| Xfce | Xfwm4 | GTK | Thunar | 가볍다 |\n| LXDE | Openbox | GTK | PCManFM | 낮은 사양용으로 매우 가볍다 |\n| Cinnamon | Muffin | GTK | Nemo | 리눅스 민트 팀이 GNOME 3에서 갈라 만들었다 |\n| MATE | Marco | GTK | Caja | GNOME 2를 이어받았다 |\n\n> 주의: 이름이 DM으로 끝나는 GDM, SDDM, LightDM, XDM은 로그인 화면을 맡는 디스플레이 매니저이다. twm, FVWM처럼 WM으로 끝나는 것은 윈도 매니저이다.\n\n## LibreOffice 구성\n| 프로그램 | 용도 |\n|---|---|\n| Writer | 문서 작성(워드 프로세서) |\n| Calc | 표 계산(스프레드시트) |\n| Impress | 발표 자료(프레젠테이션) |\n| Draw | 벡터 그림, 순서도 |\n| Base | 데이터베이스 |\n| Math | 수식 편집 |\n\n## 주요 X 응용 프로그램\n| 용도 | 프로그램 |\n|---|---|\n| 이미지 편집 | GIMP (사진 보정, 합성) |\n| 이미지 변환·처리 | ImageMagick (명령줄에서 형식 변환, 크기 조절) |\n| 이미지 보기 | eog(Eye of GNOME), Gwenview(KDE) |\n| PDF 등 문서 보기 | Evince(GNOME), Okular(KDE) |\n| 동영상 재생 | Totem(GNOME) |\n| 파일 관리자 | Nautilus(GNOME), Dolphin(KDE) |\n| 웹 브라우저 겸 파일 관리자 | Konqueror(KDE) |\n| 터미널 | gnome-terminal(GNOME), Konsole(KDE), xterm |\n| CD·DVD 굽기 | Brasero(GNOME), K3b(KDE) |\n\n이름에 K가 들어간 프로그램(KWin, Konqueror, Konsole, K3b, Okular)은 대개 KDE 쪽이다.",
   "keyPoints": [
    "윈도 매니저는 창의 배치와 모양, 디스플레이 매니저는 그래픽 로그인 화면을 맡는다.",
    "GNOME은 Mutter·GTK·Nautilus·GDM, KDE Plasma는 KWin·Qt·Dolphin·SDDM을 쓴다.",
    "GDM, SDDM, LightDM, XDM은 디스플레이 매니저이다.",
    "LibreOffice는 Writer(문서), Calc(표 계산), Impress(발표), Draw(그림), Base(데이터베이스), Math(수식)로 구성된다.",
    "GIMP는 이미지 편집, ImageMagick은 명령줄 이미지 변환, eog는 이미지 보기, Evince는 PDF 보기, Totem은 동영상 재생이다."
   ],
   "sources": [
    {
     "title": "Comparison of X window managers - Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Comparison_of_X_window_managers"
    },
    {
     "title": "LXDE - Wikipedia",
     "url": "https://en.wikipedia.org/wiki/LXDE"
    },
    {
     "title": "LibreOffice Getting Started Guide: Introducing LibreOffice",
     "url": "https://books.libreoffice.org/en/GS73/GS7301-IntroducingLO.html"
    }
   ]
  },
  {
   "id": "lc2-u01-c03",
   "summary": "원격 컴퓨터에서 실행한 X 프로그램의 창을 내 화면에 띄우려면 접근 허용(xhost 또는 xauth)과 DISPLAY 변수 설정이 필요하다. 어느 쪽 컴퓨터에서 어떤 명령을 쓰는지가 핵심이다.",
   "body": "## DISPLAY 변수\nX 클라이언트는 환경 변수 `DISPLAY` 를 보고 어느 X 서버에 창을 띄울지 정한다. 형식은 **호스트:디스플레이.스크린**이다.\n\n| 값 | 뜻 |\n|---|---|\n| `:0` 또는 `:0.0` | 내 컴퓨터의 첫 번째 디스플레이 |\n| `192.0.2.10:0.0` | 192.0.2.10의 디스플레이 0, 스크린 0 |\n| `192.0.2.10:1` | 192.0.2.10의 디스플레이 1. 스크린을 생략하면 0 |\n\nTCP로 접속할 때의 포트는 **6000 + 디스플레이 번호**이다. 디스플레이 0은 6000번, 1은 6001번을 쓴다.\n\n```\nexport DISPLAY=192.0.2.10:0.0     # bash\nsetenv DISPLAY 192.0.2.10:0.0     # csh, tcsh\n```\n\n## xhost: 호스트 단위 허용\n`xhost` 는 **X 서버가 있는 쪽**에서 실행해 어느 호스트의 접속을 받을지 정한다.\n\n| 명령 | 뜻 |\n|---|---|\n| `xhost` | 현재 상태와 허용 목록을 본다 |\n| `xhost +192.0.2.20` | 그 호스트를 허용 목록에 더한다 |\n| `xhost -192.0.2.20` | 그 호스트를 목록에서 뺀다 |\n| `xhost +` | 접근 제어를 끈다. 모든 호스트를 허용하므로 위험하다 |\n| `xhost -` | 접근 제어를 켠다. 목록에 있는 것만 허용한다 |\n\n## 작업 순서\n내 PC가 192.0.2.10(X 서버), 원격 서버가 192.0.2.20(X 클라이언트 실행)일 때의 순서이다.\n\n1. 내 PC에서 `xhost +192.0.2.20` 으로 접속을 허용한다.\n2. 원격 서버에 로그인한다.\n3. 원격 서버에서 `export DISPLAY=192.0.2.10:0.0` 을 실행한다.\n4. 원격 서버에서 `xterm &` 처럼 X 프로그램을 실행하면 창이 내 PC에 뜬다.\n\n이 방식은 통신이 암호화되지 않는다. 또 요즘의 X.Org 서버는 기본으로 TCP 접속을 받지 않으므로 `-listen tcp` 로 따로 켜야 동작한다.\n\n## xauth: 키(쿠키)로 허용\n`xauth` 는 호스트가 아니라 **인증 키를 가진 사용자**만 허용하는 방식이다. 키는 홈 디렉터리의 `~/.Xauthority` 에 저장되며, 주로 MIT-MAGIC-COOKIE-1 방식(128비트 값, 16진수 32자리)을 쓴다.\n\n| 명령 | 뜻 |\n|---|---|\n| `xauth list` | 저장된 키 목록을 본다 |\n| `xauth add 디스플레이 . 키` | 키를 더한다. 점(`.`)은 MIT-MAGIC-COOKIE-1의 줄임 |\n| `xauth extract 파일 디스플레이` | 키를 파일로 꺼낸다 |\n| `xauth merge 파일` | 파일의 키를 합친다 |\n| `xauth remove 디스플레이` | 키를 지운다 |\n\n```\nxauth extract - $DISPLAY | ssh host2 xauth merge -\n```\n\n내 키를 꺼내(extract) 원격 host2의 키 파일에 합치는(merge) 예이다. `-` 는 표준 입출력을 뜻한다.\n\n## ssh -X와 VNC\n- `ssh -X 사용자@호스트` : X11 포워딩. X 통신이 SSH 암호화 통로를 지나고, 원격의 DISPLAY(보통 `localhost:10.0`)와 인증 키가 **자동으로 설정**된다. xhost도 DISPLAY 설정도 필요 없다. 서버의 sshd 설정에 `X11Forwarding yes` 가 있어야 한다.\n- **VNC** : 창 하나가 아니라 바탕 화면 전체를 원격으로 본다. **RFB**(Remote Framebuffer) 프로토콜을 쓰고 기본 포트는 5900번이다.",
   "keyPoints": [
    "DISPLAY의 형식은 호스트:디스플레이.스크린이며, X 클라이언트가 창을 띄울 X 서버를 가리킨다.",
    "xhost는 X 서버가 있는 쪽에서, DISPLAY 설정은 X 클라이언트를 실행하는 쪽에서 한다.",
    "xhost +는 접근 제어를 꺼서 모든 호스트를 허용하고, xhost -는 접근 제어를 켠다.",
    "xauth는 ~/.Xauthority에 저장된 MIT-MAGIC-COOKIE-1 같은 키로 사용자를 인증한다.",
    "ssh -X는 X 통신을 암호화하고 DISPLAY를 자동으로 설정한다.",
    "VNC는 RFB 프로토콜로 바탕 화면 전체를 원격 제어한다."
   ],
   "sources": [
    {
     "title": "xhost(1) - X.Org",
     "url": "https://www.x.org/releases/current/doc/man/man1/xhost.1.xhtml"
    },
    {
     "title": "xauth(1) - X.Org",
     "url": "https://www.x.org/releases/current/doc/man/man1/xauth.1.xhtml"
    },
    {
     "title": "ssh(1) - OpenBSD manual pages",
     "url": "https://man.openbsd.org/ssh"
    }
   ]
  },
  {
   "id": "lc2-u02-c05",
   "summary": "인터넷 서비스의 용도와 기본 포트 번호, 대표 프로그램을 짝짓는 문제가 거의 매번 나온다. 인터넷 관련 기구의 역할도 함께 외운다.",
   "body": "## 서비스와 기본 포트\n| 서비스 | 용도 | 포트 |\n|---|---|---|\n| FTP | 파일 전송 | 21(제어), 20(능동 모드의 데이터) |\n| SSH | 암호화된 원격 접속 | 22 |\n| Telnet | 암호화하지 않는 원격 접속 | 23 |\n| SMTP | 메일 보내기, 서버 사이의 전달 | 25 |\n| DNS | 도메인 이름과 IP 주소의 변환 | 53 (UDP, TCP) |\n| DHCP | IP 주소 자동 할당 | 67(서버), 68(클라이언트) UDP |\n| HTTP / HTTPS | 웹 / 암호화된 웹 | 80 / 443 |\n| POP3 / POP3S | 메일 받기 | 110 / 995 |\n| NNTP | 유즈넷 뉴스 | 119 |\n| NTP | 시간 맞추기 | 123 UDP |\n| IMAP / IMAPS | 메일 받기 | 143 / 993 |\n| SNMP | 네트워크 장비 관리 | 161, 알림(trap)은 162 UDP |\n| Samba(SMB/CIFS) | 윈도와 파일·프린터 공유 | 139, 445 TCP (NetBIOS는 137, 138 UDP도 사용) |\n| NFS | 유닉스 계열 사이의 파일 공유 | 2049 |\n| IRC | 실시간 채팅 | 등록 번호는 194, 실제로는 6667을 많이 쓴다 |\n\n서비스 이름과 포트의 대응은 `/etc/services` 에 적혀 있다.\n\n```\nssh             22/tcp\ndomain          53/udp\n```\n\n이 파일은 이름과 번호를 바꿔 보여 줄 때 참고하는 표이다. 여기의 번호를 고친다고 서버가 쓰는 포트가 바뀌지는 않는다.\n\n## 헷갈리는 것\n| 구분 | 차이 |\n|---|---|\n| POP3 | 메일을 내 컴퓨터로 내려받는다. 보통 받은 뒤 서버에서 지운다 |\n| IMAP | 메일을 서버에 두고 관리한다. 여러 기기에서 같은 메일함을 본다 |\n\n| FTP 모드 | 데이터 연결을 여는 쪽 |\n|---|---|\n| 능동(active) | 서버가 20번 포트에서 클라이언트로 연결한다. 클라이언트 쪽 방화벽에 막히기 쉽다 |\n| 수동(passive) | 클라이언트가 서버가 알려 준 임의의 포트로 연결한다 |\n\n두 모드 모두 제어 연결은 클라이언트가 서버의 21번으로 연다.\n\n## 클라이언트 프로그램\n- 웹 브라우저: Firefox, Chrome, Opera, Konqueror. 텍스트 화면용은 **lynx, links, w3m**\n- 메일 클라이언트: Thunderbird, Evolution, 텍스트 화면용은 **mutt**\n\n## 인터넷 관련 기구\n| 기구 | 역할 |\n|---|---|\n| ICANN | 도메인 이름과 IP 주소 체계를 총괄 조정하는 비영리 기구 |\n| IANA | IP 주소, 포트 번호, 최상위 도메인 등 인터넷 번호와 이름을 등록·관리하는 기능. ICANN 산하 조직이 운영한다 |\n| IETF | 인터넷 프로토콜 표준을 개발하고 RFC 문서로 발표 |\n| IEEE | 전기·전자 학회. 이더넷(802.3), 무선 LAN(802.11) 표준 |\n| ISO | 국제 표준화 기구. OSI 7계층 모델 |\n| W3C | HTML, CSS, XML 같은 웹 기술의 표준화 |\n| TIA/EIA | 미국의 통신·전자 산업 단체. 케이블 배선 표준(568) |\n| KISA | 한국인터넷진흥원. 국내 IP 주소와 .kr 도메인 관리 |",
   "keyPoints": [
    "FTP 21·20, SSH 22, Telnet 23, SMTP 25, DNS 53, HTTP 80, POP3 110, NTP 123, IMAP 143, SNMP 161, HTTPS 443, NFS 2049이다.",
    "/etc/services는 서비스 이름과 포트 번호의 대응표이다.",
    "POP3는 메일을 내려받는 방식, IMAP은 서버에 두고 관리하는 방식이다.",
    "FTP 능동 모드는 서버가 데이터 연결을 열고, 수동 모드는 클라이언트가 연다.",
    "lynx와 links는 텍스트 웹 브라우저, Thunderbird·Evolution·mutt는 메일 클라이언트이다.",
    "IETF는 RFC, W3C는 웹 표준, TIA/EIA는 배선 표준, KISA는 국내 IP 주소와 .kr 도메인을 맡는다."
   ],
   "sources": [
    {
     "title": "IANA Service Name and Transport Protocol Port Number Registry",
     "url": "https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml"
    },
    {
     "title": "About IANA",
     "url": "https://www.iana.org/about"
    },
    {
     "title": "KRNIC 소개 - 한국인터넷진흥원",
     "url": "https://krnic.kisa.or.kr/jsp/eng/intro/intro.jsp"
    }
   ]
  },
  {
   "id": "lc2-u02-c06",
   "summary": "원격 컴퓨터에 접속하고 파일을 주고받는 명령을 다룬다. ssh는 -p, scp는 -P처럼 비슷해 보이는 옵션과 ftp 내부 명령의 뜻을 묻는 문제가 자주 나온다.",
   "body": "## Telnet·FTP와 SSH의 차이\n| 구분 | 통신 내용 | 포트 |\n|---|---|---|\n| telnet, ftp, rlogin, rsh | 비밀번호까지 평문으로 전달되어 엿볼 수 있다 | 23, 21, 513, 514 |\n| ssh, scp, sftp | 모두 암호화한다 | 22 |\n\nrlogin과 rsh는 `~/.rhosts` 나 `/etc/hosts.equiv` 에 적힌 호스트를 믿고 비밀번호 없이 접속시키는 옛 명령이라 지금은 쓰지 않는다.\n\n## ssh\n```\nssh kim@192.0.2.20             # kim 계정으로 접속\nssh -l kim 192.0.2.20          # 같은 뜻\nssh -p 2222 kim@192.0.2.20     # 포트가 2222번일 때\nssh kim@192.0.2.20 df -h       # 접속해서 명령 하나만 실행하고 종료\n```\n\n사용자 이름을 생략하면 지금 로그인한 계정 이름을 쓴다. 접속한 서버의 호스트 키는 `~/.ssh/known_hosts` 에 저장된다.\n\n## 키로 로그인하기\n1. 내 컴퓨터에서 `ssh-keygen -t rsa` 로 키 한 쌍을 만든다. 개인 키는 `~/.ssh/id_rsa`, 공개 키는 `~/.ssh/id_rsa.pub` 에 저장된다.\n2. `ssh-copy-id kim@192.0.2.20` 으로 **공개 키**를 서버에 등록한다. 서버의 `~/.ssh/authorized_keys` 에 추가된다.\n3. 이후 접속하면 계정 비밀번호 대신 키로 인증한다.\n\n개인 키는 절대로 다른 곳에 복사하지 않으며, 권한은 600으로 둔다.\n\n## scp와 sftp\n```\nscp a.txt kim@192.0.2.20:/tmp          # 올리기\nscp -P 2222 kim@192.0.2.20:/tmp/a.txt . # 내려받기, 포트 지정\nscp -r data kim@192.0.2.20:/backup     # 디렉터리째 복사\n```\n\n| 옵션 | 뜻 |\n|---|---|\n| `-P 포트` | 포트 번호. ssh는 소문자 `-p`, scp와 sftp는 대문자 `-P` |\n| `-p` | 수정 시각과 권한을 보존 |\n| `-r` | 디렉터리를 하위까지 복사 |\n\n## ftp와 sftp 내부 명령\n| 명령 | 뜻 | 쓰는 곳 |\n|---|---|---|\n| `get`, `put` | 파일 하나 받기, 올리기 | ftp, sftp |\n| `mget`, `mput` | 여러 파일 받기, 올리기 | ftp, sftp |\n| `cd`, `lcd` | 원격, 내 컴퓨터의 디렉터리 이동 | ftp, sftp |\n| `binary`, `ascii` | 이진 모드, 텍스트 모드로 전송 | ftp |\n| `hash` | 전송 중 `#` 으로 진행 표시 (켜고 끄기) | ftp |\n| `prompt` | 여러 파일을 전송할 때 파일마다 묻는 기능을 켜고 끈다 | ftp |\n| `passive` | 수동 모드를 켜고 끈다 | ftp |\n| `bye`, `quit` | 종료 | ftp, sftp |\n\n압축 파일이나 실행 파일을 ascii 모드로 받으면 줄바꿈 문자가 바뀌어 깨질 수 있으므로 binary로 받는다.\n\n## 내려받기와 그 밖의 명령\n| 명령 | 뜻 |\n|---|---|\n| `wget URL` | 파일을 내려받는다. `-c` 이어받기, `-O` 저장할 이름, `-r` 재귀적으로 받기 |\n| `curl URL` | 내용을 화면에 출력한다. `-O` 원격 이름으로 저장, `-o` 이름을 정해 저장, `-I` 헤더만 보기 |\n| `smbclient -L 서버` | 삼바·윈도 서버의 공유 목록을 본다 |\n| `mount -t cifs //서버/공유 /mnt -o username=kim` | 공유 폴더를 마운트한다 |\n| `mail -s \"제목\" 주소 < a.txt` | 명령줄에서 메일을 보낸다 |",
   "keyPoints": [
    "telnet, ftp, rsh, rlogin은 평문으로 통신하고 ssh, scp, sftp는 암호화한다.",
    "포트 지정은 ssh가 -p, scp와 sftp가 -P이다. scp의 -p는 시각과 권한 보존이다.",
    "키 로그인은 공개 키를 서버의 ~/.ssh/authorized_keys에 등록해서 쓰며, ssh-copy-id가 그 일을 해 준다.",
    "ftp에서 prompt는 파일마다 묻는 기능, hash는 진행 표시, lcd는 내 컴퓨터의 디렉터리 이동이다.",
    "wget -c는 이어받기, -O는 저장할 파일 이름, -r은 재귀 내려받기이다."
   ],
   "sources": [
    {
     "title": "ssh(1) - OpenBSD manual pages",
     "url": "https://man.openbsd.org/ssh"
    },
    {
     "title": "scp(1) - OpenBSD manual pages",
     "url": "https://man.openbsd.org/scp"
    },
    {
     "title": "wget(1) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man1/wget.1.html"
    }
   ]
  },
  {
   "id": "lc2-u02-c07",
   "summary": "네트워크 인터페이스에 주소를 설정하는 명령(ifconfig, route, ip, nmcli)과 설정 파일을 다룬다. 명령의 짝과 파일별 역할, Rocky Linux 9에서 바뀐 저장 위치가 중요하다.",
   "body": "## 인터페이스 이름\n| 이름 | 뜻 |\n|---|---|\n| `lo` | 자기 자신을 가리키는 루프백. 127.0.0.1 |\n| `eth0` | 옛 방식의 첫 번째 이더넷 이름 |\n| `eno1` | 메인보드에 내장된(onboard) 1번 |\n| `ens33` | 슬롯(slot) 33번 |\n| `enp0s3` | PCI 버스 0번, 슬롯 3번 |\n\n`en` 은 유선 이더넷, `wl` 은 무선 LAN이다.\n\n## 바로 적용하는 명령\n| 하는 일 | 옛 명령(net-tools) | 새 명령(iproute2) |\n|---|---|---|\n| 주소 보기 | `ifconfig` | `ip addr` |\n| 꺼진 것까지 보기 | `ifconfig -a` | `ip link` |\n| 주소 설정 | `ifconfig eth0 192.0.2.10 netmask 255.255.255.0` | `ip addr add 192.0.2.10/24 dev eth0` |\n| 켜기 / 끄기 | `ifconfig eth0 up` / `down` | `ip link set eth0 up` / `down` |\n| 라우팅 보기 | `route -n` | `ip route` |\n| 기본 게이트웨이 | `route add default gw 192.0.2.1` | `ip route add default via 192.0.2.1` |\n\n이 명령들로 바꾼 값은 **재부팅하면 사라진다**. 계속 쓰려면 NetworkManager나 설정 파일에 저장해야 한다.\n\n## NetworkManager: nmcli와 nmtui\n`nmcli` 는 명령줄, `nmtui` 는 텍스트 메뉴 화면으로 설정한다.\n\n```\nnmcli device status\nnmcli connection modify lan0 ipv4.method manual \\\n  ipv4.addresses 192.0.2.10/24 ipv4.gateway 192.0.2.1 ipv4.dns 192.0.2.53\nnmcli connection up lan0\n```\n\n`ipv4.method` 는 manual이 고정 주소, auto가 DHCP이다. `modify` 는 설정을 저장할 뿐이므로 `up` 으로 다시 연결해야 적용된다.\n\n## 인터페이스 설정 파일\n옛 방식은 `/etc/sysconfig/network-scripts/ifcfg-이름` 이다.\n\n| 항목 | 뜻 |\n|---|---|\n| `BOOTPROTO` | `dhcp` 는 자동 할당, `none` 이나 `static` 은 고정 주소 |\n| `ONBOOT` | `yes` 면 부팅할 때 켠다 |\n| `IPADDR`, `NETMASK` | IP 주소, 서브넷 마스크 |\n| `GATEWAY`, `DNS1` | 기본 게이트웨이, 첫 번째 DNS 서버 |\n\nRocky Linux 9(RHEL 9)는 새 설정을 `/etc/NetworkManager/system-connections/` 에 **키 파일**(`.nmconnection`)로 저장한다. ifcfg 형식은 지원이 중단될 예정(deprecated)이며 `nmcli connection migrate` 로 바꿀 수 있다.\n\n## 이름과 관련된 파일\n| 파일 | 내용 |\n|---|---|\n| `/etc/hosts` | IP 주소와 호스트 이름의 대응표. `192.0.2.20 web.example.com web` |\n| `/etc/resolv.conf` | 질의할 DNS 서버. `nameserver 192.0.2.53` |\n| `/etc/nsswitch.conf` | 이름을 찾는 순서. `hosts: files dns` 는 /etc/hosts 다음에 DNS |\n| `/etc/host.conf` | 이름 해석 라이브러리의 옛 설정 파일. `multi on` 등 |\n| `/etc/hostname` | 이 컴퓨터의 호스트 이름 |\n\n호스트 이름은 `hostnamectl set-hostname web1` 로 바꾼다. `hostname web1` 로 바꾸면 재부팅할 때 원래대로 돌아간다.",
   "keyPoints": [
    "ifconfig, route의 새 명령은 ip addr, ip link, ip route이다.",
    "기본 게이트웨이는 route add default gw 주소 또는 ip route add default via 주소로 설정한다.",
    "ifcfg 파일에서 BOOTPROTO는 주소 할당 방식, ONBOOT는 부팅할 때 켤지를 정한다.",
    "RHEL 9 계열은 새 연결 설정을 /etc/NetworkManager/system-connections/에 키 파일로 저장한다.",
    "/etc/resolv.conf는 DNS 서버, /etc/hosts는 호스트 이름 대응표, /etc/nsswitch.conf는 찾는 순서이다.",
    "nmcli connection modify로 바꾼 설정은 nmcli connection up으로 적용한다."
   ],
   "sources": [
    {
     "title": "systemd.net-naming-scheme",
     "url": "https://www.freedesktop.org/software/systemd/man/latest/systemd.net-naming-scheme.html"
    },
    {
     "title": "Rocky Linux Documentation: Basic Network Configuration",
     "url": "https://docs.rockylinux.org/guides/network/basic_network_configuration/"
    },
    {
     "title": "route(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/route.8.html"
    }
   ]
  },
  {
   "id": "lc2-u02-c08",
   "summary": "네트워크에 문제가 있을 때 원인을 찾는 명령들이다. 증상에 맞는 명령을 고르는 문제, netstat의 옵션과 연결 상태 이름, 라우팅 표를 읽는 문제가 나온다.",
   "body": "## 경로와 연결 확인\n| 명령 | 하는 일 |\n|---|---|\n| `ping` | ICMP로 상대가 응답하는지와 왕복 시간을 확인 |\n| `traceroute` | 목적지까지 지나는 라우터를 차례로 표시 |\n| `tracepath` | traceroute와 비슷하며 root 권한 없이 경로와 MTU를 확인 |\n| `mtr` | ping과 traceroute를 합쳐 구간별 손실률을 계속 표시 |\n\n`ping -c 3 -i 2 -s 100 192.0.2.1` 은 100바이트 데이터를 2초 간격으로 3번 보낸다. 리눅스의 ping은 `-c` 를 주지 않으면 Ctrl+C를 누를 때까지 계속 보낸다.\n\ntraceroute는 TTL을 1부터 하나씩 늘려 보낸다. TTL이 0이 된 곳의 라우터가 돌려주는 ICMP 시간 초과 메시지로 경로를 알아낸다. 응답이 없으면 `*` 로 표시한다.\n\n## netstat와 ss\n| 옵션 | 뜻 |\n|---|---|\n| `-a` | 대기 중인 소켓까지 모두 |\n| `-l` | 대기 중(LISTEN)인 소켓만 |\n| `-t`, `-u` | TCP, UDP |\n| `-n` | 이름 대신 숫자로 표시 |\n| `-p` | 소켓을 쓰는 프로세스의 PID와 이름 |\n| `-r` | 라우팅 표 (netstat만) |\n| `-i` | 인터페이스별 통계 (netstat만) |\n\n`ss` 는 netstat를 대신하는 새 명령이다. `-a -l -t -u -n -p` 는 뜻이 같지만, ss의 `-r` 은 이름으로 바꿔 표시하기, `-i` 는 TCP 내부 정보라는 다른 뜻이다.\n\n```\nnetstat -nltp        # 어떤 프로세스가 어느 TCP 포트에서 기다리는지\n```\n\n## TCP 연결 상태\n| 상태 | 뜻 |\n|---|---|\n| LISTEN | 서버가 연결 요청을 기다린다 |\n| SYN_SENT | 연결을 요청하고 응답을 기다린다 |\n| SYN_RECV | 연결 요청을 받았다 |\n| ESTABLISHED | 연결되었다 |\n| CLOSE_WAIT | 상대가 먼저 끊었고, 내 쪽 프로그램이 닫기를 기다린다 |\n| TIME_WAIT | 연결을 닫은 뒤 늦게 오는 패킷을 처리하려고 잠시 기다린다 |\n\n## 라우팅 표 읽기\n```\nDestination     Gateway         Genmask         Flags Metric Ref    Use Iface\n0.0.0.0         192.0.2.1       0.0.0.0         UG    0      0        0 lan1\n192.0.2.0       0.0.0.0         255.255.255.0   U     0      0        0 lan1\n198.51.100.0    0.0.0.0         255.255.255.0   U     0      0        0 lan2\n203.0.113.0     198.51.100.1    255.255.255.0   UG    0      0        0 lan2\n```\n\n- Destination이 `0.0.0.0` 인 줄이 **기본 경로**이다. 맞는 줄이 없을 때 이곳으로 보낸다.\n- Gateway가 `0.0.0.0` 이면 게이트웨이를 거치지 않고 직접 보낸다.\n- 플래그는 U(사용 중), G(게이트웨이를 거침), H(목적지가 호스트 하나)이다.\n- 여러 줄에 맞으면 넷마스크가 가장 긴(구체적인) 줄을 쓴다.\n\n## 그 밖의 명령\n| 명령 | 하는 일 |\n|---|---|\n| `arp`, `ip neigh` | 같은 네트워크에 있는 장비의 IP 주소와 MAC 주소 대응표 |\n| `nslookup`, `dig`, `host` | DNS 질의 |\n| `ethtool eth0` | 랜 카드의 속도, 이중 통신 방식, 케이블 연결(Link detected) |\n| `mii-tool` | ethtool 이전의 옛 명령 |\n\n## 증상별로 고르기\n| 증상 | 명령 |\n|---|---|\n| 케이블이 꽂혔는지, 속도가 맞는지 | `ethtool` |\n| 상대가 살아 있는지 | `ping` |\n| 중간 어디에서 막히는지 | `traceroute`, `mtr` |\n| IP로는 되는데 도메인 이름으로는 안 됨 | `dig`, `nslookup` |\n| 서비스가 포트를 열었는지 | `ss -nltp`, `netstat -nltp` |",
   "keyPoints": [
    "ping -c는 횟수, -i는 간격, -s는 데이터 크기이다.",
    "traceroute는 TTL을 1씩 늘려 경로를 알아내고, mtr은 ping과 traceroute를 합친 것이다.",
    "netstat -nltp는 대기 중인 TCP 포트와 그 프로세스를 숫자로 보여 주며, ss가 새 명령이다.",
    "CLOSE_WAIT는 상대가 먼저 끊은 상태, TIME_WAIT는 닫은 뒤 잠시 기다리는 상태이다.",
    "route -n에서 Destination 0.0.0.0이 기본 경로이고, 플래그 G는 게이트웨이를 거친다는 뜻이다.",
    "ethtool은 랜 카드의 속도와 연결 상태, arp와 ip neigh는 IP-MAC 대응, dig와 nslookup은 DNS를 확인한다."
   ],
   "sources": [
    {
     "title": "netstat(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/netstat.8.html"
    },
    {
     "title": "ss(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/ss.8.html"
    },
    {
     "title": "ping(8) - Linux manual page",
     "url": "https://man7.org/linux/man-pages/man8/ping.8.html"
    }
   ]
  },
  {
   "id": "lc2-u03-c01",
   "summary": "클러스터는 여러 컴퓨터를 묶어 한 대처럼 쓰는 기술이다. 목적에 따라 고계산용, 부하분산, 고가용성으로 나누며, 설명을 보고 종류를 고르는 문제와 LVS의 전달 방식을 구별하는 문제가 나온다.",
   "body": "## 클러스터의 세 종류\n| 종류 | 목적 | 방법 |\n|---|---|---|\n| 고계산용(HPC, High Performance Computing) | 계산 속도 | 큰 계산을 나누어 여러 노드가 동시에 처리한다 |\n| 부하분산(LVS, Linux Virtual Server) | 많은 접속 처리 | 부하 분산기가 요청을 여러 서버에 나누어 준다 |\n| 고가용성(HA, High Availability) | 중단 없는 서비스 | 한 대가 고장 나면 다른 서버가 이어받는다 |\n\n실제로는 섞어 쓰는 경우가 많다. 부하분산 클러스터에서 부하 분산기 자체는 HA로 이중화한다.\n\n## 고계산용 클러스터\n**베오울프(Beowulf)** 는 1994년 NASA에서 토머스 스털링과 도널드 베커가 만든, 값싼 일반 PC를 네트워크로 묶은 병렬 컴퓨터이다. 여러 노드에 일을 나누고 결과를 모으는 데에는 **MPI**(Message Passing Interface)나 **PVM**(Parallel Virtual Machine) 같은 병렬 처리 라이브러리를 쓴다.\n\n세계 슈퍼컴퓨터 순위인 TOP500에 오른 시스템은 2017년 11월부터 모두 리눅스를 쓴다.\n\n## 부하분산 클러스터: LVS\n클라이언트는 부하 분산기의 가상 IP(VIP)로 접속하고, 부하 분산기가 요청을 실제 서버(real server)에 넘긴다. 규칙은 `ipvsadm` 으로 관리한다.\n\n| 전달 방식 | 응답 경로 | 특징 |\n|---|---|---|\n| NAT (`-m`) | 부하 분산기를 다시 거친다 | 주소를 바꾸어 전달한다. 응답까지 몰려 부하 분산기가 병목이 되기 쉽다 |\n| 직접 라우팅, DR (`-g`, 기본) | 실제 서버가 바로 응답 | MAC 주소만 바꾸어 전달한다. 부하 분산기와 같은 물리 네트워크에 있어야 한다 |\n| IP 터널링, TUN (`-i`) | 실제 서버가 바로 응답 | 패킷을 감싸서 전달한다. 다른 네트워크나 먼 곳의 서버도 쓸 수 있다 |\n\n```fig NAT는 응답도 부하 분산기를 거치고, 직접 라우팅과 IP 터널링은 실제 서버가 클라이언트에 바로 응답한다\n<svg viewBox=\"0 0 400 424\">\n  <text x=\"8\" y=\"16\" class=\"t-l t-b\">NAT</text>\n  <text x=\"392\" y=\"16\" class=\"t-r t-sm\">주소를 바꾸어 전달</text>\n  <rect x=\"8\" y=\"44\" width=\"84\" height=\"48\" class=\"f-soft\"/>\n  <text x=\"50\" y=\"68\">클라이언트</text>\n  <rect x=\"148\" y=\"44\" width=\"104\" height=\"48\" class=\"f-mark\"/>\n  <text x=\"200\" y=\"68\">부하 분산기</text>\n  <rect x=\"312\" y=\"44\" width=\"76\" height=\"48\" class=\"f-blue\"/>\n  <text x=\"350\" y=\"68\">실제 서버</text>\n  <line x1=\"92\" y1=\"58\" x2=\"148\" y2=\"58\" marker-end=\"url(#bb-ar)\"/>\n  <text x=\"117\" y=\"47\" class=\"t-sm\">요청</text>\n  <line x1=\"252\" y1=\"58\" x2=\"312\" y2=\"58\" marker-end=\"url(#bb-ar)\"/>\n  <text x=\"281\" y=\"47\" class=\"t-sm\">요청</text>\n  <line x1=\"312\" y1=\"78\" x2=\"252\" y2=\"78\" class=\"s-blue w2\" marker-end=\"url(#bb-ar-b)\"/>\n  <text x=\"283\" y=\"91\" class=\"t-sm t-blue\">응답</text>\n  <line x1=\"148\" y1=\"78\" x2=\"92\" y2=\"78\" class=\"s-blue w2\" marker-end=\"url(#bb-ar-b)\"/>\n  <text x=\"121\" y=\"91\" class=\"t-sm t-blue\">응답</text>\n  <line x1=\"8\" y1=\"112\" x2=\"392\" y2=\"112\" class=\"s-rule\"/>\n  <text x=\"8\" y=\"134\" class=\"t-l t-b\">직접 라우팅(DR)</text>\n  <text x=\"392\" y=\"134\" class=\"t-r t-sm\">MAC 주소만 바꾸어 전달</text>\n  <rect x=\"138\" y=\"150\" width=\"258\" height=\"86\" class=\"dash s-pencil\"/>\n  <text x=\"267\" y=\"225\" class=\"t-sm t-pencil\">같은 물리 네트워크</text>\n  <rect x=\"8\" y=\"162\" width=\"84\" height=\"48\" class=\"f-soft\"/>\n  <text x=\"50\" y=\"186\">클라이언트</text>\n  <rect x=\"148\" y=\"162\" width=\"104\" height=\"48\" class=\"f-mark\"/>\n  <text x=\"200\" y=\"186\">부하 분산기</text>\n  <rect x=\"312\" y=\"162\" width=\"76\" height=\"48\" class=\"f-blue\"/>\n  <text x=\"350\" y=\"186\">실제 서버</text>\n  <line x1=\"92\" y1=\"186\" x2=\"148\" y2=\"186\" marker-end=\"url(#bb-ar)\"/>\n  <text x=\"117\" y=\"175\" class=\"t-sm\">요청</text>\n  <line x1=\"252\" y1=\"186\" x2=\"312\" y2=\"186\" marker-end=\"url(#bb-ar)\"/>\n  <text x=\"281\" y=\"175\" class=\"t-sm\">요청</text>\n  <polyline points=\"350,210 350,250 50,250 50,210\" class=\"s-blue w2\" marker-end=\"url(#bb-ar-b)\"/>\n  <text x=\"200\" y=\"263\" class=\"t-sm t-blue\">응답 (부하 분산기를 거치지 않는다)</text>\n  <line x1=\"8\" y1=\"278\" x2=\"392\" y2=\"278\" class=\"s-rule\"/>\n  <text x=\"8\" y=\"300\" class=\"t-l t-b\">IP 터널링(TUN)</text>\n  <text x=\"392\" y=\"300\" class=\"t-r t-sm\">패킷을 감싸서 전달</text>\n  <rect x=\"8\" y=\"328\" width=\"84\" height=\"48\" class=\"f-soft\"/>\n  <text x=\"50\" y=\"352\">클라이언트</text>\n  <rect x=\"148\" y=\"328\" width=\"104\" height=\"48\" class=\"f-mark\"/>\n  <text x=\"200\" y=\"352\">부하 분산기</text>\n  <rect x=\"312\" y=\"328\" width=\"76\" height=\"48\" class=\"f-blue\"/>\n  <text x=\"350\" y=\"352\">실제 서버</text>\n  <line x1=\"92\" y1=\"352\" x2=\"148\" y2=\"352\" marker-end=\"url(#bb-ar)\"/>\n  <text x=\"117\" y=\"341\" class=\"t-sm\">요청</text>\n  <line x1=\"252\" y1=\"352\" x2=\"312\" y2=\"352\" marker-end=\"url(#bb-ar)\"/>\n  <text x=\"281\" y=\"341\" class=\"t-sm\">요청</text>\n  <polyline points=\"350,376 350,398 50,398 50,376\" class=\"s-blue w2\" marker-end=\"url(#bb-ar-b)\"/>\n  <text x=\"200\" y=\"411\" class=\"t-sm t-blue\">응답 (부하 분산기를 거치지 않는다)</text>\n</svg>\n```\n\n| 스케줄링 | 나누는 기준 |\n|---|---|\n| rr(Round Robin) | 차례대로 똑같이 |\n| wrr(Weighted RR) | 가중치에 비례해 차례대로 |\n| lc(Least-Connection) | 연결이 가장 적은 서버로 |\n| wlc(Weighted LC) | 가중치까지 고려해 연결이 적은 서버로. ipvsadm의 기본값 |\n| sh(Source Hashing) | 출발지 IP 주소로 서버를 정한다 |\n| dh(Destination Hashing) | 목적지 IP 주소로 서버를 정한다 |\n\n계산 예: wrr에서 가중치가 A=3, B=1이면 새 연결 400개는 전체 가중치 4를 기준으로 A가 400 × 3/4 = 300개, B가 400 × 1/4 = 100개를 맡는다.\n\n## 고가용성 클러스터\n| 구성 | 평소 | 고장이 났을 때 |\n|---|---|---|\n| Active-Standby | 한 대만 서비스하고 다른 한 대는 대기 | 대기 서버가 서비스를 이어받는다 |\n| Active-Active | 모두 서비스한다 | 남은 서버가 고장 난 서버의 몫까지 맡는다 |\n\n노드들은 살아 있다는 신호인 **하트비트(heartbeat)** 를 주고받는다. 신호가 끊기면 고장으로 보고 서비스를 넘기는데, 이를 페일오버(failover)라 한다. 하트비트 통로만 끊겨 양쪽이 모두 자신이 주 서버라고 판단하는 상태를 스플릿 브레인(split-brain)이라 하며, 공유 데이터가 망가질 수 있다. 대표 도구로 Pacemaker가 있다.\n\n> 암기: 계산은 HPC(베오울프), 접속 분산은 LVS, 무중단은 HA(하트비트).",
   "keyPoints": [
    "HPC는 계산 성능, LVS는 부하분산, HA는 중단 없는 서비스를 목적으로 한다.",
    "베오울프는 일반 PC를 묶은 고계산용 클러스터이고, 병렬 처리에 MPI와 PVM을 쓴다.",
    "LVS의 NAT 방식은 응답도 부하 분산기를 거치고, 직접 라우팅과 터널링은 실제 서버가 바로 응답한다.",
    "rr은 차례대로, wrr은 가중치 비례, lc는 최소 연결, wlc는 가중치를 고려한 최소 연결이다.",
    "HA는 하트비트로 상대를 감시하고, 고장이 나면 페일오버로 서비스를 넘긴다."
   ],
   "sources": [
    {
     "title": "How virtual server works? - Linux Virtual Server",
     "url": "http://www.linuxvirtualserver.org/how.html"
    },
    {
     "title": "ipvsadm(8)",
     "url": "https://linux.die.net/man/8/ipvsadm"
    },
    {
     "title": "Beowulf cluster - Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Beowulf_cluster"
    }
   ]
  },
  {
   "id": "lc2-u03-c02",
   "summary": "서버 한 대를 여러 대처럼 쓰는 가상화, 커널을 공유하는 컨테이너, 이를 서비스로 제공하는 클라우드를 다룬다. 제품 이름과 설명을 짝짓는 문제와 IaaS·PaaS·SaaS 구별이 자주 나온다.",
   "body": "## 서버 가상화\n물리 서버 한 대에서 여러 가상 머신(VM)을 돌리는 기술이다. 자원 활용률이 높아지고, 서버 수가 줄어 전력과 공간을 아끼며, 새 서버를 빨리 만들고 백업과 이동이 쉽다. 반면 물리 서버 한 대가 고장 나면 그 위의 모든 가상 머신이 영향을 받는다.\n\n가상 머신을 만들고 관리하는 소프트웨어가 **하이퍼바이저**(hypervisor)이다.\n\n| 종류 | 위치 | 예 |\n|---|---|---|\n| Type 1 (네이티브, 베어메탈) | 하드웨어 위에서 직접 실행 | Xen, VMware ESXi, Hyper-V |\n| Type 2 (호스트형) | 일반 운영체제 위에서 프로그램으로 실행 | VirtualBox, VMware Workstation |\n\n| 방식 | 게스트 운영체제 | 특징 |\n|---|---|---|\n| 전가상화(full virtualization) | 수정하지 않고 그대로 사용 | 게스트는 가상 환경인지 모른다. Intel VT-x, AMD-V 같은 CPU의 지원을 쓴다 |\n| 반가상화(para-virtualization) | 하이퍼바이저에 맞게 커널을 수정 | 하이퍼콜(hypercall)로 하이퍼바이저에 직접 요청한다 |\n\n## 가상화 소프트웨어\n| 이름 | 특징 |\n|---|---|\n| Xen | 케임브리지 대학교에서 시작. 반가상화와 전가상화를 모두 지원. 관리용 Dom0와 일반 게스트 DomU로 나뉜다 |\n| KVM | 리눅스 커널 2.6.20부터 포함된 모듈로, 커널을 하이퍼바이저로 만든다. CPU의 가상화 지원(Intel VT, AMD-V)이 필요하다 |\n| QEMU | CPU와 장치를 흉내 내는 에뮬레이터. KVM과 함께 쓰면 빨라진다 |\n| VirtualBox | 오라클이 배포하는 호스트형 가상화 프로그램 |\n| libvirt | Xen, KVM 등을 같은 방법으로 관리하는 API와 도구. `virsh` 명령과 virt-manager가 이것을 쓴다 |\n\nKVM은 커널 안에서 동작하면서 일반 리눅스도 함께 쓰므로 Type 1과 2로 딱 잘라 나누기 어렵다.\n\n## 컨테이너\n| 구분 | 가상 머신 | 컨테이너 |\n|---|---|---|\n| 운영체제 | 게스트 운영체제를 각각 설치 | 호스트의 커널을 함께 쓴다 |\n| 크기와 시작 속도 | 크고 느리다 | 작고 빠르다 |\n| 격리 수준 | 높다 | 상대적으로 낮다 |\n\n- **Docker**: 이미지를 만들고 컨테이너를 실행하는 대표 도구. 데몬이 컨테이너를 관리한다.\n- **Podman**: 데몬 없이 동작하며 일반 사용자 권한으로도 실행할 수 있다. 명령이 docker와 거의 같다.\n- **Kubernetes**: 여러 서버에 걸친 많은 컨테이너의 배치, 확장, 복구를 자동화하는 오케스트레이션 도구. 구글이 2014년에 공개했다.\n\n## 클라우드 서비스 모델\n| 모델 | 제공하는 것 | 사용자가 관리하는 것 |\n|---|---|---|\n| IaaS | 가상 서버, 저장 공간, 네트워크 | 운영체제부터 응용 프로그램까지 |\n| PaaS | 개발과 실행 환경 | 자기가 만든 응용 프로그램과 데이터 |\n| SaaS | 완성된 소프트웨어 | 소프트웨어 안의 설정과 데이터 |\n\nIaaS를 직접 구축하는 오픈 소스: **OpenStack**(NASA와 랙스페이스가 2010년 시작), **CloudStack**(아파치 재단), **Eucalyptus**(아마존 AWS와 호환되는 API).\n\n## 빅데이터와 자동화\n- **하둡(Hadoop)**: 큰 데이터를 여러 서버에 나누어 저장(HDFS)하고 병렬로 처리(MapReduce)한다.\n- **Ansible**: 관리 대상 서버에 별도 프로그램(에이전트)을 설치하지 않고 SSH로 접속해, YAML로 쓴 플레이북을 실행한다.\n- **Puppet, Chef**: 서버의 설정을 코드로 관리하는 도구. 보통 관리 대상에 에이전트를 설치한다.",
   "keyPoints": [
    "Type 1 하이퍼바이저는 하드웨어 위에서, Type 2는 운영체제 위에서 실행된다.",
    "전가상화는 게스트 운영체제를 수정하지 않고, 반가상화는 커널을 수정해 하이퍼콜을 쓴다.",
    "KVM은 리눅스 커널에 포함된 모듈이며 CPU의 가상화 지원이 필요하다.",
    "컨테이너는 호스트의 커널을 공유해 가상 머신보다 가볍고 빠르게 시작한다.",
    "IaaS는 인프라, PaaS는 개발·실행 환경, SaaS는 완성된 소프트웨어를 제공한다.",
    "OpenStack·CloudStack·Eucalyptus는 IaaS 플랫폼, Kubernetes는 컨테이너 오케스트레이션, Ansible은 에이전트 없는 자동화 도구이다."
   ],
   "sources": [
    {
     "title": "Hypervisor - Wikipedia",
     "url": "https://en.wikipedia.org/wiki/Hypervisor"
    },
    {
     "title": "Kubernetes Documentation: Overview",
     "url": "https://kubernetes.io/docs/concepts/overview/"
    },
    {
     "title": "NIST SP 800-145: The NIST Definition of Cloud Computing",
     "url": "https://csrc.nist.gov/pubs/sp/800/145/final"
    }
   ]
  },
  {
   "id": "lc2-u03-c03",
   "summary": "리눅스는 스마트폰, TV, 자동차, 소형 보드에도 쓰인다. 운영체제와 프로젝트의 이름을 설명과 짝짓고, 리눅스 기반이 아닌 것을 골라내는 문제가 주로 나온다.",
   "body": "## 임베디드 리눅스\n임베디드 시스템은 특정한 기능만 하도록 기기 안에 들어간 컴퓨터이다. 공유기, 스마트 TV, NAS, 로봇, 드론 등에 쓰이며 여기에 맞게 줄인 리눅스를 임베디드 리눅스라 한다.\n\n- 장점: 사용료가 없고 소스를 고칠 수 있으며, 다양한 CPU와 네트워크 기능, 풍부한 드라이버를 지원한다.\n- 고려할 점: 메모리와 저장 공간이 작으므로 필요한 기능만 남겨 줄인다. 정해진 시간 안에 반드시 응답해야 하는 일에는 실시간 기능을 보강하거나 실시간 운영체제(RTOS)를 쓴다.\n- 개발: 보통 PC에서 대상 기기의 CPU용으로 컴파일한다. 이를 **교차 컴파일**(cross compile)이라 한다.\n\n## 모바일과 가전 운영체제\n| 이름 | 설명 |\n|---|---|\n| 안드로이드(Android) | 구글이 이끄는 리눅스 커널 기반 운영체제. 스마트폰, 태블릿, TV 등 |\n| 타이젠(Tizen) | 리눅스 재단에서 MeeGo의 뒤를 이어 시작했고 삼성전자가 주도한다. 삼성 스마트 TV에 쓴다 |\n| webOS | 팜(Palm)이 만들고 HP를 거쳐 LG전자가 인수했다. LG 스마트 TV에 쓴다 |\n| 우분투 터치(Ubuntu Touch) | 캐노니컬이 만든 모바일용 우분투. 2017년 지원을 중단한 뒤 UBports 커뮤니티가 이어받았다 |\n\n네 가지 모두 리눅스 커널을 쓴다.\n\n## 안드로이드의 구조\n| 층 (위에서 아래로) | 내용 |\n|---|---|\n| 시스템 앱 | 전화, 메시지, 브라우저 |\n| Java API 프레임워크 | 앱 개발에 쓰는 기능. 화면, 알림, 액티비티 관리 |\n| 네이티브 C/C++ 라이브러리, 안드로이드 런타임(ART) | OpenGL ES 등의 라이브러리와 앱 실행 환경 |\n| 하드웨어 추상화 계층(HAL) | 카메라, 블루투스 같은 하드웨어를 쓰는 표준 인터페이스 |\n| 리눅스 커널 | 메모리, 프로세스, 드라이버 관리 |\n\n앱은 DEX 형식의 바이트코드로 배포된다. 실행 환경은 안드로이드 5.0부터 달빅(Dalvik)에서 ART로 바뀌었다.\n\n## 차량용 인포테인먼트(IVI)\nIVI(In-Vehicle Infotainment)는 내비게이션, 음악, 통신처럼 차 안에서 정보와 오락을 제공하는 시스템이다.\n\n| 이름 | 설명 |\n|---|---|\n| GENIVI | 2009년 BMW, GM, 인텔 등이 리눅스 기반 IVI를 함께 개발하려고 만든 단체. 2021년 **COVESA**로 이름을 바꾸었다 |\n| AGL(Automotive Grade Linux) | 리눅스 재단의 자동차용 공개 리눅스 플랫폼 프로젝트. IVI에서 계기판 등으로 범위를 넓혔다 |\n| QNX | 블랙베리의 상용 실시간 운영체제. 자동차에 널리 쓰이지만 **리눅스가 아니다**(독자적인 마이크로커널) |\n\n## 소형 보드\n| 구분 | 라즈베리 파이(Raspberry Pi) | 아두이노(Arduino) |\n|---|---|---|\n| 성격 | 손바닥만 한 싱글 보드 컴퓨터 | 마이크로컨트롤러 보드 |\n| 운영체제 | 데비안 기반의 Raspberry Pi OS 등 리눅스를 설치 | 보통 운영체제 없이 올린 프로그램 하나를 바로 실행 |\n| 알맞은 일 | 서버, 미디어 재생, 카메라 처리 | 센서 읽기, 모터 제어 |\n\n라즈베리 파이 가운데 Pico 계열은 예외로, 아두이노처럼 마이크로컨트롤러 보드이다.\n\n## 사물인터넷(IoT)\n사물인터넷(Internet of Things)은 사물에 센서와 통신 기능을 넣어 인터넷으로 데이터를 주고받게 하는 기술이다. 기기의 성능과 통신량이 작으므로 가벼운 프로토콜을 쓴다.\n\n- **MQTT**: 중개 서버(브로커)를 두고 발행·구독 방식으로 메시지를 주고받는다. 기본 포트 1883.\n- **CoAP**: 작은 기기를 위한 프로토콜로 UDP를 쓴다. 기본 포트 5683.",
   "keyPoints": [
    "안드로이드, 타이젠, webOS, 우분투 터치는 모두 리눅스 커널 기반이다.",
    "타이젠은 삼성전자, webOS는 LG전자의 스마트 TV에 쓰인다.",
    "안드로이드는 리눅스 커널, HAL, 라이브러리와 ART, 자바 API 프레임워크, 앱의 층으로 이루어진다.",
    "GENIVI(현재 COVESA)와 AGL은 차량용 리눅스 기반 플랫폼과 관련되고, QNX는 리눅스가 아닌 상용 실시간 운영체제이다.",
    "라즈베리 파이는 리눅스를 설치해 쓰는 싱글 보드 컴퓨터, 아두이노는 마이크로컨트롤러 보드이다."
   ],
   "sources": [
    {
     "title": "Platform architecture - Android Developers",
     "url": "https://developer.android.com/guide/platform"
    },
    {
     "title": "COVESA - Wikipedia",
     "url": "https://en.wikipedia.org/wiki/COVESA"
    },
    {
     "title": "About - Automotive Grade Linux",
     "url": "https://www.automotivelinux.org/about/"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "lc1-u06-c01-q1",
   "conceptId": "lc1-u06-c01",
   "type": "mc",
   "stem": "office 프린터로 report.txt를 3부 인쇄하는 명령으로 알맞은 것은?",
   "choices": [
    "`lpr -d office -n 3 report.txt`",
    "`lp -P office -#3 report.txt`",
    "`lpr -P office -#3 report.txt`",
    "`lp -d office -#3 report.txt`"
   ],
   "answer": 2,
   "explanation": "`lpr`은 `-P`로 프린터를, `-#`으로 매수를 정한다. 같은 일을 `lp`로 하면 `lp -d office -n 3 report.txt`이다. `-d`와 `-n`은 `lp`의 옵션이고, `-#`은 `lpr`에만 있다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u06-c01-q2",
   "conceptId": "lc1-u06-c01",
   "type": "mc",
   "stem": "인쇄 명령 가운데 System V 계열끼리만 묶은 것은?",
   "choices": [
    "`lp`, `lpstat`, `cancel`",
    "`lpr`, `lpq`, `lprm`",
    "`lp`, `lpq`, `cancel`",
    "`lpr`, `lpstat`, `lpc`"
   ],
   "answer": 0,
   "explanation": "System V 계열은 `lp`(인쇄), `lpstat`(상태), `cancel`(취소)이다. `lpr`, `lpq`, `lprm`, `lpc`는 BSD 계열이므로 이 가운데 하나라도 섞이면 답이 아니다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u06-c01-q3",
   "conceptId": "lc1-u06-c01",
   "type": "mc",
   "stem": "다음은 `lpq`의 실행 결과이다. b.txt 작업만 취소하는 명령으로 알맞은 것은?",
   "code": "office is not ready\nRank    Owner   Job     File(s)                         Total Size\n1st     kim     12      a.txt                           1024 bytes\n2nd     kim     13      b.txt                           1024 bytes\n3rd     kim     14      c.txt                           1024 bytes",
   "choices": [
    "`lprm 2`",
    "`lprm -`",
    "`lpq 13`",
    "`lprm 13`"
   ],
   "answer": 3,
   "explanation": "`lprm`에는 Rank가 아니라 Job 열의 번호를 준다. b.txt의 작업 번호는 13이다. `lprm -`는 취소할 수 있는 작업을 모두 취소하고, `lpq`는 큐를 보여 줄 뿐 작업을 지우지 않는다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u06-c01-q4",
   "conceptId": "lc1-u06-c01",
   "type": "mc",
   "stem": "CUPS에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "IPP를 기반으로 하며 기본 포트는 631번이다",
    "새 프린터는 `/etc/printcap` 파일을 직접 고쳐서 등록한다",
    "웹 브라우저로 프린터를 추가하고 관리할 수 있다",
    "데몬의 접속 허용 범위는 `/etc/cups/cupsd.conf`에서 설정한다"
   ],
   "answer": 1,
   "explanation": "CUPS의 `/etc/printcap`은 cupsd가 자동으로 만드는 파일이라 직접 고쳐도 내용이 유지되지 않는다. 프린터는 웹 화면이나 `lpadmin`으로 등록하고, 그 정보는 `/etc/cups/printers.conf`에 저장된다. `/etc/printcap`을 직접 작성하는 것은 LPRng 같은 옛 방식이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u06-c01-q5",
   "conceptId": "lc1-u06-c01",
   "type": "mc",
   "stem": "`lp -d office -P 1-3 a.pdf` 명령에 대한 설명으로 알맞은 것은?",
   "choices": [
    "office 프린터로 a.pdf를 1부에서 3부까지 인쇄한다",
    "office 프린터로 a.pdf의 1~3쪽을 인쇄한다",
    "a.pdf를 우선순위 1~3으로 office 프린터에 보낸다",
    "office 프린터의 1~3번 작업을 취소한다"
   ],
   "answer": 1,
   "explanation": "`lp`에서 `-d`는 프린터, `-P`는 인쇄할 쪽 범위이다. 매수는 `-n`, 우선순위는 `-q`로 정한다. 작업 취소는 `cancel`이나 `lprm`이 한다.",
   "difficulty": 3
  },
  {
   "id": "lc1-u06-c01-q6",
   "conceptId": "lc1-u06-c01",
   "type": "short",
   "stem": "`lpadmin`의 옵션이다. 빈칸 ①, ②, ③에 알맞은 옵션을 쓰시오.",
   "code": "lpadmin ( ① ) office -E -v ipp://192.0.2.10/ipp/print   # 프린터 추가\nlpadmin ( ② ) office                                    # 기본 프린터로 지정\nlpadmin ( ③ ) office                                    # 프린터 삭제",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "-p",
     "p"
    ],
    [
     "-d",
     "d"
    ],
    [
     "-x",
     "x"
    ]
   ],
   "explanation": "`-p`는 프린터를 추가하거나 설정을 바꾸고, `-d`는 기본 프린터를 정하며, `-x`는 프린터를 지운다. `lpadmin -d`의 이름은 `lp`, `lpr`에서 프린터를 지정하지 않았을 때 쓰인다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u06-c02-q1",
   "conceptId": "lc1-u06-c02",
   "type": "mc",
   "stem": "ALSA 사운드 카드의 설정을 파일에 저장하거나 저장된 설정을 다시 불러오는 명령은?",
   "choices": [
    "`alsamixer`",
    "`aplay`",
    "`cdparanoia`",
    "`alsactl`"
   ],
   "answer": 3,
   "explanation": "`alsactl store`로 저장하고 `alsactl restore`로 불러온다. `alsamixer`는 화면에서 음량을 조절하는 프로그램이고, `aplay`는 소리 파일을 재생한다. `cdparanoia`는 음악 CD에서 트랙을 추출한다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u06-c02-q2",
   "conceptId": "lc1-u06-c02",
   "type": "mc",
   "stem": "자동 급지 장치(ADF)가 있는 스캐너로 여러 장을 연속해서 스캔하는 데 쓰는 명령은?",
   "choices": [
    "`scanadf`",
    "`sane-find-scanner`",
    "`saned`",
    "`arecord`"
   ],
   "answer": 0,
   "explanation": "`scanadf`는 이름대로 ADF가 있는 스캐너에서 급지할 종이가 없어질 때까지 여러 장을 스캔한다. `sane-find-scanner`는 스캐너와 장치 파일을 찾는 명령이고, `saned`는 네트워크로 스캐너를 공유하는 데몬이다. `arecord`는 녹음 명령이다.",
   "difficulty": 1
  },
  {
   "id": "lc1-u06-c02-q3",
   "conceptId": "lc1-u06-c02",
   "type": "mc",
   "stem": "리눅스의 사운드 시스템에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "ALSA의 장치 파일은 `/dev/snd/` 아래에 있다",
    "OSS는 `/dev/dsp` 같은 장치 파일을 쓴다",
    "OSS는 ALSA의 단점을 보완해 커널 2.6부터 기본이 되었다",
    "ALSA는 OSS용 프로그램을 위한 호환 계층을 제공할 수 있다"
   ],
   "answer": 2,
   "explanation": "순서가 반대다. 초기 표준이던 OSS를 대신해 커널 2.6부터 기본이 된 것이 ALSA이다. ALSA는 `/dev/snd/` 아래 장치를 쓰고, OSS 호환 계층으로 옛 프로그램도 지원할 수 있다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u06-c02-q4",
   "conceptId": "lc1-u06-c02",
   "type": "mc",
   "stem": "다음 출력에 대한 설명으로 알맞은 것은?",
   "code": "crw-rw-rw- 1 root root 1, 3 Jan  1 11:02 /dev/null",
   "choices": [
    "블록 장치이며 주 번호는 1, 부 번호는 3이다",
    "문자 장치이며 주 번호는 3, 부 번호는 1이다",
    "일반 파일이며 크기는 1.3바이트이다",
    "문자 장치이며 주 번호는 1, 부 번호는 3이다"
   ],
   "answer": 3,
   "explanation": "첫 글자 `c`는 문자 장치를 뜻한다. 블록 장치라면 `b`가 나온다. 장치 파일은 크기 자리에 번호 두 개가 나오는데, 앞이 주 번호이고 뒤가 부 번호이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u06-c02-q5",
   "conceptId": "lc1-u06-c02",
   "type": "mc",
   "stem": "커널 모듈을 올릴 때 그 모듈이 의존하는 다른 모듈까지 자동으로 함께 올리는 명령은?",
   "choices": [
    "`insmod`",
    "`lsmod`",
    "`modprobe`",
    "`modinfo`"
   ],
   "answer": 2,
   "explanation": "`modprobe`는 의존 관계 정보를 읽어 필요한 모듈까지 함께 올린다. `insmod`는 지정한 모듈 파일 하나만 올린다. `lsmod`는 올라온 모듈 목록을, `modinfo`는 모듈의 정보를 보여 줄 뿐이다.",
   "difficulty": 2
  },
  {
   "id": "lc1-u06-c02-q6",
   "conceptId": "lc1-u06-c02",
   "type": "short",
   "stem": "SANE 환경에서 명령줄로 이미지를 스캔하는 명령으로, `-L` 옵션을 주면 쓸 수 있는 스캐너 목록을 보여 준다. 이 명령의 이름을 쓰시오.",
   "answers": [
    [
     "scanimage"
    ]
   ],
   "explanation": "`scanimage`는 명령줄용 SANE 프런트엔드이다. `scanimage -L`로 장치를 확인하고 `scanimage --format=png > page.png`처럼 스캔한다. 그래픽 화면에서 같은 일을 하는 프로그램은 `xsane`이다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u01-c01-q1",
   "conceptId": "lc2-u01-c01",
   "type": "mc",
   "stem": "X 윈도 시스템에서 X 서버가 하는 일로 알맞은 것은?",
   "choices": [
    "웹 브라우저 같은 응용 프로그램을 실행해 그리기를 요청한다",
    "화면에 그림을 그리고 키보드와 마우스 입력을 받아 전달한다",
    "창의 테두리와 제목 표시줄의 모양을 정한다",
    "X 프로토콜을 쓰는 프로그램을 개발할 때 호출하는 함수를 제공한다"
   ],
   "answer": 1,
   "explanation": "X 서버는 사용자 앞의 컴퓨터에서 디스플레이와 입력 장치를 맡는다. 그리기를 요청하는 응용 프로그램은 X 클라이언트이다. 창의 모양은 윈도 매니저가, 개발용 함수는 Xlib이나 XCB 같은 라이브러리가 맡는다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u01-c01-q2",
   "conceptId": "lc2-u01-c01",
   "type": "mc",
   "stem": "서버 A에 접속해 A에서 실행한 프로그램의 창을 내 PC 화면에 띄웠다. 이때의 역할로 알맞은 것은?",
   "choices": [
    "내 PC가 X 서버, A에서 실행된 프로그램이 X 클라이언트",
    "A가 X 서버, 내 PC의 화면이 X 클라이언트",
    "A와 내 PC 모두 X 서버",
    "A와 내 PC 모두 X 클라이언트"
   ],
   "answer": 0,
   "explanation": "X에서는 화면과 입력 장치가 있는 쪽이 서버이다. 창이 표시되는 내 PC에서 X 서버가 동작하고, 원격 A에서 실행된 프로그램은 거기에 그리기를 요청하는 X 클라이언트이다. 이름만 보고 원격 컴퓨터를 서버로 고르기 쉬우니 주의한다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u01-c01-q3",
   "conceptId": "lc2-u01-c01",
   "type": "mc",
   "stem": "위젯 도구(toolkit)와 그것을 쓰는 데스크톱 환경을 알맞게 짝지은 것은?",
   "choices": [
    "Qt - GNOME",
    "GTK - KDE Plasma",
    "Qt - KDE Plasma",
    "Motif - Xfce"
   ],
   "answer": 2,
   "explanation": "KDE Plasma는 C++로 작성된 Qt를 쓴다. GNOME과 Xfce는 GTK를 쓴다. Motif는 옛 상용 유닉스에서 널리 쓰인 도구이다.",
   "difficulty": 1
  },
  {
   "id": "lc2-u01-c01-q4",
   "conceptId": "lc2-u01-c01",
   "type": "mc",
   "stem": "다음 설명에 해당하는 것은?",
   "code": "- X 윈도 시스템을 대체하려고 만든 디스플레이 프로토콜\n- 컴포지터가 디스플레이 서버와 윈도 매니저 역할을 함께 맡음\n- X용 프로그램은 호환 계층을 거쳐 실행",
   "choices": [
    "Wayland",
    "XFree86",
    "Motif",
    "Xlib"
   ],
   "answer": 0,
   "explanation": "X를 대체하려고 만든 디스플레이 프로토콜은 Wayland이다. XFree86은 X.Org 이전에 널리 쓰이던 X 서버, Motif는 위젯 도구, Xlib은 X 프로토콜을 다루는 라이브러리이므로 모두 X 윈도에 속한다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u01-c01-q5",
   "conceptId": "lc2-u01-c01",
   "type": "mc",
   "stem": "텍스트 모드로 부팅되는 Rocky Linux 9 시스템을 다음 부팅부터 그래픽 로그인 화면으로 시작하게 하는 명령은?",
   "choices": [
    "`systemctl isolate graphical.target`",
    "`systemctl set-default multi-user.target`",
    "`startx`",
    "`systemctl set-default graphical.target`"
   ],
   "answer": 3,
   "explanation": "기본 타깃을 바꾸는 명령은 `set-default`이고, 그래픽 환경은 런레벨 5에 해당하는 `graphical.target`이다. `isolate`는 지금 바로 전환할 뿐 다음 부팅에는 영향을 주지 않는다. `multi-user.target`은 텍스트 모드이고, `startx`는 현재 세션에서 X를 한 번 시작한다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u01-c01-q6",
   "conceptId": "lc2-u01-c01",
   "type": "short",
   "stem": "X 프로토콜을 다루는 기본 C 라이브러리 Xlib을 대체하려고 만든, 더 작고 가벼운 라이브러리의 이름을 영문 약어로 쓰시오.",
   "answers": [
    [
     "XCB",
     "libxcb"
    ]
   ],
   "explanation": "XCB(X protocol C-language Binding)는 Xlib보다 작고 가벼운 저수준 라이브러리이다. Xt는 Xlib 위에서 위젯을 만드는 틀이므로 역할이 다르다.",
   "difficulty": 3
  },
  {
   "id": "lc2-u01-c02-q1",
   "conceptId": "lc2-u01-c02",
   "type": "mc",
   "stem": "윈도 매니저로만 묶은 것은?",
   "choices": [
    "GDM, SDDM, LightDM",
    "Mutter, KWin, Fluxbox",
    "GNOME, Xfce, LXDE",
    "Mutter, Openbox, GDM"
   ],
   "answer": 1,
   "explanation": "Mutter는 GNOME, KWin은 KDE Plasma의 윈도 매니저이고 Fluxbox는 독립적인 윈도 매니저이다. GDM, SDDM, LightDM은 로그인 화면을 맡는 디스플레이 매니저이고, GNOME, Xfce, LXDE는 데스크톱 환경이다. Openbox는 윈도 매니저이지만 GDM이 섞이면 답이 될 수 없다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u01-c02-q2",
   "conceptId": "lc2-u01-c02",
   "type": "mc",
   "stem": "시스템이 그래픽 모드로 부팅되었을 때 로그인 화면을 보여 주고, 인증이 끝나면 사용자 세션을 시작하는 프로그램은?",
   "choices": [
    "Xfwm4",
    "SDDM",
    "Nautilus",
    "Openbox"
   ],
   "answer": 1,
   "explanation": "SDDM은 KDE Plasma에서 주로 쓰는 디스플레이 매니저이다. Xfwm4와 Openbox는 창을 관리하는 윈도 매니저이고, Nautilus는 GNOME의 파일 관리자이다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u01-c02-q3",
   "conceptId": "lc2-u01-c02",
   "type": "mc",
   "stem": "데스크톱 환경과 구성 요소의 연결로 옳지 않은 것은?",
   "choices": [
    "GNOME - Mutter",
    "LXDE - Openbox",
    "Cinnamon - Muffin",
    "Xfce - KWin"
   ],
   "answer": 3,
   "explanation": "Xfce의 윈도 매니저는 Xfwm4이고, KWin은 KDE Plasma의 윈도 매니저이다. GNOME은 Mutter, LXDE는 Openbox, Cinnamon은 Mutter에서 갈라진 Muffin을 쓴다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u01-c02-q4",
   "conceptId": "lc2-u01-c02",
   "type": "mc",
   "stem": "LibreOffice의 구성 요소와 용도의 연결로 알맞은 것은?",
   "choices": [
    "Impress - 발표 자료 작성",
    "Calc - 수식 편집",
    "Base - 문서 작성",
    "Draw - 표 계산"
   ],
   "answer": 0,
   "explanation": "Impress는 발표 자료를 만드는 프로그램이다. Calc는 표 계산, Base는 데이터베이스, Draw는 벡터 그림을 맡는다. 수식 편집은 Math, 문서 작성은 Writer가 한다.",
   "difficulty": 1
  },
  {
   "id": "lc2-u01-c02-q5",
   "conceptId": "lc2-u01-c02",
   "type": "mc",
   "stem": "GNOME 환경에서 PDF 문서를 여는 데 쓰는 문서 보기 프로그램은?",
   "choices": [
    "Totem",
    "eog",
    "Evince",
    "Brasero"
   ],
   "answer": 2,
   "explanation": "Evince는 GNOME의 문서 보기 프로그램이다. Totem은 동영상 재생, eog(Eye of GNOME)는 이미지 보기, Brasero는 CD·DVD 굽기에 쓴다. KDE에서 Evince와 같은 일을 하는 것은 Okular이다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u01-c02-q6",
   "conceptId": "lc2-u01-c02",
   "type": "short",
   "stem": "명령줄에서 이미지의 형식을 바꾸거나 크기를 조절하는 데 쓰는 이미지 처리 프로그램 모음의 이름을 영문으로 쓰시오.",
   "answers": [
    [
     "ImageMagick",
     "Image Magick",
     "이미지매직"
    ]
   ],
   "explanation": "ImageMagick은 명령으로 이미지를 변환하고 처리하는 도구 모음이라 여러 파일을 한꺼번에 처리하기 좋다. GIMP는 화면에서 사진을 직접 편집하는 프로그램이다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u01-c03-q1",
   "conceptId": "lc2-u01-c03",
   "type": "mc",
   "stem": "환경 변수 `DISPLAY`의 값이 `192.0.2.10:1.0`일 때의 설명으로 알맞은 것은?",
   "choices": [
    "192.0.2.10의 디스플레이 0, 스크린 1에 창을 띄운다",
    "192.0.2.10의 1번 포트로 접속해 창을 띄운다",
    "192.0.2.10에서 오는 X 접속을 1개까지 허용한다",
    "192.0.2.10의 디스플레이 1, 스크린 0에 창을 띄운다"
   ],
   "answer": 3,
   "explanation": "형식은 호스트:디스플레이.스크린이므로 콜론 뒤의 1이 디스플레이, 점 뒤의 0이 스크린이다. 디스플레이 1의 TCP 포트는 1번이 아니라 6001번이다. 접속 허용은 DISPLAY가 아니라 xhost나 xauth로 정한다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u01-c03-q2",
   "conceptId": "lc2-u01-c03",
   "type": "mc",
   "stem": "내 PC(192.0.2.10)의 X 화면에 원격 서버(192.0.2.20)에서 실행한 프로그램의 창을 띄우려 한다. `ssh -X`를 쓰지 않을 때 각 컴퓨터에서 할 일로 알맞은 것은?",
   "choices": [
    "내 PC에서 `xhost +192.0.2.10`, 원격 서버에서 `export DISPLAY=192.0.2.20:0.0`",
    "원격 서버에서 `xhost +192.0.2.10`, 내 PC에서 `export DISPLAY=192.0.2.20:0.0`",
    "내 PC에서 `xhost +192.0.2.20`, 원격 서버에서 `export DISPLAY=192.0.2.10:0.0`",
    "원격 서버에서 `xhost +192.0.2.20`, 원격 서버에서 `export DISPLAY=192.0.2.10:0.0`"
   ],
   "answer": 2,
   "explanation": "화면이 있는 내 PC가 X 서버이므로 여기서 원격 서버의 접속을 허용한다. 프로그램을 실행하는 원격 서버에서는 DISPLAY를 창이 뜰 내 PC의 주소로 정한다. xhost에는 상대의 주소를, DISPLAY에는 창이 뜰 곳의 주소를 쓴다고 기억한다.",
   "difficulty": 3
  },
  {
   "id": "lc2-u01-c03-q3",
   "conceptId": "lc2-u01-c03",
   "type": "mc",
   "stem": "다음은 `xhost`의 실행 결과이다. 이 상태를 만든 명령으로 알맞은 것은?",
   "code": "access control disabled, clients can connect from any host",
   "choices": [
    "`xhost -`",
    "`xhost +`",
    "`xhost +localhost`",
    "`xauth list`"
   ],
   "answer": 1,
   "explanation": "접근 제어가 꺼져 어느 호스트에서나 접속할 수 있다는 뜻이므로 이름 없이 `+`만 준 것이다. `xhost -`를 실행하면 반대로 접근 제어가 켜진다. `xhost +localhost`는 그 호스트 하나만 허용 목록에 더한다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u01-c03-q4",
   "conceptId": "lc2-u01-c03",
   "type": "mc",
   "stem": "`xauth`에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "호스트의 IP 주소만으로 접속을 허용하거나 막는다",
    "키는 기본으로 사용자 홈 디렉터리의 `.Xauthority` 파일에 저장된다",
    "`xauth list`로 저장된 키 목록을 볼 수 있다",
    "MIT-MAGIC-COOKIE-1 방식의 키를 쓸 수 있다"
   ],
   "answer": 0,
   "explanation": "호스트 단위로 접속을 허용하는 것은 `xhost`이다. `xauth`는 키를 가진 사용자만 접속하게 하므로 같은 호스트의 다른 사용자까지 허용하는 `xhost`보다 안전하다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u01-c03-q5",
   "conceptId": "lc2-u01-c03",
   "type": "mc",
   "stem": "`ssh -X user@server`로 접속한 뒤 원격에서 X 프로그램을 실행할 때의 설명으로 알맞은 것은?",
   "choices": [
    "접속하기 전에 내 PC에서 `xhost +`를 반드시 실행해야 한다",
    "원격 서버의 바탕 화면 전체가 내 PC에 표시된다",
    "원격 쪽의 DISPLAY가 자동으로 설정되고 X 통신이 암호화된다",
    "프로그램의 창이 원격 서버의 모니터에 표시된다"
   ],
   "answer": 2,
   "explanation": "X11 포워딩은 SSH 통로로 X 통신을 전달하며 DISPLAY와 인증 키를 자동으로 준비한다. 그래서 xhost로 접속을 열 필요가 없다. 바탕 화면 전체를 보는 것은 VNC 같은 방식이고, 창은 내 PC에 뜬다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u01-c03-q6",
   "conceptId": "lc2-u01-c03",
   "type": "short",
   "stem": "VNC가 원격 화면 정보를 주고받을 때 쓰는 프로토콜의 이름을 영문 약어로 쓰시오.",
   "answers": [
    [
     "RFB",
     "Remote Framebuffer",
     "RemoteFramebufferProtocol",
     "RFB프로토콜"
    ]
   ],
   "explanation": "RFB(Remote Framebuffer)는 화면을 픽셀 단위로 전달하는 프로토콜이며 기본 포트는 5900번이다. X 프로토콜과 달리 프로그램별 창이 아니라 화면 전체를 다룬다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c05-q1",
   "conceptId": "lc2-u02-c05",
   "type": "mc",
   "stem": "서비스와 기본 포트 번호의 연결로 알맞은 것은?",
   "choices": [
    "IMAP - 143",
    "POP3 - 143",
    "SMTP - 110",
    "NTP - 161"
   ],
   "answer": 0,
   "explanation": "IMAP의 기본 포트는 143번, POP3는 110번, SMTP는 25번이다. NTP는 123번이고 161번은 SNMP가 쓴다.",
   "difficulty": 1
  },
  {
   "id": "lc2-u02-c05-q2",
   "conceptId": "lc2-u02-c05",
   "type": "mc",
   "stem": "FTP의 수동(passive) 모드에 대한 설명으로 알맞은 것은?",
   "choices": [
    "데이터 연결을 서버가 20번 포트에서 클라이언트로 연다",
    "제어 연결을 서버가 클라이언트의 21번 포트로 연다",
    "제어와 데이터를 하나의 21번 연결로 주고받는다",
    "데이터 연결을 클라이언트가 서버의 임의 포트로 연다"
   ],
   "answer": 3,
   "explanation": "수동 모드에서는 서버가 포트를 알려 주고 클라이언트가 그곳으로 데이터 연결을 연다. 서버가 20번 포트에서 연결을 시작하는 것은 능동 모드이다. 어느 모드든 제어 연결은 클라이언트가 서버의 21번으로 열며, 데이터 연결은 따로 만든다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c05-q3",
   "conceptId": "lc2-u02-c05",
   "type": "mc",
   "stem": "사용자가 회사 PC와 휴대전화에서 같은 메일함을 보고, 읽음 상태와 메일 폴더도 서버에서 함께 관리하려 한다. 메일을 받을 때 쓸 프로토콜로 가장 알맞은 것은?",
   "choices": [
    "POP3",
    "IMAP",
    "SMTP",
    "NNTP"
   ],
   "answer": 1,
   "explanation": "IMAP은 메일을 서버에 두고 관리하므로 여러 기기에서 같은 상태를 볼 수 있다. POP3는 메일을 한 기기로 내려받는 방식이다. SMTP는 메일을 보낼 때, NNTP는 유즈넷 뉴스에 쓴다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c05-q4",
   "conceptId": "lc2-u02-c05",
   "type": "mc",
   "stem": "`/etc/services` 파일에 대한 설명으로 알맞은 것은?",
   "choices": [
    "부팅할 때 자동으로 시작할 서비스의 목록이 적혀 있다",
    "서비스 이름과 포트 번호, 프로토콜의 대응이 적혀 있다",
    "호스트 이름과 IP 주소의 대응이 적혀 있다",
    "질의에 사용할 DNS 서버의 주소가 적혀 있다"
   ],
   "answer": 1,
   "explanation": "`ssh 22/tcp`처럼 이름과 포트/프로토콜이 한 줄에 적혀 있다. 호스트 이름과 IP 주소의 대응은 `/etc/hosts`, DNS 서버 주소는 `/etc/resolv.conf`에 있다. 자동으로 시작할 서비스는 systemd가 관리한다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c05-q5",
   "conceptId": "lc2-u02-c05",
   "type": "mc",
   "stem": "인터넷 관련 기구와 역할의 연결로 옳지 않은 것은?",
   "choices": [
    "IETF - 인터넷 프로토콜 표준을 개발해 RFC로 발표",
    "ISO - OSI 7계층 모델 제정",
    "TIA/EIA - 케이블 배선 표준 제정",
    "IEEE - HTML과 CSS 같은 웹 기술의 표준화"
   ],
   "answer": 3,
   "explanation": "웹 기술의 표준화는 W3C가 한다. IEEE는 이더넷(802.3)이나 무선 LAN(802.11) 같은 표준을 만드는 전기·전자 학회이다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c05-q6",
   "conceptId": "lc2-u02-c05",
   "type": "short",
   "stem": "빈칸 ①, ②, ③에 알맞은 기본 포트 번호를 쓰시오.",
   "code": "Telnet : ( ① )\nDNS    : ( ② )\nNFS    : ( ③ )",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "23"
    ],
    [
     "53"
    ],
    [
     "2049"
    ]
   ],
   "explanation": "Telnet은 23번, DNS는 53번, NFS는 2049번이다. 번호가 가까운 SSH(22번), SMTP(25번)와 섞이지 않게 외운다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c06-q1",
   "conceptId": "lc2-u02-c06",
   "type": "mc",
   "stem": "SSH 서버가 2222번 포트에서 동작한다. 내 컴퓨터의 data 디렉터리를 서버의 /backup으로 하위까지 모두 복사하는 명령으로 알맞은 것은?",
   "choices": [
    "`scp -P 2222 -r data kim@192.0.2.20:/backup`",
    "`scp -p 2222 -r data kim@192.0.2.20:/backup`",
    "`scp -P 2222 data kim@192.0.2.20:/backup`",
    "`ssh -p 2222 -r data kim@192.0.2.20:/backup`"
   ],
   "answer": 0,
   "explanation": "`scp`의 포트 옵션은 대문자 `-P`이고, 디렉터리는 `-r`을 주어야 복사된다. 소문자 `-p`는 scp에서 시각과 권한을 보존하는 옵션이다. `ssh`는 원격 접속 명령이라 파일을 복사하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c06-q2",
   "conceptId": "lc2-u02-c06",
   "type": "mc",
   "stem": "비밀번호 대신 키로 SSH 로그인을 하려고 한다. 서버에 등록해야 할 것과 등록 위치로 알맞은 것은?",
   "choices": [
    "내 개인 키를 서버 계정의 `~/.ssh/authorized_keys`에 등록한다",
    "내 공개 키를 서버 계정의 `~/.ssh/known_hosts`에 등록한다",
    "내 공개 키를 서버 계정의 `~/.ssh/authorized_keys`에 등록한다",
    "서버의 공개 키를 내 계정의 `~/.ssh/authorized_keys`에 등록한다"
   ],
   "answer": 2,
   "explanation": "서버에는 공개 키만 둔다. 개인 키는 내 컴퓨터에만 있어야 한다. `known_hosts`는 접속하는 쪽이 서버의 호스트 키를 기억해 두는 파일이다. 등록은 `ssh-copy-id` 명령으로 간단히 할 수 있다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c06-q3",
   "conceptId": "lc2-u02-c06",
   "type": "mc",
   "stem": "ftp에서 `mget *.zip`으로 여러 파일을 받는데 파일마다 받을지 물어본다. 이 확인 질문이 나오지 않게 하려고 먼저 실행할 내부 명령은?",
   "choices": [
    "`hash`",
    "`binary`",
    "`passive`",
    "`prompt`"
   ],
   "answer": 3,
   "explanation": "`prompt`는 여러 파일을 전송할 때 파일마다 확인하는 기능을 켜고 끈다. 기본이 켜진 상태이므로 한 번 실행하면 꺼진다. `hash`는 진행 상황을 `#`으로 표시하고, `binary`는 이진 전송 모드, `passive`는 수동 모드를 다룬다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c06-q4",
   "conceptId": "lc2-u02-c06",
   "type": "mc",
   "stem": "`ssh -p 2222 kim@192.0.2.20 df -h`를 실행한 결과로 알맞은 것은?",
   "choices": [
    "내 컴퓨터에서 `df -h`를 실행한 결과를 원격 서버에 저장한다",
    "원격 서버의 `df` 파일을 내 컴퓨터로 복사한다",
    "원격 서버에서 `df -h`를 실행한 결과가 내 화면에 나오고 접속이 끝난다",
    "원격 서버에 로그인된 상태로 셸이 계속 열려 있다"
   ],
   "answer": 2,
   "explanation": "접속 대상 뒤에 명령을 적으면 그 명령만 원격에서 실행하고 결과를 보여 준 뒤 끝난다. 명령을 적지 않아야 로그인 셸이 열린다. 파일 복사는 `scp`나 `sftp`로 한다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c06-q5",
   "conceptId": "lc2-u02-c06",
   "type": "mc",
   "stem": "내려받다가 연결이 끊긴 대용량 파일을 `wget`으로 이어서 받을 때 쓰는 옵션은?",
   "choices": [
    "`-O`",
    "`-c`",
    "`-r`",
    "`-b`"
   ],
   "answer": 1,
   "explanation": "`-c`(continue)는 이미 받은 부분 다음부터 이어서 받는다. `-O`는 저장할 파일 이름을 정하고, `-r`은 링크를 따라 재귀적으로 받으며, `-b`는 백그라운드에서 받는 옵션이다.",
   "difficulty": 1
  },
  {
   "id": "lc2-u02-c06-q6",
   "conceptId": "lc2-u02-c06",
   "type": "short",
   "stem": "ftp나 sftp에 접속한 상태에서, 원격 서버가 아니라 내 컴퓨터 쪽의 작업 디렉터리를 바꾸는 내부 명령을 쓰시오.",
   "answers": [
    [
     "lcd"
    ]
   ],
   "explanation": "`lcd`는 local cd라는 뜻으로 내 컴퓨터의 디렉터리를 바꾼다. 받은 파일이 저장될 곳을 정할 때 쓴다. `cd`는 원격 서버의 디렉터리를 바꾼다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c07-q1",
   "conceptId": "lc2-u02-c07",
   "type": "mc",
   "stem": "`route add default gw 192.0.2.1`과 같은 일을 하는 명령은?",
   "choices": [
    "`ip route add default via 192.0.2.1`",
    "`ip addr add default via 192.0.2.1`",
    "`ip link set default gw 192.0.2.1`",
    "`ip route add default dev 192.0.2.1`"
   ],
   "answer": 0,
   "explanation": "기본 게이트웨이는 라우팅 정보이므로 `ip route`로 다루고, 게이트웨이 주소 앞에 `via`를 쓴다. `ip addr`은 주소, `ip link`는 인터페이스 상태를 다룬다. `dev` 뒤에는 주소가 아니라 인터페이스 이름이 온다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c07-q2",
   "conceptId": "lc2-u02-c07",
   "type": "mc",
   "stem": "다음 ifcfg 파일에 대한 설명으로 옳지 않은 것은?",
   "code": "DEVICE=ens33\nBOOTPROTO=none\nONBOOT=yes\nIPADDR=192.0.2.10\nNETMASK=255.255.255.0\nGATEWAY=192.0.2.1\nDNS1=192.0.2.53",
   "choices": [
    "부팅할 때 이 인터페이스가 켜진다",
    "기본 게이트웨이는 192.0.2.1이다",
    "IP 주소를 DHCP 서버에서 자동으로 받는다",
    "DNS 질의를 192.0.2.53에 보낸다"
   ],
   "answer": 2,
   "explanation": "`BOOTPROTO=none`은 부팅할 때 DHCP 같은 프로토콜을 쓰지 않고 파일에 적힌 고정 주소를 쓴다는 뜻이다. DHCP를 쓰려면 `BOOTPROTO=dhcp`로 적는다. `ONBOOT=yes`는 부팅할 때 켠다는 뜻이다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c07-q3",
   "conceptId": "lc2-u02-c07",
   "type": "mc",
   "stem": "도메인 이름을 IP 주소로 바꿀 때 질의할 DNS 서버의 주소가 적혀 있는 파일은?",
   "choices": [
    "`/etc/resolv.conf`",
    "`/etc/hosts`",
    "`/etc/nsswitch.conf`",
    "`/etc/hostname`"
   ],
   "answer": 0,
   "explanation": "`/etc/resolv.conf`에는 `nameserver 192.0.2.53`처럼 DNS 서버를 적는다. `/etc/hosts`는 이름과 주소의 대응표, `/etc/nsswitch.conf`는 어디부터 찾을지의 순서, `/etc/hostname`은 이 컴퓨터의 이름이 적힌 파일이다.",
   "difficulty": 1
  },
  {
   "id": "lc2-u02-c07-q4",
   "conceptId": "lc2-u02-c07",
   "type": "mc",
   "stem": "Rocky Linux 9에서 `nmcli`로 새 연결을 만들었을 때 그 설정이 기본으로 저장되는 디렉터리는?",
   "choices": [
    "`/etc/sysconfig/network-scripts/`",
    "`/etc/network/interfaces.d/`",
    "`/etc/NetworkManager/conf.d/`",
    "`/etc/NetworkManager/system-connections/`"
   ],
   "answer": 3,
   "explanation": "RHEL 9 계열의 NetworkManager는 새 연결을 키 파일 형식으로 `/etc/NetworkManager/system-connections/`에 저장한다. `/etc/sysconfig/network-scripts/`는 옛 ifcfg 파일의 위치이다. `/etc/NetworkManager/conf.d/`는 연결이 아니라 NetworkManager 자체의 설정을 두는 곳이다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c07-q5",
   "conceptId": "lc2-u02-c07",
   "type": "mc",
   "stem": "`nmcli connection modify lan0 ipv4.addresses 192.0.2.30/24`를 실행했지만 인터페이스의 주소가 바뀌지 않았다. 새 설정을 적용하는 명령으로 알맞은 것은?",
   "choices": [
    "`nmcli device status`",
    "`nmcli connection up lan0`",
    "`nmcli connection show lan0`",
    "`hostnamectl set-hostname lan0`"
   ],
   "answer": 1,
   "explanation": "`modify`는 저장된 연결 설정만 바꾸므로 `nmcli connection up`으로 연결을 다시 활성화해야 적용된다. `device status`와 `connection show`는 상태와 설정을 보여 줄 뿐이고, `hostnamectl`은 호스트 이름을 바꾸는 명령이다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c07-q6",
   "conceptId": "lc2-u02-c07",
   "type": "short",
   "stem": "빈칸 ①, ②, ③에 알맞은 `ip`의 하위 명령을 쓰시오.",
   "code": "ip ( ① ) add 192.0.2.10/24 dev enp0s3    # 주소 설정\nip ( ② ) set enp0s3 up                   # 인터페이스 켜기\nip ( ③ ) add default via 192.0.2.1       # 기본 게이트웨이",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "addr",
     "address",
     "a",
     "ad",
     "add",
     "addres"
    ],
    [
     "link",
     "l",
     "li",
     "lin"
    ],
    [
     "route",
     "r",
     "ro",
     "rou",
     "rout"
    ]
   ],
   "explanation": "`ip addr`은 주소, `ip link`는 인터페이스의 켜짐과 꺼짐, `ip route`는 라우팅을 다룬다. 이렇게 설정한 값은 재부팅하면 사라진다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c08-q1",
   "conceptId": "lc2-u02-c08",
   "type": "mc",
   "stem": "웹 서버를 시작하려는데 80번 포트가 이미 사용 중이라고 나온다. 80번 포트에서 대기 중인 프로세스의 PID와 이름을 찾는 명령으로 가장 알맞은 것은?",
   "choices": [
    "`netstat -nr`",
    "`netstat -nltp`",
    "`netstat -i`",
    "`traceroute -n localhost`"
   ],
   "answer": 1,
   "explanation": "`-l`은 대기 중인 소켓, `-t`는 TCP, `-p`는 프로세스, `-n`은 숫자 표시이다. 다른 사용자의 프로세스까지 보려면 root 권한이 필요하다. `-r`은 라우팅 표, `-i`는 인터페이스 통계이고, `traceroute`는 경로를 확인하는 명령이다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c08-q2",
   "conceptId": "lc2-u02-c08",
   "type": "mc",
   "stem": "netstat에서 다음 설명에 해당하는 TCP 상태는?",
   "code": "상대방이 먼저 연결을 끊었고,\n이쪽 프로그램이 소켓을 닫기를 기다리고 있다.",
   "choices": [
    "TIME_WAIT",
    "SYN_SENT",
    "LISTEN",
    "CLOSE_WAIT"
   ],
   "answer": 3,
   "explanation": "상대의 종료 요청은 받았지만 내 쪽 프로그램이 아직 소켓을 닫지 않은 상태가 CLOSE_WAIT이다. TIME_WAIT는 양쪽이 연결을 닫은 뒤 늦게 도착하는 패킷에 대비해 기다리는 상태이다. SYN_SENT는 연결을 요청한 직후, LISTEN은 요청을 기다리는 상태이다.",
   "difficulty": 3
  },
  {
   "id": "lc2-u02-c08-q3",
   "conceptId": "lc2-u02-c08",
   "type": "mc",
   "stem": "라우팅 표가 다음과 같을 때 목적지 203.0.113.9로 가는 패킷이 처리되는 방식으로 알맞은 것은?",
   "code": "Destination     Gateway         Genmask         Flags Metric Ref    Use Iface\n0.0.0.0         192.0.2.1       0.0.0.0         UG    0      0        0 lan1\n192.0.2.0       0.0.0.0         255.255.255.0   U     0      0        0 lan1\n198.51.100.0    0.0.0.0         255.255.255.0   U     0      0        0 lan2\n203.0.113.0     198.51.100.1    255.255.255.0   UG    0      0        0 lan2",
   "choices": [
    "lan2를 통해 게이트웨이 198.51.100.1로 보낸다",
    "lan1을 통해 게이트웨이 192.0.2.1로 보낸다",
    "lan2를 통해 게이트웨이를 거치지 않고 직접 보낸다",
    "맞는 경로가 없어 버린다"
   ],
   "answer": 0,
   "explanation": "203.0.113.9는 203.0.113.0/255.255.255.0 줄에 맞으므로 그 줄의 게이트웨이와 인터페이스를 쓴다. 기본 경로(0.0.0.0)도 맞지만 넷마스크가 더 긴 줄이 우선한다. 플래그에 G가 있으므로 직접 보내지 않고 게이트웨이를 거친다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c08-q4",
   "conceptId": "lc2-u02-c08",
   "type": "mc",
   "stem": "`ping -c 5 -i 2 192.0.2.1`에 대한 설명으로 알맞은 것은?",
   "choices": [
    "5초 간격으로 2번 보낸 뒤 멈춘다",
    "2바이트 패킷을 5번 보낸 뒤 멈춘다",
    "2초 간격으로 5번 보낸 뒤 멈춘다",
    "2번 인터페이스로 5초 동안 보낸다"
   ],
   "answer": 2,
   "explanation": "`-c`(count)는 보내는 횟수, `-i`(interval)는 초 단위 간격이다. 데이터 크기는 `-s`로 정한다. `-c`를 생략하면 리눅스의 ping은 직접 멈출 때까지 계속 보낸다.",
   "difficulty": 1
  },
  {
   "id": "lc2-u02-c08-q5",
   "conceptId": "lc2-u02-c08",
   "type": "mc",
   "stem": "웹 브라우저에서 IP 주소로는 사이트가 열리는데 도메인 이름으로는 열리지 않는다. 원인을 확인할 때 가장 먼저 쓸 명령으로 알맞은 것은?",
   "choices": [
    "`arp`",
    "`ethtool`",
    "`route`",
    "`dig`"
   ],
   "answer": 3,
   "explanation": "IP로 통신이 되므로 케이블, 주소, 경로에는 문제가 없고 이름 해석이 의심된다. `dig`나 `nslookup`으로 DNS 응답을 확인한다. `arp`는 IP와 MAC 주소의 대응, `ethtool`은 랜 카드 상태, `route`는 라우팅 표를 볼 때 쓴다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u02-c08-q6",
   "conceptId": "lc2-u02-c08",
   "type": "short",
   "stem": "랜 카드의 속도(Speed), 이중 통신 방식(Duplex), 케이블 연결 여부(Link detected)를 보여 주는 명령의 이름을 쓰시오. `mii-tool`을 대신하는 명령이다.",
   "answers": [
    [
     "ethtool"
    ]
   ],
   "explanation": "`ethtool eth0`처럼 인터페이스 이름을 주면 속도와 이중 통신 방식, 연결 여부가 나온다. `mii-tool`은 더 오래된 명령으로, 맨 페이지에서도 `ethtool`을 쓰라고 안내한다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u03-c01-q1",
   "conceptId": "lc2-u03-c01",
   "type": "mc",
   "stem": "기상 예측처럼 계산량이 매우 많은 작업을 나누어 여러 노드가 동시에 처리하도록 구성한 클러스터는?",
   "choices": [
    "고가용성(HA) 클러스터",
    "부하분산(LVS) 클러스터",
    "고계산용(HPC) 클러스터",
    "Active-Standby 클러스터"
   ],
   "answer": 2,
   "explanation": "계산 속도를 높이려고 작업을 나누어 병렬로 처리하는 것은 고계산용 클러스터이며, 베오울프가 대표적이다. 부하분산은 사용자의 접속 요청을 나누는 것이고, 고가용성과 그 구성 방식인 Active-Standby는 중단 없는 서비스가 목적이다.",
   "difficulty": 1
  },
  {
   "id": "lc2-u03-c01-q2",
   "conceptId": "lc2-u03-c01",
   "type": "mc",
   "stem": "LVS의 직접 라우팅(Direct Routing) 방식에 대한 설명으로 알맞은 것은?",
   "choices": [
    "요청과 응답이 모두 부하 분산기를 거친다",
    "실제 서버가 부하 분산기를 거치지 않고 클라이언트에 바로 응답한다",
    "패킷을 다른 IP 패킷으로 감싸 먼 네트워크의 실제 서버로 보낸다",
    "부하 분산기가 목적지 IP 주소를 실제 서버의 사설 주소로 바꾸어 보낸다"
   ],
   "answer": 1,
   "explanation": "직접 라우팅은 부하 분산기가 MAC 주소만 바꾸어 같은 물리 네트워크의 실제 서버로 보내고, 응답은 실제 서버가 바로 보낸다. 요청과 응답이 모두 부하 분산기를 거치고 IP 주소를 바꾸는 것은 NAT 방식이다. 패킷을 감싸서 보내는 것은 IP 터널링 방식이다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u03-c01-q3",
   "conceptId": "lc2-u03-c01",
   "type": "mc",
   "stem": "LVS에서 wrr 스케줄링을 쓰고 실제 서버의 가중치가 다음과 같다. 새 연결 600개가 들어올 때 서버 B가 맡는 연결 수는?",
   "code": "서버 A : 가중치 3\n서버 B : 가중치 2\n서버 C : 가중치 1",
   "choices": [
    "200개",
    "100개",
    "300개",
    "400개"
   ],
   "answer": 0,
   "explanation": "가중치의 합은 3 + 2 + 1 = 6이다. 서버 B의 몫은 600 × 2/6 = 200개이다. 서버 A는 300개, 서버 C는 100개를 맡는다. 가중치를 무시하고 똑같이 나누는 rr이라면 세 서버 모두 200개씩 맡는다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u03-c01-q4",
   "conceptId": "lc2-u03-c01",
   "type": "mc",
   "stem": "평소에는 한 대만 서비스하고 나머지 한 대는 대기하다가, 고장이 나면 대기하던 서버가 서비스를 이어받는 구성은?",
   "choices": [
    "Active-Active",
    "Round Robin",
    "Active-Standby",
    "Direct Routing"
   ],
   "answer": 2,
   "explanation": "대기 서버를 따로 두는 고가용성 구성은 Active-Standby이다. Active-Active는 모든 서버가 평소에도 서비스하다가 한 대가 고장 나면 남은 서버가 나누어 맡는다. Round Robin은 스케줄링 방법, Direct Routing은 LVS의 전달 방식이다.",
   "difficulty": 1
  },
  {
   "id": "lc2-u03-c01-q5",
   "conceptId": "lc2-u03-c01",
   "type": "mc",
   "stem": "LVS의 스케줄링 방법 중, 서버의 가중치와 현재 연결 수를 함께 고려해 새 연결을 보낼 서버를 정하며 `ipvsadm`의 기본값인 것은?",
   "choices": [
    "wlc",
    "rr",
    "wrr",
    "sh"
   ],
   "answer": 0,
   "explanation": "wlc(Weighted Least-Connection)는 가중치에 비해 연결이 적은 서버를 고른다. rr은 차례대로, wrr은 가중치에 비례해 차례대로 나누며 현재 연결 수를 보지 않는다. sh는 출발지 IP 주소로 서버를 정한다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u03-c01-q6",
   "conceptId": "lc2-u03-c01",
   "type": "short",
   "stem": "고가용성 클러스터에서 노드들이 서로 살아 있음을 확인하려고 주기적으로 주고받는 신호를 무엇이라 하는지 쓰시오.",
   "answers": [
    [
     "하트비트",
     "heartbeat",
     "하트 비트",
     "heart beat",
     "하트비트신호"
    ]
   ],
   "explanation": "하트비트(heartbeat)는 심장 박동처럼 주기적으로 보내는 신호이다. 이 신호가 끊기면 상대 노드가 고장 난 것으로 보고 서비스를 넘기는 페일오버를 시작한다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u03-c02-q1",
   "conceptId": "lc2-u03-c02",
   "type": "mc",
   "stem": "컨테이너와 가상 머신을 비교한 설명으로 옳지 않은 것은?",
   "choices": [
    "컨테이너는 호스트 운영체제의 커널을 함께 쓴다",
    "가상 머신은 게스트 운영체제를 각각 설치해야 한다",
    "컨테이너가 가상 머신보다 크기가 작고 빨리 시작한다",
    "컨테이너는 저마다 별도의 커널을 부팅하므로 격리 수준이 더 높다"
   ],
   "answer": 3,
   "explanation": "컨테이너는 별도의 커널 없이 호스트의 커널을 공유한다. 그래서 가볍고 빠르지만 격리 수준은 가상 머신보다 낮은 편이다. 저마다 운영체제를 부팅하는 쪽은 가상 머신이다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u03-c02-q2",
   "conceptId": "lc2-u03-c02",
   "type": "mc",
   "stem": "일반 운영체제 위에 프로그램처럼 설치해 실행하는 호스트형(Type 2) 하이퍼바이저에 해당하는 것은?",
   "choices": [
    "Xen",
    "VirtualBox",
    "VMware ESXi",
    "Hyper-V"
   ],
   "answer": 1,
   "explanation": "VirtualBox는 윈도나 리눅스 같은 운영체제 위에서 실행되는 호스트형이다. Xen, VMware ESXi, Hyper-V는 하드웨어 위에서 직접 실행되는 Type 1(베어메탈)이다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u03-c02-q3",
   "conceptId": "lc2-u03-c02",
   "type": "mc",
   "stem": "다음 설명에 해당하는 가상화 방식은?",
   "code": "- 게스트 운영체제의 커널을 하이퍼바이저에 맞게 수정한다\n- 게스트가 하이퍼콜(hypercall)로 하이퍼바이저에 직접 요청한다",
   "choices": [
    "전가상화(full virtualization)",
    "반가상화(para-virtualization)",
    "컨테이너 가상화",
    "에뮬레이션"
   ],
   "answer": 1,
   "explanation": "게스트 커널을 고쳐 하이퍼콜을 쓰는 방식은 반가상화이며, Xen이 이 방식으로 널리 알려졌다. 전가상화는 게스트를 고치지 않고 CPU의 가상화 지원 등을 이용한다. 컨테이너는 게스트 커널이 따로 없고, 에뮬레이션은 하드웨어를 소프트웨어로 흉내 낸다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u03-c02-q4",
   "conceptId": "lc2-u03-c02",
   "type": "mc",
   "stem": "개발자가 운영체제나 서버 관리는 맡기고, 제공받은 실행 환경에 자기가 만든 응용 프로그램만 올려 운영하려 한다. 알맞은 클라우드 서비스 모델은?",
   "choices": [
    "IaaS",
    "SaaS",
    "온프레미스(on-premises)",
    "PaaS"
   ],
   "answer": 3,
   "explanation": "개발과 실행 환경을 제공하는 모델은 PaaS이다. IaaS는 가상 서버 같은 인프라만 제공하므로 운영체제 관리를 사용자가 해야 한다. SaaS는 이미 완성된 소프트웨어를 쓰는 것이고, 온프레미스는 자체 서버를 직접 운영하는 방식이다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u03-c02-q5",
   "conceptId": "lc2-u03-c02",
   "type": "mc",
   "stem": "이름과 설명의 연결로 옳지 않은 것은?",
   "choices": [
    "Ansible - 관리 대상 서버마다 전용 에이전트를 설치해야 동작하는 자동화 도구",
    "OpenStack - IaaS 클라우드를 구축하는 오픈 소스 플랫폼",
    "Hadoop - 큰 데이터를 여러 서버에 나누어 저장하고 처리하는 프레임워크",
    "libvirt - KVM, Xen 등 여러 가상화 기술을 같은 방법으로 관리하는 API와 도구"
   ],
   "answer": 0,
   "explanation": "Ansible은 에이전트 없이 SSH로 접속해 플레이북을 실행하는 것이 특징이다. 에이전트를 설치해 쓰는 대표적인 도구는 Puppet과 Chef이다. 나머지 연결은 모두 알맞다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u03-c02-q6",
   "conceptId": "lc2-u03-c02",
   "type": "short",
   "stem": "구글이 2014년에 공개한 도구로, 여러 서버에 걸친 컨테이너의 배치, 확장, 복구를 자동화한다. K8s라고도 줄여 쓰는 이 도구의 이름을 쓰시오.",
   "answers": [
    [
     "Kubernetes",
     "쿠버네티스",
     "쿠버네테스",
     "K8s"
    ]
   ],
   "explanation": "Kubernetes는 컨테이너 오케스트레이션 도구이다. Docker나 Podman이 주로 한 서버에서 컨테이너를 만들고 실행하는 도구라면, Kubernetes는 여러 서버의 많은 컨테이너를 한꺼번에 관리한다.",
   "difficulty": 1
  },
  {
   "id": "lc2-u03-c03-q1",
   "conceptId": "lc2-u03-c03",
   "type": "mc",
   "stem": "다음 중 리눅스 커널을 기반으로 하지 않는 운영체제는?",
   "choices": [
    "webOS",
    "타이젠(Tizen)",
    "QNX",
    "안드로이드(Android)"
   ],
   "answer": 2,
   "explanation": "QNX는 블랙베리의 상용 실시간 운영체제로, 독자적인 마이크로커널을 쓴다. 자동차에 많이 쓰여 차량용 리눅스와 혼동하기 쉽다. webOS, 타이젠, 안드로이드는 모두 리눅스 커널을 쓴다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u03-c03-q2",
   "conceptId": "lc2-u03-c03",
   "type": "mc",
   "stem": "다음 설명에 해당하는 운영체제는?",
   "code": "- 팜(Palm)이 스마트폰용으로 처음 만들었다\n- HP가 인수했다가 LG전자에 넘겼다\n- 지금은 주로 스마트 TV에 쓴다",
   "choices": [
    "타이젠(Tizen)",
    "우분투 터치(Ubuntu Touch)",
    "QNX",
    "webOS"
   ],
   "answer": 3,
   "explanation": "팜에서 시작해 HP를 거쳐 LG전자로 넘어간 것은 webOS이다. 타이젠은 삼성전자가 주도하며 삼성 스마트 TV에 쓴다. 우분투 터치는 캐노니컬이 만들었고, QNX는 블랙베리의 실시간 운영체제이다.",
   "difficulty": 1
  },
  {
   "id": "lc2-u03-c03-q3",
   "conceptId": "lc2-u03-c03",
   "type": "mc",
   "stem": "안드로이드의 구조에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "가장 아래층에 리눅스 커널이 있다",
    "HAL은 하드웨어 기능을 쓰는 표준 인터페이스를 제공한다",
    "안드로이드 5.0부터 실행 환경이 ART에서 달빅(Dalvik)으로 바뀌었다",
    "앱은 DEX 형식의 바이트코드로 배포된다"
   ],
   "answer": 2,
   "explanation": "순서가 반대다. 5.0보다 앞선 버전에서 쓰던 달빅을 ART가 대신했다. 리눅스 커널이 메모리와 드라이버를 맡고, 그 위의 HAL이 카메라나 블루투스 같은 하드웨어를 표준 방식으로 연결한다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u03-c03-q4",
   "conceptId": "lc2-u03-c03",
   "type": "mc",
   "stem": "리눅스 재단이 운영하는 자동차용 공개 리눅스 플랫폼 프로젝트는?",
   "choices": [
    "QNX",
    "AGL",
    "GENIVI",
    "UBports"
   ],
   "answer": 1,
   "explanation": "AGL(Automotive Grade Linux)은 리눅스 재단의 프로젝트이다. GENIVI는 자동차 회사와 부품 회사들이 만든 별도의 단체로 지금은 COVESA로 이름이 바뀌었다. QNX는 블랙베리의 상용 운영체제이고, UBports는 우분투 터치를 이어받은 커뮤니티이다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u03-c03-q5",
   "conceptId": "lc2-u03-c03",
   "type": "mc",
   "stem": "라즈베리 파이(Pico 계열 제외)와 아두이노를 비교한 설명으로 알맞은 것은?",
   "choices": [
    "라즈베리 파이는 리눅스를 설치해 작은 컴퓨터처럼 쓸 수 있다",
    "아두이노는 데비안 기반 운영체제를 설치해야 동작한다",
    "라즈베리 파이는 운영체제를 설치할 수 없는 마이크로컨트롤러 보드이다",
    "두 보드 모두 안드로이드를 기본 운영체제로 쓴다"
   ],
   "answer": 0,
   "explanation": "라즈베리 파이는 싱글 보드 컴퓨터로, 데비안 기반의 Raspberry Pi OS 같은 리눅스를 설치해 쓴다. 아두이노는 마이크로컨트롤러 보드라 보통 운영체제 없이 프로그램을 바로 실행하며 센서나 모터를 다루는 데 알맞다.",
   "difficulty": 2
  },
  {
   "id": "lc2-u03-c03-q6",
   "conceptId": "lc2-u03-c03",
   "type": "short",
   "stem": "사물인터넷에서 많이 쓰는 가벼운 메시지 프로토콜로, 중개 서버(브로커)를 두고 발행·구독 방식으로 동작하며 기본 포트가 1883번이다. 이 프로토콜의 이름을 영문 약어로 쓰시오.",
   "answers": [
    [
     "MQTT"
    ]
   ],
   "explanation": "MQTT는 발행자가 브로커에 메시지를 보내면 그 주제를 구독한 기기에 전달하는 방식이다. CoAP도 작은 기기를 위한 프로토콜이지만 UDP를 쓰고 기본 포트가 5683번이다.",
   "difficulty": 2
  }
 ]
}
);
