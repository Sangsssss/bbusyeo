window.BB_CONTENT.push(
{
 "file": "gw3-b",
 "concepts": [
  {
   "id": "gw3-u02-c08",
   "summary": "그래프는 정점과 간선으로 '여러 대 여러' 연결을 표현하는 비선형 자료구조이다. 시험에는 방향·무방향 그래프의 최대 간선 수, 인접 행렬 해석, 신장 트리의 간선 수(n-1)가 계산 문제로 나온다.",
   "body": "## 그래프란\n그래프(Graph) G = (V, E)는 정점(Vertex, 노드)의 집합 V와 정점을 잇는 간선(Edge)의 집합 E로 이루어진 비선형 자료구조이다. 트리와 달리 사이클(순환)이 있어도 되고 루트가 따로 없다. 트리는 사이클이 없는 연결 그래프의 한 형태로 볼 수 있다. 도로망, 통신망, 친구 관계처럼 여러 대상이 서로 얽혀 연결된 관계를 표현할 때 쓴다.\n\n## 그래프 용어\n| 용어 | 뜻 |\n|---|---|\n| 인접(Adjacent) | 두 정점이 간선 하나로 직접 연결된 관계 |\n| 차수(Degree) | 한 정점에 연결된 간선의 수 |\n| 진입 차수 / 진출 차수 | 방향 그래프에서 정점으로 들어오는 간선 수(In-degree) / 나가는 간선 수(Out-degree) |\n| 경로(Path) | 간선을 따라 한 정점에서 다른 정점까지 가는 정점의 순서. 경로 길이는 지나는 간선 수 |\n| 사이클(Cycle) | 시작 정점과 끝 정점이 같은 경로 |\n| 연결 그래프 | 모든 정점 쌍 사이에 경로가 있는 무방향 그래프 |\n| 완전 그래프 | 모든 정점 쌍이 간선으로 연결되어 간선 수가 최대인 그래프 |\n| 가중치 그래프 | 간선에 비용·거리 같은 값이 붙은 그래프(네트워크) |\n\n무방향 그래프에서 모든 정점의 차수를 더하면 간선 수의 2배가 된다. 간선 하나가 양 끝 정점의 차수를 하나씩 올리기 때문이다.\n\n## 방향 그래프와 무방향 그래프의 최대 간선 수\n| 구분 | 무방향 그래프 | 방향 그래프 |\n|---|---|---|\n| 간선 표기 | `(A, B)`와 `(B, A)`는 같은 간선 | `<A, B>`와 `<B, A>`는 다른 간선 |\n| 정점 n개일 때 최대 간선 수 | n(n-1)/2 | n(n-1) |\n| 정점 5개일 때 | 5×4/2 = 10 | 5×4 = 20 |\n\n무방향 그래프는 정점 n개 중 2개를 고르는 조합의 수만큼 간선을 만들 수 있다. 방향 그래프는 A→B와 B→A가 서로 다른 간선이므로 그 2배이다. 이 공식은 자기 자신으로 가는 간선(루프)과 같은 두 정점 사이의 중복 간선이 없다고 보고 계산한 것이다. 최대 간선 수를 가진 그래프가 완전 그래프이다.\n\n## 인접 행렬 (Adjacency Matrix)\n정점이 n개이면 n×n 2차원 배열을 만들고, 정점 i와 j 사이에 간선이 있으면 A[i][j] = 1, 없으면 0을 넣는다. 아래는 간선 (A,B), (A,C), (B,C), (B,D)가 있는 무방향 그래프의 인접 행렬이다.\n\n```\n     A  B  C  D\nA  [ 0  1  1  0 ]\nB  [ 1  0  1  1 ]\nC  [ 1  1  0  0 ]\nD  [ 0  1  0  0 ]\n```\n\n```fig 본문 예시의 무방향 그래프와 인접 행렬: B에 연결된 간선 3개가 B행의 1 세 개로 나타난다\n<svg viewBox=\"0 0 380 210\">\n  <line x1=\"68\" y1=\"50\" x2=\"132\" y2=\"50\"/>\n  <line x1=\"50\" y1=\"68\" x2=\"50\" y2=\"132\"/>\n  <line x1=\"150\" y1=\"68\" x2=\"150\" y2=\"132\"/>\n  <line x1=\"137.3\" y1=\"62.7\" x2=\"62.7\" y2=\"137.3\"/>\n  <circle class=\"f-paper\" cx=\"50\" cy=\"50\" r=\"18\"/><text x=\"50\" y=\"50\">A</text>\n  <circle class=\"f-mark\" cx=\"150\" cy=\"50\" r=\"18\"/><text x=\"150\" y=\"50\">B</text>\n  <circle class=\"f-paper\" cx=\"50\" cy=\"150\" r=\"18\"/><text x=\"50\" y=\"150\">C</text>\n  <circle class=\"f-paper\" cx=\"150\" cy=\"150\" r=\"18\"/><text x=\"150\" y=\"150\">D</text>\n  <text class=\"t-sm t-pencil\" x=\"100\" y=\"190\">간선 4개 = 1의 개수 8 ÷ 2</text>\n  <rect class=\"f-mark s-none\" x=\"236\" y=\"78\" width=\"112\" height=\"28\"/>\n  <rect x=\"236\" y=\"50\" width=\"112\" height=\"112\"/>\n  <text class=\"t-b\" x=\"250\" y=\"36\">A</text><text class=\"t-b\" x=\"278\" y=\"36\">B</text><text class=\"t-b\" x=\"306\" y=\"36\">C</text><text class=\"t-b\" x=\"334\" y=\"36\">D</text>\n  <text class=\"t-b\" x=\"222\" y=\"64\">A</text><text class=\"t-b\" x=\"222\" y=\"92\">B</text><text class=\"t-b\" x=\"222\" y=\"120\">C</text><text class=\"t-b\" x=\"222\" y=\"148\">D</text>\n  <text class=\"t-mono\" x=\"250\" y=\"64\">0</text><text class=\"t-mono\" x=\"278\" y=\"64\">1</text><text class=\"t-mono\" x=\"306\" y=\"64\">1</text><text class=\"t-mono\" x=\"334\" y=\"64\">0</text>\n  <text class=\"t-mono\" x=\"250\" y=\"92\">1</text><text class=\"t-mono\" x=\"278\" y=\"92\">0</text><text class=\"t-mono\" x=\"306\" y=\"92\">1</text><text class=\"t-mono\" x=\"334\" y=\"92\">1</text>\n  <text class=\"t-mono\" x=\"250\" y=\"120\">1</text><text class=\"t-mono\" x=\"278\" y=\"120\">1</text><text class=\"t-mono\" x=\"306\" y=\"120\">0</text><text class=\"t-mono\" x=\"334\" y=\"120\">0</text>\n  <text class=\"t-mono\" x=\"250\" y=\"148\">0</text><text class=\"t-mono\" x=\"278\" y=\"148\">1</text><text class=\"t-mono\" x=\"306\" y=\"148\">0</text><text class=\"t-mono\" x=\"334\" y=\"148\">0</text>\n  <text class=\"t-sm t-pencil\" x=\"292\" y=\"190\">B행의 1 = 3개 = B의 차수</text>\n</svg>\n```\n\n- 무방향 그래프의 인접 행렬은 대각선을 기준으로 대칭이다. 간선 하나가 (i, j)와 (j, i) 두 칸에 기록되기 때문이다.\n- 무방향 그래프에서 i행에 있는 1의 개수는 정점 i의 차수이다. 위 예에서 B의 차수는 3이다.\n- 무방향 그래프의 간선 수 = 행렬 전체 1의 개수 ÷ 2 이다. 위 예는 8 ÷ 2 = 4개이다.\n- 방향 그래프는 A[i][j] = 1이 i→j 간선을 뜻하도록 만들면 i행의 합이 진출 차수, j열의 합이 진입 차수가 된다.\n- 가중치 그래프는 1 대신 가중치 값을 넣는다.\n- 두 정점 사이에 간선이 있는지 바로 알 수 있지만, 간선 수와 관계없이 항상 n²칸이 필요하다. 간선이 적은 그래프는 정점마다 인접한 정점을 연결 리스트로 잇는 인접 리스트(Adjacency List)가 공간을 덜 쓴다.\n\n## 신장 트리 (Spanning Tree)\n신장 트리는 연결 그래프의 모든 정점을 포함하면서 사이클이 없는 부분 그래프(트리)이다.\n- 정점이 n개이면 신장 트리의 간선은 항상 n-1개이다.\n- 한 그래프에서 서로 다른 신장 트리가 여러 개 나올 수 있다.\n- 신장 트리에 간선을 하나 더하면 사이클이 생기고, 하나를 빼면 연결이 끊긴다.\n\n최소 비용 신장 트리(MST, Minimum Spanning Tree)는 가중치 그래프의 신장 트리 가운데 간선 가중치의 합이 가장 작은 것이다. 통신망·도로망을 가장 적은 비용으로 모두 연결하는 문제에 쓴다.\n- 크루스칼(Kruskal) 알고리즘: 간선을 가중치가 작은 순서로 살피면서 사이클을 만들지 않는 간선만 골라, 간선이 n-1개가 될 때까지 추가한다.\n- 프림(Prim) 알고리즘: 한 정점에서 출발해, 지금까지 만든 트리와 바깥 정점을 잇는 간선 중 가장 가벼운 간선을 하나씩 붙여 나간다.\n\n## 그래프 탐색\n깊이 우선 탐색(DFS, Depth First Search)은 한 방향으로 갈 수 있는 데까지 들어갔다가 되돌아오는 방식으로 스택(또는 재귀 호출)을 쓴다. 너비 우선 탐색(BFS, Breadth First Search)은 시작 정점에서 가까운 정점부터 차례로 방문하는 방식으로 큐를 쓴다. 두 방법 모두 연결 그래프에서 신장 트리를 하나 만들어 낼 수 있다.\n\n> 암기: 최대 간선 수는 무방향 n(n-1)/2, 방향 n(n-1). 신장 트리의 간선 수는 n-1.",
   "keyPoints": [
    "정점이 n개인 무방향 그래프의 최대 간선 수는 n(n-1)/2, 방향 그래프는 n(n-1)이다.",
    "무방향 그래프의 인접 행렬은 대칭이고, 행렬 속 1의 총개수를 2로 나누면 간선 수이다.",
    "무방향 그래프에서 모든 정점의 차수를 합하면 간선 수의 2배이다.",
    "신장 트리는 모든 정점을 포함하고 사이클이 없는 부분 그래프이며, 정점이 n개이면 간선은 n-1개이다.",
    "최소 비용 신장 트리는 크루스칼(가벼운 간선부터, 사이클이 생기면 제외)이나 프림 알고리즘으로 구한다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Spanning tree",
     "url": "https://en.wikipedia.org/wiki/Spanning_tree"
    },
    {
     "title": "Wikipedia - Adjacency matrix",
     "url": "https://en.wikipedia.org/wiki/Adjacency_matrix"
    },
    {
     "title": "Wikipedia - Kruskal's algorithm",
     "url": "https://en.wikipedia.org/wiki/Kruskal%27s_algorithm"
    }
   ]
  },
  {
   "id": "gw3-u02-c09",
   "summary": "프로그래밍 언어는 출제기준에서 절차적·객체지향·스크립트·선언형 언어로 나뉜다. 각 분류의 특징과 대표 언어를 짝짓는 문제가 주로 나온다.",
   "body": "## 네 가지 분류\n2027년 출제기준의 '언어특성 활용'은 프로그래밍 언어를 절차적 언어, 객체지향 언어, 스크립트 언어, 선언형 언어로 나눈다. 요즘 언어는 여러 방식을 함께 지원하는 경우가 많으므로(예: Python, C++), 시험에서는 그 언어의 대표적인 특징을 기준으로 분류한다.\n\n| 분류 | 핵심 생각 | 대표 언어 |\n|---|---|---|\n| 절차적 언어 | 처리 순서(어떻게, How)를 명령문으로 차례대로 기술 | C, ALGOL, COBOL, FORTRAN, Pascal, BASIC |\n| 객체지향 언어 | 데이터와 기능을 묶은 객체끼리 메시지를 주고받으며 동작 | Java, C++, C#, Smalltalk |\n| 스크립트 언어 | 소스 코드를 컴파일 없이 인터프리터가 바로 해석·실행 | JavaScript, PHP, Python, 쉘 스크립트 |\n| 선언형 언어 | 원하는 결과(무엇, What)를 기술하고 처리 방법은 시스템에 맡김 | Prolog, LISP, Haskell, SQL, HTML |\n\n## 절차적 언어 (Procedural Language)\n프로그램을 순서대로 실행되는 명령문과, 반복되는 처리를 묶은 프로시저(함수·서브루틴) 호출로 구성한다. 문제를 작은 단위로 나누는 하향식 설계를 쓰고, 데이터와 이를 처리하는 함수가 분리되어 있다.\n- 장점: 실행 흐름이 직관적이고, 컴퓨터의 처리 구조와 비슷해 실행 속도가 빠르다.\n- 단점: 여러 함수가 데이터를 공유하므로 프로그램이 커질수록 유지보수와 재사용이 어렵다.\n- C: 벨 연구소의 데니스 리치가 개발했다. UNIX 운영체제 작성에 쓰였고, 포인터로 메모리에 직접 접근할 수 있어 시스템 프로그래밍에 많이 쓴다.\n- ALGOL: 알고리즘 표현용 언어(Algorithmic Language)로, begin~end 블록 구조를 도입해 Pascal, C 등 이후 언어에 큰 영향을 주었다.\n- COBOL: 사무·업무 처리용 언어(Common Business-Oriented Language)이다.\n- FORTRAN: IBM이 개발한 초기 고급 언어로, 과학·수치 계산용이다.\n\n## 객체지향 언어 (Object-Oriented Language)\n현실의 대상을 속성(데이터)과 메서드(기능)를 가진 객체로 표현하고, 객체 사이의 메시지로 프로그램을 구성한다. 캡슐화·상속·다형성을 지원해 재사용과 확장, 유지보수가 쉽다.\n- Smalltalk: 제록스 PARC에서 개발된 순수 객체지향 언어로, 숫자와 문자까지 모든 값이 객체이다.\n- C++: C 언어에 클래스 등 객체지향 기능을 더한 언어이다.\n- Java: 썬 마이크로시스템즈가 개발했다. 소스를 바이트코드로 컴파일하고 JVM(자바 가상 머신)이 실행하므로 운영체제에 독립적이다. 클래스의 다중 상속은 지원하지 않고 인터페이스로 보완한다.\n- C#: 마이크로소프트의 .NET 환경용 객체지향 언어이다.\n\n## 스크립트 언어 (Script Language)\n이미 있는 프로그램이나 웹 페이지 등을 제어하기 위해 쓰는 언어로, 대부분 소스 코드를 한 줄씩 해석해 실행하는 인터프리터 방식이다. 컴파일 과정이 없어 작성과 수정이 빠르지만, 미리 기계어로 번역해 두는 컴파일 언어보다 실행 속도는 느린 편이다.\n- JavaScript: 웹 브라우저에서 실행되어 웹 페이지의 동작을 제어하는 언어(클라이언트 측 스크립트)이다. 이름은 비슷하지만 Java와는 다른 언어이다.\n- PHP, JSP, ASP: 웹 서버에서 실행되어 동적인 웹 페이지를 만드는 서버 측 스크립트이다.\n- Python: 귀도 반 로섬이 만든 인터프리터 언어로, 문법이 간결하고 들여쓰기로 블록을 구분하며 객체지향도 지원한다.\n- 쉘 스크립트: UNIX·Linux 쉘 명령어를 모아 작업을 자동화한다.\n\n## 선언형 언어 (Declarative Language)\n절차적 언어가 \"어떻게(How)\" 처리할지를 단계별로 쓰는 것과 달리, 선언형 언어는 \"무엇(What)\"을 원하는지만 기술하고 구체적인 처리 순서는 언어 처리 시스템이 정한다.\n\n| 종류 | 특징 | 대표 언어 |\n|---|---|---|\n| 함수형 언어 | 수학의 함수를 조합하고 재귀를 많이 쓰며, 변수 값 변경 같은 부수 효과를 줄인다 | LISP, Haskell |\n| 논리형 언어 | 사실(Fact)과 규칙(Rule)으로 관계를 정의하고 질의(Query)로 답을 찾는다 | Prolog |\n| 그 밖의 선언형 언어 | 원하는 데이터나 문서 구조만 기술한다 | SQL(데이터 질의), HTML(웹 문서 구조) |\n\n- LISP: 존 매카시가 개발한 리스트 처리(List Processing) 언어로, 괄호를 쓴 전위 표기 문법이며 인공지능 연구에 많이 쓰였다.\n- Prolog: 논리식을 바탕으로 하는 논리형 언어로, 인공지능과 자연어 처리(계산 언어학) 분야에서 쓰였다.\n- Haskell: 순수 함수형 언어이다.\n- SQL은 어떤 조건의 데이터를 원하는지만 쓰고 검색 방법은 DBMS가 정하므로 선언형이다.\n\n## 컴파일러와 인터프리터\n| 구분 | 컴파일러(Compiler) | 인터프리터(Interpreter) |\n|---|---|---|\n| 번역 단위 | 프로그램 전체를 한 번에 번역 | 한 줄(문장)씩 해석하며 바로 실행 |\n| 목적 프로그램 | 생성한다 | 생성하지 않는다 |\n| 실행 속도 | 빠르다 | 느리다 |\n| 대표 언어 | C, C++ | Python, JavaScript |\n\n> 암기: 절차적은 How, 선언형은 What. 선언형 대표는 SQL·Prolog·LISP·Haskell·HTML.",
   "keyPoints": [
    "절차적 언어는 처리 순서(How)를 명령문과 함수로 차례대로 기술하며 C, ALGOL, COBOL, FORTRAN이 대표적이다.",
    "객체지향 언어는 객체와 메시지로 프로그램을 구성하며 Java, C++, C#, Smalltalk가 대표적이다.",
    "스크립트 언어는 대부분 인터프리터 방식으로 실행되며 JavaScript(브라우저), PHP·JSP·ASP(웹 서버), Python, 쉘 스크립트가 있다.",
    "선언형 언어는 원하는 결과(What)만 기술하며 함수형(LISP, Haskell), 논리형(Prolog), SQL, HTML이 있다.",
    "Prolog는 사실과 규칙으로 관계를 정의하고 질의로 답을 찾는 논리형 언어이다."
   ],
   "sources": [
    {
     "title": "IT위키 - 절차적 프로그래밍",
     "url": "https://www.itwiki.kr/w/%EC%A0%88%EC%B0%A8%EC%A0%81_%ED%94%84%EB%A1%9C%EA%B7%B8%EB%9E%98%EB%B0%8D"
    },
    {
     "title": "IT위키 - 스크립트 언어",
     "url": "https://www.itwiki.kr/w/%EC%8A%A4%ED%81%AC%EB%A6%BD%ED%8A%B8_%EC%96%B8%EC%96%B4"
    },
    {
     "title": "Wikipedia - Prolog",
     "url": "https://en.wikipedia.org/wiki/Prolog"
    }
   ]
  },
  {
   "id": "gw3-u02-c10",
   "summary": "Java는 클래스로 객체를 만들고 상속·오버라이딩·인터페이스로 확장하는 객체지향 언어이다. 생성자 호출 순서, 오버로딩과 오버라이딩의 구분, 접근 제어자 범위, static 변수 공유가 코드 결과 문제와 개념 문제로 자주 나온다.",
   "body": "## 클래스와 객체\n클래스(Class)는 객체를 만들기 위한 설계도이고, 객체(Object, 인스턴스)는 `new`로 클래스를 바탕으로 메모리에 만든 실체이다. 클래스는 필드(멤버 변수), 메서드(멤버 함수), 생성자로 구성된다.\n\n```java\nclass Car {\n    String name;               // 필드\n    int speed;                 // 값을 넣지 않으면 기본값 0\n    Car(String name) {         // 생성자: 클래스 이름과 같고 반환형이 없다\n        this.name = name;      // this = 지금 만들어지는 객체 자신\n    }\n    void accel(int v) {        // 메서드\n        speed += v;\n    }\n}\n// 사용\nCar c = new Car(\"K5\");   // 객체 생성, 이때 생성자가 자동 호출된다\nc.accel(30);             // c.speed는 30이 된다\n```\n\n- 생성자(Constructor)는 클래스 이름과 같고 반환형을 쓰지 않으며, new로 객체를 만들 때 자동으로 호출되어 필드를 초기화한다.\n- 클래스에 생성자를 하나도 쓰지 않으면 컴파일러가 매개변수 없는 기본 생성자를 자동으로 넣는다. 생성자를 하나라도 직접 정의하면 기본 생성자는 자동으로 만들어지지 않는다.\n- 필드는 값을 넣지 않으면 기본값(int는 0, boolean은 false, 참조형은 null)을 가진다.\n- `this`는 현재 객체 자신을 가리킨다. 생성자 안에서 `this(...)`라고 쓰면 같은 클래스의 다른 생성자를 호출한다.\n\n## 상속과 super\n`class 자식 extends 부모`로 부모 클래스의 필드와 메서드를 물려받는다. Java의 클래스는 부모 클래스를 하나만 가질 수 있다(단일 상속).\n- 자식 객체를 만들면 부모 생성자가 먼저 실행되고 자식 생성자가 나중에 실행된다. 자식 생성자에 `super(...)`나 `this(...)` 호출이 없으면 컴파일러가 생성자 맨 앞에 `super()`를 자동으로 넣기 때문이다.\n- `super(...)`는 부모 생성자를, `super.메서드()`는 부모 쪽에 정의된 메서드를 호출한다.\n\n```java\nclass Parent {\n    Parent() { System.out.print(\"P\"); }\n}\nclass Child extends Parent {\n    Child() { System.out.print(\"C\"); }   // 첫 줄에 super()가 자동으로 들어간다\n}\n// new Child(); 를 실행하면 PC 가 출력된다\n```\n\n## 오버로딩과 오버라이딩\n| 구분 | 오버로딩(Overloading) | 오버라이딩(Overriding) |\n|---|---|---|\n| 의미 | 같은 이름의 메서드를 여러 개 정의 | 부모에게 물려받은 메서드를 자식이 다시 정의 |\n| 관계 | 같은 클래스 안(상속받은 메서드 포함) | 상속 관계(부모-자식) |\n| 메서드 이름 | 같다 | 같다 |\n| 매개변수 | 개수나 자료형이 달라야 한다 | 같아야 한다 |\n| 반환형 | 반환형만 다른 것으로는 오버로딩이 되지 않는다 | 같아야 한다(참조형은 하위 타입도 허용) |\n\n- 오버라이딩한 메서드의 접근 제어자는 부모 메서드보다 좁게 만들 수 없다.\n- 부모 타입 변수에 자식 객체를 담아도(`Parent p = new Child();`) 오버라이딩된 메서드를 호출하면 실제 객체인 자식의 메서드가 실행된다. 이를 동적 바인딩이라 한다.\n- 부모 클래스의 메서드 안에서 호출한 메서드라도, 그 메서드가 자식에서 오버라이딩되어 있으면 실제 객체(자식)의 메서드가 실행된다.\n\n## 추상 클래스와 인터페이스\n| 구분 | 추상 클래스 | 인터페이스 |\n|---|---|---|\n| 선언 | abstract class | interface |\n| new로 객체 생성 | 불가 | 불가 |\n| 구성 | 일반 필드, 일반 메서드, 추상 메서드를 함께 가질 수 있다 | 필드는 자동으로 public static final 상수가 되고, 메서드는 자동으로 public이다. 주로 추상 메서드를 두며 Java 8부터 default·static 메서드도 둘 수 있다 |\n| 상속 키워드 | extends (클래스는 하나만) | implements (여러 개 가능) |\n\n- 추상 메서드는 `abstract void draw();`처럼 몸체 없이 선언만 한 메서드이다.\n- 추상 클래스를 상속한 클래스는 추상 메서드를 모두 구현해야 한다. 하나라도 구현하지 않으면 그 클래스도 abstract로 선언해야 한다.\n\n## 접근 제어자\n| 제어자 | 같은 클래스 | 같은 패키지 | 다른 패키지의 자식 클래스 | 그 밖의 모든 곳 |\n|---|---|---|---|---|\n| public | O | O | O | O |\n| protected | O | O | O | X |\n| default(생략) | O | O | X | X |\n| private | O | X | X | X |\n\n허용 범위는 public > protected > default > private 순이다.\n\n## static과 final\n- static 필드(클래스 변수)는 객체마다 따로 생기지 않고 클래스에 하나만 있어 모든 객체가 공유한다. `클래스이름.필드`로 접근한다.\n- static 메서드는 객체를 만들지 않고 `클래스이름.메서드()`로 호출하며, 그 안에서 this나 인스턴스 필드를 직접 쓸 수 없다.\n- final 변수는 값을 바꿀 수 없는 상수, final 메서드는 오버라이딩할 수 없는 메서드, final 클래스는 상속할 수 없는 클래스이다.\n\n> 암기: 생성자 실행은 부모 → 자식. 오버로딩은 매개변수가 달라야 하고, 오버라이딩은 매개변수가 같아야 한다.",
   "keyPoints": [
    "생성자는 클래스 이름과 같고 반환형이 없으며, 생성자를 하나도 정의하지 않으면 매개변수 없는 기본 생성자가 자동으로 추가된다.",
    "자식 객체를 생성하면 부모 생성자가 먼저 실행된다(super(...)나 this(...) 호출이 없는 생성자에는 맨 앞에 super()가 자동 삽입).",
    "오버로딩은 같은 이름에 매개변수의 개수·자료형이 다른 메서드를 여러 개 두는 것이고, 오버라이딩은 상속받은 메서드를 같은 이름·같은 매개변수로 재정의하는 것이다.",
    "추상 클래스와 인터페이스는 new로 객체를 만들 수 없고, 클래스는 extends로 하나만, 인터페이스는 implements로 여러 개 구현할 수 있다.",
    "접근 범위는 public > protected > default > private 순이며, protected는 같은 패키지와 다른 패키지의 자식 클래스에서 접근할 수 있다.",
    "static 필드는 모든 객체가 하나를 공유하고, final은 변수 값 변경·메서드 오버라이딩·클래스 상속을 막는다."
   ],
   "sources": [
    {
     "title": "Oracle Java Tutorials - Controlling Access to Members of a Class",
     "url": "https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html"
    },
    {
     "title": "Oracle Java Tutorials - Abstract Methods and Classes",
     "url": "https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html"
    }
   ]
  },
  {
   "id": "gw3-u02-c11",
   "summary": "Python은 들여쓰기로 블록을 구분하는 인터프리터 언어로, 리스트·튜플·딕셔너리·세트와 슬라이싱, range, 함수·람다, 클래스가 기본 문법의 핵심이다. 짧은 코드의 출력값을 묻는 문제가 주로 나온다.",
   "body": "## Python의 기본 특징\n- 인터프리터 언어이며, 변수를 선언할 때 자료형을 쓰지 않는다(값에 따라 자료형이 정해지는 동적 타이핑).\n- 중괄호 대신 들여쓰기로 블록을 구분한다. if, for, def, class 줄 끝에는 콜론(:)을 붙인다.\n- 대소문자를 구분하고, 주석은 #으로 시작한다.\n\n## 컬렉션 자료형\n| 자료형 | 표기 예 | 순서(인덱스) | 값 변경 | 중복 |\n|---|---|---|---|---|\n| 리스트(list) | [1, 2, 3] | 있음 | 가능 | 허용 |\n| 튜플(tuple) | (1, 2, 3) | 있음 | 불가 | 허용 |\n| 딕셔너리(dict) | {'a': 1, 'b': 2} | 키로 접근 | 가능 | 키는 중복 불가 |\n| 세트(set) | {1, 2, 3} | 없음 | 가능 | 불가 |\n\n- 튜플은 만든 뒤 요소를 바꿀 수 없다. `t[0] = 5`는 오류(TypeError)가 난다.\n- 세트는 중복을 자동으로 없앤다. `{1, 2, 2, 3}`의 원소는 3개이다. 빈 세트는 `set()`으로 만든다. `{}`는 빈 딕셔너리이다.\n- 딕셔너리에 이미 있는 키로 값을 넣으면 기존 값이 바뀌고, 없는 키로 넣으면 새로 추가된다.\n\n주요 메서드\n- 리스트: `append(x)` 끝에 추가, `insert(i, x)` i 위치에 삽입, `remove(x)` 처음 나오는 x 삭제, `pop()` 마지막 요소를 꺼내 반환, `pop(i)` i번째 요소를 꺼내 반환, `sort()` 정렬, `reverse()` 순서 뒤집기, `index(x)` 위치, `count(x)` 개수\n- 딕셔너리: `keys()` 키 목록, `values()` 값 목록, `items()` (키, 값) 쌍 목록, `get(키, 기본값)` 키가 없으면 기본값 반환\n- 세트: `add(x)` 추가, `remove(x)` 삭제, 합집합 `a | b`, 교집합 `a & b`, 차집합 `a - b`\n- 공통: `len()` 길이, `sum()` 합계, `max()`, `min()`\n\n## 인덱싱과 슬라이싱\n문자열·리스트·튜플은 0부터 시작하는 인덱스를 쓰고, 음수 인덱스 -1은 마지막 요소이다. 슬라이싱 `s[시작:끝:간격]`은 끝 위치를 포함하지 않는다.\n\n```python\na = [10, 20, 30, 40, 50]\na[1:4]     # [20, 30, 40]  인덱스 1, 2, 3\na[:2]      # [10, 20]      처음부터 인덱스 1까지\na[-2:]     # [40, 50]      뒤에서 두 번째부터 끝까지\na[::2]     # [10, 30, 50]  2칸 간격\n\"Python\"[::-1]   # 'nohtyP'  역순\n```\n\n## range\n`range(끝)`, `range(시작, 끝)`, `range(시작, 끝, 간격)` 형태이며 끝 값은 포함하지 않는다.\n\n```python\nlist(range(5))          # [0, 1, 2, 3, 4]\nlist(range(1, 10, 3))   # [1, 4, 7]\nlist(range(5, 0, -2))   # [5, 3, 1]\n```\n\n## 입력과 출력\n- `input()`은 입력을 항상 문자열(str)로 돌려준다. 숫자로 쓰려면 `int(input())`처럼 변환한다. 한 줄에 여러 값을 받을 때는 `a, b = map(int, input().split())`를 쓴다.\n- `print(값1, 값2, sep=' ', end='\\n')`: 값 사이에는 sep(기본값 공백)을, 출력 끝에는 end(기본값 줄바꿈)를 붙인다.\n\n```python\nprint(1, 2, 3)              # 1 2 3\nprint(1, 2, 3, sep='-')     # 1-2-3\nprint('A', end='')          # 줄을 바꾸지 않음\nprint('B')                  # 앞 줄에 이어서 AB 가 된다\n```\n\n## 함수와 람다\n```python\ndef add(a, b=10):        # b는 기본값 매개변수\n    return a + b\n\nadd(1)        # 11\nadd(1, 2)     # 3\n\ndouble = lambda x: x * 2     # 이름 없는 한 줄 함수\ndouble(5)                    # 10\nlist(map(lambda x: x + 1, [1, 2, 3]))         # [2, 3, 4]\nlist(filter(lambda x: x % 2 == 0, [1, 2, 3, 4]))   # [2, 4]\n```\n\n- `def`로 함수를 정의하고 `return`으로 값을 돌려준다. return이 없으면 None을 반환한다.\n- 람다(lambda)는 `lambda 매개변수: 식` 형태의 이름 없는 함수로, 식의 결과가 곧 반환값이다.\n- `return a, b`처럼 여러 값을 반환하면 튜플로 묶여 반환된다.\n\n## 클래스\n```python\nclass Dog:\n    kind = \"dog\"                   # 클래스 변수(모든 객체 공유)\n    def __init__(self, name):      # 생성자: 객체를 만들 때 자동 호출\n        self.name = name           # 인스턴스 변수\n    def bark(self):                # 메서드의 첫 매개변수는 self\n        return self.name + \"!\"\n\nd = Dog(\"Bo\")      # new 없이 클래스 이름으로 객체 생성\nprint(d.bark())    # Bo!\n```\n\n- `__init__`이 생성자이고, `self`는 메서드를 호출한 객체 자신이다. 메서드를 정의할 때는 self를 첫 매개변수로 쓰지만 호출할 때는 넘기지 않는다.\n- 상속은 `class Puppy(Dog):`처럼 괄호 안에 부모 클래스를 쓰고, 부모 생성자는 `super().__init__(...)`로 호출한다.\n\n> 주의: 슬라이싱과 range는 끝 값을 포함하지 않는다. input()의 결과는 숫자를 입력해도 문자열이다.",
   "keyPoints": [
    "리스트는 변경 가능, 튜플은 변경 불가, 세트는 순서가 없고 중복을 허용하지 않으며, 딕셔너리는 키-값 쌍으로 키가 중복될 수 없다.",
    "슬라이싱 s[시작:끝:간격]과 range(시작, 끝, 간격)는 끝 값을 포함하지 않으며, 음수 인덱스 -1은 마지막 요소이다.",
    "input()은 항상 문자열을 반환하고, print()는 sep로 값 사이 구분자를, end로 끝 문자를 바꾼다.",
    "lambda 매개변수: 식 은 이름 없는 한 줄 함수이며 식의 결과를 반환한다.",
    "클래스의 생성자는 __init__이고, 메서드의 첫 매개변수 self는 호출한 객체 자신이다."
   ],
   "sources": [
    {
     "title": "Python 공식 문서 - Tutorial: Data Structures",
     "url": "https://docs.python.org/3/tutorial/datastructures.html"
    },
    {
     "title": "Python 공식 문서 - Built-in Functions (print, input, range)",
     "url": "https://docs.python.org/3/library/functions.html"
    }
   ]
  },
  {
   "id": "gw3-u02-c12",
   "summary": "라이브러리는 자주 쓰는 함수와 클래스를 미리 모아 둔 것으로, 표준 라이브러리와 외부 라이브러리로 나뉜다. C 표준 헤더와 함수의 짝, printf·scanf 서식 지정자, Java의 System.out과 Scanner 사용법이 출제된다.",
   "body": "## 라이브러리 (Library)\n라이브러리는 자주 쓰는 함수, 클래스, 상수 등을 미리 만들어 모아 둔 것이다. 필요한 것을 가져다 쓰면 개발 시간이 줄고 이미 검증된 코드를 재사용할 수 있다.\n\n| 구분 | 설명 | 예 |\n|---|---|---|\n| 표준 라이브러리 | 언어에 기본으로 포함되어 따로 설치하지 않고 쓴다 | C의 stdio.h·stdlib.h, Java의 java.lang·java.util, Python의 math·random |\n| 외부 라이브러리 | 별도로 내려받아 설치해야 쓸 수 있다 | Python에서 pip로 설치하는 패키지 |\n\nPython에서는 하나의 .py 파일을 모듈(Module), 여러 모듈을 폴더 단위로 묶은 것을 패키지(Package)라고 한다.\n\n언어별 가져오는 방법\n- C: `#include <stdio.h>`처럼 헤더 파일을 포함한다.\n- Java: `import java.util.Scanner;`처럼 패키지의 클래스를 가져온다. String, System, Math가 들어 있는 java.lang 패키지는 import 없이 자동으로 쓸 수 있다.\n- Python: `import math` 또는 `from math import sqrt`\n\n## C 표준 헤더와 주요 함수\n| 헤더 | 용도 | 주요 함수 |\n|---|---|---|\n| stdio.h | 표준 입출력, 파일 입출력 | printf, scanf, getchar, putchar, puts, fopen, fclose |\n| stdlib.h | 메모리 할당, 문자열을 숫자로 변환, 난수, 프로그램 종료 | malloc, free, atoi, atof, rand, srand, abs, exit |\n| string.h | 문자열 처리 | strlen, strcpy, strcat, strcmp, strncpy, memset |\n| math.h | 수학 계산 | sqrt, pow, fabs, ceil, floor, sin, cos, log |\n| ctype.h | 문자 종류 판별·변환 | isdigit, isalpha, toupper, tolower |\n| time.h | 날짜·시간 | time, clock |\n\n- `strlen(s)`: 끝의 널 문자(`\\0`)를 빼고 센 문자열 길이\n- `strcpy(a, b)`: b를 a에 복사, `strcat(a, b)`: a 뒤에 b를 이어 붙임\n- `strcmp(a, b)`: 두 문자열이 같으면 0, a가 사전 순으로 앞서면 음수, 뒤면 양수를 반환\n- `atoi(\"123\")`: 문자열을 정수 123으로 변환\n- 정수의 절댓값 `abs()`는 stdlib.h에, 실수의 절댓값 `fabs()`는 math.h에 있다.\n- `pow(x, y)`(x의 y제곱)와 `sqrt(x)`(제곱근)는 double 값을 반환한다.\n\n## printf 서식 지정자\n| 지정자 | 출력 형태 | 예 |\n|---|---|---|\n| %d | 부호 있는 10진 정수 | 26 → 26 |\n| %u | 부호 없는 10진 정수 | 26 → 26 |\n| %o | 8진 정수 | 26 → 32 |\n| %x, %X | 16진 정수(소문자, 대문자) | 255 → ff, FF |\n| %c | 문자 한 개 | 'A' → A |\n| %s | 문자열 | \"Hi\" → Hi |\n| %f | 실수(소수점 아래 기본 6자리) | 1.5 → 1.500000 |\n| %e | 지수 형식의 실수 | |\n| %ld | long형 정수 | |\n| %% | % 문자 자체 | |\n\n폭과 정밀도는 % 뒤에 숫자로 지정한다.\n\n```c\nprintf(\"[%5d]\\n\", 42);        // [   42]   전체 5칸, 오른쪽 정렬\nprintf(\"[%-5d]\\n\", 42);       // [42   ]   - 는 왼쪽 정렬\nprintf(\"[%05d]\\n\", 42);       // [00042]   빈칸을 0으로 채움\nprintf(\"[%.2f]\\n\", 3.14159);  // [3.14]    소수점 아래 2자리(반올림)\nprintf(\"[%7.2f]\\n\", 3.14159); // [   3.14] 전체 7칸, 소수점 아래 2자리\nprintf(\"[%.3s]\\n\", \"Hello\");  // [Hel]     문자열은 앞 3글자만\n```\n\n주요 이스케이프 문자: `\\n` 줄바꿈, `\\t` 탭, `\\\\` 역슬래시, `\\\"` 큰따옴표, `\\0` 널 문자\n\n## scanf\n```c\nint n;\ndouble d;\nchar name[20];\nscanf(\"%d\", &n);     // 일반 변수 앞에는 주소 연산자 &\nscanf(\"%lf\", &d);    // double형은 %lf\nscanf(\"%s\", name);   // 배열 이름이 곧 주소이므로 & 없이 쓴다\n```\n- scanf는 입력값을 저장할 위치(주소)를 받으므로 일반 변수 앞에 &를 붙인다.\n- `%s`는 공백이 나오기 전까지 한 단어만 읽는다.\n\n## Java의 출력\n| 메서드 | 동작 |\n|---|---|\n| System.out.print() | 출력 후 줄을 바꾸지 않는다 |\n| System.out.println() | 출력 후 줄을 바꾼다 |\n| System.out.printf() | C와 비슷한 서식(%d, %s, %f)으로 출력하며, 줄바꿈은 %n |\n\n문자열과 `+`를 함께 쓰면 왼쪽부터 계산하며, 문자열이 나온 뒤의 `+`는 덧셈이 아니라 문자열 연결이다.\n\n```java\nSystem.out.println(\"A\" + 1 + 2);     // A12\nSystem.out.println(1 + 2 + \"A\");     // 3A\nSystem.out.println(\"A\" + (1 + 2));   // A3  괄호 안을 먼저 계산\n```\n\n## Java의 입력: Scanner\nScanner는 java.util 패키지에 있어 import가 필요하며, 입력을 공백 기준으로 나누어(토큰) 읽는다.\n\n```java\nimport java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);   // 키보드(표준 입력)에서 읽음\n        int n = sc.nextInt();\n        System.out.println(n * 2);\n        sc.close();\n    }\n}\n```\n\n| 메서드 | 읽는 값 |\n|---|---|\n| nextInt() | 정수(int) |\n| nextDouble() | 실수(double) |\n| next() | 공백 전까지의 한 단어(String) |\n| nextLine() | 줄바꿈 전까지 한 줄 전체(String) |\n\nnextInt()로 읽을 때 숫자가 아닌 값이 들어오면 InputMismatchException이 발생한다.\n\n> 암기: strlen·strcpy·strcmp는 string.h, malloc·atoi·rand는 stdlib.h, sqrt·pow는 math.h. %o는 8진수, %x는 16진수.",
   "keyPoints": [
    "표준 라이브러리는 언어에 기본 포함되어 바로 쓰고, 외부 라이브러리는 별도로 설치해야 쓴다.",
    "C 헤더: stdio.h(printf·scanf), stdlib.h(malloc·free·atoi·rand), string.h(strlen·strcpy·strcat·strcmp), math.h(sqrt·pow·fabs).",
    "printf에서 %d는 10진, %o는 8진, %x는 16진 정수, %c는 문자, %s는 문자열, %f는 실수(기본 소수 6자리)를 출력한다.",
    "%5d는 5칸 오른쪽 정렬, %-5d는 왼쪽 정렬, %05d는 빈칸을 0으로 채우고, %.2f는 소수점 아래 2자리까지 출력한다.",
    "scanf는 변수의 주소를 받으므로 일반 변수 앞에 &를 붙이고, 문자 배열에는 붙이지 않는다.",
    "Java는 System.out.print/println/printf로 출력하고, java.util.Scanner의 nextInt·next·nextLine으로 입력받는다."
   ],
   "sources": [
    {
     "title": "cppreference - C Standard Library headers",
     "url": "https://en.cppreference.com/w/c/header"
    },
    {
     "title": "cppreference - printf, fprintf, sprintf",
     "url": "https://en.cppreference.com/w/c/io/fprintf"
    },
    {
     "title": "Java SE 21 API - java.util.Scanner",
     "url": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Scanner.html"
    }
   ]
  },
  {
   "id": "gw3-u02-c13",
   "summary": "예외 처리는 실행 중 생기는 예외 상황을 잡아 프로그램이 비정상 종료되지 않게 하는 기법이고, 프로토타입(함수 원형)은 C에서 함수를 호출하기 전에 그 형태를 컴파일러에 알려 주는 선언이다. try-catch-finally의 실행 흐름과 주요 예외 클래스가 자주 나온다.",
   "body": "## 예외와 예외 처리\n예외(Exception)는 프로그램 실행 중에 발생해 정상적인 흐름을 중단시키는 예기치 않은 상황이다. 정수를 0으로 나누기, 배열 범위를 벗어난 접근, 없는 파일 열기, 숫자가 아닌 문자열을 숫자로 바꾸기 등이 있다. 예외 처리(Exception Handling)는 이런 상황을 잡아서 대처 코드를 실행해 프로그램이 비정상 종료되지 않게 하는 것이다.\n\nJava에서 Error는 메모리 부족처럼 프로그램이 예상하거나 복구하기 어려운 심각한 문제이고, Exception은 프로그램 안에서 잡아 처리할 수 있는 문제이다. C 언어에는 try-catch 문법이 없어서, 함수의 반환값(예: fopen이 실패하면 NULL 반환)을 검사해 오류를 처리한다.\n\n## Java의 try-catch-finally\n```java\ntry {\n    // 예외가 발생할 수 있는 코드\n} catch (ArithmeticException e) {\n    // ArithmeticException이 발생했을 때 실행\n} catch (Exception e) {\n    // 그 밖의 예외가 발생했을 때 실행\n} finally {\n    // 예외 발생 여부와 관계없이 항상 실행\n}\n```\n\n실행 흐름\n1. try 블록에서 예외가 발생하면 그 아래 문장은 실행하지 않고, 위에서부터 예외 종류가 맞는 첫 번째 catch 블록 하나만 실행한다.\n2. 예외가 발생하지 않으면 catch 블록은 모두 건너뛴다.\n3. finally 블록은 예외가 발생하든 안 하든, try나 catch 안에서 return을 만나도 항상 실행된다(실행 중 JVM 자체가 종료되는 경우는 예외).\n4. try-catch 문이 끝나면 그 다음 문장으로 정상 진행한다.\n5. 맞는 catch가 없으면 예외는 그 메서드를 호출한 쪽으로 넘어가고, 끝까지 처리되지 않으면 프로그램이 비정상 종료된다.\n\n- catch는 위에서부터 검사하므로 하위(구체적인) 예외를 먼저, 상위 예외(Exception)를 나중에 쓴다. `catch (Exception e)`를 먼저 쓰고 그 아래에 하위 예외의 catch를 쓰면 도달할 수 없는 코드가 되어 컴파일 오류가 난다.\n- `throw`는 예외를 직접 발생시키는 문장이고(`throw new IllegalArgumentException(\"음수\");`), `throws`는 메서드 선언부에 붙여 그 메서드에서 생길 수 있는 예외의 처리를 호출한 쪽에 넘긴다는 뜻이다.\n\n## Java의 주요 예외 클래스\n| 예외 클래스 | 발생 상황 |\n|---|---|\n| ArithmeticException | 정수를 0으로 나눔 |\n| ArrayIndexOutOfBoundsException | 배열의 인덱스 범위를 벗어남 |\n| NullPointerException | null인 참조 변수로 필드나 메서드에 접근 |\n| NumberFormatException | 숫자로 바꿀 수 없는 문자열을 변환(`Integer.parseInt(\"abc\")`) |\n| ClassCastException | 변환할 수 없는 자료형으로 형 변환 |\n| InputMismatchException | Scanner로 입력받은 값의 형식이 맞지 않음 |\n| FileNotFoundException | 열려는 파일이 없음 (IOException의 하위 클래스) |\n| IOException | 입출력 작업 중 오류 |\n| ClassNotFoundException | 지정한 클래스를 찾지 못함 |\n\n- 검사 예외(Checked Exception): IOException, FileNotFoundException, ClassNotFoundException처럼 컴파일러가 처리를 강제하는 예외이다. try-catch로 잡거나 throws로 넘기지 않으면 컴파일 오류가 난다.\n- 비검사 예외(Unchecked Exception): RuntimeException과 그 하위 클래스(ArithmeticException, NullPointerException, ArrayIndexOutOfBoundsException, NumberFormatException 등)와 Error는 처리를 강제하지 않는다.\n\n## Python의 예외 처리\n```python\ntry:\n    n = int(\"12a\")\nexcept ValueError:\n    print(\"숫자가 아님\")     # 해당 예외가 발생했을 때\nelse:\n    print(\"정상 변환\")       # 예외가 발생하지 않았을 때만\nfinally:\n    print(\"항상 실행\")       # 언제나\n```\n위 코드는 \"숫자가 아님\"과 \"항상 실행\"을 출력한다. except는 여러 개 둘 수 있고 위에서부터 검사하며, `raise`로 예외를 직접 발생시킨다.\n\n| 예외 | 발생 상황 |\n|---|---|\n| ZeroDivisionError | 0으로 나눔 (`10 / 0`, `10 // 0`) |\n| IndexError | 리스트 인덱스 범위 초과 |\n| KeyError | 딕셔너리에 없는 키로 접근 |\n| ValueError | 자료형은 맞지만 값이 부적절 (`int(\"abc\")`) |\n| TypeError | 자료형이 맞지 않는 연산 (`10 // \"a\"`, `\"1\" + 1`) |\n| NameError | 정의되지 않은 이름 사용 |\n| FileNotFoundError | 없는 파일 열기 |\n\nPython의 `//`는 나눗셈의 몫(소수점 아래 버림)을 구하는 연산자이다.\n\n## 프로토타입 (함수 원형, Function Prototype)\n프로토타입은 C 언어에서 함수를 호출하기 전에 그 함수의 반환형, 이름, 매개변수의 자료형을 컴파일러에 미리 알려 주는 선언문이다. 함수 몸체 없이 세미콜론(;)으로 끝난다.\n\n```c\n#include <stdio.h>\n\nint add(int a, int b);      /* 프로토타입: 몸체 없이 ; 로 끝남 */\n\nint main(void) {\n    printf(\"%d\\n\", add(2, 3));   /* 5 */\n    return 0;\n}\n\nint add(int a, int b) {     /* 함수 정의는 main 뒤에 있어도 된다 */\n    return a + b;\n}\n```\n\n- 컴파일러는 프로토타입을 보고 함수 호출 시 인자의 개수와 자료형이 맞는지 검사하고, 필요하면 인자를 매개변수 자료형으로 변환한다.\n- 함수 정의가 호출하는 곳보다 뒤에 있을 때 앞쪽에 프로토타입을 선언한다.\n- 프로토타입에서는 매개변수 이름을 생략할 수 있다: `int add(int, int);`\n- printf, strlen 같은 라이브러리 함수의 프로토타입은 stdio.h, string.h 같은 헤더 파일 안에 들어 있어서 #include로 가져온다.\n- 소프트웨어 개발 방법론의 '프로토타입 모델'(시제품을 만들어 요구사항을 확인하는 개발 모델)과는 다른 개념이다.\n\n> 암기: finally는 항상 실행된다. catch는 구체적인 예외부터. 프로토타입은 몸체 없이 세미콜론으로 끝나는 함수 선언이다.",
   "keyPoints": [
    "try 블록에서 예외가 나면 나머지 try 문장은 건너뛰고 맞는 첫 catch 하나만 실행하며, finally는 예외 발생이나 return과 관계없이 항상 실행된다.",
    "catch는 위에서부터 검사하므로 하위 예외를 먼저, Exception 같은 상위 예외를 나중에 써야 한다.",
    "ArithmeticException은 정수를 0으로 나눌 때, ArrayIndexOutOfBoundsException은 배열 범위를 벗어날 때, NullPointerException은 null 참조를 사용할 때, NumberFormatException은 숫자가 아닌 문자열을 숫자로 바꿀 때 발생한다.",
    "throw는 예외를 직접 발생시키고, throws는 메서드에서 생길 예외의 처리를 호출한 쪽으로 넘긴다.",
    "Python은 try-except-else-finally를 쓰며, else는 예외가 없을 때만, finally는 항상 실행된다.",
    "C의 함수 프로토타입은 반환형·이름·매개변수 자료형만 적고 세미콜론으로 끝나는 선언으로, 호출 전에 컴파일러가 인자를 검사할 수 있게 한다."
   ],
   "sources": [
    {
     "title": "Oracle Java Tutorials - The finally Block",
     "url": "https://docs.oracle.com/javase/tutorial/essential/exceptions/finally.html"
    },
    {
     "title": "Oracle Java Tutorials - The Catch or Specify Requirement",
     "url": "https://docs.oracle.com/javase/tutorial/essential/exceptions/catchOrDeclare.html"
    },
    {
     "title": "cppreference - Function declarations (C)",
     "url": "https://en.cppreference.com/w/c/language/function_declaration"
    }
   ]
  },
  {
   "id": "gw3-u03-c01",
   "summary": "운영체제는 하드웨어 자원을 관리하고 사용자와 하드웨어를 연결하는 시스템 소프트웨어이다. 운영체제의 목적(처리 능력·반환 시간·사용 가능도·신뢰도), Windows·UNIX·Linux 등의 특징, UNIX의 커널·쉘·유틸리티 구성이 출제된다.",
   "body": "## 운영체제란\n운영체제(OS, Operating System)는 컴퓨터의 하드웨어 자원(CPU, 주기억장치, 입출력장치, 파일 등)을 효율적으로 관리하고, 사용자와 하드웨어 사이에서 인터페이스 역할을 하는 시스템 소프트웨어이다.\n\n주요 기능\n- 프로세스(프로세서) 관리: 실행 중인 프로그램에 CPU를 언제, 얼마 동안 줄지 정한다.\n- 기억장치 관리: 프로그램에 주기억장치 공간을 할당하고 회수한다.\n- 입출력장치 관리와 파일 관리\n- 사용자 인터페이스 제공, 자원 보호, 오류 처리\n\n## 운영체제의 목적 (성능 평가 기준)\n| 기준 | 의미 | 좋아지는 방향 |\n|---|---|---|\n| 처리 능력(Throughput) | 일정 시간 안에 시스템이 처리하는 일의 양 | 향상(클수록 좋음) |\n| 반환 시간(Turn Around Time) | 시스템에 작업을 의뢰한 시간부터 처리가 완료될 때까지 걸린 시간 | 단축(짧을수록 좋음) |\n| 사용 가능도(Availability) | 시스템을 사용할 필요가 있을 때 즉시 사용할 수 있는 정도 | 향상 |\n| 신뢰도(Reliability) | 시스템이 주어진 문제를 정확하게 해결하는 정도 | 향상 |\n\n> 처리 능력·사용 가능도·신뢰도는 높이고, 반환 시간만 줄인다.\n\n## 주요 운영체제의 특징\n### Windows\n마이크로소프트가 개발한 운영체제로, 개인용 컴퓨터에서 널리 쓰인다.\n- GUI(Graphic User Interface): 아이콘과 마우스로 조작한다.\n- 선점형 멀티태스킹(Preemptive Multitasking): 여러 프로그램을 동시에 실행하면서, 운영체제가 각 프로그램의 CPU 사용 시간을 통제해 한 프로그램이 CPU를 독점하지 못하게 한다.\n- PnP(Plug and Play): 하드웨어 장치를 연결하면 운영체제가 자동으로 인식하고 설정한다.\n- OLE(Object Linking and Embedding): 다른 프로그램에서 만든 개체(그림, 표 등)를 현재 문서에 연결하거나 삽입한다.\n\n### UNIX\n1969년 벨 연구소에서 켄 톰프슨, 데니스 리치 등이 개발했다.\n- 대부분 C 언어로 작성되어 다른 하드웨어로 옮기기 쉽다(이식성이 높다).\n- 여러 사용자가 동시에 쓸 수 있는 다중 사용자(Multi-User), 여러 작업을 동시에 처리하는 다중 작업(Multi-Tasking) 운영체제이다.\n- 계층적(트리 구조) 파일 시스템을 쓰고, 장치도 파일처럼 다룬다.\n- 작은 명령어 도구를 파이프로 연결해 복잡한 작업을 처리한다. 서버와 워크스테이션에서 많이 쓰인다.\n\n### Linux\n1991년 리누스 토르발스가 처음 공개한 유닉스 계열 운영체제이다.\n- 소스 코드가 공개된 오픈 소스 소프트웨어로, 누구나 사용·수정·배포할 수 있다(리눅스 커널은 GPL 라이선스).\n- 서버에 많이 쓰이고, 여러 단체가 리눅스 커널에 각종 프로그램을 묶어 만든 배포판(Ubuntu, Fedora 등)이 있다.\n\n### macOS\n애플이 개발한 매킨토시 컴퓨터용 운영체제로, 유닉스 계열(Unix-like) 운영체제이다.\n\n### Android와 iOS\n- Android: 구글이 개발한 스마트폰·태블릿용 운영체제로, 리눅스 커널을 바탕으로 한다. 핵심 소스가 공개된 오픈 소스(AOSP)이며, 앱은 주로 Kotlin이나 Java로 개발한다.\n- iOS: 애플이 개발한 아이폰용 모바일 운영체제이다.\n\n## UNIX 시스템의 구성\n| 구성 요소 | 역할 |\n|---|---|\n| 커널(Kernel) | UNIX의 핵심. 부팅 때 주기억장치에 적재되어 상주하며, 하드웨어를 직접 제어하고 프로세스·기억장치·파일·입출력장치를 관리한다. 하드웨어와 프로그램 사이의 인터페이스 역할을 한다 |\n| 쉘(Shell) | 사용자가 입력한 명령어를 해석해 커널에 전달하는 명령어 해석기(Command Interpreter)로, 사용자와 커널 사이의 인터페이스이다. 종류로 Bourne Shell(sh), C Shell(csh), Korn Shell(ksh), Bash가 있다 |\n| 유틸리티(Utility) | 편집기, 컴파일러, 디버거 등 사용자가 작업에 쓰는 일반 프로그램 |\n\n> 암기: 커널은 핵심(하드웨어 관리, 메모리 상주), 쉘은 명령어 해석기, 유틸리티는 일반 도구.",
   "keyPoints": [
    "운영체제의 목적은 처리 능력 향상, 반환 시간 단축, 사용 가능도 향상, 신뢰도 향상이다.",
    "반환 시간은 작업을 의뢰한 시간부터 처리가 완료될 때까지 걸린 시간이고, 사용 가능도는 필요할 때 즉시 사용할 수 있는 정도이다.",
    "Windows는 GUI, 선점형 멀티태스킹, PnP, OLE를 지원한다.",
    "UNIX는 대부분 C로 작성되어 이식성이 높고, 다중 사용자·다중 작업과 계층적 파일 시스템을 지원한다.",
    "UNIX의 커널은 하드웨어와 자원을 관리하며 메모리에 상주하고, 쉘은 명령어를 해석해 커널에 전달하는 명령어 해석기이다.",
    "Linux는 리누스 토르발스가 만든 오픈 소스 유닉스 계열 OS이고, Android는 구글이 만든 리눅스 커널 기반 모바일 OS이다."
   ],
   "sources": [
    {
     "title": "IT위키 - 운영체제 성능평가 기준",
     "url": "https://itwiki.kr/w/%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C_%EC%84%B1%EB%8A%A5%ED%8F%89%EA%B0%80_%EA%B8%B0%EC%A4%80"
    },
    {
     "title": "Wikipedia - Unix",
     "url": "https://en.wikipedia.org/wiki/Unix"
    },
    {
     "title": "Wikipedia - Kernel (operating system)",
     "url": "https://en.wikipedia.org/wiki/Kernel_(operating_system)"
    }
   ]
  },
  {
   "id": "gw3-u03-c02",
   "summary": "기억장치 관리 전략은 프로그램을 언제 가져오고(반입), 어디에 두고(배치), 무엇을 내보낼지(교체) 정하는 전략이다. 최초·최적·최악 적합 배치 결과, 내부·외부 단편화 계산, 페이징과 세그먼테이션의 차이와 주소 변환이 출제된다.",
   "body": "## 기억장치 관리 전략\n보조기억장치에 있는 프로그램이나 데이터를 주기억장치로 가져와 실행할 때, 언제 가져오고, 어디에 두고, 공간이 부족하면 무엇을 내보낼지를 정하는 전략이다.\n\n| 전략 | 결정하는 것 | 종류 |\n|---|---|---|\n| 반입(Fetch) 전략 | 언제 가져올지 | 요구 반입(Demand Fetch): 실제로 요청될 때 가져옴. 예상 반입(Anticipatory Fetch): 쓰일 것을 미리 예상해 가져옴 |\n| 배치(Placement) 전략 | 주기억장치의 어디에 둘지 | 최초 적합(First Fit), 최적 적합(Best Fit), 최악 적합(Worst Fit) |\n| 교체(Replacement) 전략 | 빈 공간이 없을 때 무엇을 내보낼지 | FIFO, OPT, LRU, LFU, NUR, SCR 등 페이지 교체 알고리즘 |\n\n## 배치 전략\n- 최초 적합(First Fit): 빈 영역을 앞에서부터 찾아, 프로그램이 들어갈 수 있는 첫 번째 영역에 배치한다. 찾는 시간이 짧다.\n- 최적 적합(Best Fit): 들어갈 수 있는 빈 영역 가운데 가장 작은 영역에 배치한다. 배치 후 남는 공간이 가장 작다.\n- 최악 적합(Worst Fit): 들어갈 수 있는 빈 영역 가운데 가장 큰 영역에 배치한다. 남는 공간이 커서 다른 프로그램을 넣을 여지가 생긴다.\n\n예: 빈 영역이 앞에서부터 8KB, 20KB, 12KB, 30KB 순서로 있고 10KB 프로그램을 배치할 때\n\n| 전략 | 선택되는 영역 | 배치 후 남는 공간 |\n|---|---|---|\n| 최초 적합 | 20KB | 10KB |\n| 최적 적합 | 12KB | 2KB |\n| 최악 적합 | 30KB | 20KB |\n\n8KB 영역은 10KB보다 작아 어느 전략에서도 선택되지 않는다.\n\n```fig 빈 영역 8·20·12·30KB에 10KB 프로그램을 둘 때 세 배치 전략이 고르는 영역(파란 부분이 배치된 10KB)\n<svg viewBox=\"0 0 385 232\">\n  <text class=\"t-l t-sm t-pencil\" x=\"20\" y=\"14\">빈 영역 (앞 → 뒤)</text>\n  <rect class=\"f-soft\" x=\"20\" y=\"26\" width=\"36\" height=\"28\"/><text class=\"t-sm\" x=\"38\" y=\"40\">8KB</text>\n  <rect class=\"f-soft\" x=\"66\" y=\"26\" width=\"90\" height=\"28\"/><text class=\"t-sm\" x=\"111\" y=\"40\">20KB</text>\n  <rect class=\"f-soft\" x=\"166\" y=\"26\" width=\"54\" height=\"28\"/><text class=\"t-sm\" x=\"193\" y=\"40\">12KB</text>\n  <rect class=\"f-soft\" x=\"230\" y=\"26\" width=\"135\" height=\"28\"/><text class=\"t-sm\" x=\"297.5\" y=\"40\">30KB</text>\n  <text class=\"t-l t-b\" x=\"20\" y=\"78\">최초 적합</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"365\" y=\"78\">20KB 선택, 남는 공간 10KB</text>\n  <rect class=\"f-blue s-none\" x=\"66\" y=\"90\" width=\"45\" height=\"22\"/><text class=\"t-sm\" x=\"88.5\" y=\"101\">10KB</text>\n  <rect x=\"20\" y=\"90\" width=\"36\" height=\"22\"/><rect x=\"66\" y=\"90\" width=\"90\" height=\"22\"/><rect x=\"166\" y=\"90\" width=\"54\" height=\"22\"/><rect x=\"230\" y=\"90\" width=\"135\" height=\"22\"/>\n  <text class=\"t-l t-b\" x=\"20\" y=\"134\">최적 적합</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"365\" y=\"134\">12KB 선택, 남는 공간 2KB</text>\n  <rect class=\"f-blue s-none\" x=\"166\" y=\"146\" width=\"45\" height=\"22\"/><text class=\"t-sm\" x=\"188.5\" y=\"157\">10KB</text>\n  <rect x=\"20\" y=\"146\" width=\"36\" height=\"22\"/><rect x=\"66\" y=\"146\" width=\"90\" height=\"22\"/><rect x=\"166\" y=\"146\" width=\"54\" height=\"22\"/><rect x=\"230\" y=\"146\" width=\"135\" height=\"22\"/>\n  <text class=\"t-l t-b\" x=\"20\" y=\"190\">최악 적합</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"365\" y=\"190\">30KB 선택, 남는 공간 20KB</text>\n  <rect class=\"f-blue s-none\" x=\"230\" y=\"202\" width=\"45\" height=\"22\"/><text class=\"t-sm\" x=\"252.5\" y=\"213\">10KB</text>\n  <rect x=\"20\" y=\"202\" width=\"36\" height=\"22\"/><rect x=\"66\" y=\"202\" width=\"90\" height=\"22\"/><rect x=\"166\" y=\"202\" width=\"54\" height=\"22\"/><rect x=\"230\" y=\"202\" width=\"135\" height=\"22\"/>\n</svg>\n```\n\n## 단편화 (Fragmentation)\n주기억장치에 프로그램을 할당하고 반납하는 과정에서 생기는, 쓰이지 못하는 빈 공간이다.\n\n| 구분 | 의미 | 주로 생기는 곳 |\n|---|---|---|\n| 내부 단편화 | 분할된 영역이 프로그램보다 커서, 할당 후 그 영역 안에 남는 빈 공간 | 고정 분할, 페이징 |\n| 외부 단편화 | 분할된 영역이 프로그램보다 작아 할당하지 못하고 남은 빈 공간. 빈 공간의 합은 충분해도 흩어져 있어 쓰지 못한다 | 가변 분할, 세그먼테이션 |\n\n고정 분할 예 (각 영역에 작업을 하나씩 배치하며, 작업이 영역보다 크면 배치하지 못함)\n\n| 영역 크기 | 작업 크기 | 결과 |\n|---|---|---|\n| 30KB | 25KB | 배치, 내부 단편화 5KB |\n| 20KB | 21KB | 배치 불가, 외부 단편화 20KB |\n| 10KB | 8KB | 배치, 내부 단편화 2KB |\n\n이 경우 내부 단편화의 합은 5 + 2 = 7KB, 외부 단편화는 20KB이다.\n\n해결 방법\n- 통합(Coalescing): 서로 인접한 빈 공간을 하나로 합친다.\n- 압축(Compaction): 사용 중인 영역을 한쪽으로 모아 흩어진 빈 공간을 하나의 큰 공간으로 만든다. 프로그램을 옮기는 재배치가 필요해 시간이 많이 든다.\n\n## 가상기억장치와 페이징·세그먼테이션\n가상기억장치(Virtual Memory)는 보조기억장치의 일부를 주기억장치처럼 쓰는 기법이다. 프로그램을 작은 단위로 나누어 실행에 필요한 부분만 주기억장치에 올리므로 주기억장치보다 큰 프로그램도 실행할 수 있다. 프로그램이 쓰는 논리 주소를 실제 물리 주소로 바꾸는 주소 변환(매핑)이 필요하며, 나누는 방법에 따라 페이징과 세그먼테이션이 있다.\n\n| 구분 | 페이징(Paging) | 세그먼테이션(Segmentation) |\n|---|---|---|\n| 나누는 단위 | 같은 크기의 페이지. 주기억장치도 같은 크기의 프레임(Frame)으로 나눈다 | 함수, 데이터 등 논리적 의미 단위의 세그먼트. 크기가 서로 다를 수 있다 |\n| 논리 주소 | (페이지 번호, 오프셋) | (세그먼트 번호, 오프셋) |\n| 주소 변환 표 | 페이지 맵 테이블(페이지가 들어 있는 프레임 번호) | 세그먼트 맵 테이블(세그먼트의 시작 주소와 크기) |\n| 단편화 | 외부 단편화는 없고, 마지막 페이지에 내부 단편화가 생길 수 있다 | 내부 단편화는 없고, 외부 단편화가 생길 수 있다 |\n\n세그먼테이션은 오프셋이 세그먼트 크기를 넘는지 검사하여 다른 세그먼트 영역을 침범하지 못하게 보호한다.\n\n페이징의 주소 변환 예: 페이지 크기 512바이트, 논리 주소 1,300\n1. 페이지 번호 = 1,300 ÷ 512의 몫 = 2\n2. 오프셋(변위) = 나머지 = 1,300 - 1,024 = 276\n3. 페이지 맵 테이블에서 페이지 2가 프레임 4에 있다면, 물리 주소 = 4 × 512 + 276 = 2,324\n\n```fig 페이징 주소 변환 예(페이지 크기 512바이트): 페이지 번호로 페이지 맵 테이블에서 프레임을 찾고, 오프셋은 그대로 붙인다\n<svg viewBox=\"0 0 400 290\">\n  <text class=\"t-l t-b\" x=\"20\" y=\"14\">논리 주소 1,300</text>\n  <text class=\"t-l t-b\" x=\"240\" y=\"14\">물리 주소 2,324</text>\n  <path d=\"M135 44 V30 H355 V42\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-mark\" x=\"20\" y=\"44\" width=\"80\" height=\"44\"/>\n  <text class=\"t-sm t-pencil\" x=\"60\" y=\"56\">페이지 번호</text><text class=\"t-b\" x=\"60\" y=\"75\">2</text>\n  <rect x=\"100\" y=\"44\" width=\"70\" height=\"44\"/>\n  <text class=\"t-sm t-pencil\" x=\"135\" y=\"56\">오프셋</text><text class=\"t-b\" x=\"135\" y=\"75\">276</text>\n  <rect class=\"f-mark\" x=\"240\" y=\"44\" width=\"80\" height=\"44\"/>\n  <text class=\"t-sm t-pencil\" x=\"280\" y=\"56\">프레임 번호</text><text class=\"t-b\" x=\"280\" y=\"75\">4</text>\n  <rect x=\"320\" y=\"44\" width=\"70\" height=\"44\"/>\n  <text class=\"t-sm t-pencil\" x=\"355\" y=\"56\">오프셋</text><text class=\"t-b\" x=\"355\" y=\"75\">276</text>\n  <text class=\"t-l t-sm\" x=\"70\" y=\"108\">1,300 ÷ 512</text>\n  <text class=\"t-l t-sm\" x=\"70\" y=\"126\">= 몫 2, 나머지 276</text>\n  <text class=\"t-sm\" x=\"340\" y=\"110\">4 × 512 + 276</text>\n  <text class=\"t-sm\" x=\"340\" y=\"128\">= 2,324</text>\n  <rect class=\"f-soft\" x=\"150\" y=\"140\" width=\"120\" height=\"22\"/>\n  <text class=\"t-sm t-b\" x=\"180\" y=\"151\">페이지</text><text class=\"t-sm t-b\" x=\"240\" y=\"151\">프레임</text>\n  <rect class=\"f-mark s-none\" x=\"150\" y=\"206\" width=\"120\" height=\"22\"/>\n  <rect x=\"150\" y=\"140\" width=\"120\" height=\"110\"/>\n  <line x1=\"210\" y1=\"140\" x2=\"210\" y2=\"250\"/>\n  <line x1=\"150\" y1=\"162\" x2=\"270\" y2=\"162\"/><line x1=\"150\" y1=\"184\" x2=\"270\" y2=\"184\"/><line x1=\"150\" y1=\"206\" x2=\"270\" y2=\"206\"/><line x1=\"150\" y1=\"228\" x2=\"270\" y2=\"228\"/>\n  <text x=\"180\" y=\"173\">0</text><text class=\"t-pencil\" x=\"240\" y=\"173\">…</text>\n  <text x=\"180\" y=\"195\">1</text><text class=\"t-pencil\" x=\"240\" y=\"195\">…</text>\n  <text class=\"t-b\" x=\"180\" y=\"217\">2</text><text class=\"t-b\" x=\"240\" y=\"217\">4</text>\n  <text class=\"t-pencil\" x=\"180\" y=\"239\">…</text><text class=\"t-pencil\" x=\"240\" y=\"239\">…</text>\n  <text class=\"t-sm t-pencil\" x=\"210\" y=\"268\">페이지 맵 테이블</text>\n  <path d=\"M60 88 V217 H148\" marker-end=\"url(#bb-ar)\"/>\n  <path d=\"M270 217 H280 V90\" marker-end=\"url(#bb-ar)\"/>\n</svg>\n```\n\n> 암기: 페이징은 같은 크기·내부 단편화, 세그먼테이션은 논리 단위·외부 단편화.",
   "keyPoints": [
    "반입 전략은 언제(요구 반입·예상 반입), 배치 전략은 어디에(최초·최적·최악 적합), 교체 전략은 무엇을 내보낼지 정한다.",
    "최초 적합은 처음 맞는 영역, 최적 적합은 들어갈 수 있는 가장 작은 영역, 최악 적합은 가장 큰 영역에 배치한다.",
    "내부 단편화는 영역이 프로그램보다 커서 영역 안에 남는 공간이고, 외부 단편화는 영역이 프로그램보다 작아 할당하지 못한 공간이다.",
    "통합은 인접한 빈 공간을 합치는 것이고, 압축은 사용 중인 영역을 한쪽으로 모아 빈 공간을 하나로 만드는 것이다.",
    "페이징은 같은 크기의 페이지로 나누어 외부 단편화가 없고, 세그먼테이션은 논리적 단위로 나누어 내부 단편화가 없다.",
    "페이징의 물리 주소는 (프레임 번호 × 페이지 크기) + 오프셋이며, 페이지 번호와 오프셋은 논리 주소를 페이지 크기로 나눈 몫과 나머지이다."
   ],
   "sources": [
    {
     "title": "IT위키 - 기억장치 관리 전략",
     "url": "https://itwiki.kr/w/%EA%B8%B0%EC%96%B5%EC%9E%A5%EC%B9%98_%EA%B4%80%EB%A6%AC_%EC%A0%84%EB%9E%B5"
    },
    {
     "title": "Wikipedia - Memory segmentation",
     "url": "https://en.wikipedia.org/wiki/Memory_segmentation"
    }
   ]
  },
  {
   "id": "gw3-u03-c03",
   "summary": "페이지 교체 알고리즘은 페이지 부재가 났는데 빈 프레임이 없을 때 내보낼 페이지를 고르는 방법이다. FIFO·LRU의 페이지 부재 횟수 계산, OPT·NUR·SCR의 교체 기준, 지역성·워킹 셋·스래싱, 페이지 크기의 영향이 출제된다.",
   "body": "## 페이지 부재와 페이지 교체\n가상기억장치에서 참조하려는 페이지가 주기억장치(프레임)에 없으면 페이지 부재(Page Fault)가 발생해 보조기억장치에서 그 페이지를 가져온다. 이때 빈 프레임이 없으면 이미 올라와 있는 페이지 하나를 내보내야 한다. 어떤 페이지를 내보낼지 정하는 방법이 페이지 교체 알고리즘이다.\n\n## 페이지 교체 알고리즘\n| 알고리즘 | 교체 대상 | 특징 |\n|---|---|---|\n| OPT(Optimal, 최적 교체) | 앞으로 가장 오랫동안 사용되지 않을 페이지 | 페이지 부재가 가장 적다. 미래의 참조를 미리 알아야 하므로 실제로는 구현할 수 없고 다른 알고리즘의 비교 기준이 된다. 벨레이디(Belady)가 제안했다 |\n| FIFO(First In First Out) | 주기억장치에 가장 먼저 들어온 페이지 | 구현이 간단하다. 프레임 수를 늘려도 부재가 늘어날 수 있다(벨레이디의 모순) |\n| LRU(Least Recently Used) | 가장 오랫동안 사용되지 않은 페이지 | 각 페이지의 최근 사용 시점을 기록해야 한다 |\n| LFU(Least Frequently Used) | 사용 횟수가 가장 적은 페이지 | 막 들어와 사용 횟수가 적은 페이지가 곧바로 교체될 수 있다 |\n| NUR(Not Used Recently) | 최근에 사용하지 않은 페이지 | 페이지마다 참조 비트와 변형 비트 2개를 둔다 |\n| SCR(Second Chance Replacement, 2차 기회) | FIFO 순서로 고르되 참조 비트가 1이면 한 번 더 기회를 줌 | FIFO의 단점(자주 쓰는 페이지도 오래되면 교체)을 보완한다 |\n\nNUR의 교체 순서: 참조 비트는 최근에 참조되었는지, 변형 비트는 내용이 바뀌었는지를 나타낸다. 참조되지 않은 페이지를 먼저, 그다음 변경되지 않은 페이지를 먼저 교체한다.\n\n| 교체 순서 | 참조 비트 | 변형 비트 |\n|---|---|---|\n| 1 (가장 먼저) | 0 | 0 |\n| 2 | 0 | 1 |\n| 3 | 1 | 0 |\n| 4 (가장 나중) | 1 | 1 |\n\nSCR은 가장 오래된 페이지의 참조 비트를 보고, 0이면 교체하고 1이면 0으로 바꾼 뒤 큐의 맨 뒤로 보내 한 번 더 기회를 준다.\n\n## 페이지 부재 횟수 구하기\n처음에 빈 프레임에 페이지를 적재하는 것도 페이지 부재로 센다. 참조한 페이지가 이미 프레임에 있으면 부재가 아니다(적중). 다음은 프레임 3개에 페이지를 1, 2, 3, 2, 4, 1, 2, 5 순서로 참조한 예이다(F = 부재, - = 적중).\n\n| 참조 페이지 | 1 | 2 | 3 | 2 | 4 | 1 | 2 | 5 |\n|---|---|---|---|---|---|---|---|---|\n| FIFO 프레임 | 1 | 1,2 | 1,2,3 | 1,2,3 | 2,3,4 | 3,4,1 | 4,1,2 | 1,2,5 |\n| FIFO 부재 | F | F | F | - | F | F | F | F |\n| LRU 프레임 | 1 | 1,2 | 1,2,3 | 1,3,2 | 3,2,4 | 2,4,1 | 4,1,2 | 1,2,5 |\n| LRU 부재 | F | F | F | - | F | F | - | F |\n\n- FIFO 칸은 들어온 순서(왼쪽이 가장 먼저 들어옴), LRU 칸은 사용한 순서(왼쪽이 가장 오래전에 사용)로 적었다.\n- FIFO는 4를 넣을 때 가장 먼저 들어온 1을 내보내고, 다음 참조 1에서 또 부재가 나 2를 내보낸다. 부재는 7회이다.\n- LRU는 4번째 참조에서 2를 다시 사용했으므로, 4를 넣을 때 가장 오래 쓰지 않은 1을 내보낸다. 부재는 6회이다.\n- 같은 참조열에 OPT를 적용하면 부재는 5회이다.\n\n```sim page\n{\"ref\": [1, 2, 3, 2, 4, 1, 2, 5], \"f\": 3}\n```\n\n벨레이디의 모순(Belady's Anomaly): FIFO에서 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 순서로 참조하면 프레임이 3개일 때 부재가 9회, 4개일 때 10회로, 프레임을 늘렸는데 부재가 오히려 늘어난다.\n\n## 지역성 (Locality)\n프로세스가 실행 중에 기억장치의 일부 영역을 집중적으로 참조하는 성질이다. 캐시 메모리와 가상기억장치가 효율적으로 동작하는 근거이다.\n\n| 종류 | 의미 | 예 |\n|---|---|---|\n| 시간 지역성(Temporal) | 최근에 참조한 기억 장소를 가까운 미래에 다시 참조한다 | 반복문(Loop), 스택, 부프로그램(서브루틴), 카운팅·집계 변수 |\n| 공간 지역성(Spatial) | 참조한 기억 장소의 근처를 곧 참조한다 | 배열 순회, 순차적인 코드 실행, 관련 변수를 가까이 선언 |\n\n## 워킹 셋 (Working Set)\n워킹 셋은 프로세스가 일정 시간 동안 자주 참조하는 페이지들의 집합이다(데닝이 정의). 지역성 때문에 프로세스는 한동안 일부 페이지만 집중적으로 쓰므로, 워킹 셋을 주기억장치에 유지하면 페이지 부재와 교체가 줄어든다. 워킹 셋은 시간이 지나면서 바뀐다.\n\n## 스래싱 (Thrashing)\n스래싱은 페이지 부재가 너무 자주 일어나 프로세스를 처리하는 시간보다 페이지를 교체하는 시간이 더 많아지는 현상이다.\n- 원인: 주기억장치가 감당할 수 없을 만큼 다중 프로그래밍 정도(동시에 실행하는 프로세스 수)가 높아 각 프로세스에 필요한 프레임이 부족할 때 발생한다.\n- 다중 프로그래밍 정도를 높이면 처음에는 CPU 이용률이 올라가지만, 한계를 넘으면 스래싱이 일어나 CPU 이용률이 급격히 떨어진다.\n- 해결: 다중 프로그래밍 정도를 낮추고, 각 프로세스의 워킹 셋이 주기억장치에 유지되도록 충분한 프레임을 준다. 주기억장치 용량을 늘리는 것도 방법이다.\n\n```fig 다중 프로그래밍 정도를 높이면 CPU 이용률이 오르다가, 한계를 넘으면 스래싱으로 급격히 떨어진다\n<svg viewBox=\"0 0 360 214\">\n  <path d=\"M50 182 V18\" marker-end=\"url(#bb-ar)\"/>\n  <path d=\"M48 180 H344\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-l t-sm\" x=\"58\" y=\"20\">CPU 이용률</text>\n  <text class=\"t-r t-sm\" x=\"344\" y=\"200\">다중 프로그래밍 정도</text>\n  <line class=\"s-pencil dash\" x1=\"220\" y1=\"180\" x2=\"220\" y2=\"46\"/>\n  <text class=\"t-sm t-pencil\" x=\"220\" y=\"36\">한계</text>\n  <path class=\"w2\" d=\"M52 172 C 110 100, 165 60, 215 58 C 245 57, 262 95, 290 168\"/>\n  <text class=\"t-sm t-pencil\" x=\"128\" y=\"140\">이용률 증가</text>\n  <text class=\"t-b t-red\" x=\"300\" y=\"96\">스래싱</text>\n</svg>\n```\n\n## 페이지 크기의 영향\n| 구분 | 페이지 크기가 작을 때 | 페이지 크기가 클 때 |\n|---|---|---|\n| 페이지 수와 페이지 맵 테이블 | 페이지 수가 많아져 테이블이 커지고 매핑 부담이 늘어난다 | 테이블이 작아진다 |\n| 내부 단편화 | 줄어든다 | 늘어난다 |\n| 적재되는 내용 | 필요한 부분만 올라와 지역성에 잘 맞는다 | 필요 없는 내용까지 함께 올라올 수 있다 |\n| 입출력 | 한 페이지를 옮기는 시간은 짧지만 옮기는 횟수가 많아진다 | 한 페이지를 옮기는 시간은 길지만 횟수가 줄어든다 |\n\n> 암기: OPT는 미래에 가장 늦게 쓸 것, LRU는 가장 오래 안 쓴 것, LFU는 가장 적게 쓴 것, FIFO는 가장 먼저 들어온 것. 벨레이디의 모순은 FIFO.",
   "keyPoints": [
    "OPT는 앞으로 가장 오랫동안 사용하지 않을 페이지를 교체하며 부재가 가장 적지만 미래 참조를 알 수 없어 실제 구현이 불가능하다.",
    "FIFO는 가장 먼저 들어온 페이지를, LRU는 가장 오랫동안 사용하지 않은 페이지를, LFU는 사용 횟수가 가장 적은 페이지를 교체한다.",
    "FIFO에서는 프레임 수를 늘려도 페이지 부재가 늘어나는 벨레이디의 모순이 생길 수 있다.",
    "NUR은 참조 비트와 변형 비트를 보고 (0,0), (0,1), (1,0), (1,1) 순서로 교체한다.",
    "시간 지역성의 예는 반복문·스택·부프로그램·카운팅 변수, 공간 지역성의 예는 배열 순회·순차 코드 실행이다.",
    "스래싱은 페이지 교체 시간이 프로세스 처리 시간보다 많아지는 현상으로, 다중 프로그래밍 정도를 낮추고 워킹 셋을 유지해 막는다.",
    "페이지 크기가 작으면 페이지 맵 테이블이 커지고 내부 단편화는 줄어든다."
   ],
   "sources": [
    {
     "title": "Wikipedia - Page replacement algorithm",
     "url": "https://en.wikipedia.org/wiki/Page_replacement_algorithm"
    },
    {
     "title": "IT위키 - 스래싱",
     "url": "https://itwiki.kr/w/%EC%8A%A4%EB%9E%98%EC%8B%B1"
    },
    {
     "title": "Wikipedia - Working set",
     "url": "https://en.wikipedia.org/wiki/Working_set"
    }
   ]
  },
  {
   "id": "gw3-u03-c04",
   "summary": "프로세스는 실행 중인 프로그램이며 운영체제는 PCB로 각 프로세스를 관리한다. 준비·실행·대기 상태 사이의 전이(디스패치·타이머 런아웃·블록·웨이크업), PCB에 저장되는 정보, 스레드와 문맥 교환의 개념이 출제된다.",
   "body": "## 프로세스 (Process)\n프로세스는 실행 중인 프로그램이다. 디스크에 저장된 프로그램은 명령어의 묶음일 뿐이고, 주기억장치에 올라와 실행되면서 상태가 바뀌는 동적인 실체가 프로세스이다. 시험에서는 다음 표현들이 모두 프로세스의 정의로 쓰인다.\n- 실행 중인 프로그램\n- PCB를 가진 프로그램\n- 프로세서(CPU)가 할당되는 실체, 디스패치가 가능한 단위\n- 비동기적 행위를 일으키는 주체\n\n## PCB (Process Control Block, 프로세스 제어 블록)\n운영체제가 프로세스를 관리하기 위해 프로세스마다 하나씩 두는 정보 묶음이다. 프로세스가 생성될 때 만들어지고, 프로세스가 끝나면 제거된다.\n\nPCB에 저장되는 정보\n- 프로세스 식별자(PID)\n- 프로세스의 현재 상태(준비, 실행, 대기 등)\n- 우선순위 등 스케줄링 정보\n- 프로그램 카운터와 CPU 레지스터 값(중단된 지점부터 다시 실행하기 위해 필요)\n- 주기억장치 관리 정보(할당된 메모리 위치, 페이지 테이블 등)\n- 할당받은 자원 정보(열린 파일, 사용 중인 입출력 장치)\n- 계정 정보(CPU 사용 시간 등)\n- 부모 프로세스와 자식 프로세스에 대한 정보\n\n## 프로세스 상태와 상태 전이\n| 상태 | 의미 |\n|---|---|\n| 생성(New) | 프로세스가 막 만들어진 상태 |\n| 준비(Ready) | CPU만 할당받으면 바로 실행할 수 있는 상태. 준비 큐(Ready Queue)에서 차례를 기다린다 |\n| 실행(Running) | CPU를 할당받아 명령어를 실행하는 상태 |\n| 대기(Waiting, Blocked) | 입출력 완료 같은 어떤 사건을 기다리느라 CPU를 쓸 수 없는 상태 |\n| 종료(Terminated) | 실행을 마치고 할당받은 자원을 반납한 상태 |\n\n| 전이 | 상태 변화 | 일어나는 경우 |\n|---|---|---|\n| 디스패치(Dispatch) | 준비 → 실행 | 준비 상태의 프로세스 중 하나가 선택되어 CPU를 할당받음 |\n| 타이머 런아웃(Timer Run Out) | 실행 → 준비 | 할당된 CPU 시간(타임 슬라이스)을 다 써서 CPU를 반납함 |\n| 블록(Block) | 실행 → 대기 | 입출력 요청 등으로 사건을 기다려야 함 |\n| 웨이크업(Wake Up) | 대기 → 준비 | 기다리던 입출력이나 사건이 완료됨 |\n\n```fig 프로세스 상태 전이도: 대기에서 실행으로 바로 가지 않고 반드시 준비를 거친다\n<svg viewBox=\"0 0 400 232\">\n  <rect class=\"f-soft\" x=\"20\" y=\"20\" width=\"64\" height=\"32\"/><text x=\"52\" y=\"36\">생성</text>\n  <rect class=\"f-soft\" x=\"316\" y=\"20\" width=\"64\" height=\"32\"/><text x=\"348\" y=\"36\">종료</text>\n  <rect class=\"f-blue\" x=\"60\" y=\"96\" width=\"80\" height=\"36\"/><text class=\"t-b\" x=\"100\" y=\"114\">준비</text>\n  <rect class=\"f-blue\" x=\"260\" y=\"96\" width=\"80\" height=\"36\"/><text class=\"t-b\" x=\"300\" y=\"114\">실행</text>\n  <rect class=\"f-blue\" x=\"160\" y=\"186\" width=\"80\" height=\"36\"/><text class=\"t-b\" x=\"200\" y=\"204\">대기</text>\n  <line x1=\"56\" y1=\"52\" x2=\"86\" y2=\"95\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"314\" y1=\"96\" x2=\"344\" y2=\"53\" marker-end=\"url(#bb-ar)\"/>\n  <line x1=\"140\" y1=\"106\" x2=\"259\" y2=\"106\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"93\">디스패치</text>\n  <line x1=\"260\" y1=\"123\" x2=\"141\" y2=\"123\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-sm\" x=\"200\" y=\"137\">타이머 런아웃</text>\n  <line x1=\"294\" y1=\"132\" x2=\"234\" y2=\"185\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-l t-sm\" x=\"272\" y=\"166\">블록</text>\n  <line x1=\"166\" y1=\"186\" x2=\"106\" y2=\"133\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-r t-sm\" x=\"128\" y=\"166\">웨이크업</text>\n</svg>\n```\n\n- 대기 상태에서 사건이 끝나도 곧바로 실행 상태로 가지 않고, 반드시 준비 상태를 거쳐 다시 디스패치되어야 실행된다.\n- 준비 상태에서 대기 상태로 바로 가는 전이는 없다. 입출력 요청은 실행 중에만 할 수 있기 때문이다.\n- 교재에 따라 생성 단계를 작업이 제출(Submit)되어 보류(Hold)되는 단계로 나누어 설명하기도 한다.\n\n## 스레드 (Thread)\n스레드는 프로세스 안에서 실행되는 작업(실행 흐름)의 단위이며, CPU가 스케줄링하는 기본 단위이다. 프로세스보다 가볍다는 뜻에서 경량 프로세스(LWP, Light Weight Process)라고도 한다. 한 프로세스에 스레드가 하나면 단일 스레드, 여러 개면 다중 스레드이다.\n\n| 공유하는 것 (같은 프로세스의 스레드끼리) | 스레드마다 따로 가지는 것 |\n|---|---|\n| 코드, 데이터(전역 변수), 힙, 열린 파일 등 프로세스의 자원 | 스택, 레지스터, 프로그램 카운터 |\n\n장점\n- 자원을 공유하므로 새 프로세스를 만드는 것보다 생성 비용이 적고, 스레드 사이의 전환이 프로세스 사이의 전환보다 빠르다.\n- 메모리를 공유하므로 스레드 사이의 통신이 효율적이다.\n- 한 작업이 기다리는 동안 다른 스레드가 실행되어 응답성이 좋아지고, 다중 프로세서에서는 여러 스레드가 병렬로 실행된다.\n- 단점: 메모리를 공유하므로 한 스레드의 오류가 프로세스 전체에 영향을 줄 수 있다.\n\n| 구분 | 사용자 수준 스레드 | 커널 수준 스레드 |\n|---|---|---|\n| 관리 주체 | 사용자 영역의 스레드 라이브러리(커널은 스레드의 존재를 모름) | 운영체제 커널 |\n| 전환 속도 | 커널 개입이 없어 빠르다 | 커널이 개입해 상대적으로 느리다 |\n| 한 스레드가 입출력 등으로 대기하면 | 프로세스 전체가 멈출 수 있다 | 같은 프로세스의 다른 스레드는 계속 실행될 수 있다 |\n\n## 문맥 교환 (Context Switching)\nCPU를 실행 중인 프로세스에서 다른 프로세스로 넘길 때, 현재 프로세스의 상태(레지스터, 프로그램 카운터 등)를 그 프로세스의 PCB에 저장하고, 다음에 실행할 프로세스의 상태를 그 PCB에서 불러오는 작업이다.\n- 타임 슬라이스가 끝났을 때, 입출력 요청으로 대기 상태가 될 때, 인터럽트가 발생했을 때 등에 일어난다.\n- 문맥 교환을 하는 동안에는 실제 작업을 하지 못하므로 오버헤드(부담)가 된다. 너무 자주 일어나면 시스템 성능이 떨어진다.\n\n> 암기: 디스패치는 준비→실행, 타이머 런아웃은 실행→준비, 블록은 실행→대기, 웨이크업은 대기→준비.",
   "keyPoints": [
    "프로세스는 실행 중인 프로그램이며, PCB를 가진 프로그램, 프로세서가 할당되는 실체, 디스패치가 가능한 단위로도 정의된다.",
    "PCB에는 프로세스 식별자, 현재 상태, 우선순위, 프로그램 카운터와 레지스터 값, 메모리 관리 정보, 할당 자원 정보 등이 저장된다.",
    "디스패치는 준비→실행, 타이머 런아웃은 실행→준비, 블록은 실행→대기, 웨이크업은 대기→준비 전이이다.",
    "대기 상태의 프로세스는 사건이 완료되면 준비 상태로 가며, 곧바로 실행 상태로 가지 않는다.",
    "스레드는 프로세스 안의 실행 단위(경량 프로세스)로, 같은 프로세스의 스레드는 코드·데이터·파일을 공유하고 스택과 레지스터는 따로 가진다.",
    "문맥 교환은 현재 프로세스의 상태를 PCB에 저장하고 다음 프로세스의 상태를 PCB에서 복원하는 작업이며 오버헤드를 발생시킨다."
   ],
   "sources": [
    {
     "title": "IT위키 - 프로세스 상태",
     "url": "https://www.itwiki.kr/w/%ED%94%84%EB%A1%9C%EC%84%B8%EC%8A%A4_%EC%83%81%ED%83%9C"
    },
    {
     "title": "Wikipedia - Thread (computing)",
     "url": "https://en.wikipedia.org/wiki/Thread_(computing)"
    },
    {
     "title": "Wikipedia - Context switch",
     "url": "https://en.wikipedia.org/wiki/Context_switch"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "gw3-u02-c08-q1",
   "conceptId": "gw3-u02-c08",
   "type": "mc",
   "stem": "정점이 6개인 무방향 그래프가 가질 수 있는 최대 간선 수는? (자기 자신으로 가는 간선과 중복 간선은 없다.)",
   "choices": [
    "12",
    "15",
    "30",
    "36"
   ],
   "answer": 1,
   "explanation": "무방향 그래프의 최대 간선 수는 n(n-1)/2이므로 6×5/2 = 15이다. 30은 방향 그래프의 최대 간선 수 n(n-1)이고, 36은 n²으로 자기 자신으로 가는 간선까지 센 값이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c08-q2",
   "conceptId": "gw3-u02-c08",
   "type": "mc",
   "stem": "정점이 n개인 방향 그래프가 가질 수 있는 최대 간선 수를 나타낸 식은? (자기 자신으로 가는 간선과 중복 간선은 없다.)",
   "choices": [
    "n(n-1)/2",
    "n-1",
    "n(n-1)",
    "n(n+1)/2"
   ],
   "answer": 2,
   "explanation": "방향 그래프에서는 <A, B>와 <B, A>가 서로 다른 간선이므로 서로 다른 두 정점의 순서쌍 수인 n(n-1)이 최대이다. n(n-1)/2는 무방향 그래프의 최대 간선 수이고, n-1은 신장 트리의 간선 수이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c08-q3",
   "conceptId": "gw3-u02-c08",
   "type": "mc",
   "stem": "신장 트리(Spanning Tree)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "그래프의 모든 정점을 포함한다.",
    "사이클을 포함하지 않는다.",
    "하나의 연결 그래프에서 서로 다른 신장 트리가 여러 개 만들어질 수 있다.",
    "정점이 n개인 연결 그래프의 신장 트리는 간선을 n개 가진다."
   ],
   "answer": 3,
   "explanation": "정점이 n개인 그래프의 신장 트리는 간선을 n-1개 가진다. 간선이 n개가 되면 반드시 사이클이 생겨 트리가 아니게 된다. 나머지 설명은 신장 트리의 정의와 성질에 맞다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c08-q4",
   "conceptId": "gw3-u02-c08",
   "type": "mc",
   "stem": "다음 인접 행렬이 나타내는 무방향 그래프의 간선 수는?",
   "code": "     A  B  C  D  E\nA  [ 0  1  1  0  1 ]\nB  [ 1  0  1  1  0 ]\nC  [ 1  1  0  1  0 ]\nD  [ 0  1  1  0  1 ]\nE  [ 1  0  0  1  0 ]",
   "choices": [
    "7",
    "10",
    "14",
    "5"
   ],
   "answer": 0,
   "explanation": "무방향 그래프의 인접 행렬은 간선 하나를 (i, j)와 (j, i) 두 칸에 1로 기록한다. 1의 총개수 14를 2로 나눈 7이 간선 수이다(AB, AC, AE, BC, BD, CD, DE). 14는 2로 나누지 않은 값이고, 10은 정점 5개인 무방향 그래프의 최대 간선 수이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c08-q5",
   "conceptId": "gw3-u02-c08",
   "type": "mc",
   "stem": "다음 가중치 그래프에서 크루스칼(Kruskal) 알고리즘으로 최소 비용 신장 트리를 구할 때, 선택된 간선들의 가중치 합은? (정점은 A, B, C, D, E 5개이다.)",
   "code": "간선   가중치\nA-B    4\nA-C    2\nB-C    5\nB-D    10\nC-D    3\nC-E    8\nD-E    6",
   "choices": [
    "14",
    "15",
    "17",
    "21"
   ],
   "answer": 1,
   "explanation": "가중치가 작은 순서로 A-C(2), C-D(3), A-B(4)를 고른다. 다음 B-C(5)는 A-B-C 사이클을 만들므로 건너뛰고 D-E(6)를 고르면 정점 5개에 간선 4개가 되어 끝난다. 합은 2+3+4+6 = 15이다. 14는 사이클을 만드는 B-C를 넣고 E를 빠뜨린 값이고, 17은 D-E 대신 더 무거운 C-E를 고른 값이다.",
   "difficulty": 3
  },
  {
   "id": "gw3-u02-c09-q1",
   "conceptId": "gw3-u02-c09",
   "type": "mc",
   "stem": "다음 중 선언형 언어에 해당하지 않는 것은?",
   "choices": [
    "Prolog",
    "Haskell",
    "SQL",
    "C"
   ],
   "answer": 3,
   "explanation": "C는 처리 순서를 명령문으로 차례대로 기술하는 절차적 언어이다. Prolog는 논리형, Haskell은 함수형 언어이며, SQL은 원하는 데이터만 기술하고 검색 방법은 DBMS에 맡기는 선언형 언어이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c09-q2",
   "conceptId": "gw3-u02-c09",
   "type": "mc",
   "stem": "절차적 언어와 선언형 언어를 비교한 설명으로 옳은 것은?",
   "choices": [
    "선언형 언어는 원하는 결과(무엇)를 기술하고, 처리 순서는 언어 처리 시스템이 정한다.",
    "절차적 언어는 결과만 기술하면 처리 순서를 컴파일러가 알아서 정한다.",
    "선언형 언어의 대표로는 COBOL과 FORTRAN이 있다.",
    "절차적 언어는 데이터와 함수를 객체 하나로 묶어 캡슐화하는 것이 핵심이다."
   ],
   "answer": 0,
   "explanation": "선언형 언어는 '무엇(What)'을 원하는지만 쓰고 처리 방법은 시스템에 맡긴다. 처리 순서(How)를 직접 기술하는 것은 절차적 언어이고, COBOL과 FORTRAN은 절차적 언어이다. 데이터와 함수를 객체로 묶는 캡슐화는 객체지향 언어의 특징이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c09-q3",
   "conceptId": "gw3-u02-c09",
   "type": "mc",
   "stem": "다음 설명에 해당하는 언어는?\n\n사실(Fact)과 규칙(Rule)으로 대상 사이의 관계를 정의하고, 질의(Query)를 실행하면 그 관계로부터 답을 찾아내는 논리형 언어로, 인공지능과 자연어 처리 분야에서 쓰였다.",
   "choices": [
    "LISP",
    "Prolog",
    "COBOL",
    "Smalltalk"
   ],
   "answer": 1,
   "explanation": "사실과 규칙, 질의로 동작하는 논리형 언어는 Prolog이다. LISP는 리스트 처리를 중심으로 한 함수형 계열 언어이고, COBOL은 사무 처리용 절차적 언어, Smalltalk는 순수 객체지향 언어이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c09-q4",
   "conceptId": "gw3-u02-c09",
   "type": "mc",
   "stem": "객체지향 언어로만 짝지어진 것은?",
   "choices": [
    "C, COBOL, FORTRAN",
    "LISP, Haskell, Prolog",
    "Java, C++, Smalltalk",
    "HTML, SQL, ALGOL"
   ],
   "answer": 2,
   "explanation": "Java, C++, Smalltalk는 모두 객체지향 언어이다. C·COBOL·FORTRAN은 절차적 언어, LISP·Haskell·Prolog는 선언형(함수형·논리형) 언어이며, HTML·SQL은 선언형이고 ALGOL은 절차적 언어이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c09-q5",
   "conceptId": "gw3-u02-c09",
   "type": "mc",
   "stem": "스크립트 언어에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "대부분 인터프리터가 소스 코드를 해석하면서 실행한다.",
    "JavaScript는 웹 브라우저에서 실행되어 웹 페이지의 동작을 제어하는 데 쓰인다.",
    "실행하기 전에 반드시 프로그램 전체를 기계어 목적 프로그램으로 번역해야 한다.",
    "PHP는 웹 서버에서 실행되어 동적인 웹 페이지를 만드는 데 쓰인다."
   ],
   "answer": 2,
   "explanation": "프로그램 전체를 미리 목적 프로그램으로 번역하는 것은 컴파일 언어의 방식이다. 스크립트 언어는 대부분 인터프리터가 소스를 바로 해석해 실행하므로 컴파일 과정 없이 빠르게 작성·수정할 수 있다. JavaScript와 PHP에 대한 설명은 맞다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c10-q1",
   "conceptId": "gw3-u02-c10",
   "type": "mc",
   "stem": "다음 Java 프로그램의 실행 결과는?",
   "code": "class A {\n    A() { System.out.print(\"A\"); }\n}\nclass B extends A {\n    B() { System.out.print(\"B\"); }\n    B(int x) {\n        this();\n        System.out.print(x);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new B(7);\n    }\n}",
   "choices": [
    "BA7",
    "A7",
    "AB7",
    "7AB"
   ],
   "answer": 2,
   "explanation": "new B(7)은 B(int x)를 호출하고, 그 첫 줄의 this()가 B()를 호출한다. B()의 첫 줄에는 super()가 자동으로 들어가 A()가 먼저 A를 출력하고, 이어서 B()가 B를, 마지막으로 B(int x)가 7을 출력한다. this()로 시작하는 생성자에는 super()가 따로 들어가지 않으므로 A()는 한 번만 실행되어 결과는 AB7이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c10-q2",
   "conceptId": "gw3-u02-c10",
   "type": "mc",
   "stem": "다음 Java 프로그램의 실행 결과는?",
   "code": "class Animal {\n    String sound() { return \"...\"; }\n    void speak() { System.out.print(sound()); }\n}\nclass Dog extends Animal {\n    String sound() { return \"Wang\"; }\n    void speak() {\n        super.speak();\n        System.out.print(\"!\");\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        a.speak();\n    }\n}",
   "choices": [
    "...",
    "...!",
    "Wang",
    "Wang!"
   ],
   "answer": 3,
   "explanation": "a가 가리키는 실제 객체는 Dog이므로 Dog의 speak()가 실행된다. super.speak()로 Animal의 speak()가 실행되지만, 그 안의 sound() 호출도 오버라이딩된 Dog의 sound()로 연결되어 Wang을 출력하고, 이어서 !가 출력된다. 부모 메서드 안에서 부른 메서드라도 실제 객체 기준으로 실행되므로 ...가 출력되지 않는다.",
   "difficulty": 3
  },
  {
   "id": "gw3-u02-c10-q3",
   "conceptId": "gw3-u02-c10",
   "type": "mc",
   "stem": "다음 Java 프로그램의 실행 결과는?",
   "code": "class Counter {\n    static int total = 0;\n    int count = 0;\n    Counter() {\n        total++;\n        count++;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Counter c1 = new Counter();\n        Counter c2 = new Counter();\n        Counter c3 = new Counter();\n        System.out.print(c3.count + \" \" + Counter.total);\n    }\n}",
   "choices": [
    "1 3",
    "3 3",
    "1 1",
    "3 1"
   ],
   "answer": 0,
   "explanation": "count는 객체마다 따로 있는 인스턴스 변수이므로 c3의 count는 자기 생성자에서 한 번 증가한 1이다. total은 static 변수로 세 객체가 하나를 공유하므로 생성자가 세 번 실행되어 3이 된다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c10-q4",
   "conceptId": "gw3-u02-c10",
   "type": "mc",
   "stem": "Java의 접근 제어자 중, 같은 패키지의 클래스와 다른 패키지에 있는 자식 클래스에서는 접근할 수 있지만 상속 관계가 없는 다른 패키지의 클래스에서는 접근할 수 없는 것은?",
   "choices": [
    "public",
    "protected",
    "default(접근 제어자 생략)",
    "private"
   ],
   "answer": 1,
   "explanation": "protected는 같은 패키지 전체와 다른 패키지의 자식 클래스까지 접근을 허용한다. default는 같은 패키지 안에서만 접근할 수 있어 다른 패키지의 자식 클래스도 접근할 수 없고, private은 같은 클래스 안에서만, public은 어디서나 접근할 수 있다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c10-q5",
   "conceptId": "gw3-u02-c10",
   "type": "mc",
   "stem": "Java의 오버로딩과 오버라이딩에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "오버로딩은 같은 이름의 메서드를 매개변수의 개수나 자료형을 달리하여 여러 개 정의하는 것이다.",
    "오버라이딩은 상속받은 메서드를 자식 클래스에서 같은 이름과 같은 매개변수로 다시 정의하는 것이다.",
    "final로 선언된 메서드는 자식 클래스에서 오버라이딩할 수 없다.",
    "메서드 이름과 매개변수가 같고 반환형만 다르면 오버로딩이 성립한다."
   ],
   "answer": 3,
   "explanation": "반환형만 다르면 호출 문장만으로 어느 메서드인지 구분할 수 없어 오버로딩이 되지 않고 컴파일 오류가 난다. 오버로딩은 매개변수의 개수나 자료형이 달라야 한다. 나머지 설명은 맞다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c10-q6",
   "conceptId": "gw3-u02-c10",
   "type": "mc",
   "stem": "Java의 추상 클래스와 인터페이스에 대한 설명으로 옳은 것은?",
   "choices": [
    "한 클래스는 여러 개의 인터페이스를 implements로 구현할 수 있다.",
    "추상 클래스는 new 연산자로 직접 객체를 생성할 수 있다.",
    "인터페이스에 선언한 필드는 객체마다 따로 저장되는 인스턴스 변수가 된다.",
    "추상 메서드를 구현하지 않은 자식 클래스도 abstract 없이 선언하여 객체를 만들 수 있다."
   ],
   "answer": 0,
   "explanation": "클래스는 extends로 하나만 상속하지만 인터페이스는 implements로 여러 개 구현할 수 있다. 추상 클래스와 인터페이스는 new로 직접 객체를 만들 수 없고, 인터페이스의 필드는 자동으로 public static final 상수가 된다. 추상 메서드를 하나라도 구현하지 않은 자식 클래스는 abstract로 선언해야 한다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c11-q1",
   "conceptId": "gw3-u02-c11",
   "type": "mc",
   "stem": "다음 Python 코드의 실행 결과는?",
   "code": "a = [10, 20, 30, 40, 50, 60]\nprint(a[1:5:2], a[-2:])",
   "choices": [
    "[20, 30, 40, 50] [50, 60]",
    "[20, 40] [60]",
    "[10, 30] [50, 60]",
    "[20, 40] [50, 60]"
   ],
   "answer": 3,
   "explanation": "a[1:5:2]는 인덱스 1부터 5 앞까지 2칸 간격이므로 인덱스 1, 3의 값인 [20, 40]이다. a[-2:]는 뒤에서 두 번째부터 끝까지인 [50, 60]이다. 슬라이싱의 끝 위치(인덱스 5)는 포함되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c11-q2",
   "conceptId": "gw3-u02-c11",
   "type": "mc",
   "stem": "다음 Python 코드의 실행 결과는?",
   "code": "a = [3, 1, 2]\na.append(5)\na.insert(0, 9)\na.remove(1)\nx = a.pop()\nprint(a, x)",
   "choices": [
    "[9, 3, 2] 5",
    "[9, 1, 2] 5",
    "[3, 2, 5] 9",
    "[9, 3, 2, 5] 5"
   ],
   "answer": 0,
   "explanation": "append(5)로 [3, 1, 2, 5], insert(0, 9)로 [9, 3, 1, 2, 5]가 된다. remove(1)은 인덱스 1이 아니라 값 1을 지워 [9, 3, 2, 5]가 되고, pop()은 마지막 요소 5를 꺼내 반환하므로 a는 [9, 3, 2], x는 5이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c11-q3",
   "conceptId": "gw3-u02-c11",
   "type": "mc",
   "stem": "다음 Python 코드의 실행 결과는?",
   "code": "total = 0\nfor i in range(10, 0, -3):\n    total += i\nprint(total)",
   "choices": [
    "12",
    "18",
    "22",
    "21"
   ],
   "answer": 2,
   "explanation": "range(10, 0, -3)은 10에서 시작해 3씩 줄어들며 0은 포함하지 않으므로 10, 7, 4, 1을 만든다. 합은 10+7+4+1 = 22이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c11-q4",
   "conceptId": "gw3-u02-c11",
   "type": "mc",
   "stem": "다음 Python 코드의 실행 결과는?",
   "code": "s = {1, 2, 3, 3, 2}\nd = {'a': 1, 'b': 2}\nd['a'] = 5\nd['c'] = 3\nprint(len(s), sum(d.values()))",
   "choices": [
    "5 6",
    "3 10",
    "3 6",
    "5 10"
   ],
   "answer": 1,
   "explanation": "세트는 중복을 없애므로 s는 {1, 2, 3}이고 길이는 3이다. 딕셔너리에서 이미 있는 키 'a'에 5를 넣으면 값이 바뀌고, 새 키 'c'는 추가되어 값은 5, 2, 3이 되므로 합은 10이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c11-q5",
   "conceptId": "gw3-u02-c11",
   "type": "mc",
   "stem": "다음 Python 코드의 실행 결과는?",
   "code": "f = lambda x, y=2: x * 10 + y\nprint(f(3), f(1, 5), sep=',', end='!')",
   "choices": [
    "32 15!",
    "32,15",
    "32,15!",
    "30,15!"
   ],
   "answer": 2,
   "explanation": "f(3)은 y가 기본값 2이므로 3*10+2 = 32, f(1, 5)는 1*10+5 = 15이다. sep=','이므로 두 값 사이에 쉼표가 들어가고, end='!'이므로 줄바꿈 대신 !가 붙어 32,15!가 출력된다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c11-q6",
   "conceptId": "gw3-u02-c11",
   "type": "mc",
   "stem": "다음 Python 코드의 실행 결과는?",
   "code": "class Account:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n        return self.balance\n\na = Account(\"Kim\", 100)\nb = Account(\"Lee\")\na.deposit(50)\nprint(a.balance, b.deposit(30))",
   "choices": [
    "150 130",
    "150 30",
    "50 30",
    "100 30"
   ],
   "answer": 1,
   "explanation": "a는 balance 100으로 만들어진 뒤 deposit(50)으로 150이 된다. b는 balance를 넘기지 않아 기본값 0으로 시작하고, deposit(30)은 30을 더한 뒤 그 값을 반환한다. 인스턴스 변수는 객체마다 따로이므로 결과는 150 30이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c11-q7",
   "conceptId": "gw3-u02-c11",
   "type": "mc",
   "stem": "Python의 자료형과 입출력에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "튜플은 만든 뒤에도 t[0] = 5처럼 요소의 값을 바꿀 수 있다.",
    "세트는 중복된 값을 허용하지 않는다.",
    "input() 함수는 숫자를 입력해도 문자열(str)로 돌려준다.",
    "{}로 만든 빈 객체는 세트가 아니라 딕셔너리이다."
   ],
   "answer": 0,
   "explanation": "튜플은 변경할 수 없는 자료형이라 요소에 값을 대입하면 TypeError가 난다. 값을 바꿔야 하면 리스트를 쓴다. 세트는 중복을 허용하지 않고, input()은 항상 문자열을 반환하며, 빈 세트는 set()으로 만들어야 한다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c12-q1",
   "conceptId": "gw3-u02-c12",
   "type": "mc",
   "stem": "다음 C 프로그램의 실행 결과는?",
   "code": "#include <stdio.h>\nint main(void) {\n    int a = 26;\n    double b = 3.14159;\n    printf(\"%o %X %.2f\\n\", a, a, b);\n    return 0;\n}",
   "choices": [
    "26 1A 3.14",
    "32 1A 3.14",
    "32 1a 3.14",
    "32 1A 3.142"
   ],
   "answer": 1,
   "explanation": "26은 3×8+2이므로 8진수로 32이고, 1×16+10이므로 16진수로 1A이다. %X는 대문자로 출력하므로 1a가 아니다. %.2f는 소수점 아래 둘째 자리까지 반올림하여 3.14를 출력한다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c12-q2",
   "conceptId": "gw3-u02-c12",
   "type": "mc",
   "stem": "다음 C 프로그램의 실행 결과는?",
   "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[20] = \"Data\";\n    strcat(s, \"Base\");\n    printf(\"%d %d\\n\", (int)strlen(s), strcmp(s, \"DataBase\"));\n    return 0;\n}",
   "choices": [
    "9 0",
    "4 0",
    "8 1",
    "8 0"
   ],
   "answer": 3,
   "explanation": "strcat는 s 뒤에 Base를 이어 붙여 s를 DataBase로 만든다. strlen은 널 문자를 빼고 세므로 8이고, strcmp는 두 문자열이 같으면 0을 반환한다. 9는 널 문자까지 센 값이고, 같다고 1을 반환하는 것은 strcmp의 동작이 아니다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c12-q3",
   "conceptId": "gw3-u02-c12",
   "type": "mc",
   "stem": "C 표준 라이브러리 함수와 그 함수가 선언된 헤더 파일의 짝으로 옳지 않은 것은?",
   "choices": [
    "malloc() - stdlib.h",
    "pow() - math.h",
    "strcmp() - math.h",
    "scanf() - stdio.h"
   ],
   "answer": 2,
   "explanation": "strcmp()는 두 문자열을 비교하는 함수로 string.h에 선언되어 있다. malloc은 메모리 할당 함수로 stdlib.h, pow는 거듭제곱 함수로 math.h, scanf는 표준 입력 함수로 stdio.h에 있다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c12-q4",
   "conceptId": "gw3-u02-c12",
   "type": "mc",
   "stem": "다음 C 문장의 출력 결과는? (출력되는 공백 한 칸은 _로 표시한다.)",
   "code": "printf(\"[%5d][%-5d][%05d]\\n\", 42, 42, 42);",
   "choices": [
    "[___42][42___][00042]",
    "[42___][___42][00042]",
    "[___42][42___][___42]",
    "[00042][42___][___42]"
   ],
   "answer": 0,
   "explanation": "%5d는 5칸을 잡고 오른쪽으로 정렬하므로 앞에 공백 3칸이 생긴다. %-5d는 왼쪽 정렬이라 뒤에 공백 3칸이 생기고, %05d는 남는 칸을 0으로 채워 00042가 된다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c12-q5",
   "conceptId": "gw3-u02-c12",
   "type": "mc",
   "stem": "C 언어의 printf와 scanf에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "scanf로 int형 변수에 값을 입력받을 때는 변수 이름 앞에 &를 붙여 주소를 넘긴다.",
    "char name[20]에 문자열을 입력받을 때는 배열 이름이 주소이므로 scanf(\"%s\", name)처럼 &를 쓰지 않는다.",
    "printf의 %f는 정밀도를 지정하지 않으면 소수점 아래 6자리까지 출력한다.",
    "printf의 %x는 정수를 8진수로 출력한다."
   ],
   "answer": 3,
   "explanation": "%x는 정수를 16진수로 출력하는 지정자이고, 8진수 출력은 %o이다. scanf는 저장할 주소를 받으므로 일반 변수에는 &를 붙이고 배열 이름에는 붙이지 않으며, %f의 기본 정밀도는 6자리이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c12-q6",
   "conceptId": "gw3-u02-c12",
   "type": "mc",
   "stem": "Java의 Scanner 클래스에서 공백을 포함한 한 줄 전체를 문자열로 읽어 오는 메서드는?",
   "choices": [
    "next()",
    "nextLine()",
    "nextInt()",
    "nextDouble()"
   ],
   "answer": 1,
   "explanation": "nextLine()은 줄바꿈 전까지 한 줄 전체를 String으로 돌려준다. next()는 공백 전까지의 한 단어만 읽고, nextInt()와 nextDouble()은 각각 정수와 실수를 읽는다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c12-q7",
   "conceptId": "gw3-u02-c12",
   "type": "mc",
   "stem": "다음 Java 프로그램을 실행했을 때 첫째 줄에 출력되는 내용은?",
   "code": "public class Main {\n    public static void main(String[] args) {\n        int a = 3, b = 4;\n        System.out.print(\"sum=\" + a + b);\n        System.out.println(\" / \" + (a + b));\n        System.out.printf(\"%d-%s%n\", a * b, \"end\");\n    }\n}",
   "choices": [
    "sum=7 / 7",
    "sum=34 / 34",
    "sum=34 / 7",
    "sum=7 / 34"
   ],
   "answer": 2,
   "explanation": "\"sum=\" + a + b는 왼쪽부터 계산되어 문자열 sum=3에 4가 이어 붙은 sum=34가 된다. print는 줄을 바꾸지 않으므로 이어서 println이 \" / \" + (a + b)를 출력하는데, 괄호 안이 먼저 계산되어 7이 붙는다. 둘째 줄에는 printf가 12-end를 출력한다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c13-q1",
   "conceptId": "gw3-u02-c13",
   "type": "mc",
   "stem": "다음 Java 프로그램의 실행 결과는?",
   "code": "public class Main {\n    public static void main(String[] args) {\n        int[] arr = {1, 2, 3};\n        try {\n            System.out.print(\"A\");\n            arr[3] = 10;\n            System.out.print(\"B\");\n        } catch (ArithmeticException e) {\n            System.out.print(\"C\");\n        } catch (ArrayIndexOutOfBoundsException e) {\n            System.out.print(\"D\");\n        } finally {\n            System.out.print(\"E\");\n        }\n        System.out.print(\"F\");\n    }\n}",
   "choices": [
    "ADEF",
    "ABDEF",
    "ADE",
    "ACDEF"
   ],
   "answer": 0,
   "explanation": "A를 출력한 뒤 arr[3]은 인덱스 범위(0~2)를 벗어나 ArrayIndexOutOfBoundsException이 발생하므로 B는 출력되지 않는다. 맞는 catch인 D가 실행되고, finally의 E가 항상 실행된 뒤, 예외가 처리되었으므로 다음 문장의 F까지 출력된다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c13-q2",
   "conceptId": "gw3-u02-c13",
   "type": "mc",
   "stem": "다음 Java 프로그램의 실행 결과는?",
   "code": "public class Main {\n    static int test(int n) {\n        try {\n            System.out.print(\"T\");\n            return 10 / n;\n        } catch (ArithmeticException e) {\n            System.out.print(\"C\");\n            return -1;\n        } finally {\n            System.out.print(\"F\");\n        }\n    }\n    public static void main(String[] args) {\n        int r = test(0);\n        System.out.print(r);\n    }\n}",
   "choices": [
    "TC-1",
    "TCF",
    "TF-1",
    "TCF-1"
   ],
   "answer": 3,
   "explanation": "T를 출력한 뒤 10 / 0에서 ArithmeticException이 발생해 catch로 가서 C를 출력하고 -1을 반환하려 한다. 반환하기 전에 finally가 항상 실행되므로 F가 출력되고, main에서 반환값 -1을 출력해 TCF-1이 된다.",
   "difficulty": 3
  },
  {
   "id": "gw3-u02-c13-q3",
   "conceptId": "gw3-u02-c13",
   "type": "mc",
   "stem": "Java에서 int형 변수 n의 값이 0일 때 10 / n을 계산하는 것처럼, 정수를 0으로 나누었을 때 발생하는 예외는?",
   "choices": [
    "NullPointerException",
    "NumberFormatException",
    "ArithmeticException",
    "ClassCastException"
   ],
   "answer": 2,
   "explanation": "정수를 0으로 나누면 ArithmeticException이 발생한다. NullPointerException은 null 참조를 사용할 때, NumberFormatException은 숫자가 아닌 문자열을 숫자로 바꿀 때, ClassCastException은 변환할 수 없는 형으로 형 변환할 때 발생한다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u02-c13-q4",
   "conceptId": "gw3-u02-c13",
   "type": "mc",
   "stem": "다음 Python 코드의 실행 결과는?",
   "code": "data = [10, 0, \"a\"]\nfor x in data:\n    try:\n        r = 10 // x\n    except ZeroDivisionError:\n        print(\"Z\", end=\"\")\n    except TypeError:\n        print(\"T\", end=\"\")\n    else:\n        print(r, end=\"\")\n    finally:\n        print(\"|\", end=\"\")",
   "choices": [
    "1|Z|",
    "1|Z|T|",
    "1Z|T|",
    "10|Z|T|"
   ],
   "answer": 1,
   "explanation": "x가 10이면 예외 없이 몫 1이 else에서 출력되고, x가 0이면 ZeroDivisionError로 Z, x가 문자열 \"a\"이면 정수와 문자열의 연산이라 TypeError로 T가 출력된다. 반복마다 finally가 실행되어 |가 붙으므로 1|Z|T|이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u02-c13-q5",
   "conceptId": "gw3-u02-c13",
   "type": "mc",
   "stem": "C 언어의 함수 프로토타입(함수 원형)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "프로토타입은 함수의 몸체까지 포함해야 하므로 세미콜론 대신 중괄호 { }로 끝난다.",
    "함수의 반환형, 이름, 매개변수의 자료형을 함수 호출 전에 컴파일러에 알려 준다.",
    "프로토타입 선언에서는 int add(int, int);처럼 매개변수 이름을 생략할 수 있다.",
    "printf 같은 표준 라이브러리 함수의 프로토타입은 stdio.h 같은 헤더 파일에 들어 있다."
   ],
   "answer": 0,
   "explanation": "프로토타입은 함수 몸체 없이 형태만 선언하고 세미콜론으로 끝난다. 몸체까지 있는 것은 함수 정의이다. 나머지 설명은 맞다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c01-q1",
   "conceptId": "gw3-u03-c01",
   "type": "mc",
   "stem": "운영체제의 성능 평가 기준 중, 사용자가 시스템에 작업을 의뢰한 시간부터 처리가 완료될 때까지 걸린 시간을 뜻하는 것은?",
   "choices": [
    "처리 능력(Throughput)",
    "반환 시간(Turn Around Time)",
    "사용 가능도(Availability)",
    "신뢰도(Reliability)"
   ],
   "answer": 1,
   "explanation": "작업 의뢰부터 처리 완료까지 걸린 시간은 반환 시간이며, 짧을수록 좋다. 처리 능력은 일정 시간 안에 처리하는 일의 양, 사용 가능도는 필요할 때 즉시 쓸 수 있는 정도, 신뢰도는 문제를 정확하게 해결하는 정도이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c01-q2",
   "conceptId": "gw3-u03-c01",
   "type": "mc",
   "stem": "운영체제의 성능 평가 기준에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "처리 능력은 일정 시간 안에 시스템이 처리하는 일의 양이다.",
    "사용 가능도는 시스템을 사용할 필요가 있을 때 즉시 사용할 수 있는 정도이다.",
    "신뢰도는 시스템이 주어진 문제를 정확하게 해결하는 정도이다.",
    "반환 시간은 길수록 시스템의 성능이 좋은 것이다."
   ],
   "answer": 3,
   "explanation": "반환 시간은 작업 의뢰부터 처리 완료까지 걸린 시간이므로 짧을수록 좋고, 운영체제의 목적은 반환 시간의 단축이다. 처리 능력, 사용 가능도, 신뢰도는 높을수록 좋으며 그 정의는 맞게 설명되어 있다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c01-q3",
   "conceptId": "gw3-u03-c01",
   "type": "mc",
   "stem": "UNIX에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "대부분 어셈블리어로 작성되어 다른 하드웨어로 옮기기 어렵다.",
    "여러 사용자가 동시에 사용할 수 있는 다중 사용자 운영체제이다.",
    "계층적(트리 구조) 파일 시스템을 사용한다.",
    "쉘이 사용자의 명령어를 해석하여 커널에 전달한다."
   ],
   "answer": 0,
   "explanation": "UNIX는 대부분 C 언어로 작성되어 다른 하드웨어로 옮기기 쉬운, 이식성이 높은 운영체제이다. 다중 사용자·다중 작업 지원, 계층적 파일 시스템, 쉘의 명령어 해석은 UNIX의 특징이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c01-q4",
   "conceptId": "gw3-u03-c01",
   "type": "mc",
   "stem": "UNIX 시스템의 구성 요소 중, 사용자가 입력한 명령어를 해석하여 커널에 전달하는 명령어 해석기는?",
   "choices": [
    "커널(Kernel)",
    "유틸리티(Utility)",
    "쉘(Shell)",
    "컴파일러(Compiler)"
   ],
   "answer": 2,
   "explanation": "쉘은 사용자와 커널 사이에서 명령어를 해석해 전달하는 명령어 해석기이다. 커널은 메모리에 상주하며 하드웨어와 프로세스·기억장치·파일 등을 직접 관리하는 핵심 부분이고, 유틸리티는 편집기·컴파일러 같은 일반 프로그램이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c01-q5",
   "conceptId": "gw3-u03-c01",
   "type": "mc",
   "stem": "운영체제와 그 설명의 연결로 옳지 않은 것은?",
   "choices": [
    "Windows - 장치를 연결하면 운영체제가 자동으로 인식·설정하는 PnP를 지원한다.",
    "Linux - 리누스 토르발스가 처음 공개한 오픈 소스 유닉스 계열 운영체제이다.",
    "Android - 구글이 개발한 리눅스 커널 기반의 모바일 운영체제이다.",
    "macOS - 마이크로소프트가 개발한 리눅스 커널 기반 운영체제이다."
   ],
   "answer": 3,
   "explanation": "macOS는 애플이 개발한 매킨토시용 유닉스 계열 운영체제이며, 마이크로소프트가 개발한 운영체제는 Windows이다. Windows의 PnP, Linux와 Android에 대한 설명은 맞다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c02-q1",
   "conceptId": "gw3-u03-c02",
   "type": "mc",
   "stem": "기억장치 관리 전략 중, 보조기억장치에서 가져온 프로그램을 주기억장치의 어느 위치에 둘지 결정하는 전략은?",
   "choices": [
    "반입 전략(Fetch)",
    "배치 전략(Placement)",
    "교체 전략(Replacement)",
    "할당 해제 전략(Release)"
   ],
   "answer": 1,
   "explanation": "어디에 둘지를 정하는 것은 배치 전략이며 최초·최적·최악 적합이 있다. 반입 전략은 언제 가져올지를, 교체 전략은 빈 공간이 없을 때 무엇을 내보낼지를 정한다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c02-q2",
   "conceptId": "gw3-u03-c02",
   "type": "mc",
   "stem": "주기억장치의 상태가 다음과 같을 때 11KB 프로그램을 최적 적합(Best Fit) 전략으로 배치하면, 선택되는 영역과 배치 후 그 영역에 남는 공간은?",
   "code": "영역   크기    상태\n1      9KB    비어 있음\n2      15KB   사용 중\n3      20KB   비어 있음\n4      12KB   비어 있음\n5      30KB   비어 있음",
   "choices": [
    "영역 3, 9KB",
    "영역 5, 19KB",
    "영역 4, 1KB",
    "영역 2, 4KB"
   ],
   "answer": 2,
   "explanation": "11KB가 들어갈 수 있는 빈 영역은 3(20KB), 4(12KB), 5(30KB)이다. 최적 적합은 그중 가장 작은 영역 4에 배치하므로 1KB가 남는다. 최초 적합이면 영역 3, 최악 적합이면 영역 5가 선택되며, 영역 2는 사용 중이라 배치할 수 없다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c02-q3",
   "conceptId": "gw3-u03-c02",
   "type": "mc",
   "stem": "단편화와 그 해결 방법에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "페이징 기법에서는 외부 단편화가 발생하지 않지만 내부 단편화는 발생할 수 있다.",
    "세그먼테이션 기법에서는 외부 단편화가 발생할 수 있다.",
    "압축(Compaction)은 사용 중인 영역을 한쪽으로 모아 흩어진 빈 공간을 하나의 큰 공간으로 만든다.",
    "통합(Coalescing)은 사용 중인 모든 영역을 한쪽 끝으로 옮기는 재배치 작업이다."
   ],
   "answer": 3,
   "explanation": "통합은 서로 인접한 빈 공간을 하나로 합치는 방법이다. 사용 중인 영역을 한쪽으로 옮겨 빈 공간을 모으는 재배치 작업은 압축이다. 페이징과 세그먼테이션의 단편화 설명은 맞다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c02-q4",
   "conceptId": "gw3-u03-c02",
   "type": "mc",
   "stem": "고정 분할 방식의 주기억장치에서 각 영역에 다음 작업을 하나씩 배치하려 한다. 작업이 영역보다 크면 그 영역에는 배치하지 못한다. 이때 발생하는 내부 단편화 크기의 합은?",
   "code": "영역   영역 크기   배치할 작업 크기\n1      40KB       35KB\n2      15KB       20KB\n3      25KB       18KB\n4      10KB       10KB",
   "choices": [
    "12KB",
    "15KB",
    "27KB",
    "7KB"
   ],
   "answer": 0,
   "explanation": "배치되는 영역 1, 3, 4에서 남는 공간은 각각 5KB, 7KB, 0KB이므로 내부 단편화의 합은 12KB이다. 영역 2는 작업(20KB)보다 작아 배치하지 못하므로 15KB 전체가 외부 단편화이며 내부 단편화에 넣지 않는다. 27KB는 내부와 외부 단편화를 더한 값이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c02-q5",
   "conceptId": "gw3-u03-c02",
   "type": "mc",
   "stem": "페이지 크기가 1,024바이트인 페이징 시스템에서 논리 주소 3,000을 물리 주소로 바꾸면? (페이지 맵 테이블은 다음과 같다.)",
   "code": "페이지 번호   프레임 번호\n0            3\n1            7\n2            5\n3            1",
   "choices": [
    "6,072",
    "3,000",
    "8,120",
    "5,952"
   ],
   "answer": 0,
   "explanation": "3,000 ÷ 1,024의 몫은 2, 나머지는 952이므로 페이지 2, 오프셋 952이다. 페이지 2는 프레임 5에 있으므로 물리 주소는 5 × 1,024 + 952 = 6,072이다. 8,120은 페이지 1의 프레임 7로 잘못 계산한 값이다.",
   "difficulty": 3
  },
  {
   "id": "gw3-u03-c02-q6",
   "conceptId": "gw3-u03-c02",
   "type": "mc",
   "stem": "페이징과 세그먼테이션에 대한 설명으로 옳은 것은?",
   "choices": [
    "페이징은 프로그램을 크기가 서로 다른 논리적 단위로 나눈다.",
    "세그먼테이션의 논리 주소는 (페이지 번호, 오프셋)으로 구성된다.",
    "세그먼테이션은 프로그램을 함수·데이터 같은 논리적 단위로 나누므로 세그먼트마다 크기가 다를 수 있다.",
    "페이징 기법에서는 외부 단편화가 주로 발생하고 내부 단편화는 발생하지 않는다."
   ],
   "answer": 2,
   "explanation": "세그먼테이션은 논리적 의미 단위로 나누므로 세그먼트 크기가 서로 다를 수 있다. 페이징은 같은 크기의 페이지로 나누며 외부 단편화가 없고 마지막 페이지에 내부 단편화가 생길 수 있다. 세그먼테이션의 논리 주소는 (세그먼트 번호, 오프셋)이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c03-q1",
   "conceptId": "gw3-u03-c03",
   "type": "mc",
   "stem": "3개의 페이지 프레임을 가진 시스템에서 다음 순서로 페이지를 참조할 때, FIFO 교체 알고리즘을 사용하면 페이지 부재는 몇 번 발생하는가? (처음에 프레임은 모두 비어 있고, 빈 프레임에 적재하는 것도 부재로 센다.)",
   "code": "참조 순서: 2, 3, 1, 2, 4, 3, 2, 5, 3, 2",
   "choices": [
    "5",
    "6",
    "7",
    "8"
   ],
   "answer": 2,
   "explanation": "2, 3, 1이 차례로 부재(3회)로 적재되고 2는 적중이다. 4는 가장 먼저 들어온 2를 내보내고(4회), 3은 적중, 2는 그다음으로 오래된 3을 내보내고(5회), 5는 1을(6회), 3은 4를 내보내며(7회), 마지막 2는 적중이다. 따라서 부재는 7회이다.",
   "difficulty": 3
  },
  {
   "id": "gw3-u03-c03-q2",
   "conceptId": "gw3-u03-c03",
   "type": "mc",
   "stem": "3개의 페이지 프레임을 가진 시스템에서 다음 순서로 페이지를 참조할 때, LRU 교체 알고리즘을 사용하면 페이지 부재는 몇 번 발생하는가? (처음에 프레임은 모두 비어 있고, 빈 프레임에 적재하는 것도 부재로 센다.)",
   "code": "참조 순서: 1, 3, 0, 3, 5, 6, 3, 1, 0, 6",
   "choices": [
    "9",
    "6",
    "7",
    "8"
   ],
   "answer": 3,
   "explanation": "1, 3, 0이 부재(3회), 3은 적중이다. 5는 가장 오래 안 쓴 1을(4회), 6은 0을(5회) 내보내고, 3은 적중이다. 이어서 1은 5를(6회), 0은 6을(7회), 6은 3을(8회) 내보내므로 부재는 8회이다. 같은 참조열에 FIFO를 쓰면 일곱 번째 참조인 3에서도 부재가 나서 9회가 된다.",
   "difficulty": 3
  },
  {
   "id": "gw3-u03-c03-q3",
   "conceptId": "gw3-u03-c03",
   "type": "mc",
   "stem": "페이지 프레임 수를 늘렸는데도 페이지 부재가 오히려 증가할 수 있는 현상(벨레이디의 모순)이 나타나는 페이지 교체 알고리즘은?",
   "choices": [
    "LRU",
    "FIFO",
    "OPT",
    "LFU"
   ],
   "answer": 1,
   "explanation": "벨레이디의 모순은 FIFO에서 나타난다. 예를 들어 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5를 참조하면 프레임 3개일 때 9회, 4개일 때 10회의 부재가 생긴다. OPT는 부재가 가장 적은 최적 알고리즘이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c03-q4",
   "conceptId": "gw3-u03-c03",
   "type": "mc",
   "stem": "NUR(Not Used Recently) 페이지 교체 알고리즘을 사용할 때, 다음 페이지 중 가장 먼저 교체되는 것은?",
   "code": "페이지   참조 비트   변형 비트\nA        0          1\nB        1          0\nC        1          1\nD        1          0",
   "choices": [
    "A",
    "B",
    "C",
    "D"
   ],
   "answer": 0,
   "explanation": "NUR은 최근에 참조되지 않은(참조 비트 0) 페이지를 먼저 교체하고, 같은 조건이면 변경되지 않은(변형 비트 0) 페이지를 먼저 교체하여 (0,0), (0,1), (1,0), (1,1) 순서가 된다. (0,0)인 페이지가 없으므로 (0,1)인 A가 가장 먼저 교체된다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c03-q5",
   "conceptId": "gw3-u03-c03",
   "type": "mc",
   "stem": "다음 중 공간 지역성(Spatial Locality)의 예에 해당하는 것은?",
   "choices": [
    "반복문(Loop)",
    "스택(Stack)",
    "카운팅·집계 변수",
    "배열 순회"
   ],
   "answer": 3,
   "explanation": "배열 순회는 이웃한 주소를 차례로 참조하므로 공간 지역성의 예이다. 반복문, 스택, 카운팅·집계 변수는 같은 기억 장소를 짧은 시간 안에 반복해서 참조하는 시간 지역성의 예이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c03-q6",
   "conceptId": "gw3-u03-c03",
   "type": "mc",
   "stem": "스래싱(Thrashing)과 워킹 셋(Working Set)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "다중 프로그래밍 정도를 계속 높이면 CPU 이용률도 한계 없이 계속 높아진다.",
    "스래싱은 프로세스 처리 시간보다 페이지 교체 시간이 더 많아지는 현상이다.",
    "워킹 셋은 프로세스가 일정 시간 동안 자주 참조하는 페이지들의 집합이다.",
    "각 프로세스의 워킹 셋을 주기억장치에 유지하면 스래싱을 줄일 수 있다."
   ],
   "answer": 0,
   "explanation": "다중 프로그래밍 정도를 높이면 처음에는 CPU 이용률이 오르지만, 한계를 넘으면 프레임이 부족해 스래싱이 일어나고 CPU 이용률이 급격히 떨어진다. 그래서 스래싱이 생기면 다중 프로그래밍 정도를 낮춘다. 나머지 설명은 맞다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c03-q7",
   "conceptId": "gw3-u03-c03",
   "type": "mc",
   "stem": "가상기억장치에서 페이지 크기가 작을 때의 특징으로 옳지 않은 것은?",
   "choices": [
    "페이지 수가 많아진다.",
    "페이지 맵 테이블의 크기가 작아진다.",
    "내부 단편화가 줄어든다.",
    "필요한 부분만 적재되어 지역성에 더 잘 맞는다."
   ],
   "answer": 1,
   "explanation": "페이지가 작으면 같은 프로그램을 더 많은 페이지로 나누므로 페이지 맵 테이블이 커지고 매핑 부담이 늘어난다. 테이블이 작아지는 것은 페이지가 클 때이다. 페이지 수 증가, 내부 단편화 감소, 지역성에 잘 맞는 점은 작은 페이지의 특징이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c04-q1",
   "conceptId": "gw3-u03-c04",
   "type": "mc",
   "stem": "프로세스 상태 전이 중, 준비(Ready) 상태의 프로세스가 CPU를 할당받아 실행(Running) 상태로 바뀌는 것은?",
   "choices": [
    "타이머 런아웃(Timer Run Out)",
    "블록(Block)",
    "디스패치(Dispatch)",
    "웨이크업(Wake Up)"
   ],
   "answer": 2,
   "explanation": "준비 → 실행 전이는 디스패치이다. 타이머 런아웃은 할당 시간을 다 써서 실행 → 준비로, 블록은 입출력 요청 등으로 실행 → 대기로, 웨이크업은 사건 완료로 대기 → 준비로 바뀌는 전이이다.",
   "difficulty": 1
  },
  {
   "id": "gw3-u03-c04-q2",
   "conceptId": "gw3-u03-c04",
   "type": "mc",
   "stem": "프로세스의 상태 전이에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "실행 중인 프로세스가 할당된 CPU 시간을 모두 쓰면 준비 상태로 돌아간다.",
    "실행 중인 프로세스가 입출력을 요청하면 대기 상태로 전이한다.",
    "준비 상태의 프로세스는 CPU를 할당받으면 실행 상태가 된다.",
    "대기 상태의 프로세스는 기다리던 입출력이 완료되면 곧바로 실행 상태로 전이한다."
   ],
   "answer": 3,
   "explanation": "대기 상태의 프로세스는 입출력이 완료되면 웨이크업으로 준비 상태가 되고, 다시 디스패치되어야 실행 상태가 된다. 나머지 설명은 각각 타이머 런아웃, 블록, 디스패치에 해당하는 맞는 설명이다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c04-q3",
   "conceptId": "gw3-u03-c04",
   "type": "mc",
   "stem": "PCB(Process Control Block)에 저장되는 정보로 거리가 가장 먼 것은?",
   "choices": [
    "프로세스 식별자(PID)",
    "아직 어떤 프로세스에도 할당되지 않은 시스템 전체 입출력 장치의 상태",
    "프로세스의 현재 상태와 우선순위",
    "CPU 레지스터 값과 프로그램 카운터"
   ],
   "answer": 1,
   "explanation": "PCB는 해당 프로세스를 관리하기 위한 정보 묶음이므로 그 프로세스의 식별자, 상태, 우선순위, 레지스터 값과 프로그램 카운터, 그 프로세스가 할당받은 자원 정보를 담는다. 어느 프로세스에도 할당되지 않은 장치의 상태는 특정 프로세스의 정보가 아니다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c04-q4",
   "conceptId": "gw3-u03-c04",
   "type": "mc",
   "stem": "스레드(Thread)에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "같은 프로세스에 속한 스레드들은 스택 하나를 함께 사용하므로 스택을 따로 가지지 않는다.",
    "스레드는 경량 프로세스(LWP)라고도 한다.",
    "같은 프로세스에 속한 스레드들은 코드와 데이터 영역을 공유한다.",
    "커널 수준 스레드는 한 스레드가 대기 상태가 되어도 같은 프로세스의 다른 스레드가 실행될 수 있다."
   ],
   "answer": 0,
   "explanation": "스레드는 코드·데이터·힙·열린 파일은 공유하지만 스택, 레지스터, 프로그램 카운터는 스레드마다 따로 가진다. 그래야 각 스레드가 독립적으로 함수를 호출하며 실행될 수 있다. 나머지 설명은 맞다.",
   "difficulty": 2
  },
  {
   "id": "gw3-u03-c04-q5",
   "conceptId": "gw3-u03-c04",
   "type": "mc",
   "stem": "CPU를 다른 프로세스에 넘겨줄 때, 현재 프로세스의 레지스터 등 상태를 그 PCB에 저장하고 다음 프로세스의 상태를 PCB에서 불러오는 작업은?",
   "choices": [
    "스와핑(Swapping)",
    "스래싱(Thrashing)",
    "웨이크업(Wake Up)",
    "문맥 교환(Context Switching)"
   ],
   "answer": 3,
   "explanation": "실행할 프로세스를 바꿀 때 상태를 PCB에 저장하고 복원하는 작업은 문맥 교환이며, 그동안 실제 작업을 못 하므로 오버헤드가 된다. 스래싱은 페이지 교체가 지나치게 많아지는 현상이고, 웨이크업은 대기 상태에서 준비 상태로 바뀌는 전이이다.",
   "difficulty": 1
  }
 ]
}
);
