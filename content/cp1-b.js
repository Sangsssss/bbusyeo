window.BB_CONTENT.push(
{
 "file": "cp1-b",
 "concepts": [
  {
   "id": "cp1-u04-c04",
   "summary": "제1과제의 마지막 단계다. 만든 LAN 케이블 2개를 UTP 커플러로 이어 LAN 테스터로 결선 상태를 확인하고, 감독관 확인을 받은 뒤 비번호를 적은 견출지를 케이블 중앙에 붙여 제출한다.",
   "body": "## 샘플문제 요구사항\nKCA 정보통신기능사 실기 샘플문제 제1과제(30분)의 마지막 세 항목이다.\n- 마. 2개의 LAN 케이블을 제작한 후 UTP COUPLER와 LAN TESTER를 이용하여 [도면 1]처럼 연결 접속하여 동작 상태를 측정한다.\n- 바. RJ-45 플러그와 심선의 접속 결과를 감독관에게 확인받는다.\n- 사. 견출지에 수험자의 비번호를 기록한 후 UTP 케이블의 중앙에 부착하여 제출한다.\n\n## 연결 구성 ([도면 1])\n```\nLAN 테스터 본체 ─ 케이블1 ─ UTP 커플러 ─ 케이블2 ─ LAN 테스터 원격기\n```\n- 도면의 케이블 길이는 500[mm]이고, 각 케이블 양 끝에 RJ-45 플러그가 있다.\n- UTP 커플러(UTP Coupler)는 RJ-45 플러그 두 개를 마주 꽂아 잇는 중계 부품이다.\n- LAN 테스터는 본체(Master)와 원격기(Remote)로 나뉜다. 두 케이블이 커플러로 한 줄이 되므로 테스터는 케이블 2개를 합친 결선을 한 번에 본다. 어느 한 케이블만 불량이어도 결과가 불량으로 나온다.\n\n## 점검 순서\n1. 테스터 전원을 끈 상태에서, 커플러로 이은 케이블의 한쪽 끝을 본체 포트에, 반대쪽 끝을 원격기 포트에 꽂는다.\n2. 본체 스위치를 켠다. 제품에 따라 ON 위치와 S(SLOW, 느린 테스트) 위치가 있다.\n3. 본체와 원격기에서 핀 번호에 해당하는 LED가 차례로 켜지는지 비교한다.\n4. 정상이면 감독관에게 결과를 보여 확인받는다.\n5. 견출지에 비번호를 적어 케이블 중앙에 붙이고 제출한다.\n\n## LED로 판정하기\n| 원격기 LED 모습 | 판정 |\n|---|---|\n| 본체와 같은 순서로 1~8이 하나씩 켜짐 | 정상 다이렉트(스트레이트) 결선 |\n| 어떤 번호가 본체·원격기 모두 켜지지 않음 | 그 핀의 연결이 끊긴 불량(개방, open) 또는 접촉 불량 |\n| 1~8이 켜지지만 순서가 본체와 다름 | 결선 순서 오류 |\n| G LED가 켜지지 않음 | G는 차폐선 표시용이므로 UTP(비차폐) 케이블이면 정상 |\n\n```fig 결선 상태에 따른 본체와 원격기의 LED: 정상, 끊김(3번 핀 예), 순서 오류(3·6번이 바뀐 예)\n<svg viewBox=\"0 0 400 270\">\n  <text class=\"t-b t-ok\" x=\"66\" y=\"12\">정상</text>\n  <text class=\"t-sm\" x=\"28\" y=\"36\">본체</text>\n  <text class=\"t-sm\" x=\"104\" y=\"36\">원격기</text>\n  <line x1=\"34\" y1=\"62\" x2=\"98\" y2=\"62\"/>\n  <text class=\"t-sm t-mono\" x=\"18\" y=\"62\">1</text>\n  <text class=\"t-sm t-mono\" x=\"114\" y=\"62\">1</text>\n  <line x1=\"34\" y1=\"82\" x2=\"98\" y2=\"82\"/>\n  <text class=\"t-sm t-mono\" x=\"18\" y=\"82\">2</text>\n  <text class=\"t-sm t-mono\" x=\"114\" y=\"82\">2</text>\n  <line x1=\"34\" y1=\"102\" x2=\"98\" y2=\"102\"/>\n  <text class=\"t-sm t-mono\" x=\"18\" y=\"102\">3</text>\n  <text class=\"t-sm t-mono\" x=\"114\" y=\"102\">3</text>\n  <line x1=\"34\" y1=\"122\" x2=\"98\" y2=\"122\"/>\n  <text class=\"t-sm t-mono\" x=\"18\" y=\"122\">4</text>\n  <text class=\"t-sm t-mono\" x=\"114\" y=\"122\">4</text>\n  <line x1=\"34\" y1=\"142\" x2=\"98\" y2=\"142\"/>\n  <text class=\"t-sm t-mono\" x=\"18\" y=\"142\">5</text>\n  <text class=\"t-sm t-mono\" x=\"114\" y=\"142\">5</text>\n  <line x1=\"34\" y1=\"162\" x2=\"98\" y2=\"162\"/>\n  <text class=\"t-sm t-mono\" x=\"18\" y=\"162\">6</text>\n  <text class=\"t-sm t-mono\" x=\"114\" y=\"162\">6</text>\n  <line x1=\"34\" y1=\"182\" x2=\"98\" y2=\"182\"/>\n  <text class=\"t-sm t-mono\" x=\"18\" y=\"182\">7</text>\n  <text class=\"t-sm t-mono\" x=\"114\" y=\"182\">7</text>\n  <line x1=\"34\" y1=\"202\" x2=\"98\" y2=\"202\"/>\n  <text class=\"t-sm t-mono\" x=\"18\" y=\"202\">8</text>\n  <text class=\"t-sm t-mono\" x=\"114\" y=\"202\">8</text>\n  <circle class=\"f-paper s-none\" cx=\"34\" cy=\"62\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"34\" cy=\"62\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"98\" cy=\"62\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"98\" cy=\"62\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"34\" cy=\"82\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"34\" cy=\"82\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"98\" cy=\"82\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"98\" cy=\"82\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"34\" cy=\"102\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"34\" cy=\"102\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"98\" cy=\"102\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"98\" cy=\"102\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"34\" cy=\"122\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"34\" cy=\"122\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"98\" cy=\"122\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"98\" cy=\"122\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"34\" cy=\"142\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"34\" cy=\"142\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"98\" cy=\"142\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"98\" cy=\"142\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"34\" cy=\"162\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"34\" cy=\"162\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"98\" cy=\"162\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"98\" cy=\"162\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"34\" cy=\"182\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"34\" cy=\"182\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"98\" cy=\"182\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"98\" cy=\"182\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"34\" cy=\"202\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"34\" cy=\"202\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"98\" cy=\"202\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"98\" cy=\"202\" r=\"6\"/>\n  <text class=\"t-b t-red\" x=\"200\" y=\"12\">3번 개방</text>\n  <text class=\"t-sm\" x=\"162\" y=\"36\">본체</text>\n  <text class=\"t-sm\" x=\"238\" y=\"36\">원격기</text>\n  <line x1=\"168\" y1=\"62\" x2=\"232\" y2=\"62\"/>\n  <text class=\"t-sm t-mono\" x=\"152\" y=\"62\">1</text>\n  <text class=\"t-sm t-mono\" x=\"248\" y=\"62\">1</text>\n  <line x1=\"168\" y1=\"82\" x2=\"232\" y2=\"82\"/>\n  <text class=\"t-sm t-mono\" x=\"152\" y=\"82\">2</text>\n  <text class=\"t-sm t-mono\" x=\"248\" y=\"82\">2</text>\n  <line class=\"s-red w2\" x1=\"168\" y1=\"102\" x2=\"190\" y2=\"102\"/>\n  <line class=\"s-red w2\" x1=\"210\" y1=\"102\" x2=\"232\" y2=\"102\"/>\n  <text class=\"t-red t-b\" x=\"200\" y=\"102\">×</text>\n  <text class=\"t-sm t-mono\" x=\"152\" y=\"102\">3</text>\n  <text class=\"t-sm t-mono\" x=\"248\" y=\"102\">3</text>\n  <line x1=\"168\" y1=\"122\" x2=\"232\" y2=\"122\"/>\n  <text class=\"t-sm t-mono\" x=\"152\" y=\"122\">4</text>\n  <text class=\"t-sm t-mono\" x=\"248\" y=\"122\">4</text>\n  <line x1=\"168\" y1=\"142\" x2=\"232\" y2=\"142\"/>\n  <text class=\"t-sm t-mono\" x=\"152\" y=\"142\">5</text>\n  <text class=\"t-sm t-mono\" x=\"248\" y=\"142\">5</text>\n  <line x1=\"168\" y1=\"162\" x2=\"232\" y2=\"162\"/>\n  <text class=\"t-sm t-mono\" x=\"152\" y=\"162\">6</text>\n  <text class=\"t-sm t-mono\" x=\"248\" y=\"162\">6</text>\n  <line x1=\"168\" y1=\"182\" x2=\"232\" y2=\"182\"/>\n  <text class=\"t-sm t-mono\" x=\"152\" y=\"182\">7</text>\n  <text class=\"t-sm t-mono\" x=\"248\" y=\"182\">7</text>\n  <line x1=\"168\" y1=\"202\" x2=\"232\" y2=\"202\"/>\n  <text class=\"t-sm t-mono\" x=\"152\" y=\"202\">8</text>\n  <text class=\"t-sm t-mono\" x=\"248\" y=\"202\">8</text>\n  <circle class=\"f-paper s-none\" cx=\"168\" cy=\"62\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"168\" cy=\"62\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"232\" cy=\"62\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"232\" cy=\"62\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"168\" cy=\"82\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"168\" cy=\"82\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"232\" cy=\"82\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"232\" cy=\"82\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"168\" cy=\"102\" r=\"6\"/>\n  <circle class=\"f-paper dot\" cx=\"168\" cy=\"102\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"232\" cy=\"102\" r=\"6\"/>\n  <circle class=\"f-paper dot\" cx=\"232\" cy=\"102\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"168\" cy=\"122\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"168\" cy=\"122\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"232\" cy=\"122\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"232\" cy=\"122\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"168\" cy=\"142\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"168\" cy=\"142\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"232\" cy=\"142\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"232\" cy=\"142\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"168\" cy=\"162\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"168\" cy=\"162\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"232\" cy=\"162\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"232\" cy=\"162\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"168\" cy=\"182\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"168\" cy=\"182\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"232\" cy=\"182\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"232\" cy=\"182\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"168\" cy=\"202\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"168\" cy=\"202\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"232\" cy=\"202\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"232\" cy=\"202\" r=\"6\"/>\n  <text class=\"t-b t-red\" x=\"334\" y=\"12\">3·6번 바뀜</text>\n  <text class=\"t-sm\" x=\"296\" y=\"36\">본체</text>\n  <text class=\"t-sm\" x=\"372\" y=\"36\">원격기</text>\n  <line x1=\"302\" y1=\"62\" x2=\"366\" y2=\"62\"/>\n  <text class=\"t-sm t-mono\" x=\"286\" y=\"62\">1</text>\n  <text class=\"t-sm t-mono\" x=\"382\" y=\"62\">1</text>\n  <line x1=\"302\" y1=\"82\" x2=\"366\" y2=\"82\"/>\n  <text class=\"t-sm t-mono\" x=\"286\" y=\"82\">2</text>\n  <text class=\"t-sm t-mono\" x=\"382\" y=\"82\">2</text>\n  <line class=\"s-red w2\" x1=\"302\" y1=\"102\" x2=\"366\" y2=\"162\"/>\n  <text class=\"t-sm t-mono\" x=\"286\" y=\"102\">3</text>\n  <text class=\"t-sm t-mono\" x=\"382\" y=\"102\">3</text>\n  <line x1=\"302\" y1=\"122\" x2=\"366\" y2=\"122\"/>\n  <text class=\"t-sm t-mono\" x=\"286\" y=\"122\">4</text>\n  <text class=\"t-sm t-mono\" x=\"382\" y=\"122\">4</text>\n  <line x1=\"302\" y1=\"142\" x2=\"366\" y2=\"142\"/>\n  <text class=\"t-sm t-mono\" x=\"286\" y=\"142\">5</text>\n  <text class=\"t-sm t-mono\" x=\"382\" y=\"142\">5</text>\n  <line class=\"s-red w2\" x1=\"302\" y1=\"162\" x2=\"366\" y2=\"102\"/>\n  <text class=\"t-sm t-mono\" x=\"286\" y=\"162\">6</text>\n  <text class=\"t-sm t-mono\" x=\"382\" y=\"162\">6</text>\n  <line x1=\"302\" y1=\"182\" x2=\"366\" y2=\"182\"/>\n  <text class=\"t-sm t-mono\" x=\"286\" y=\"182\">7</text>\n  <text class=\"t-sm t-mono\" x=\"382\" y=\"182\">7</text>\n  <line x1=\"302\" y1=\"202\" x2=\"366\" y2=\"202\"/>\n  <text class=\"t-sm t-mono\" x=\"286\" y=\"202\">8</text>\n  <text class=\"t-sm t-mono\" x=\"382\" y=\"202\">8</text>\n  <circle class=\"f-paper s-none\" cx=\"302\" cy=\"62\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"302\" cy=\"62\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"366\" cy=\"62\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"366\" cy=\"62\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"302\" cy=\"82\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"302\" cy=\"82\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"366\" cy=\"82\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"366\" cy=\"82\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"302\" cy=\"102\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"302\" cy=\"102\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"366\" cy=\"102\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"366\" cy=\"102\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"302\" cy=\"122\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"302\" cy=\"122\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"366\" cy=\"122\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"366\" cy=\"122\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"302\" cy=\"142\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"302\" cy=\"142\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"366\" cy=\"142\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"366\" cy=\"142\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"302\" cy=\"162\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"302\" cy=\"162\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"366\" cy=\"162\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"366\" cy=\"162\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"302\" cy=\"182\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"302\" cy=\"182\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"366\" cy=\"182\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"366\" cy=\"182\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"302\" cy=\"202\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"302\" cy=\"202\" r=\"6\"/>\n  <circle class=\"f-paper s-none\" cx=\"366\" cy=\"202\" r=\"6\"/>\n  <circle class=\"f-hl\" cx=\"366\" cy=\"202\" r=\"6\"/>\n  <line class=\"s-rule\" x1=\"134\" y1=\"6\" x2=\"134\" y2=\"232\"/>\n  <line class=\"s-rule\" x1=\"268\" y1=\"6\" x2=\"268\" y2=\"232\"/>\n  <text class=\"t-sm\" x=\"66\" y=\"220\">1~8이</text>\n  <text class=\"t-sm\" x=\"66\" y=\"236\">같은 순서로 켜짐</text>\n  <text class=\"t-sm\" x=\"200\" y=\"220\">양쪽 모두</text>\n  <text class=\"t-sm\" x=\"200\" y=\"236\">3번이 꺼져 있음</text>\n  <text class=\"t-sm\" x=\"334\" y=\"220\">본체 3번일 때</text>\n  <text class=\"t-sm\" x=\"334\" y=\"236\">원격기 6번 켜짐</text>\n  <circle class=\"f-hl\" cx=\"86\" cy=\"258\" r=\"6\"/>\n  <text class=\"t-l t-sm\" x=\"98\" y=\"258\">차례가 되면 켜짐</text>\n  <circle class=\"f-paper dot\" cx=\"226\" cy=\"258\" r=\"6\"/>\n  <text class=\"t-l t-sm\" x=\"238\" y=\"258\">켜지지 않음</text>\n</svg>\n```\n\n## 테스터가 잡지 못하는 오류: 스플릿 페어\n간단한 LAN 테스터는 핀끼리 전기가 통하는지(도통)만 본다. 그래서 양쪽 플러그를 똑같이 틀린 색 순서로 만들면 핀 1~8이 1:1로 이어져 LED가 정상 순서로 켜진다. 이런 케이블은 꼬임 쌍(pair)이 갈라진 스플릿 페어(split pair)가 될 수 있다. Fluke Networks의 설명대로 끝에서 끝까지 도통은 맞지만 서로 다른 쌍의 선으로 이어진 상태이며, 누화가 커져 네트워크 동작을 방해한다.\n\n568B 순서(핀 1→8)는 주황흰, 주황, 초록흰, 파랑, 파랑흰, 초록, 갈색흰, 갈색이고, 쌍은 핀 1·2, 3·6, 4·5, 7·8이다. 테스터 결과와 별도로 플러그 정면에서 이 순서를 눈으로 확인한다.\n\n## 틀리기 쉬운 점\n- 테스터 정상 표시만 보고 568B 색 순서 확인을 빠뜨린다.\n- UTP 케이블에서 G LED가 꺼진 것을 불량으로 오해한다.\n- 견출지를 플러그 가까이에 붙인다. 샘플문제는 케이블 중앙이다.\n- 샘플문제 채점표에는 항목 1~5와 감독위원 확인 칸만 있고, 항목별 내용과 배점은 공개되지 않았다.\n\n> 커플러로 연결 → 테스터에서 1~8 순서 확인 → 색 순서 눈으로 확인 → 감독관 확인 → 비번호 견출지를 케이블 중앙에 부착 → 제출",
   "keyPoints": [
    "샘플문제 제1과제는 LAN 케이블 2개를 UTP 커플러로 이어 LAN 테스터 본체와 원격기에 연결하고 동작 상태를 측정한다.",
    "568B 다이렉트(스트레이트) 케이블이면 원격기 LED가 본체와 같은 순서로 1~8이 켜진다.",
    "본체·원격기 모두 켜지지 않는 LED는 그 핀의 개방(단선)이나 접촉 불량, 순서가 다르게 켜지면 결선 순서 오류다. UTP에서 G LED가 꺼진 것은 정상이다.",
    "양쪽을 똑같이 틀리게 만든 케이블은 테스터에서 정상으로 보이지만 스플릿 페어이므로 568B 색 순서를 눈으로 확인한다.",
    "감독관 확인을 받은 뒤 비번호를 적은 견출지를 UTP 케이블 중앙에 붙여 제출한다."
   ],
   "sources": [
    {
     "title": "KCA 정보통신기능사 실기 샘플문제 (자료실 > 공개문제, 정보통신기능사 실기 샘플문제.pdf)",
     "url": "https://www.cq.or.kr/ac_flecm02_001.do?atchFileId=0d7f32cee8374d8e9a4bec1e1e023449&fileSn=1"
    },
    {
     "title": "Cable Matters RJ45/RJ12/RJ11 Cable Tester 사용 설명서 (MASTER/REMOTE, LED 순서, G LED)",
     "url": "https://www.cablematters.com/images/Product/files/Manual/180108%20Cable%20Tester%20Manual.pdf"
    },
    {
     "title": "Fluke Networks: Twisted Pair Test Results - MicroScanner2 (split pair 설명)",
     "url": "https://www.flukenetworks.com/knowledge-base/microscanner2/twisted-pair-test-results-microscanner2"
    }
   ]
  },
  {
   "id": "cp1-u05-c01",
   "summary": "제2과제(40분)는 OTDR – 드럼(A) – 융착접속기 – 드럼(B) 배치로 시작한다. 감독위원이 지정한 파장(1,310nm 또는 1,550nm)으로 측정하고, 모든 값은 소수점 셋째 자리까지, 거리는 km 단위로 기록한다.",
   "body": "## 제2과제 한눈에 보기 (샘플문제, 40분)\n| 항목 | 작업 | 기록 칸 |\n|---|---|---|\n| 가 | OTDR, 광섬유 드럼(A), 광섬유 융착접속기, 광섬유 드럼(B) 배치 | 없음 |\n| 나 | 드럼(A), (B)를 각각 OTDR에 연결해 길이·[km]당 손실·손실 측정 | [표 1] ①~⑥ |\n| 다 | 드럼(A) 끝과 드럼(B) 시작을 융착, 열수축 튜브로 보강, OTDR로 접속손실 측정 | [표 2] ⑦ |\n| 라 | 융착된 드럼(A)+(B) 구간의 거리와 총손실 측정 | [표 3] ⑧ |\n| 마 | 드럼(B) 뒤에 광어댑터와 드럼(C)를 이어 광어댑터까지 거리 측정 | [표 4] ⑨ |\n\n각 표 옆에는 감독위원 확인(서명) 칸이 있다. [표 4]만 '시험위원 확인'으로 적혀 있다.\n\n## 장비 배치 (샘플문제 도면)\n```\n가 항목 : OTDR ─ 드럼(A)      융착접속기      드럼(B)\n마 항목 : OTDR ─ 드럼(A) ═ 융착 ═ 드럼(B) ─ 광어댑터 ─ 드럼(C)\n```\n- OTDR(Optical Time Domain Reflectometer, 광펄스시험기): 한쪽 끝에서 광펄스를 보내 되돌아오는 빛으로 길이, 손실, 사건 위치를 잰다.\n- 도면에서 드럼(A)는 OTDR 쪽 끝에 커넥터가 달린 광피그테일(pigtail, 한쪽 끝에 커넥터가 붙은 광섬유)이 있고 반대쪽은 맨 광섬유다. 드럼(B)는 융착할 쪽이 맨 광섬유, 반대쪽이 커넥터다. 드럼(C)는 광어댑터 쪽에 커넥터가 있다.\n- 광어댑터: 광 커넥터 두 개를 마주 꽂아 잇는 부품이다.\n- KCA가 공개한 2026년 실기 측정장비 자료(서울본부 폴리텍대학 ICT 시험장)에는 OTDR로 YOKOGAWA AQ 시리즈, 융착접속기로 Sumitomo TYPE 시리즈와 Fujikura FSM 시리즈가 적혀 있고, 동급 또는 유사 장비로 바뀔 수 있다고 되어 있다.\n\n## 측정 조건 (샘플문제 원문)\n- 파장: 감독위원이 지정하는 광의 파장(1,310[nm] 또는 1,550[nm])으로 측정한다. OTDR의 파장 설정을 지정값으로 바꾼 뒤 잰다. 같은 광섬유라도 파장마다 손실이 다르고, 일반 단일모드 광섬유는 1,550nm의 손실이 1,310nm보다 작다.\n- 자릿수: 각종 측정은 소수점 3자리까지 기록한다.\n- 거리: [km]를 기준으로 소수점 3자리까지 구한다.\n\n## 단위와 자릿수 맞추기\n| 화면 표시 | 기록 |\n|---|---|\n| 1,250 m | 1.250 km |\n| 85 m | 0.085 km |\n| 2.4 km | 2.400 km |\n| 0.35 dB | 0.350 dB |\n- m를 km로 바꿀 때는 1,000으로 나눈다(소수점을 왼쪽으로 세 칸).\n- 셋째 자리까지 적으라고 했으므로 끝자리 0까지 채워 적는다.\n- 넷째 자리 이하를 반올림할지 버릴지는 샘플문제에 정해져 있지 않다. 감독위원 지시가 있으면 따른다.\n- 장비 예: YOKOGAWA AQ1210 카탈로그에는 세로축(손실) 최소 읽기 분해능 0.001 dB, 거리 단위 m·km 선택이 적혀 있다.\n\n## 측정 전 기본\n- OTDR에 연결하기 전에 커넥터 끝면과 어댑터를 청소한다.\n- 표 하나를 채울 때마다 감독위원 확인 서명 칸을 확인한다.\n\n## 틀리기 쉬운 점\n- 파장 설정을 바꾸지 않고 기본값으로 측정한다.\n- m 값을 km 칸에 그대로 옮겨 1,250처럼 적는다.\n- [dB] 칸과 [dB/km] 칸을 바꿔 적는다.\n\n> 파장은 감독위원 지정, 값은 소수점 셋째 자리, 거리는 km로 셋째 자리, 표마다 확인 서명.",
   "keyPoints": [
    "제2과제(40분)는 [표 1] 드럼 길이·손실, [표 2] 융착 접속손실, [표 3] 총손실, [표 4] 장애지점 거리를 차례로 기록한다.",
    "가 항목의 배치 순서는 OTDR – 광섬유 드럼(A) – 광섬유 융착접속기 – 광섬유 드럼(B)이다.",
    "측정 파장은 감독위원이 지정하는 1,310nm 또는 1,550nm이다.",
    "각종 측정값은 소수점 3자리까지, 거리는 km 기준 소수점 3자리까지 기록한다(1,250 m → 1.250 km).",
    "각 표마다 감독위원(표 4는 시험위원) 확인 서명 칸이 있다."
   ],
   "sources": [
    {
     "title": "KCA 정보통신기능사 실기 샘플문제 (자료실 > 공개문제, 정보통신기능사 실기 샘플문제.pdf)",
     "url": "https://www.cq.or.kr/ac_flecm02_001.do?atchFileId=0d7f32cee8374d8e9a4bec1e1e023449&fileSn=1"
    },
    {
     "title": "KCA 공개자료실: 2026년도 실기시험 측정장비 공개 (서울본부 폴리텍대학 ICT 시험장 OTDR·융착접속기)",
     "url": "https://www.cq.or.kr/qh_cusgm11_001.do"
    },
    {
     "title": "YOKOGAWA AQ1210 시리즈 OTDR 카탈로그 (최소 읽기 분해능, 거리 단위, 군굴절률 설정 범위)",
     "url": "https://www.tokyo-densan.co.jp/pdf/hikari/access/aq1210.pdf"
    }
   ]
  },
  {
   "id": "cp1-u05-c02",
   "summary": "광피그테일 커넥터를 OTDR에 연결해 드럼(A), (B) 각각의 길이[km], [km]당 손실[dB/km], 손실[dB]을 재어 [표 1]에 적는다. 끝 사건의 위치가 길이이고, 트레이스 직선의 기울기가 dB/km다.",
   "body": "## [표 1]에 적는 값\n| 칸 | 드럼(A) | 드럼(B) | 단위 |\n|---|---|---|---|\n| 길이 | ① | ④ | km |\n| [km]당 손실 | ② | ⑤ | dB/km |\n| 손실 | ③ | ⑥ | dB |\n샘플문제는 \"광피그테일이 부착된 광섬유 드럼(A)와 광섬유 드럼(B)의 커넥터를 광펄스시험기(OTDR)에 연결하고 각각의 길이와 손실을 측정\"하라고 한다.\n\n## 측정 순서\n1. 드럼(A) 피그테일 커넥터 끝면과 OTDR 측정 포트를 청소한다.\n2. 커넥터를 OTDR 포트에 연결한다.\n3. 측정 조건을 설정한다(아래 표).\n4. 측정을 시작해 트레이스(trace, 파형)를 얻는다.\n5. 마커(커서)나 장비의 자동 분석 결과로 길이, 손실, dB/km를 읽어 ①②③에 적는다.\n6. 드럼(B)를 연결해 같은 방법으로 ④⑤⑥을 적고 감독위원 확인을 받는다.\n\n## 주요 설정\n| 설정 | 뜻 | 정하는 요령 |\n|---|---|---|\n| 파장 | 측정에 쓰는 빛의 파장 | 감독위원 지정값(1,310nm 또는 1,550nm) |\n| 거리 범위(range) | 화면에 표시할 최대 거리 | 드럼 끝이 화면 안에 들어오도록 드럼 길이보다 길게 |\n| 펄스폭(pulse width) | 한 번에 보내는 광펄스의 길이 | 끝까지 닿는 범위에서 가장 짧게. 길수록 잡음이 줄고 멀리 재지만 가까운 사건을 구분하기 어렵다 |\n| 평균화 시간 | 여러 번 측정해 평균하는 시간 | 길게 하면 잡음이 줄어든다 |\n| 굴절률(IOR) | 광섬유 속 빛의 속도를 보정하는 값 | 실제 값을 알면 그 값을 넣는다. 틀리면 거리가 틀리게 나온다 |\n\n## 트레이스 읽기\nOTDR 화면의 가로축은 거리, 세로축은 되돌아온 빛의 세기(dB)다. 드럼 하나를 재면 다음 순서로 보인다.\n| 위치 | 모양 | 뜻 |\n|---|---|---|\n| 시작(0 km 부근) | 큰 반사 뒤 곡선 | OTDR 연결부 반사와 불감대(dead zone) |\n| 중간 | 오른쪽 아래로 기우는 직선 | 광섬유 손실. 기울기가 dB/km |\n| 끝 | 반사 피크 뒤 잡음 수준으로 떨어짐 | 드럼 끝. 끝면 상태에 따라 반사 피크가 작을 수 있다 |\n\n## 값 읽는 법 (FOA 안내)\n- 길이: 끝 사건의 반사 피크가 솟기 직전에 마커를 두고 거리를 읽는다. OTDR이 재는 길이는 케이블 외피가 아니라 광섬유의 길이다.\n- 손실[dB]: 두 마커 사이의 손실을 OTDR이 계산해 보여 준다.\n- km당 손실[dB/km]: OTDR이 마커 사이 손실을 마커 사이 거리로 나눠 보여 준다.\n- 마커는 시작부나 반사 피크 같은 곡선 부분에 두지 않는다. 곡선에 두면 오차가 생긴다.\n\n```fig 드럼 하나의 OTDR 트레이스: 기울기는 dB/km, 길이는 끝 반사 피크 직전에서, 손실은 직선 구간에 둔 두 마커 사이에서 읽는다\n<svg viewBox=\"0 0 400 262\">\n  <line x1=\"40\" y1=\"196\" x2=\"380\" y2=\"196\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"40\" y1=\"196\" x2=\"40\" y2=\"16\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"48\" y=\"14\">세기(dB)</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"388\" y=\"212\">거리(km)</text>\n  <line class=\"s-blue dash w1\" x1=\"100\" y1=\"60\" x2=\"100\" y2=\"196\"/>\n  <line class=\"s-blue dash w1\" x1=\"230\" y1=\"60\" x2=\"230\" y2=\"196\"/>\n  <text class=\"t-sm t-blue\" x=\"100\" y=\"208\">마커</text>\n  <text class=\"t-sm t-blue\" x=\"230\" y=\"208\">마커</text>\n  <line class=\"s-pencil dash w1\" x1=\"100\" y1=\"87.4\" x2=\"244\" y2=\"87.4\"/>\n  <line class=\"s-pencil dash w1\" x1=\"230\" y1=\"121.6\" x2=\"244\" y2=\"121.6\"/>\n  <line x1=\"238\" y1=\"87.4\" x2=\"238\" y2=\"121.6\" marker-start=\"url(#bb-ar)\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-l t-sm\" x=\"246\" y=\"104.5\">손실(dB)</text>\n  <path class=\"w2\" d=\"M41 196 L43 34 L47 58 C52 72, 60 78, 72 80 L300 140 L303 98 L307 98 L311 186\"/>\n  <polyline class=\"w1\" points=\"311,187.9 314,188.6 317,184.2 320,185.4 323,187.4 326,188.1 329,183.8 332,191.8 335,188.9 338,187.1 341,185.8 344,190.8 347,189.6 350,183.8 353,188 356,185.4 359,189.7 362,184.6 365,188.6 368,187.9 371,184.8\"/>\n  <text class=\"t-l t-sm\" x=\"56\" y=\"34\">연결부 반사·불감대</text>\n  <text class=\"t-sm\" x=\"180\" y=\"150\">직선: 기울기 = dB/km</text>\n  <text class=\"t-sm\" x=\"305\" y=\"84\">끝 반사 피크</text>\n  <text class=\"t-sm t-pencil\" x=\"356\" y=\"168\">잡음</text>\n  <line class=\"s-pencil dash w1\" x1=\"299\" y1=\"140\" x2=\"299\" y2=\"214\"/>\n  <line x1=\"40\" y1=\"226\" x2=\"299\" y2=\"226\" marker-start=\"url(#bb-ar)\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-paper s-none\" x=\"104\" y=\"216\" width=\"132\" height=\"20\"/>\n  <text class=\"t-sm t-b\" x=\"170\" y=\"226\">길이 (피크 직전까지)</text>\n</svg>\n```\n\n## 검산\n세 값은 \"손실 ≈ 길이 × km당 손실\" 관계를 만족해야 한다. 공학용 계산기로 바로 확인한다.\n```\n예1) 손실 0.735 dB, 길이 2.100 km → 0.735 ÷ 2.100 = 0.350 dB/km\n예2) 길이 1.800 km, 0.330 dB/km   → 1.800 × 0.330 = 0.594 dB\n```\n\n## 틀리기 쉬운 점\n- dB 칸과 dB/km 칸을 바꿔 적는다.\n- 거리 범위가 짧아 드럼 끝이 화면 밖에 있는데 그대로 읽는다.\n- 길이를 m로 읽고 km 칸에 그대로 적는다.\n\n> 기울기 = dB/km, 끝 반사 피크 직전 = 길이, 손실 ≈ 길이 × dB/km",
   "keyPoints": [
    "[표 1]에는 드럼(A)·(B) 각각의 길이[km], [km]당 손실[dB/km], 손실[dB]을 적는다.",
    "OTDR 트레이스 직선의 기울기가 광섬유의 dB/km이고, 길이는 끝 반사 피크가 솟기 직전에 둔 마커의 거리로 읽는다.",
    "펄스폭은 끝까지 닿는 범위에서 가장 짧게 하고, 잡음은 평균화 시간을 늘려 줄인다.",
    "굴절률(IOR)은 광섬유 속 빛의 속도 보정값이라 틀리게 설정하면 거리가 틀리게 표시된다.",
    "손실 ≈ 길이 × km당 손실로 검산한다."
   ],
   "sources": [
    {
     "title": "FOA: OTDR (파형 기울기, 펄스폭·평균화, 굴절률, 마커 측정)",
     "url": "https://www.thefoa.org/tech/ref/testing/OTDR/OTDR.html"
    },
    {
     "title": "FOA Quick Start: OTDR Testing (마커 위치, 감쇠 측정, 광섬유 길이와 케이블 길이)",
     "url": "https://thefoa.org/tech/ref/quickstart/OTDR.html"
    },
    {
     "title": "KCA 정보통신기능사 실기 샘플문제 (자료실 > 공개문제, 정보통신기능사 실기 샘플문제.pdf)",
     "url": "https://www.cq.or.kr/ac_flecm02_001.do?atchFileId=0d7f32cee8374d8e9a4bec1e1e023449&fileSn=1"
    }
   ]
  },
  {
   "id": "cp1-u05-c03",
   "summary": "드럼(A)의 끝과 드럼(B)의 시작 광섬유를 융착접속기로 녹여 잇고 열수축 튜브(보호 슬리브)로 보강하는 작업이다. 슬리브를 먼저 끼우고 피복 제거 → 청소 → 절단 → 융착 → 슬리브 가열 순서로 한다.",
   "body": "## 샘플문제 요구\n샘플문제 다 항목은 \"광섬유 드럼(A)의 끝 지점과 광섬유 드럼(B)의 시작 지점을 융착 접속하고 열수축 튜브로 보강\"하라고 한다. 그 뒤 OTDR로 접속손실을 재는 것은 다음 개념에서 다룬다. 시험장 융착접속기는 KCA 공개 장비 자료 기준 Sumitomo TYPE 시리즈, Fujikura FSM 시리즈 등이다. 아래 순서는 Fujikura 90S 빠른 참조 안내서(Quick Reference Guide)를 따른 것이며, 다른 기종도 큰 흐름은 같지만 버튼과 화면은 다르다.\n\n## 준비\n- 전원을 켜고 융착 모드를 확인한다. 안내서는 일반 단일모드 광섬유(ITU-T G.652)에는 'SM AUTO', 종류를 모르는 광섬유에는 'AUTO' 모드를 고르라고 한다.\n- 가열기(히터) 모드는 쓰는 슬리브에 맞춘다.\n- V홈은 순도 99% 이상 알코올을 묻힌 면봉으로 닦는다.\n\n## 작업 순서\n1. 광섬유 피복 겉면을 닦는다.\n2. 보호 슬리브(열수축 튜브)를 한쪽 광섬유에 끼운다. 융착한 뒤에는 광섬유가 이어져 끼울 수 없다.\n3. 스트리퍼로 피복을 벗긴다.\n4. 알코올을 묻힌 솜으로 맨 광섬유를 닦는다.\n5. 클리버(광섬유 절단기)로 끝을 자른다. 자른 끝면은 어디에도 닿지 않게 한다.\n6. 융착접속기에 올린다. 광섬유 끝이 V홈 끝과 전극 중심선 사이에 오게 놓고, 반대쪽 광섬유도 같은 방법으로 놓는다.\n7. 융착을 시작한다(90S는 광섬유를 올리면 자동으로 시작). 진행 중 화면을 보고, 끝나면 추정 손실을 확인한다.\n8. 바람막이와 클램프가 열리면 광섬유를 꺼내 슬리브를 옮겨 접속점이 슬리브 가운데 오게 한다. 광섬유가 휘지 않도록 살짝 당긴 상태를 유지한다.\n9. 슬리브를 가열기 가운데 넣고 가열한다. 가열이 끝나면 수축 상태를 확인한다.\n\n```fig 보호 슬리브는 융착 전에 한쪽 광섬유에 끼워 두고, 융착한 뒤 접속점이 가운데 오게 옮겨 가열한다\n<svg viewBox=\"0 0 400 282\">\n  <text class=\"t-l t-b\" x=\"12\" y=\"18\">② 슬리브를 한쪽 광섬유에 먼저 끼운다</text>\n  <rect class=\"f-soft\" x=\"16\" y=\"52\" width=\"174\" height=\"8\"/>\n  <rect class=\"f-soft\" x=\"214\" y=\"52\" width=\"170\" height=\"8\"/>\n  <rect class=\"f-blue\" x=\"50\" y=\"46\" width=\"96\" height=\"20\" rx=\"3\"/>\n  <text class=\"t-sm\" x=\"98\" y=\"80\">보호 슬리브(열수축 튜브)</text>\n  <text class=\"t-sm t-pencil\" x=\"300\" y=\"80\">반대쪽 광섬유</text>\n  <text class=\"t-l t-b\" x=\"12\" y=\"112\">③~⑦ 피복 제거·청소·절단 후 융착</text>\n  <rect class=\"f-soft\" x=\"16\" y=\"146\" width=\"144\" height=\"8\"/>\n  <rect class=\"f-soft\" x=\"240\" y=\"146\" width=\"144\" height=\"8\"/>\n  <line class=\"w2\" x1=\"160\" y1=\"150\" x2=\"240\" y2=\"150\"/>\n  <rect class=\"f-blue\" x=\"40\" y=\"140\" width=\"96\" height=\"20\" rx=\"3\"/>\n  <circle class=\"f-ink\" cx=\"200\" cy=\"150\" r=\"4\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"172\">접속점</text>\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"132\">맨 광섬유</text>\n  <text class=\"t-sm t-pencil\" x=\"312\" y=\"132\">피복</text>\n  <text class=\"t-l t-b\" x=\"12\" y=\"206\">⑧ 접속점이 가운데 오게 옮김 → ⑨ 가열</text>\n  <rect class=\"f-soft\" x=\"16\" y=\"240\" width=\"144\" height=\"8\"/>\n  <rect class=\"f-soft\" x=\"240\" y=\"240\" width=\"144\" height=\"8\"/>\n  <line class=\"w2\" x1=\"160\" y1=\"244\" x2=\"240\" y2=\"244\"/>\n  <rect class=\"f-blue\" x=\"148\" y=\"234\" width=\"104\" height=\"20\" rx=\"3\"/>\n  <circle class=\"f-ink\" cx=\"200\" cy=\"244\" r=\"4\"/>\n  <line class=\"dash s-pencil w1\" x1=\"200\" y1=\"228\" x2=\"200\" y2=\"260\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"270\">가운데</text>\n</svg>\n```\n\n## 오류 메시지와 조치 (Fujikura 90S 안내서 예)\n| 메시지 | 주요 원인 | 조치 |\n|---|---|---|\n| Large Cleave Angle(절단각 과대) | 끝면 불량, 클리버 날 마모 | 클리버 상태를 확인하고(날이 닳았으면 새 위치로 돌림) 다시 절단 |\n| Too Long Fiber | 광섬유 끝이 전극 중심선에 걸치거나 넘어감, 절단 길이가 김 | 끝을 V홈 끝과 전극 중심선 사이로 다시 놓음 |\n| ZL/ZR Motor Overrun | 광섬유를 너무 뒤에 놓음, 절단 길이가 짧음 | 전극 쪽으로 다시 놓고 절단 길이 확인 |\n| High Estimated Loss(추정 손실 과대) | 먼지, 끝면 불량, 모드 부적합, 방전 불안정 | 피복 제거·청소·절단부터 광섬유를 다시 준비 |\n\n## 안전과 정리 (FOA 안전 수칙)\n- 잘라 낸 광섬유 조각은 안전한 곳에 모아 정해진 방법으로 버린다.\n- 옆 가리개가 있는 보안경과 보호 장갑을 착용한다.\n- 세척용 알코올은 인화성이 있으므로 조심해서 다룬다.\n- 작업대에 음식물을 두지 않는다.\n\n## 틀리기 쉬운 점\n- 슬리브를 끼우지 않고 융착했다. 슬리브를 넣으려면 접속부를 다시 잘라야 한다.\n- 절단한 끝면을 손이나 다른 곳에 닿게 했다. 닦는 것은 절단 전에 한다.\n- 슬리브 안에서 접속점이 한쪽으로 치우쳤다.\n- 접속기의 추정 손실을 [표 2]에 적었다. 추정 손실은 추정값이고, 샘플문제는 OTDR로 측정한 접속손실을 적게 한다.\n\n> 슬리브 먼저 → 피복 제거 → 알코올 청소 → 절단 → 융착 → 슬리브를 접속점 가운데로 → 가열",
   "keyPoints": [
    "샘플문제는 드럼(A)의 끝과 드럼(B)의 시작을 융착 접속하고 열수축 튜브로 보강하게 한다.",
    "순서: 보호 슬리브 끼우기 → 피복 제거 → 알코올 청소 → 절단 → 융착 → 슬리브를 접속점 가운데로 옮겨 가열.",
    "절단한 끝면은 어디에도 닿지 않게 하고, 광섬유 끝은 V홈 끝과 전극 중심선 사이에 놓는다.",
    "절단각 과대나 추정 손실 과대 오류가 나면 클리버 상태를 확인하고 광섬유를 다시 준비(피복 제거·청소·절단)한다.",
    "잘라 낸 광섬유 조각은 모아서 버리고, 세척용 알코올은 인화성이 있으므로 조심한다."
   ],
   "sources": [
    {
     "title": "Fujikura 90S Quick Reference Guide QRG-02 (융착 순서, 광섬유 장착 위치, 오류 메시지)",
     "url": "https://www.HellermannTyton.com/binaries/content/assets/local-pdf-files/si/fujikura/90s-quick-reference-guide.pdf"
    },
    {
     "title": "FOA: Fiber Optic Safety (광섬유 조각, 보안경, 알코올)",
     "url": "https://www.thefoa.org/tech/safety.htm"
    },
    {
     "title": "KCA 정보통신기능사 실기 샘플문제 (자료실 > 공개문제, 정보통신기능사 실기 샘플문제.pdf)",
     "url": "https://www.cq.or.kr/ac_flecm02_001.do?atchFileId=0d7f32cee8374d8e9a4bec1e1e023449&fileSn=1"
    }
   ]
  },
  {
   "id": "cp1-u05-c04",
   "summary": "융착 후 드럼(A) 커넥터를 OTDR에 연결하면 A – 융착점 – B가 한 트레이스로 보인다. 융착점의 계단 크기가 접속손실[dB]([표 2] ⑦), 구간 처음부터 드럼(B) 끝까지의 손실이 총손실[dB]([표 3] ⑧)이다.",
   "body": "## 연결과 트레이스\n융착 뒤 드럼(A)의 커넥터를 OTDR에 연결하면 두 드럼이 한 트레이스로 보인다.\n| 위치(대략) | 모양 | 뜻 |\n|---|---|---|\n| 0 km | 큰 반사, 불감대 | OTDR 연결부 |\n| 드럼(A) 길이 | 반사 없는 계단 | 융착점 |\n| 드럼(A)+(B) 길이 | 반사 피크 뒤 잡음 | 드럼(B) 끝 |\n- 융착점은 반사가 거의 없어 계단으로만 보인다. 잘된 융착은 손실이 너무 작아 OTDR에서 안 보일 수도 있다(FOA).\n\n## 융착 접속손실 ([표 2] ⑦)\n- 자동 계산: 대부분의 OTDR은 접속점 양쪽의 광섬유 직선을 연장해 그 차이로 손실을 계산한다. 이를 최소제곱 근사(LSA, Least Squares Approximation) 방식이라 한다.\n- 두 마커 방식: 마커 A를 접속점 바로 앞, 마커 B를 바로 뒤에 두면 두 마커 사이 손실이 나온다. 이 값에는 마커 사이 광섬유 손실이 더해져 있으므로 FOA는 최소제곱 방식을 권한다.\n```\n예) 마커 간격 0.100 km, 광섬유 0.350 dB/km, 마커 사이 손실 0.085 dB\n    광섬유 몫 = 0.100 × 0.350 = 0.035 dB\n    접속손실 ≈ 0.085 − 0.035 = 0.050 dB\n```\n- 융착접속기 화면의 추정 손실은 추정값이다. 샘플문제는 OTDR로 측정한 값을 적게 한다.\n\n## 게이너와 양방향 평균\n- 후방산란 특성이 다른 두 광섬유를 이은 점을 한 방향에서 재면 접속손실이 음수, 즉 이득처럼 보일 수 있다. 이를 게이너(gainer)라 한다. 반대 방향에서 재면 실제보다 크게 보인다.\n- 접속의 실제 손실은 어느 방향이든 같고, 양방향 측정값을 평균하면 실제 손실이 된다(FOA).\n```\n예) A→B 측정 0.100 dB, B→A 측정 −0.040 dB\n    실제 접속손실 = (0.100 + (−0.040)) ÷ 2 = 0.030 dB\n```\n- 샘플문제는 한 방향 측정만 요구한다. 음수가 나왔을 때의 처리 기준은 공개되어 있지 않으므로 표시값을 임의로 고치지 말고 감독위원에게 확인한다.\n\n```fig 같은 융착점을 양방향에서 잰 예: 한쪽은 실제보다 큰 손실, 반대쪽은 이득처럼 보이며, 평균하면 실제 손실이 된다(계단은 과장해 그림)\n<svg viewBox=\"0 0 400 412\">\n  <text class=\"t-b t-l\" x=\"6\" y=\"10\">A→B 측정</text>\n  <line x1=\"30\" y1=\"152\" x2=\"384\" y2=\"152\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"30\" y1=\"152\" x2=\"30\" y2=\"26\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-r t-sm t-pencil\" x=\"384\" y=\"165\">거리</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"36\" y=\"32\">세기</text>\n  <path class=\"w2\" d=\"M40 62 L190 80.0 L194 120.5 L360 140.4\"/>\n  <line class=\"s-pencil dash w1\" x1=\"190\" y1=\"80\" x2=\"270\" y2=\"89.6\"/>\n  <line class=\"s-blue\" x1=\"240\" y1=\"86\" x2=\"240\" y2=\"126\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-pencil dot w1\" x1=\"192\" y1=\"48\" x2=\"192\" y2=\"152\"/>\n  <text class=\"t-sm\" x=\"192\" y=\"39\">융착점</text>\n  <text class=\"t-sm\" x=\"110\" y=\"95\">드럼(A)</text>\n  <text class=\"t-sm\" x=\"345\" y=\"123\">드럼(B)</text>\n  <text class=\"t-l t-sm t-b t-blue\" x=\"250\" y=\"106\">손실 0.100 dB</text>\n  <text class=\"t-b t-l\" x=\"6\" y=\"192\">B→A 측정: 게이너(이득처럼 보인다)</text>\n  <line x1=\"30\" y1=\"334\" x2=\"384\" y2=\"334\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"30\" y1=\"334\" x2=\"30\" y2=\"208\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-r t-sm t-pencil\" x=\"384\" y=\"347\">거리</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"36\" y=\"214\">세기</text>\n  <path class=\"w2\" d=\"M40 244 L190 262.0 L194 246.5 L360 266.4\"/>\n  <line class=\"s-pencil dash w1\" x1=\"190\" y1=\"262\" x2=\"270\" y2=\"271.6\"/>\n  <line class=\"s-ok w3\" x1=\"240\" y1=\"268\" x2=\"240\" y2=\"252\"/>\n  <line class=\"s-pencil dot w1\" x1=\"192\" y1=\"230\" x2=\"192\" y2=\"334\"/>\n  <text class=\"t-sm\" x=\"192\" y=\"221\">융착점</text>\n  <text class=\"t-sm\" x=\"110\" y=\"277\">드럼(B)</text>\n  <text class=\"t-sm\" x=\"345\" y=\"282\">드럼(A)</text>\n  <text class=\"t-l t-sm t-b t-ok\" x=\"240\" y=\"240\">손실 −0.040 dB</text>\n  <line class=\"s-rule\" x1=\"6\" y1=\"174\" x2=\"394\" y2=\"174\"/>\n  <rect class=\"f-mark\" x=\"20\" y=\"362\" width=\"360\" height=\"42\"/>\n  <text class=\"t-b\" x=\"200\" y=\"375\">양방향 평균 = 실제 접속손실</text>\n  <text x=\"200\" y=\"393\">(0.100 + (−0.040)) ÷ 2 = 0.030 dB</text>\n</svg>\n```\n\n## 구간 총손실([표 3] ⑧)과 거리\n- 총손실은 구간 처음부터 드럼(B) 끝까지의 손실이다. 두 마커를 구간 시작과 드럼(B) 끝 반사 피크 직전에 두거나 장비의 자동 분석 결과로 읽는다.\n- 검산: 총손실 ≈ 드럼(A) 손실 + 드럼(B) 손실 + 접속손실, 거리 ≈ 드럼(A) 길이 + 드럼(B) 길이.\n```\n예) 드럼(A) 0.735 dB, 드럼(B) 0.594 dB, 접속 0.050 dB → 총손실 ≈ 1.379 dB\n    드럼(A) 2.100 km, 드럼(B) 1.800 km → 거리 ≈ 3.900 km\n```\n- 샘플문제 지문은 \"거리와 총 손실을 측정\"하라고 하지만 [표 3]에는 총손실(⑧) 칸만 있다. 시험지 칸에 맞춰 적는다.\n\n## 틀리기 쉬운 점\n- 접속기 추정 손실을 OTDR 측정값 대신 적는다.\n- 융착점(반사 없는 계단)과 커넥터(반사 피크와 계단)를 혼동한다.\n- ⑦ 접속손실 칸과 ⑧ 총손실 칸을 바꿔 적는다.\n\n> 융착점 = 반사 없는 계단, 접속손실은 OTDR 값, 총손실 ≈ A + B + 접속",
   "keyPoints": [
    "융착점은 OTDR에서 반사 없는 계단으로 보이고, 손실이 아주 작으면 잘 보이지 않을 수 있다.",
    "OTDR 자동 계산은 접속점 양쪽 직선을 연장해(최소제곱 근사, LSA) 접속손실을 구한다.",
    "두 마커 사이 손실에는 마커 사이 광섬유 손실이 포함되므로 이를 빼야 접속손실에 가깝다.",
    "한 방향 측정에서는 음수 손실(게이너)이 나올 수 있으며, 실제 접속손실은 양방향 측정값의 평균이다.",
    "총손실 ≈ 드럼(A) 손실 + 드럼(B) 손실 + 접속손실, 거리 ≈ 드럼(A) 길이 + 드럼(B) 길이로 검산한다."
   ],
   "sources": [
    {
     "title": "FOA: OTDR (접속손실 계산, 게이너와 양방향 평균)",
     "url": "https://www.thefoa.org/tech/ref/testing/OTDR/OTDR.html"
    },
    {
     "title": "FOA Quick Start: OTDR Testing (접속점 앞뒤 마커, 최소제곱 방식)",
     "url": "https://thefoa.org/tech/ref/quickstart/OTDR.html"
    },
    {
     "title": "KCA 정보통신기능사 실기 샘플문제 (자료실 > 공개문제, 정보통신기능사 실기 샘플문제.pdf)",
     "url": "https://www.cq.or.kr/ac_flecm02_001.do?atchFileId=0d7f32cee8374d8e9a4bec1e1e023449&fileSn=1"
    }
   ]
  },
  {
   "id": "cp1-u05-c05",
   "summary": "드럼(B) 뒤에 광어댑터와 드럼(C)를 이어, 광어댑터에서 생기는 손실을 케이블 장애로 가정하고 OTDR로 광어댑터까지의 거리[km]를 재어 [표 4] ⑨에 적는다.",
   "body": "## 샘플문제 마 항목\n도면과 같이 OTDR, 드럼(A), 드럼(B)를 연결하고 광어댑터와 드럼(C)를 추가로 연결한 뒤 조건에 맞는 값을 [표 4]에 기록한다.\n> 조건: \"OTDR에 표시되는 값 중 광어댑터에 의해 발생하는 손실이 케이블 손상에 의한 장애지점이라 가정하고, 광어댑터까지의 거리를 측정하시오.\"\n\n[표 4]는 거리 ⑨ [km] 칸과 시험위원 확인(서명) 칸으로 되어 있다.\n\n## 연결\n```\nOTDR ─ 드럼(A) ═ 융착 ═ 드럼(B) ─ 광어댑터 ─ 드럼(C)\n```\n\n## 트레이스에서 장애지점 찾기\n| 거리(대략) | 사건 | 모양 |\n|---|---|---|\n| 0 km | OTDR 연결부 | 큰 반사, 불감대 |\n| 드럼(A) 길이 | 융착점 | 반사 없는 작은 계단 |\n| 드럼(A)+(B) 길이 | 광어댑터(커넥터끼리 맞댄 접속) | 반사 피크와 계단. 장애지점으로 가정하는 곳 |\n| 드럼(A)+(B)+(C) 길이 | 드럼(C) 끝 | 끝 반사 뒤 잡음 |\n장애지점으로 가정한 광어댑터는 반사 피크가 있는 사건이다. 융착점의 작은 계단이나 드럼(C)의 끝과 헷갈리지 않는다.\n\n## 거리 읽기\n1. 광어댑터의 반사 피크가 솟기 직전에 마커(커서)를 둔다. FOA는 반사 사건까지의 길이를 잴 때 마커를 반사 피크 바로 앞에 두라고 안내한다.\n2. 거리를 km 단위로 소수점 셋째 자리까지 [표 4] ⑨에 적는다.\n3. 검산한다. 광어댑터는 드럼(B)의 끝에 있으므로, 앞에서 잰 드럼(A)와 드럼(B)의 길이 합과 거의 같아야 한다. 예: 2.100 km + 1.800 km = 3.900 km 부근.\n\n```fig 장애지점으로 가정한 광어댑터는 반사 피크가 있는 사건이고, 마커는 그 피크 직전에 두어 거리를 읽는다\n<svg viewBox=\"0 0 400 286\">\n  <line x1=\"40\" y1=\"196\" x2=\"384\" y2=\"196\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"40\" y1=\"196\" x2=\"40\" y2=\"16\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"48\" y=\"14\">세기(dB)</text>\n  <line class=\"s-blue dash w1\" x1=\"273\" y1=\"125.4\" x2=\"273\" y2=\"214\"/>\n  <path class=\"w2\" d=\"M41 196 L43 34 L47 56 C52 68, 56 72, 62 74 L166 94.8 L166 101.8 L274 123.4 L276 84 L279 84 L282 132.4 L334 143.2 L336 108 L339 108 L343 186\"/>\n  <polyline class=\"w1\" points=\"343,189.5 346,192 349,186 352,184 355,185.3 358,190.6 361,184.9 364,186.3 367,191 370,186.4 373,189.2 376,191.4\"/>\n  <text class=\"t-sm t-pencil\" x=\"364\" y=\"170\">잡음</text>\n  <text class=\"t-l t-sm\" x=\"56\" y=\"34\">연결부 반사·불감대</text>\n  <line class=\"s-pencil w1\" x1=\"166\" y1=\"107.8\" x2=\"166\" y2=\"127.8\"/>\n  <text class=\"t-sm\" x=\"166\" y=\"139.8\">융착점</text>\n  <text class=\"t-sm t-pencil\" x=\"166\" y=\"155.8\">반사 없는 작은 계단</text>\n  <text class=\"t-sm t-b\" x=\"278\" y=\"52\">광어댑터 = 장애지점(가정)</text>\n  <text class=\"t-sm\" x=\"278\" y=\"70\">반사 피크 + 계단</text>\n  <text class=\"t-sm\" x=\"344\" y=\"100\">드럼(C) 끝</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"390\" y=\"210\">거리</text>\n  <line class=\"s-pencil w1\" x1=\"40\" y1=\"196\" x2=\"40\" y2=\"202\"/>\n  <line class=\"s-pencil w1\" x1=\"166\" y1=\"196\" x2=\"166\" y2=\"202\"/>\n  <line class=\"s-pencil w1\" x1=\"334\" y1=\"196\" x2=\"334\" y2=\"202\"/>\n  <text class=\"t-sm t-pencil\" x=\"103\" y=\"208\">드럼(A)</text>\n  <text class=\"t-sm t-pencil\" x=\"220\" y=\"208\">드럼(B)</text>\n  <text class=\"t-sm t-pencil\" x=\"304\" y=\"208\">드럼(C)</text>\n  <line x1=\"40\" y1=\"230\" x2=\"273\" y2=\"230\" marker-start=\"url(#bb-ar)\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-paper s-none\" x=\"113\" y=\"220\" width=\"88\" height=\"20\"/>\n  <text class=\"t-sm t-b\" x=\"157\" y=\"230\">⑨ 거리</text>\n  <text class=\"t-sm t-blue\" x=\"304\" y=\"230\">마커</text>\n  <text class=\"t-sm\" x=\"200\" y=\"258\">예) 드럼(A) 2.100 km + 드럼(B) 1.800 km = 3.900 km 부근</text>\n</svg>\n```\n\n## 거리 계산의 원리\n```\nL = (c × t) / (2 × n)\nc: 빛의 속도 3×10^8 m/s, t: 펄스가 갔다가 돌아온 시간, n: 굴절률\n예) t = 30 µs, n = 1.5 → L = 3×10^8 × 30×10^-6 ÷ 3 = 3,000 m = 3.000 km\n```\n- 왕복 시간이므로 2로 나눈다.\n- OTDR은 설정된 굴절률(IOR)을 넣어 거리를 계산한다. 표시 거리는 설정 굴절률에 반비례하므로 실제보다 크게 설정하면 짧게, 작게 설정하면 길게 표시된다. 표시 거리 = 실제 거리 × (실제 굴절률 ÷ 설정 굴절률).\n\n## 실제 선로에서의 의미\nOTDR이 재는 것은 광섬유의 길이다. FOA에 따르면 케이블 안의 광섬유는 보통 케이블보다 1~2% 길다. 그래서 실제 선로에서 장애 위치를 찾을 때는 이 차이를 고려한다.\n\n## 틀리기 쉬운 점\n- 융착점의 작은 계단을 장애지점으로 읽는다.\n- 반사 피크가 끝나고 트레이스가 다시 직선이 된 뒤에 마커를 둔다. 피크 폭만큼 길게 읽힌다.\n- m 값을 그대로 km 칸에 적는다.\n\n> 장애지점 = 광어댑터의 반사 피크, 마커는 피크 직전, 거리 ≈ 드럼(A) + 드럼(B)",
   "keyPoints": [
    "장애지점 측정은 드럼(B) 뒤 광어댑터의 손실을 장애로 가정하고 광어댑터까지의 거리[km]를 [표 4]에 적는다.",
    "광어댑터는 반사 피크와 계단으로, 융착점은 반사 없는 계단으로 보인다.",
    "거리는 반사 피크가 솟기 직전에 마커를 두고 읽으며, 드럼(A)+(B) 길이의 합과 비슷해야 한다.",
    "OTDR 거리 L = (c × t) / (2n)이며, 굴절률을 실제보다 크게 설정하면 거리가 짧게 표시된다.",
    "OTDR은 광섬유 길이를 재며, 케이블 안 광섬유는 보통 케이블보다 1~2% 길다."
   ],
   "sources": [
    {
     "title": "KCA 정보통신기능사 실기 샘플문제 (자료실 > 공개문제, 정보통신기능사 실기 샘플문제.pdf)",
     "url": "https://www.cq.or.kr/ac_flecm02_001.do?atchFileId=0d7f32cee8374d8e9a4bec1e1e023449&fileSn=1"
    },
    {
     "title": "FOA Quick Start: OTDR Testing (반사 피크 직전 마커, 광섬유 길이와 케이블 길이)",
     "url": "https://thefoa.org/tech/ref/quickstart/OTDR.html"
    },
    {
     "title": "FOA: OTDR (반사 사건, 굴절률과 거리)",
     "url": "https://www.thefoa.org/tech/ref/testing/OTDR/OTDR.html"
    }
   ]
  },
  {
   "id": "cp1-u05-c06",
   "summary": "출제기준 세세항목의 광파워메터 활용이다. 광원과 광파워미터로 기준 광전력을 먼저 재고, 드럼 구간을 넣은 뒤 다시 재어 그 차이(dB)를 손실로 구한다. 정보통신기능사 샘플문제 본문에는 없고 구 통신선로기능사 공개문제 도면에 있던 측정이다.",
   "body": "## 시험에서의 위치\n- 정보통신기능사 실기 출제기준의 '광케이블 시험하기' 세세항목에 광케이블, 광파워메터, 광펄스 시험기(OTDR)가 함께 적혀 있다.\n- KCA가 공개한 정보통신기능사 샘플문제 본문에는 광파워미터 측정이 없다. 통합 전 통신선로기능사 공개문제 도면에는 기준 광전력 측정과 광케이블 드럼 광전력 측정이 있었고, \"조합 및 변형되어 출제될 수 있다\"고 적혀 있었다. 변형 출제에 대비해 익혀 둔다.\n\n## 구성 (구 통신선로기능사 공개문제 도면)\n```\n기준 광전력 측정 : 광원 ─ 광어댑터 ─ 광력계\n드럼 광전력 측정 : 광원 ─ 광어댑터 ─ 드럼(A) ═ 융착 ═ 드럼(B) ─ 광어댑터 ─ 광력계\n```\n광력계는 광파워미터(optical power meter)를 말한다.\n\n## 측정 순서\n1. 커넥터와 어댑터를 청소한다.\n2. 광원과 광파워미터의 파장을 같은 값으로 맞춘다. 광파워미터의 검출기는 파장마다 감도가 달라(FOA) 설정한 파장 기준으로 보정해 표시하므로, 설정이 다르면 광전력을 틀리게 읽는다. Yokogawa는 자동 파장 전환 기능을 설명하면서 이것이 파장 설정을 잊어 생기는 측정 실수를 막는다고 적었다.\n3. 기준 측정: 광원 코드와 광파워미터 코드를 광어댑터로 이어 기준 광전력 P0[dBm]를 읽는다. 장비에 따라 이 값을 0 dB 기준으로 설정하기도 한다.\n4. 기준을 잡은 뒤에는 광원에서 코드를 빼지 않는다. FOA는 빼면 0 dB 기준이 바뀌어 다시 설정해야 한다고 안내한다.\n5. 측정 대상 구간을 사이에 넣어 수신 광전력 P1[dBm]을 읽는다.\n6. 손실[dB] = P0 − P1.\n\n```fig 기준 측정으로 P0를 읽은 뒤, 광원 코드는 그대로 두고 측정 구간을 사이에 넣어 P1을 읽는다\n<svg viewBox=\"0 0 400 262\">\n  <text class=\"t-l t-b\" x=\"10\" y=\"18\">기준 측정</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"42\" width=\"48\" height=\"32\"/><text class=\"t-sm\" x=\"34\" y=\"58\">광원</text>\n  <line class=\"s-blue w2\" x1=\"58\" y1=\"58\" x2=\"118\" y2=\"58\"/>\n  <text class=\"t-sm t-blue\" x=\"88\" y=\"44\">광원 코드</text>\n  <rect class=\"f-mark\" x=\"118\" y=\"51\" width=\"14\" height=\"14\"/><text class=\"t-sm t-pencil\" x=\"125\" y=\"80\">광어댑터</text>\n  <line x1=\"132\" y1=\"58\" x2=\"306\" y2=\"58\"/>\n  <rect class=\"f-soft\" x=\"306\" y=\"42\" width=\"84\" height=\"32\"/><text class=\"t-sm\" x=\"348\" y=\"58\">광파워미터</text>\n  <text class=\"t-sm t-b\" x=\"348\" y=\"88\">P0 [dBm]</text>\n  <text class=\"t-l t-b\" x=\"10\" y=\"122\">드럼 측정</text>\n  <rect class=\"f-soft\" x=\"10\" y=\"156\" width=\"48\" height=\"32\"/><text class=\"t-sm\" x=\"34\" y=\"172\">광원</text>\n  <line class=\"s-blue w2\" x1=\"58\" y1=\"172\" x2=\"118\" y2=\"172\"/>\n  <text class=\"t-sm t-blue\" x=\"88\" y=\"158\">광원 코드</text>\n  <rect class=\"f-mark\" x=\"118\" y=\"165\" width=\"14\" height=\"14\"/><text class=\"t-sm t-pencil\" x=\"125\" y=\"194\">광어댑터</text>\n  <line x1=\"132\" y1=\"172\" x2=\"146\" y2=\"172\"/>\n  <circle cx=\"164\" cy=\"172\" r=\"18\"/><text class=\"t-sm\" x=\"164\" y=\"172\">A</text>\n  <text class=\"t-sm t-pencil\" x=\"164\" y=\"142\">드럼(A)</text>\n  <line class=\"w3\" x1=\"182\" y1=\"172\" x2=\"222\" y2=\"172\"/>\n  <circle class=\"f-ink\" cx=\"202\" cy=\"172\" r=\"3.5\"/><text class=\"t-sm t-pencil\" x=\"202\" y=\"194\">융착</text>\n  <circle cx=\"240\" cy=\"172\" r=\"18\"/><text class=\"t-sm\" x=\"240\" y=\"172\">B</text>\n  <text class=\"t-sm t-pencil\" x=\"240\" y=\"142\">드럼(B)</text>\n  <line x1=\"258\" y1=\"172\" x2=\"268\" y2=\"172\"/>\n  <rect class=\"f-mark\" x=\"268\" y=\"165\" width=\"14\" height=\"14\"/><text class=\"t-sm t-pencil\" x=\"275\" y=\"194\">광어댑터</text>\n  <line x1=\"282\" y1=\"172\" x2=\"306\" y2=\"172\"/>\n  <rect class=\"f-soft\" x=\"306\" y=\"156\" width=\"84\" height=\"32\"/><text class=\"t-sm\" x=\"348\" y=\"172\">광파워미터</text>\n  <text class=\"t-sm t-b\" x=\"348\" y=\"202\">P1 [dBm]</text>\n  <text class=\"t-b\" x=\"200\" y=\"244\">손실[dB] = P0 − P1</text>\n</svg>\n```\n\n## dBm과 dB\n```\nP[dBm] = 10 × log10( P[mW] ÷ 1 mW )\n0 dBm = 1 mW,  −3 dBm ≈ 0.5 mW,  10 dB 차이 = 전력 10배\n```\n- dBm은 1 mW를 기준으로 한 전력 레벨, dB는 두 값의 비율이다. dBm끼리 빼면 dB가 된다.\n- 예: P0 = −4.250 dBm, P1 = −6.130 dBm → 손실 = −4.250 − (−6.130) = 1.880 dB\n- 광전력은 dBm, 손실은 dB로 적는다.\n\n## OTDR과 비교\n| 구분 | 광원 + 광파워미터 | OTDR |\n|---|---|---|\n| 연결 | 구간 양 끝에 하나씩 | 한쪽 끝만 |\n| 결과 | 구간 전체 손실(삽입손실) | 길이, 손실 분포, 사건 위치 |\n\n## 틀리기 쉬운 점\n- 광원과 광파워미터의 파장을 다르게 둔다.\n- 손실을 P1 − P0로 계산해 음수로 적는다.\n- 기준을 잡은 뒤 광원 쪽 코드를 뺐다가 다시 꽂고 그대로 측정한다.\n\n> 손실 = 기준 dBm − 측정 dBm, 파장 일치, 기준 잡은 뒤 광원 코드 고정",
   "keyPoints": [
    "출제기준 '광케이블 시험하기' 세세항목에 광파워메터가 있고, 구 통신선로기능사 공개문제에 기준 광전력·드럼 광전력 측정 도면이 있었다.",
    "기준 광전력(광원 – 광어댑터 – 광력계)을 먼저 재고, 드럼 구간을 넣어 다시 잰다.",
    "손실[dB] = 기준 광전력[dBm] − 측정 광전력[dBm]이다.",
    "P[dBm] = 10 log10(P[mW] / 1 mW)이며 0 dBm = 1 mW다.",
    "광원과 광파워미터 파장을 같게 맞추고, 기준을 잡은 뒤에는 광원 쪽 코드를 빼지 않는다."
   ],
   "sources": [
    {
     "title": "KCA 자료실 > 공개문제: 통신선로기능사 공개문제 (기준 광전력·드럼 광전력 측정 도면)",
     "url": "https://www.cq.or.kr/qh_cusgm05_001.do"
    },
    {
     "title": "FOA: Reference Cables (0 dB 기준 설정 뒤 광원 코드 분리 금지)",
     "url": "https://thefoa.org/tech/ref/testing/Instruments/refcables.html"
    },
    {
     "title": "Wikipedia: DBm (정의와 환산식)",
     "url": "https://en.wikipedia.org/wiki/DBm"
    },
    {
     "title": "YOKOGAWA AQ1210 시리즈 카탈로그 (광원·광파워미터 손실 측정, 파장 설정 누락에 의한 측정 실수)",
     "url": "https://www.tokyo-densan.co.jp/pdf/hikari/access/aq1210.pdf"
    },
    {
     "title": "FOA: Fiber Optic Power Meters (검출기 감도의 파장 의존성, 교정 파장)",
     "url": "https://www.thefoa.org/tech/ref/testing/test/power.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "cp1-u04-c04-q1",
   "conceptId": "cp1-u04-c04",
   "type": "mc",
   "stem": "KCA 정보통신기능사 실기 샘플문제 제1과제에서 제작한 LAN 케이블 2개의 동작 상태를 측정하는 연결 구성으로 옳은 것은?",
   "choices": [
    "LAN 테스터 본체 – 케이블 – UTP 커플러 – 케이블 – LAN 테스터 원격기",
    "LAN 테스터 본체 – 케이블 – 스위칭 허브 – 케이블 – LAN 테스터 원격기",
    "LAN 테스터 본체 – 케이블 – 광어댑터 – 케이블 – LAN 테스터 원격기",
    "케이블 두 개를 각각 LAN 테스터 본체에만 꽂고 원격기는 쓰지 않는다"
   ],
   "answer": 0,
   "explanation": "샘플문제는 두 LAN 케이블을 UTP 커플러로 이어 한 줄로 만든 뒤 양 끝을 LAN 테스터 본체와 원격기에 꽂아 측정하도록 했다([도면 1]). 허브는 네트워크 장비라 결선 확인 구성에 쓰지 않고, 광어댑터는 광 커넥터를 잇는 부품이다. LAN 테스터는 본체와 원격기의 LED를 비교해 판정하므로 원격기가 필요하다.",
   "difficulty": 1
  },
  {
   "id": "cp1-u04-c04-q2",
   "conceptId": "cp1-u04-c04",
   "type": "mc",
   "stem": "양 끝을 568B로 만든 다이렉트(스트레이트) 케이블을 LAN 테스터로 측정한다. 본체 LED가 1, 2, 3, 4, 5, 6, 7, 8 순서로 켜질 때, 정상 케이블이라면 원격기 LED가 켜지는 순서는?",
   "choices": [
    "8, 7, 6, 5, 4, 3, 2, 1",
    "1, 2, 3, 6, 4, 5, 7, 8",
    "1, 2, 3, 4, 5, 6, 7, 8",
    "3, 6, 1, 4, 5, 2, 7, 8"
   ],
   "answer": 2,
   "explanation": "스트레이트 케이블은 양 끝의 같은 번호 핀끼리 이어지므로 원격기도 본체와 같은 순서로 1~8이 켜진다. 순서가 다르게 켜지면 결선 순서가 잘못된 것이다. 3, 6, 1, 4, 5, 2, 7, 8 순서는 핀 1·2와 핀 3·6이 서로 바뀐 크로스 결선에서 나타난다.",
   "difficulty": 1
  },
  {
   "id": "cp1-u04-c04-q3",
   "conceptId": "cp1-u04-c04",
   "type": "mc",
   "stem": "LAN 테스터로 측정했더니 본체와 원격기 모두 핀 4의 LED만 켜지지 않고 나머지는 순서대로 켜졌다. 가장 알맞은 판단은?",
   "choices": [
    "UTP 케이블은 원래 핀 4 LED가 켜지지 않으므로 정상이다",
    "핀 4에 해당하는 심선이 끊겼거나 플러그 접촉이 불량하므로 해당 플러그를 다시 작업한다",
    "크로스 케이블로 만들어졌으므로 한쪽 끝만 568A로 바꾼다",
    "케이블이 50cm보다 길어서 생긴 현상이므로 케이블을 짧게 자른다"
   ],
   "answer": 1,
   "explanation": "어떤 핀의 LED가 본체와 원격기 모두에서 켜지지 않으면 그 핀의 연결이 끊긴 불량(개방)이다. UTP 케이블에서 켜지지 않는 것이 정상인 LED는 차폐선용 G이고, 핀 1~8은 모두 켜져야 한다. 크로스 결선이면 LED가 꺼지는 것이 아니라 다른 순서로 켜진다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u04-c04-q4",
   "conceptId": "cp1-u04-c04",
   "type": "mc",
   "stem": "수험자가 두 케이블의 양쪽 플러그를 모두 핀 1→8에 '주황흰, 주황, 초록흰, 초록, 파랑흰, 파랑, 갈색흰, 갈색' 순서로 똑같이 만들었다. 이 케이블에 대한 설명으로 옳은 것은?",
   "choices": [
    "LAN 테스터에서 핀 3과 핀 6의 LED가 켜지지 않는다",
    "양쪽 순서가 같으므로 568B 공법을 지킨 것이다",
    "LAN 테스터에서 원격기 LED가 8부터 1까지 거꾸로 켜진다",
    "간단한 LAN 테스터에서는 1~8이 정상 순서로 켜지지만 568B 순서가 아니므로 다시 만들어야 한다"
   ],
   "answer": 3,
   "explanation": "양쪽 끝이 같은 순서면 핀 1~8이 1:1로 이어지므로 도통만 보는 LAN 테스터는 정상 순서로 표시한다. 그러나 568B는 핀 4가 파랑, 핀 6이 초록이어서 핀 3·6이 초록 쌍, 핀 4·5가 파랑 쌍이 되어야 하는데, 이 케이블은 쌍이 갈라진 스플릿 페어라 누화가 커진다. 그래서 테스터 결과와 별도로 색 순서를 눈으로 확인한다.",
   "difficulty": 3
  },
  {
   "id": "cp1-u04-c04-q5",
   "conceptId": "cp1-u04-c04",
   "type": "short",
   "stem": "샘플문제는 제1과제 제출 전에 견출지에 수험자의 (   )을/를 기록한 후 UTP 케이블의 중앙에 부착하라고 했다. 빈칸에 들어갈 말을 쓰시오.",
   "answers": [
    [
     "비번호",
     "수험자비번호",
     "수험자의비번호"
    ]
   ],
   "explanation": "샘플문제 제1과제 사 항목은 \"견출지에 수험자의 비번호를 기록한 후 UTP 케이블의 중앙에 부착하여 제출\"하라고 적었다. 붙이는 위치는 플러그 쪽이 아니라 케이블 중앙이다.",
   "difficulty": 1
  },
  {
   "id": "cp1-u04-c04-q6",
   "conceptId": "cp1-u04-c04",
   "type": "mc",
   "stem": "제1과제의 LAN 테스터 점검과 제출에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "테스터 전원을 끈 상태에서 케이블을 연결한 뒤 전원을 켜서 측정한다",
    "RJ-45 플러그와 심선의 접속 결과를 감독관에게 확인받은 뒤 제출한다",
    "UTP 케이블을 측정할 때 G LED가 켜지지 않으면 차폐 불량이므로 케이블을 다시 만든다",
    "비번호를 적은 견출지는 UTP 케이블의 중앙에 붙인다"
   ],
   "answer": 2,
   "explanation": "G LED는 차폐 케이블의 차폐선 연결을 보는 표시라서 비차폐(UTP) 케이블을 측정할 때는 켜지지 않는 것이 정상이다. 전원을 끄고 연결하는 것은 테스터 설명서의 순서이고, 감독관 확인과 견출지를 케이블 중앙에 붙이는 것은 샘플문제 요구사항이다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c01-q1",
   "conceptId": "cp1-u05-c01",
   "type": "mc",
   "stem": "정보통신기능사 실기 샘플문제 제2과제에서 감독위원이 지정하는 측정 파장으로 적힌 것은?",
   "choices": [
    "850nm 또는 1,300nm",
    "1,490nm 또는 1,550nm",
    "1,310nm 또는 1,625nm",
    "1,310nm 또는 1,550nm"
   ],
   "answer": 3,
   "explanation": "샘플문제는 \"감독위원이 지정하는 광의 파장(1,310[nm], 1,550[nm])으로 측정\"하라고 적었다. 수험자는 OTDR 파장 설정을 지정값으로 맞춘 뒤 측정한다. 나머지 조합은 샘플문제에 적힌 지정 파장이 아니며, 850nm·1,300nm는 다중모드 광섬유에 쓰는 파장이다.",
   "difficulty": 1
  },
  {
   "id": "cp1-u05-c01-q2",
   "conceptId": "cp1-u05-c01",
   "type": "short",
   "stem": "OTDR 화면에 드럼 길이가 1,250 m로 표시되었다. 샘플문제의 기록 조건(거리는 km 기준, 소수점 셋째 자리까지)에 맞게 숫자만 쓰시오.",
   "answers": [
    [
     "1.250",
     "1.250km"
    ]
   ],
   "explanation": "m를 km로 바꾸려면 1,000으로 나눈다. 1,250 ÷ 1,000 = 1.25이고, 소수점 셋째 자리까지 맞춰 1.250으로 적는다.",
   "difficulty": 1
  },
  {
   "id": "cp1-u05-c01-q3",
   "conceptId": "cp1-u05-c01",
   "type": "short",
   "stem": "OTDR에서 읽은 거리가 85 m였다. km 단위로 소수점 셋째 자리까지 숫자만 쓰시오.",
   "answers": [
    [
     "0.085",
     "0.085km"
    ]
   ],
   "explanation": "85 ÷ 1,000 = 0.085 km이다. 0.85나 0.0085처럼 소수점 위치를 틀리기 쉬우므로 1 km = 1,000 m를 기준으로 소수점을 왼쪽으로 세 칸 옮긴다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c01-q4",
   "conceptId": "cp1-u05-c01",
   "type": "mc",
   "stem": "샘플문제 제2과제 가 항목에서 도면과 같이 배치하라고 한 장비의 순서로 옳은 것은?",
   "choices": [
    "OTDR – 광섬유 융착접속기 – 광섬유 드럼(A) – 광섬유 드럼(B)",
    "OTDR – 광섬유 드럼(A) – 광섬유 융착접속기 – 광섬유 드럼(B)",
    "광원 – 광섬유 드럼(A) – 광섬유 드럼(B) – 광파워미터",
    "OTDR – 광섬유 드럼(A) – 광어댑터 – 광섬유 드럼(C)"
   ],
   "answer": 1,
   "explanation": "가 항목은 OTDR, 드럼(A), 융착접속기, 드럼(B) 순서의 배치다. 드럼(B) 뒤에 광어댑터와 드럼(C)를 잇는 것은 장애지점을 재는 마 항목이고, 광원과 광파워미터 구성은 정보통신기능사 샘플문제에 없다.",
   "difficulty": 1
  },
  {
   "id": "cp1-u05-c01-q5",
   "conceptId": "cp1-u05-c01",
   "type": "mc",
   "stem": "제2과제의 측정 조건과 기록 방법에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "거리는 m 단위로 소수점 셋째 자리까지 기록한다",
    "OTDR의 측정 파장을 감독위원이 지정한 파장으로 맞춘다",
    "OTDR에 연결하기 전에 커넥터 끝면과 어댑터를 청소한다",
    "각 측정표에는 감독위원(또는 시험위원) 확인 서명 칸이 있다"
   ],
   "answer": 0,
   "explanation": "샘플문제는 거리를 [km] 기준으로 소수점 3자리까지 구하라고 했다. 파장은 감독위원 지정값으로 맞추고, 연결 전 커넥터 청소는 OTDR 측정의 기본이며, [표 1]~[표 4] 모두 확인 서명 칸이 있다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c01-q6",
   "conceptId": "cp1-u05-c01",
   "type": "mc",
   "stem": "감독위원이 1,550nm를 지정했는데 수험자가 OTDR 파장을 1,310nm에 둔 채 드럼 손실을 측정했다. 이 기록의 문제로 가장 알맞은 것은?",
   "choices": [
    "OTDR은 파장과 관계없이 같은 손실을 보여 주므로 문제가 없다",
    "1,310nm에서는 거리가 두 배로 표시되므로 길이만 틀린다",
    "같은 광섬유라도 파장마다 손실이 달라 지정 조건과 다른 손실값을 기록하게 된다",
    "1,310nm로 설정하면 융착 접속을 할 수 없다"
   ],
   "answer": 2,
   "explanation": "광섬유 손실은 파장마다 다르고, 일반 단일모드 광섬유는 1,550nm의 손실이 1,310nm보다 작다. 따라서 지정과 다른 파장으로 재면 손실과 dB/km 값이 달라진다. 파장을 바꾼다고 거리가 두 배로 표시되지는 않으며, 융착 접속은 OTDR 파장 설정과 관계가 없다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c02-q1",
   "conceptId": "cp1-u05-c02",
   "type": "short",
   "stem": "드럼(A)를 OTDR로 측정했더니 길이 2.400 km, 손실 0.840 dB였다. [표 1]의 [km]당 손실 칸에 적을 값을 소수점 셋째 자리까지 숫자만 쓰시오.",
   "answers": [
    [
     "0.350",
     "0.350dB/km"
    ]
   ],
   "explanation": "km당 손실 = 손실 ÷ 길이 = 0.840 ÷ 2.400 = 0.35 dB/km이고, 셋째 자리까지 0.350으로 적는다. 손실(dB)과 km당 손실(dB/km)은 단위가 다른 별개의 칸이다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c02-q2",
   "conceptId": "cp1-u05-c02",
   "type": "short",
   "stem": "드럼(B)의 길이가 1.500 km, [km]당 손실이 0.340 dB/km로 표시되었다. 드럼(B)의 손실[dB]이 대략 얼마여야 하는지 검산하여 소수점 셋째 자리까지 숫자만 쓰시오.",
   "answers": [
    [
     "0.510",
     "0.510dB"
    ]
   ],
   "explanation": "손실 ≈ 길이 × km당 손실 = 1.500 × 0.340 = 0.510 dB이다. OTDR에 표시된 손실이 이 값과 크게 다르면 마커 위치나 칸을 바꿔 적었는지 확인한다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c02-q3",
   "conceptId": "cp1-u05-c02",
   "type": "mc",
   "stem": "OTDR 트레이스에서 광섬유 구간의 직선이 오른쪽 아래로 기울어진 정도(기울기)가 나타내는 것은?",
   "choices": [
    "융착 접속손실",
    "광섬유의 km당 손실(dB/km)",
    "커넥터의 반사량",
    "광섬유의 굴절률"
   ],
   "answer": 1,
   "explanation": "트레이스 기울기는 광섬유의 감쇠계수이며 OTDR이 dB/km로 보여 준다. 융착 손실은 반사 없는 계단, 커넥터 반사는 위로 솟는 피크로 나타나고, 굴절률은 수험자가 설정하는 값이다.",
   "difficulty": 1
  },
  {
   "id": "cp1-u05-c02-q4",
   "conceptId": "cp1-u05-c02",
   "type": "mc",
   "stem": "FOA 안내에 따라 OTDR로 드럼 길이를 재려고 한다. 드럼 끝 쪽 마커를 두는 위치로 가장 알맞은 것은?",
   "choices": [
    "반사 피크가 끝나고 잡음만 남은 화면 오른쪽 끝",
    "트레이스 중간 직선 구간의 가운데",
    "시작점 반사 피크의 꼭대기",
    "드럼 끝 반사 피크가 솟기 직전"
   ],
   "answer": 3,
   "explanation": "길이를 잴 때는 끝 사건의 반사 피크가 시작되기 직전에 마커를 둔다. 잡음 구간이나 화면 오른쪽 끝에 두면 실제보다 길게, 직선 중간에 두면 짧게 읽힌다. 시작점의 피크는 OTDR 연결부다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c02-q5",
   "conceptId": "cp1-u05-c02",
   "type": "mc",
   "stem": "OTDR 설정에서 펄스폭을 길게 했을 때의 변화로 옳은 것은?",
   "choices": [
    "잡음이 줄고 먼 거리까지 잴 수 있지만 가까이 붙은 사건을 구분하기 어려워진다",
    "가까이 붙은 사건을 더 잘 구분하지만 잴 수 있는 거리가 짧아진다",
    "광섬유의 실제 손실이 커진다",
    "굴절률이 자동으로 바뀌어 거리가 길게 표시된다"
   ],
   "answer": 0,
   "explanation": "긴 펄스는 잡음이 적고 멀리 닿지만 펄스가 길어 가까운 사건이 겹쳐 보인다. 그래서 드럼 끝까지 닿는 범위에서 가장 짧은 펄스폭을 고르고, 잡음은 평균화 시간을 늘려 줄인다. 펄스폭은 광섬유의 실제 손실이나 굴절률 설정을 바꾸지 않는다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c02-q6",
   "conceptId": "cp1-u05-c02",
   "type": "mc",
   "stem": "OTDR 측정 설정과 읽기에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "거리 범위는 드럼 끝이 화면에 들어오도록 드럼 길이보다 길게 잡는다",
    "평균화 시간을 늘리면 트레이스의 잡음이 줄어든다",
    "굴절률(IOR) 설정은 손실값에만 영향을 주고 거리 표시에는 영향을 주지 않는다",
    "OTDR이 재는 길이는 케이블 외피가 아니라 광섬유의 길이다"
   ],
   "answer": 2,
   "explanation": "굴절률은 광섬유 속 빛의 속도를 보정하는 값이라 OTDR이 시간을 거리로 바꿀 때 쓰인다. 값이 틀리면 거리가 틀리게 표시된다. 나머지는 FOA가 설명하는 OTDR 설정·측정 원칙과 맞다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c03-q1",
   "conceptId": "cp1-u05-c03",
   "type": "mc",
   "stem": "광섬유 융착 접속의 작업 순서로 옳은 것은?",
   "choices": [
    "피복 제거 → 절단 → 알코올 청소 → 보호 슬리브 끼우기 → 융착 → 슬리브 가열",
    "피복 제거 → 알코올 청소 → 절단 → 융착 → 보호 슬리브 끼우기 → 슬리브 가열",
    "보호 슬리브 끼우기 → 피복 제거 → 알코올 청소 → 절단 → 융착 → 슬리브 가열",
    "보호 슬리브 끼우기 → 절단 → 피복 제거 → 알코올 청소 → 융착 → 슬리브 가열"
   ],
   "answer": 2,
   "explanation": "슬리브는 융착 전에 끼워야 하고, 피복을 벗긴 맨 광섬유를 알코올로 닦은 뒤 절단한다. 절단한 끝면은 어디에도 닿으면 안 되므로 절단 뒤에 닦지 않는다. 융착한 뒤에는 광섬유가 이어져 슬리브를 끼울 수 없다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c03-q2",
   "conceptId": "cp1-u05-c03",
   "type": "mc",
   "stem": "융착 작업에서 보호 슬리브(열수축 튜브)를 융착 전에 미리 한쪽 광섬유에 끼워 두는 이유는?",
   "choices": [
    "융착하면 두 광섬유가 이어져 끝이 없어지므로 나중에는 끼울 수 없기 때문",
    "슬리브가 방전 열을 막아 전극을 보호하기 때문",
    "슬리브가 절단면을 직각으로 맞춰 주기 때문",
    "OTDR 측정 때 반사 피크를 만들어 접속 위치를 표시하기 위해서"
   ],
   "answer": 0,
   "explanation": "슬리브는 관 모양이라 광섬유 끝에서 끼워야 한다. 융착 뒤에는 두 광섬유가 한 가닥으로 이어져 끼울 끝이 없으므로, 빠뜨리면 접속부를 다시 잘라야 한다. 슬리브는 가열해 접속부를 보강하는 부품이며 절단, 전극 보호, OTDR 표시와는 관계없다.",
   "difficulty": 1
  },
  {
   "id": "cp1-u05-c03-q3",
   "conceptId": "cp1-u05-c03",
   "type": "mc",
   "stem": "융착접속기 화면에 Large Cleave Angle(절단각 과대) 오류가 표시되었다. 올바른 조치는?",
   "choices": [
    "방전을 한 번 더 하여 끝면을 녹여 붙인다",
    "열수축 튜브를 두 번 가열해 보강을 강하게 한다",
    "OTDR의 펄스폭을 줄인 뒤 다시 융착한다",
    "클리버 날 상태를 확인하고 광섬유를 다시 절단해 장착한다"
   ],
   "answer": 3,
   "explanation": "절단각 과대는 끝면이 직각으로 잘리지 않았다는 뜻이다. Fujikura 90S 안내서는 클리버 상태를 확인하고, 날이 닳았으면 새 위치로 돌리라고 한다. 불량 끝면을 그대로 방전하거나 슬리브를 더 가열해도 해결되지 않고, OTDR 설정은 융착과 관계없다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c03-q4",
   "conceptId": "cp1-u05-c03",
   "type": "mc",
   "stem": "Fujikura 90S 안내서에 따라 절단한 광섬유를 융착접속기 V홈에 놓을 때 광섬유 끝의 위치로 옳은 것은?",
   "choices": [
    "광섬유 끝이 전극 중심선을 넘어가게 놓는다",
    "광섬유 끝이 V홈 끝과 전극 중심선 사이에 오게 놓는다",
    "두 광섬유 끝을 손으로 맞대어 서로 닿게 놓는다",
    "광섬유 끝을 V홈 뒤쪽 클램프 안에 들어가게 놓는다"
   ],
   "answer": 1,
   "explanation": "안내서는 광섬유 끝을 V홈 끝과 전극 중심선 사이에 두라고 한다. 중심선에 걸치거나 넘으면 Too Long Fiber, 너무 뒤에 두면 ZL/ZR Motor Overrun 오류가 난다. 절단한 끝면은 다른 것에 닿으면 안 되므로 손으로 맞대지 않는다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c03-q5",
   "conceptId": "cp1-u05-c03",
   "type": "short",
   "stem": "샘플문제에서 광섬유 드럼(A)와 드럼(B)를 융착 접속한 뒤 접속부를 무엇으로 보강하라고 했는지 쓰시오.",
   "answers": [
    [
     "열수축튜브",
     "열수축관",
     "열수축슬리브",
     "보호슬리브",
     "슬리브",
     "열수축보호슬리브"
    ]
   ],
   "explanation": "샘플문제 다 항목은 \"융착 접속하고 열수축 튜브로 보강한 후\" 접속손실을 측정하라고 했다. 열수축 튜브는 보호 슬리브라고도 하며, 융착 전에 미리 끼워 두었다가 접속점으로 옮겨 가열기에서 수축시킨다.",
   "difficulty": 1
  },
  {
   "id": "cp1-u05-c03-q6",
   "conceptId": "cp1-u05-c03",
   "type": "mc",
   "stem": "광섬유 융착 작업에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "잘라 낸 광섬유 조각은 안전한 곳에 모아 정해진 방법으로 버린다",
    "슬리브를 옮길 때 접속점이 슬리브 가운데 오게 한다",
    "세척용 알코올은 인화성이 있으므로 조심해서 다룬다",
    "융착접속기에 표시된 추정 손실값을 [표 2]의 융착 접속손실로 그대로 적는다"
   ],
   "answer": 3,
   "explanation": "샘플문제는 융착 후 광펄스시험기(OTDR)를 사용해 접속손실을 측정해 [표 2]에 적으라고 했다. 접속기의 추정 손실은 추정값이다. 광섬유 조각 처리와 알코올 취급은 FOA 안전 수칙, 슬리브 위치는 접속기 안내서 내용이다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c04-q1",
   "conceptId": "cp1-u05-c04",
   "type": "mc",
   "stem": "드럼(A)와 드럼(B)를 융착한 뒤 OTDR로 측정했다. 트레이스에서 융착점은 보통 어떤 모양으로 나타나는가?",
   "choices": [
    "반사 피크 없이 계단처럼 한 단 내려간다",
    "위로 솟는 반사 피크와 함께 계단이 생긴다",
    "트레이스가 잡음 수준으로 떨어진 뒤 다시 올라오지 않는다",
    "직선의 기울기가 갑자기 두 배가 된다"
   ],
   "answer": 0,
   "explanation": "융착점은 반사가 거의 없는 사건이라 계단으로만 보이고, 손실이 아주 작으면 거의 안 보이기도 한다. 반사 피크와 계단은 커넥터나 광어댑터, 잡음 수준으로 떨어지는 것은 광섬유 끝이다.",
   "difficulty": 1
  },
  {
   "id": "cp1-u05-c04-q2",
   "conceptId": "cp1-u05-c04",
   "type": "short",
   "stem": "융착점 앞뒤에 두 마커를 0.200 km 간격으로 두었더니 두 마커 사이 손실이 0.140 dB였다. 광섬유의 km당 손실이 0.350 dB/km일 때, 광섬유 손실을 뺀 융착 접속손실[dB]을 소수점 셋째 자리까지 숫자만 쓰시오.",
   "answers": [
    [
     "0.070",
     "0.070dB"
    ]
   ],
   "explanation": "두 마커 사이 손실에는 0.200 km 구간의 광섬유 손실 0.200 × 0.350 = 0.070 dB가 포함되어 있다. 따라서 접속손실 ≈ 0.140 − 0.070 = 0.070 dB이다. 이런 오차 때문에 FOA는 접속점 양쪽 직선을 연장해 계산하는 최소제곱 방식을 권한다.",
   "difficulty": 3
  },
  {
   "id": "cp1-u05-c04-q3",
   "conceptId": "cp1-u05-c04",
   "type": "short",
   "stem": "같은 융착점을 드럼(A) 쪽에서 재면 0.110 dB, 드럼(B) 쪽에서 재면 −0.030 dB(게이너)로 표시되었다. 실제 접속손실로 볼 수 있는 값[dB]을 소수점 셋째 자리까지 숫자만 쓰시오.",
   "answers": [
    [
     "0.040",
     "0.040dB"
    ]
   ],
   "explanation": "실제 접속손실은 양방향 측정값의 평균이다. (0.110 + (−0.030)) ÷ 2 = 0.080 ÷ 2 = 0.040 dB이다. 음수는 실제 이득이 아니라 두 광섬유의 후방산란 특성 차이 때문에 생긴 겉보기 값이다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c04-q4",
   "conceptId": "cp1-u05-c04",
   "type": "short",
   "stem": "드럼(A) 손실 0.700 dB, 드럼(B) 손실 0.510 dB, 융착 접속손실 0.040 dB로 측정되었다. 융착된 드럼(A)+(B) 구간의 총손실을 검산하면 대략 몇 dB인지 소수점 셋째 자리까지 숫자만 쓰시오.",
   "answers": [
    [
     "1.250",
     "1.250dB"
    ]
   ],
   "explanation": "총손실 ≈ 드럼(A) 손실 + 드럼(B) 손실 + 접속손실 = 0.700 + 0.510 + 0.040 = 1.250 dB이다. OTDR에서 읽은 총손실이 이 값과 크게 다르면 마커 위치를 다시 확인한다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c04-q5",
   "conceptId": "cp1-u05-c04",
   "type": "mc",
   "stem": "OTDR 측정에서 게이너(gainer)에 대한 설명으로 옳은 것은?",
   "choices": [
    "융착점에서 광 신호가 실제로 증폭되는 현상",
    "후방산란 특성이 다른 광섬유를 이은 점을 한 방향에서 재면 접속손실이 음수처럼 보이는 현상",
    "커넥터 끝면 반사가 커서 트레이스에 높은 피크가 생기는 현상",
    "펄스폭이 짧아 트레이스에 잡음이 많아지는 현상"
   ],
   "answer": 1,
   "explanation": "게이너는 접속된 두 광섬유의 후방산란 특성 차이 때문에 한 방향 측정에서 손실이 음수(이득)로 보이는 겉보기 현상이다. 실제 손실은 양방향 측정값을 평균해 구한다. 융착점이 빛을 증폭하지는 않는다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c04-q6",
   "conceptId": "cp1-u05-c04",
   "type": "mc",
   "stem": "융착 접속손실과 구간 총손실 측정에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "OTDR 자동 계산은 융착점 양쪽의 직선을 연장해 그 차이로 접속손실을 구한다",
    "총손실은 드럼(A) 손실 + 드럼(B) 손실 + 접속손실과 비슷해야 한다",
    "손실이 매우 작은 융착점은 OTDR 트레이스에서 잘 보이지 않을 수 있다",
    "융착점 앞뒤 두 마커 사이 손실에는 광섬유 손실이 들어가지 않으므로 마커 간격을 넓게 잡아도 결과가 같다"
   ],
   "answer": 3,
   "explanation": "두 마커 사이 손실에는 마커 사이 광섬유 손실이 더해지므로 간격이 넓을수록 접속손실이 크게 읽힌다. 그래서 마커를 접속점 가까이 두거나 양쪽 직선을 연장하는 최소제곱 방식을 쓴다. 나머지는 FOA 설명과 검산 관계에 맞다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c05-q1",
   "conceptId": "cp1-u05-c05",
   "type": "mc",
   "stem": "장애지점 측정 구성(OTDR – 드럼(A) – 융착 – 드럼(B) – 광어댑터 – 드럼(C))에서 장애지점으로 가정한 광어댑터는 OTDR 트레이스에서 어떻게 보이는가?",
   "choices": [
    "반사 없이 작은 계단만 생긴다",
    "트레이스가 잡음 수준으로 떨어진 뒤 다시 올라오지 않는다",
    "위로 솟는 반사 피크와 함께 계단처럼 내려간다",
    "직선의 기울기만 완만해진다"
   ],
   "answer": 2,
   "explanation": "광어댑터는 커넥터 두 개를 맞대는 접속이라 끝면 반사로 피크가 솟고 접속 손실만큼 계단이 생긴다. 반사 없는 작은 계단은 융착점, 잡음 수준으로 떨어지는 것은 드럼(C)의 끝이다.",
   "difficulty": 1
  },
  {
   "id": "cp1-u05-c05-q2",
   "conceptId": "cp1-u05-c05",
   "type": "short",
   "stem": "앞서 드럼(A) 길이가 1.215 km, 드럼(B) 길이가 2.030 km로 측정되었다. 도면처럼 드럼(B) 뒤에 광어댑터를 연결했을 때, OTDR에서 읽은 장애지점(광어댑터) 거리를 검산할 기준값은 몇 km인가? 소수점 셋째 자리까지 숫자만 쓰시오.",
   "answers": [
    [
     "3.245",
     "3.245km"
    ]
   ],
   "explanation": "광어댑터는 드럼(B)의 끝에 있으므로 OTDR에서 광어댑터까지의 거리는 대략 드럼(A)와 드럼(B) 길이의 합 1.215 + 2.030 = 3.245 km다. [표 4]에는 OTDR에서 읽은 값을 적고, 이 합과 크게 다르면 다른 사건에 마커를 두지 않았는지 확인한다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c05-q3",
   "conceptId": "cp1-u05-c05",
   "type": "short",
   "stem": "OTDR에서 광펄스가 어느 지점까지 갔다가 돌아오는 데 20 µs가 걸렸다. 굴절률이 1.5이고 빛의 속도를 3×10^8 m/s로 할 때, 그 지점까지의 거리를 km 단위 소수점 셋째 자리까지 숫자만 쓰시오.",
   "answers": [
    [
     "2.000",
     "2.000km"
    ]
   ],
   "explanation": "L = (c × t) / (2n) = (3×10^8 × 20×10^-6) / (2 × 1.5) = 6,000 ÷ 3 = 2,000 m = 2.000 km다. 20 µs는 왕복 시간이므로 2로 나누는 것을 빠뜨리면 4.000 km로 틀린다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c05-q4",
   "conceptId": "cp1-u05-c05",
   "type": "mc",
   "stem": "[표 4]의 장애지점 거리를 읽기 위해 마커를 두는 위치로 가장 알맞은 것은?",
   "choices": [
    "광어댑터 반사 피크가 솟기 직전",
    "광어댑터 반사 피크가 끝나고 트레이스가 다시 직선이 된 지점",
    "드럼(C) 끝 반사 피크가 솟기 직전",
    "드럼(A)와 드럼(B) 사이 융착점의 계단 직전"
   ],
   "answer": 0,
   "explanation": "반사 사건까지의 거리는 반사 피크가 시작되기 직전에 마커를 두고 읽는다. 피크가 끝난 뒤에 두면 피크 폭만큼 길게 읽힌다. 드럼(C) 끝은 전체 구간의 끝이고, 융착점은 이 과제에서 장애지점으로 가정한 사건이 아니다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c05-q5",
   "conceptId": "cp1-u05-c05",
   "type": "mc",
   "stem": "실제 굴절률이 1.470인 광섬유를 OTDR 굴절률 1.500으로 설정하고 측정했다. 실제로 3.000 km 떨어진 사건은 몇 km로 표시되는가?",
   "choices": [
    "3.000 km",
    "2.940 km",
    "3.061 km",
    "2.880 km"
   ],
   "answer": 1,
   "explanation": "OTDR은 설정한 굴절률로 거리를 계산하므로 표시 거리는 설정 굴절률에 반비례한다. 표시 거리 = 3.000 × 1.470 ÷ 1.500 = 2.940 km로 실제보다 짧게 나온다. 3.061 km는 비율을 거꾸로 곱한 값이다.",
   "difficulty": 3
  },
  {
   "id": "cp1-u05-c05-q6",
   "conceptId": "cp1-u05-c05",
   "type": "mc",
   "stem": "샘플문제의 장애지점 측정에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "장애지점 거리는 km 단위로 소수점 셋째 자리까지 적는다",
    "광어댑터까지의 거리는 드럼(A)와 드럼(B) 길이의 합과 비슷하다",
    "드럼(A)와 드럼(B) 사이 융착점의 작은 계단을 장애지점으로 보고 그 거리를 [표 4]에 적는다",
    "OTDR이 재는 것은 광섬유 길이이고, 케이블 안 광섬유는 보통 케이블보다 1~2% 길다"
   ],
   "answer": 2,
   "explanation": "샘플문제 조건은 광어댑터에 의해 생기는 손실을 장애지점으로 가정하라고 했으므로 반사 피크가 있는 광어댑터 사건의 거리를 적는다. 융착점은 반사 없는 작은 계단이라 다른 사건이다. 나머지는 샘플문제 기록 조건과 FOA 설명에 맞다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c06-q1",
   "conceptId": "cp1-u05-c06",
   "type": "short",
   "stem": "광원과 광파워미터로 기준 광전력을 재니 −5.120 dBm이었고, 드럼 구간을 넣은 뒤에는 −7.480 dBm이었다. 드럼 구간의 손실[dB]을 소수점 셋째 자리까지 숫자만 쓰시오.",
   "answers": [
    [
     "2.360",
     "2.360dB"
    ]
   ],
   "explanation": "손실 = 기준 광전력 − 측정 광전력 = −5.120 − (−7.480) = 2.360 dB다. 순서를 바꿔 빼면 −2.360이 되는데, 손실은 양수로 적는다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c06-q2",
   "conceptId": "cp1-u05-c06",
   "type": "short",
   "stem": "광전력 0.5 mW를 dBm으로 바꾸어 소수점 셋째 자리까지 숫자만 쓰시오. (P[dBm] = 10 × log10(P[mW] ÷ 1 mW))",
   "answers": [
    [
     "-3.010",
     "-3.010dBm",
     "−3.010",
     "−3.010dBm",
     "–3.010",
     "–3.010dBm"
    ]
   ],
   "explanation": "10 × log10(0.5) = −3.0103…이므로 셋째 자리까지 −3.010 dBm이다. 1 mW보다 작은 전력은 dBm이 음수가 되고, 전력이 절반이면 약 3 dB 낮아진다.",
   "difficulty": 3
  },
  {
   "id": "cp1-u05-c06-q3",
   "conceptId": "cp1-u05-c06",
   "type": "mc",
   "stem": "광원과 광파워미터로 기준 광전력(0 dB 기준)을 설정한 뒤 광원에서 코드를 뺐다가 다시 꽂았다. 올바른 판단은?",
   "choices": [
    "기준이 바뀌었으므로 기준 광전력을 다시 측정(설정)해야 한다",
    "기준값은 광파워미터에 저장되어 있으므로 아무 영향이 없다",
    "손실이 자동으로 0 dB로 보정되므로 그대로 측정한다",
    "광파워미터의 파장 설정만 다시 하면 된다"
   ],
   "answer": 0,
   "explanation": "FOA는 0 dB 기준을 잡은 뒤 광원에서 기준 코드를 빼면 기준이 바뀌므로 다시 설정해야 한다고 안내한다. 다시 꽂으면 광원과 기준 코드 사이의 접속 상태가 달라져 기준 코드로 들어가는 광전력이 바뀔 수 있기 때문이다. 이전 기준값을 그대로 쓰면 손실이 틀리게 계산된다.",
   "difficulty": 2
  },
  {
   "id": "cp1-u05-c06-q4",
   "conceptId": "cp1-u05-c06",
   "type": "mc",
   "stem": "광원과 광파워미터를 이용한 손실 측정에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "손실[dB]은 기준 광전력[dBm]에서 측정 광전력[dBm]을 빼서 구한다",
    "광파워미터의 파장 설정이 광원과 달라도 광파워미터가 표시하는 광전력[dBm]은 정확하다",
    "광전력은 dBm, 손실은 dB 단위로 적는다",
    "측정 전에 커넥터와 어댑터를 청소한다"
   ],
   "answer": 1,
   "explanation": "광파워미터의 검출기는 파장마다 감도가 달라 설정한 파장 기준으로 보정해 표시하므로, 설정이 광원 파장과 다르면 광전력을 틀리게 읽는다. 그래서 두 장비의 파장을 같게 맞추며, Yokogawa도 파장 설정을 잊어 생기는 측정 실수를 언급한다. 손실 = 기준 − 측정, 광전력 dBm·손실 dB, 측정 전 청소는 옳은 설명이다.",
   "difficulty": 2
  }
 ]
}
);
