window.BB_CONTENT.push(
{
 "file": "rw-b",
 "concepts": [
  {
   "id": "rp1-u02-c08",
   "summary": "C 코드에서 잘못된 줄을 찾아 줄 번호와 고친 코드를 쓰는 유형을 연습한다. 컴파일러가 잡아 주는 오류와, 컴파일은 되지만 결과가 틀리는 오류를 구별하는 것이 출발점이다.",
   "body": "## 오류의 세 종류\n| 종류 | 언제 드러나나 | 예 |\n|---|---|---|\n| 문법 오류(컴파일 오류) | 컴파일할 때. 실행 파일이 만들어지지 않는다 | 세미콜론·괄호 누락, 선언하지 않은 변수 |\n| 실행 오류 | 실행하는 도중 | 0으로 나누기, 잘못된 주소에 접근 |\n| 논리 오류 | 끝까지 실행되지만 결과가 틀린다 | `=`와 `==` 혼동, break 누락 |\n\nC 컴파일러는 문법만 맞으면 대부분 통과시킨다. 아래 표에서 첫 줄만 컴파일 오류이고, 나머지는 경고가 나올 수는 있어도 보통 컴파일이 된다. 그래서 눈으로 찾는 연습이 필요하다.\n\n## 자주 나오는 오류와 고치는 법\n| 오류 | 틀린 코드 | 고친 코드 |\n|---|---|---|\n| 세미콜론 누락 | `int a = 3` | `int a = 3;` |\n| scanf의 & 누락 | `scanf(\"%d\", n);` | `scanf(\"%d\", &n);` |\n| 대입과 비교 혼동 | `if (x = 5)` | `if (x == 5)` |\n| 서식 지정자 불일치 | `printf(\"%d\", 3.5);` | `printf(\"%f\", 3.5);` |\n| 배열 범위 초과 | `int a[5];` 에서 `i <= 5` | `i < 5` |\n| 초기화 누락 | `int sum;` 뒤 `sum += i;` | `int sum = 0;` |\n| 정수 나눗셈 | `double v = 7 / 2;` (3.0) | `double v = 7 / 2.0;` (3.5) |\n| break 누락 | `case 1: printf(\"A\");` | `case 1: printf(\"A\"); break;` |\n| 무한 반복 | `while (i < 5) { s += i; }` | `while (i < 5) { s += i; i++; }` |\n| 널 문자 공간 부족 | `char s[5] = \"HELLO\";` | `char s[6] = \"HELLO\";` |\n\n## 하나씩 이해하기\n- **세미콜론 누락**: 컴파일러는 다음 줄을 읽다가 이상을 알아차리므로 **다음 줄 번호**를 알려 주기도 한다. 그 줄이 멀쩡하면 바로 윗줄의 끝을 본다.\n- **scanf와 &**: scanf는 값을 넣을 **주소**를 받는다. 일반 변수에는 `&`를 붙인다. 문자 배열은 이름이 곧 시작 주소이므로 `scanf(\"%s\", name)`처럼 붙이지 않는다.\n- **if (x = 5)**: x에 5를 넣고, 그 값 5를 조건으로 쓴다. C는 0이 아니면 참이므로 항상 참이다.\n- **서식 지정자**: int는 `%d`, 문자 하나는 `%c`, 문자열은 `%s`이다. double은 printf에서 `%f`, scanf에서는 `%lf`를 쓴다.\n- **배열 범위**: 크기가 5인 배열의 인덱스는 0~4이다. `a[5]`는 배열 밖이다.\n- **정수 나눗셈**: int끼리 나누면 소수점 아래를 버린 뒤 double에 들어간다. `(double)sum / n`처럼 나누기 전에 한쪽을 실수로 바꾼다.\n- **break 누락**: 맞는 case부터 시작해 break를 만날 때까지 아래 case의 문장도 계속 실행한다.\n- **널 문자**: 문자열 끝에는 `'\\0'`이 붙는다. 글자 수보다 한 칸 더 큰 배열이 필요하다.\n- **for 뒤의 세미콜론**: `for (...);`는 빈 문장을 반복하고 끝난다. 그 아래 문장은 한 번만 실행된다.\n\n## 예제: 1부터 n까지의 합\n```\n1  #include <stdio.h>\n2  int main(void) {\n3      int n, sum;\n4      scanf(\"%d\", n);\n5      for (int i = 1; i <= n; i++)\n6          sum += i;\n7      printf(\"%d\", sum);\n8      return 0;\n9  }\n```\n- 3행: sum이 초기화되지 않아 쓰레기 값에서 더하기 시작한다. → `int n, sum = 0;`\n- 4행: n의 주소를 넘기지 않았다. → `scanf(\"%d\", &n);`\n- 두 줄을 고치고 5를 입력하면 15가 출력된다.\n\n> 찾는 순서: 세미콜론·괄호 → scanf의 & → 조건식의 == → 반복 범위와 증감 → 초깃값 → 나눗셈의 자료형.",
   "keyPoints": [
    "세미콜론·괄호 누락은 컴파일 오류이고, = 와 == 혼동이나 break 누락은 컴파일되지만 결과가 틀리는 논리 오류이다.",
    "scanf에는 변수의 주소를 넘기므로 일반 변수 앞에 &를 붙인다. 문자 배열 이름에는 붙이지 않는다.",
    "if (x = 5)는 x에 5를 대입하고 항상 참이 된다. 비교는 ==를 쓴다.",
    "크기가 n인 배열의 인덱스는 0부터 n-1까지이므로 반복 조건은 i < n이다.",
    "int끼리 나누면 소수점 아래가 버려진다. 나누기 전에 (double)로 바꾼다.",
    "문자열을 담는 배열은 널 문자 때문에 글자 수보다 1 이상 커야 한다."
   ],
   "sources": [
    {
     "title": "cppreference - scanf (변환 지정자와 인자의 자료형)",
     "url": "https://en.cppreference.com/w/c/io/fscanf"
    },
    {
     "title": "cppreference - Arithmetic operators (정수 나눗셈)",
     "url": "https://en.cppreference.com/w/c/language/operator_arithmetic"
    },
    {
     "title": "GCC Manual - Options to Request or Suppress Warnings (-Wparentheses 등)",
     "url": "https://gcc.gnu.org/onlinedocs/gcc/Warning-Options.html"
    }
   ]
  },
  {
   "id": "rp1-u03-c07",
   "summary": "Java 코드의 오류를 컴파일 오류와 실행 오류(예외)로 나누고, 잘못된 줄과 고칠 내용을 찾는다. 추상 클래스 객체 생성, super 호출 누락, static 메서드의 인스턴스 변수 사용이 대표적인 유형이다.",
   "body": "## 컴파일 오류와 실행 오류\n| 구분 | 드러나는 때 | 특징 |\n|---|---|---|\n| 컴파일 오류 | `javac`로 번역할 때 | 클래스 파일이 만들어지지 않아 한 줄도 실행되지 않는다 |\n| 실행 오류(예외) | `java`로 실행하는 도중 | 오류가 난 곳까지는 실행되고 예외 이름이 출력된다 |\n| 논리 오류 | 결과를 보고 알게 된다 | 오류 표시 없이 결과만 틀린다 |\n\nJava는 자료형, 초기화, 접근 권한까지 컴파일할 때 검사하므로 컴파일 오류의 종류가 많다.\n\n## 컴파일 오류\n| 틀린 코드 | 이유 | 고치는 법 |\n|---|---|---|\n| `string s;` | 대소문자가 다르다 | `String s;` |\n| `int n = 3.14;` | 실수를 int에 그대로 못 넣는다 | `(int) 3.14` 또는 double로 선언 |\n| `int n = \"5\";` | 문자열은 정수가 아니다 | `Integer.parseInt(\"5\")` |\n| `int add(int a) { a++; }` | 돌려줄 값이 없다 | `return a;` 추가 |\n| `final int M = 1; M = 2;` | final 변수는 다시 대입할 수 없다 | final을 빼거나 대입을 지운다 |\n| `int n; System.out.print(n);` | 지역 변수를 초기화하지 않았다 | `int n = 0;` |\n| `new Shape()` (추상 클래스) | 추상 클래스는 객체를 만들 수 없다 | 자식 클래스로 만든다 |\n| 인터페이스 메서드를 구현하지 않음 | 약속한 메서드가 없다 | public으로 모두 구현한다 |\n| 다른 클래스에서 private 변수 사용 | 그 클래스 안에서만 쓸 수 있다 | getter 같은 public 메서드로 접근한다 |\n| static 메서드에서 인스턴스 변수 사용 | 객체가 없어도 불리는 메서드이다 | 변수를 static으로 하거나 객체를 만들어 쓴다 |\n\n인터페이스의 메서드는 기본이 public이다. 구현할 때 `public`을 빼면 접근 범위가 좁아져 컴파일 오류가 난다.\n\n## 부모에 기본 생성자가 없을 때\n자식 생성자에 `super(...)`를 쓰지 않으면 컴파일러가 첫 줄에 `super();`를 넣는다. 부모가 매개변수 있는 생성자만 가졌다면 부를 생성자가 없어 컴파일 오류가 난다.\n```java\nclass Animal {\n    String name;\n    Animal(String name) { this.name = name; }\n}\nclass Dog extends Animal {\n    Dog() {\n        super(\"dog\");   // 이 줄이 없으면 컴파일 오류\n    }\n}\n```\n\n## 실행 오류(예외)\n| 예외 이름 | 원인 | 예 |\n|---|---|---|\n| ArithmeticException | 정수를 0으로 나눔 | `10 / 0` |\n| ArrayIndexOutOfBoundsException | 배열 범위 밖 인덱스 | 길이 3인 배열의 `a[3]` |\n| NullPointerException | null인 변수로 메서드나 필드 사용 | `s.length()` (s가 null) |\n| NumberFormatException | 숫자가 아닌 문자열을 변환 | `Integer.parseInt(\"12a\")` |\n| ClassCastException | 실제 객체와 맞지 않는 형변환 | String 객체를 Integer로 변환 |\n\n배열 크기를 넘는 인덱스는 컴파일러가 잡지 않는다. `a[3]`은 문법으로는 맞기 때문이다.\n\n## 논리 오류: 문자열 비교\n`==`는 두 변수가 **같은 객체**를 가리키는지 본다. 내용이 같은지는 `equals`로 비교한다.\n```java\nString a = new String(\"java\");\nSystem.out.println(a == \"java\");        // false\nSystem.out.println(a.equals(\"java\"));   // true\n```\n\n> 구별 요령: 자료형·선언·문법·접근 권한의 문제는 컴파일 오류, 실제 값(0, null, 인덱스)을 봐야 아는 문제는 실행 오류이다.",
   "keyPoints": [
    "추상 클래스와 인터페이스는 new로 객체를 만들 수 없다. 만들면 컴파일 오류이다.",
    "부모에 매개변수 없는 생성자가 없으면 자식 생성자 첫 줄에서 super(값)을 직접 호출해야 한다.",
    "static 메서드에서는 인스턴스 변수를 이름만으로 쓸 수 없다.",
    "인터페이스 메서드를 구현할 때는 public을 붙인다.",
    "배열 범위 초과, null 참조, 정수를 0으로 나누기는 컴파일되지만 실행할 때 예외가 난다.",
    "문자열 내용은 == 가 아니라 equals로 비교한다."
   ],
   "sources": [
    {
     "title": "Oracle Java Tutorials - Using the Keyword super",
     "url": "https://docs.oracle.com/javase/tutorial/java/IandI/super.html"
    },
    {
     "title": "Oracle Java Tutorials - Abstract Methods and Classes",
     "url": "https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html"
    },
    {
     "title": "Oracle Java Tutorials - Understanding Class Members",
     "url": "https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html"
    }
   ]
  },
  {
   "id": "rp1-u04-c01",
   "summary": "Python의 입출력, 연산자, 조건문, 반복문으로 된 짧은 코드를 손으로 따라가 출력값을 구한다. input의 결과가 문자열이라는 점, range의 끝값이 빠진다는 점, print의 sep·end가 자주 걸리는 곳이다.",
   "body": "## 입력과 출력\n`input()`은 한 줄을 읽어 **항상 문자열**로 돌려준다. 숫자로 계산하려면 `int()`나 `float()`로 바꾼다.\n```python\na = input()        # 7 을 입력하면 a는 \"7\" (문자열)\nb = int(input())   # 3 을 입력하면 b는 3 (정수)\nprint(a * 2)       # 77  (문자열 반복)\nprint(b * 2)       # 6   (곱셈)\n```\n\n한 줄에 두 수를 공백으로 띄워 입력받을 때는 `a, b = map(int, input().split())`을 쓴다. split()이 공백을 기준으로 나누고, map이 각각을 int로 바꾼다.\n\n| print 사용 | 출력 | 설명 |\n|---|---|---|\n| `print(1, 2, 3)` | 1 2 3 | 값 사이는 공백(sep의 기본값) |\n| `print(1, 2, 3, sep=\"-\")` | 1-2-3 | 값 사이를 -로 |\n| `print(\"A\", end=\"\")` | A | 끝에서 줄을 바꾸지 않는다 |\n| `print(f\"{3 + 4}점\")` | 7점 | f-문자열은 중괄호 안을 계산해 넣는다 |\n\n## 연산자\n| 연산자 | 뜻 | 예 |\n|---|---|---|\n| `/` | 나눗셈(결과는 항상 실수) | `6 / 2` → 3.0 |\n| `//` | 몫 | `17 // 5` → 3 |\n| `%` | 나머지 | `17 % 5` → 2 |\n| `**` | 거듭제곱 | `2 ** 3` → 8 |\n| `and`, `or`, `not` | 그리고, 또는, 아니다 | `not 3 > 5` → True |\n| `in` | 들어 있는가 | `3 in [1, 2]` → False |\n\n논리 연산의 우선순위는 `not` → `and` → `or`이다. 참과 거짓은 첫 글자가 대문자인 `True`, `False`로 출력된다.\n\n## 조건문\n```python\nscore = 85\nif score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")      # 여기가 실행된다\nelse:\n    print(\"C\")\n```\n위에서부터 검사해 **처음 참이 되는 한 곳만** 실행한다. 블록은 중괄호가 아니라 들여쓰기로 나타낸다.\n\n## 반복문과 range\n| range | 만들어지는 수 |\n|---|---|\n| `range(5)` | 0, 1, 2, 3, 4 |\n| `range(1, 5)` | 1, 2, 3, 4 |\n| `range(1, 10, 3)` | 1, 4, 7 |\n| `range(5, 0, -2)` | 5, 3, 1 |\n\n끝값은 포함하지 않는다. 간격이 음수면 줄어들며, 이때도 끝값은 빠진다.\n\n- `while 조건:`은 조건이 참인 동안 반복한다.\n- while 안에서는 조건에 쓰인 변수를 바꾸어야 한다. 바꾸지 않으면 끝나지 않는다.\n- `break`는 반복문을 바로 끝낸다.\n- `continue`는 남은 문장을 건너뛰고 다음 반복으로 간다.\n- 반복문의 `else`는 **break 없이 끝났을 때만** 실행된다.\n\n## 추적 연습\n```python\ntotal = 0\nfor i in range(1, 6):\n    if i == 3:\n        continue\n    total += i\nprint(total, i)\n```\n| i | i == 3 | total |\n|---|---|---|\n| 1 | 거짓 | 1 |\n| 2 | 거짓 | 3 |\n| 3 | 참 (건너뜀) | 3 |\n| 4 | 거짓 | 7 |\n| 5 | 거짓 | 12 |\n\n출력은 `12 5`이다. 반복이 끝나도 i에는 마지막 값 5가 남아 있다.\n\n> 손으로 풀 때는 이렇게 변수마다 칸을 만들고 한 바퀴에 한 줄씩 적는다.",
   "keyPoints": [
    "input()의 결과는 항상 문자열이다. 계산하려면 int()나 float()로 바꾼다.",
    "/ 의 결과는 항상 실수이고, // 는 몫, % 는 나머지, ** 는 거듭제곱이다.",
    "range(a, b)는 a부터 b-1까지이며 끝값 b는 포함하지 않는다.",
    "break는 반복문을 끝내고, continue는 다음 반복으로 넘어간다.",
    "반복문의 else는 break를 만나지 않고 끝났을 때만 실행된다.",
    "print는 값 사이에 공백(sep), 끝에 줄바꿈(end)을 넣으며 둘 다 바꿀 수 있다."
   ],
   "sources": [
    {
     "title": "Python 공식 문서 - More Control Flow Tools (if, for, range, break, else)",
     "url": "https://docs.python.org/3/tutorial/controlflow.html"
    },
    {
     "title": "Python 공식 문서 - Built-in Functions (input, print, range)",
     "url": "https://docs.python.org/3/library/functions.html"
    }
   ]
  },
  {
   "id": "rp1-u04-c06",
   "summary": "리스트로 만든 스택과 큐, Node 클래스로 만든 이진 트리의 순회 코드를 읽고 출력 순서를 구한다. 전위·중위·후위는 print가 놓인 위치만 다르다.",
   "body": "## 스택: 나중에 넣은 것이 먼저 나온다 (LIFO)\n리스트의 맨 뒤에 넣고 맨 뒤에서 꺼낸다.\n```python\ns = []\ns.append(1)\ns.append(2)\ns.append(3)      # [1, 2, 3]\nprint(s.pop())   # 3  (마지막에 넣은 것)\nprint(s)         # [1, 2]\n```\n\n## 큐: 먼저 넣은 것이 먼저 나온다 (FIFO)\n뒤에 넣고 앞에서 꺼낸다.\n```python\nfrom collections import deque\nq = deque([1, 2, 3])\nq.append(4)          # 뒤에 추가\nprint(q.popleft())   # 1  (맨 앞)\nprint(list(q))       # [2, 3, 4]\n```\n\n| 구분 | 넣기 | 꺼내기 |\n|---|---|---|\n| 스택(리스트) | `append(x)` | `pop()` |\n| 큐(리스트) | `append(x)` | `pop(0)` |\n| 큐(deque) | `append(x)` | `popleft()` |\n\n리스트의 `pop(0)`은 남은 값을 모두 한 칸씩 당겨야 해서 느리다. 그래서 큐는 보통 deque로 만든다.\n\n## 이진 트리와 순회\n노드(Node) 하나는 값과 왼쪽 자식, 오른쪽 자식을 가진다. 자식이 없으면 None이다.\n```\n      A\n     / \\\n    B   C\n   / \\   \\\n  D   E   F\n```\n\n| 순회 | 방문 순서 | 위 트리의 결과 |\n|---|---|---|\n| 전위(preorder) | 루트 → 왼쪽 → 오른쪽 | A B D E C F |\n| 중위(inorder) | 왼쪽 → 루트 → 오른쪽 | D B E A C F |\n| 후위(postorder) | 왼쪽 → 오른쪽 → 루트 | D E B F C A |\n\n```python\nclass Node:\n    def __init__(self, data, left=None, right=None):\n        self.data = data\n        self.left = left\n        self.right = right\n\ndef pre(n):\n    if n is None:          # 빈 자리면 돌아간다 (종료 조건)\n        return\n    print(n.data, end=\" \")\n    pre(n.left)\n    pre(n.right)\n\nroot = Node(\"A\", Node(\"B\", Node(\"D\"), Node(\"E\")), Node(\"C\", None, Node(\"F\")))\npre(root)                  # A B D E C F\n```\n중위 순회는 print를 두 재귀 호출 **사이**에, 후위 순회는 두 호출 **뒤**에 둔다. 이름의 전·중·후는 루트를 언제 출력하는지를 뜻한다.\n\n손으로 구할 때는 덩어리로 나눈다. 후위라면 (B 덩어리) (C 덩어리) A로 쓴 뒤, B 덩어리를 D E B로, C 덩어리를 F C로 바꾼다.\n\n## 그래프 탐색 맛보기\n그래프는 딕셔너리로 `{정점: [이웃 정점들]}`처럼 나타낸다.\n```python\ng = {1: [2, 3], 2: [4], 3: [4], 4: []}\n```\n\n| 탐색 | 방법 | 쓰는 자료구조 | 1에서 시작한 순서 |\n|---|---|---|---|\n| 깊이 우선(DFS) | 한 길로 끝까지 간 뒤 되돌아온다 | 스택 또는 재귀 | 1 2 4 3 |\n| 너비 우선(BFS) | 가까운 정점부터 모두 들른다 | 큐 | 1 2 3 4 |\n\n한 번 들른 정점은 기록해 두고 다시 들르지 않는다. 이웃은 리스트에 적힌 순서대로 본다.\n\n> 암기: 스택은 pop(), 큐는 popleft(). 깊이는 스택, 너비는 큐. 순회 이름은 루트의 위치이다.",
   "keyPoints": [
    "스택은 나중에 넣은 것이 먼저(LIFO), 큐는 먼저 넣은 것이 먼저(FIFO) 나온다.",
    "리스트의 pop()은 맨 뒤, pop(0)은 맨 앞의 값을 꺼낸다. deque의 popleft()도 맨 앞을 꺼낸다.",
    "전위는 루트-왼쪽-오른쪽, 중위는 왼쪽-루트-오른쪽, 후위는 왼쪽-오른쪽-루트 순서이다.",
    "순회 함수에는 n이 None이면 돌아가는 종료 조건이 필요하다.",
    "깊이 우선 탐색은 스택이나 재귀, 너비 우선 탐색은 큐를 쓴다."
   ],
   "sources": [
    {
     "title": "Python 공식 문서 - Data Structures (리스트를 스택과 큐로 쓰기)",
     "url": "https://docs.python.org/3/tutorial/datastructures.html"
    },
    {
     "title": "Python 공식 문서 - collections.deque",
     "url": "https://docs.python.org/3/library/collections.html#collections.deque"
    },
    {
     "title": "Wikipedia - Tree traversal",
     "url": "https://en.wikipedia.org/wiki/Tree_traversal"
    }
   ]
  },
  {
   "id": "rp1-u04-c07",
   "summary": "JavaScript의 짧은 코드를 읽고 console.log의 출력값을 구한다. 문자열과 숫자가 섞인 +와 -, ==와 ===의 차이, 배열 메서드가 핵심이다.",
   "body": "## 변수와 출력\n`console.log(값)`은 값을 출력하고 줄을 바꾼다. 값이 여러 개면 공백으로 띄운다.\n\n| 선언 | 다시 대입 | 쓰임 |\n|---|---|---|\n| `let` | 가능 | 바뀌는 값 |\n| `const` | 불가능(TypeError) | 바뀌지 않는 값 |\n\n`const`로 선언한 배열은 다른 배열로 바꿔 넣을 수 없지만, `push`로 안의 내용을 바꾸는 것은 된다.\n\n## 문자열과 숫자가 섞인 계산\n| 식 | 결과 | 이유 |\n|---|---|---|\n| `\"5\" + 3` | \"53\" | +는 한쪽이 문자열이면 이어 붙인다 |\n| `\"5\" - 3` | 2 | -는 숫자로 바꾸어 계산한다 |\n| `1 + 2 + \"3\"` | \"33\" | 왼쪽부터 1 + 2 = 3, 그다음 연결 |\n| `7 / 2` | 3.5 | 정수끼리 나누어도 소수가 나온다 |\n\n## == 와 ===\n| 연산자 | 비교 방법 | `1 ? \"1\"`의 결과 |\n|---|---|---|\n| `==` | 자료형이 다르면 바꾸어서 비교 | true |\n| `===` | 자료형까지 같아야 참 | false |\n\n`!=`와 `!==`도 같은 차이가 있다. `1 != \"1\"`은 false, `1 !== \"1\"`은 true이다.\n\n## 배열\n| 코드 (`a = [1, 2, 3, 4]`) | 결과 | 원래 배열 |\n|---|---|---|\n| `a.push(5)` | 맨 뒤에 5를 추가 | 바뀐다 |\n| `a.pop()` | 맨 뒤의 값을 꺼낸다 | 바뀐다 |\n| `a.slice(1, 3)` | [2, 3] (인덱스 3은 빠짐) | 그대로 |\n| `a.map(x => x * 2)` | [2, 4, 6, 8] | 그대로 |\n| `a.filter(x => x > 2)` | [3, 4] | 그대로 |\n| `a.length` | 4 | 그대로 |\n\nmap은 모든 값을 바꾼 새 배열을, filter는 조건에 맞는 값만 모은 새 배열을 만든다.\n\n## 반복과 함수\n```javascript\nconst nums = [1, 2, 3, 4];\nlet sum = 0;\nfor (const n of nums) {       // 값을 하나씩 꺼낸다\n    sum += n;\n}\nconst square = (x) => x * x;  // 화살표 함수\nconsole.log(sum, square(5));  // 10 25\n```\n`function square(x) { return x * x; }`도 같은 함수이다. 화살표 함수에서 중괄호 없이 식만 쓰면 그 값이 반환된다.\n\n`for (let i = 0; i < nums.length; i++)`처럼 인덱스로 도는 반복문은 C와 모양이 같고, 변수 앞에 자료형 대신 let을 쓴다.\n\n## 객체와 템플릿 문자열\n객체는 이름과 값을 짝지어 담는다. 값은 `객체.이름`으로 꺼낸다.\n```javascript\nconst user = { name: \"Lee\", age: 20 };\nconsole.log(user.name);                     // Lee\nconsole.log(`${user.name}: ${user.age}`);   // Lee: 20\n```\n백틱 기호로 감싼 문자열에서는 `${ }` 안의 식이 계산되어 들어간다.\n\n> 암기: 문자열이 낀 +는 연결, -는 계산. 등호가 세 개면 자료형까지 비교한다.",
   "keyPoints": [
    "문자열과 숫자를 +로 더하면 이어 붙이고, -로 빼면 숫자로 바꾸어 계산한다.",
    "==는 자료형을 맞추어 비교하고, ===는 자료형까지 같아야 참이다.",
    "push와 pop은 원래 배열을 바꾸고, slice·map·filter는 새 배열을 만든다.",
    "slice(시작, 끝)은 끝 인덱스의 값을 포함하지 않는다.",
    "백틱 문자열 안의 ${ }에는 식의 계산 결과가 들어간다."
   ],
   "sources": [
    {
     "title": "MDN - Equality comparisons and sameness",
     "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness"
    },
    {
     "title": "MDN - Addition (+)",
     "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition"
    },
    {
     "title": "MDN - Array",
     "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array"
    }
   ]
  },
  {
   "id": "rp1-u04-c08",
   "summary": "Python 코드의 오류를 찾아 오류 이름과 줄 번호, 고친 코드를 쓴다. SyntaxError는 실행 전에, NameError·TypeError·IndexError·KeyError·ValueError는 실행하다가 그 줄에서 난다.",
   "body": "## 구문 오류와 예외\n| 구분 | 드러나는 때 | 특징 |\n|---|---|---|\n| 구문 오류(SyntaxError) | 실행하기 전에 문법을 검사할 때 | 앞줄에 print가 있어도 **한 줄도 출력되지 않는다** |\n| 예외(실행 오류) | 그 줄을 실행할 때 | 그 앞줄까지는 실행된다 |\n| 논리 오류 | 결과를 보고 알게 된다 | 오류 표시가 없다 |\n\n## 오류 이름과 원인\n| 오류 이름 | 원인 | 예 |\n|---|---|---|\n| SyntaxError | 콜론·괄호·따옴표 누락, in 누락 | `for i range(5):` |\n| IndentationError | 들여쓰기가 없거나 맞지 않음 | if 다음 줄을 들여 쓰지 않음 |\n| NameError | 만들지 않은 이름, 철자·대소문자 틀림 | `Print(\"hi\")` |\n| TypeError | 자료형이 맞지 않는 연산, 인자 개수가 틀림 | `\"나이\" + 20` |\n| ValueError | 자료형은 맞지만 값이 알맞지 않음 | `int(\"12a\")` |\n| IndexError | 리스트·문자열의 범위 밖 인덱스 | `[1, 2, 3][3]` |\n| KeyError | 딕셔너리에 없는 키 | `{\"a\": 1}[\"b\"]` |\n| ZeroDivisionError | 0으로 나눔 | `5 / 0` |\n| RecursionError | 재귀가 끝나지 않음 | 종료 조건 누락 |\n\nIndentationError는 SyntaxError의 한 종류이다.\n\n## 오류 메시지 읽기\n```\nTraceback (most recent call last):\n  File \"main.py\", line 2, in <module>\n    print(\"나이\" + age)\nTypeError: can only concatenate str (not \"int\") to str\n```\n**맨 아랫줄**에 오류 이름과 이유가, 그 위의 `line 2`에 오류가 난 줄 번호가 나온다.\n\n## 자주 나오는 오류와 고치는 법\n| 틀린 코드 | 고친 코드 | 설명 |\n|---|---|---|\n| `if x > 3` | `if x > 3:` | 콜론 누락 |\n| `for i range(5):` | `for i in range(5):` | in 누락 |\n| `n = input()` 뒤 `n + 1` | `n = int(input())` | 입력은 문자열 |\n| `\"나이\" + 20` | `\"나이\" + str(20)` | 숫자를 문자열로 바꾼다 |\n| `t = (1, 2)` 뒤 `t[0] = 9` | `t = [1, 2]` | 튜플은 값을 못 바꾼다(TypeError) |\n| `def up():` (클래스 안) | `def up(self):` | 메서드의 첫 매개변수 누락 |\n| `for i in range(4): a[i]` (길이 3) | `range(len(a))` | 범위 초과 |\n\n- **self 누락**: `c.up()`을 부르면 Python이 객체 c를 첫 인자로 넘긴다. 받을 매개변수가 없으면 **부르는 줄에서** TypeError가 난다. 고칠 곳은 `def` 줄이다.\n- **재귀 종료 조건 누락**: 자기를 계속 불러 RecursionError가 난다. 함수 첫머리에 끝나는 조건과 `return 값`을 둔다.\n- **TypeError와 ValueError**: `int([1])`처럼 받을 수 없는 자료형이면 TypeError, `int(\"12a\")`처럼 문자열은 맞지만 숫자로 읽을 수 없으면 ValueError이다.\n\n> 오류가 난 줄과 고쳐야 할 줄은 다를 수 있다. 예를 들어 input의 형변환 누락은 계산하는 줄에서 오류가 나지만 입력받는 줄을 고친다.",
   "keyPoints": [
    "SyntaxError는 실행 전에 발견되므로 그 앞의 print도 실행되지 않는다.",
    "문자열과 숫자를 +로 더하거나 튜플의 값을 바꾸려 하면 TypeError이다.",
    "int(\"12a\")처럼 자료형은 맞지만 값이 알맞지 않으면 ValueError이다.",
    "리스트 범위를 벗어나면 IndexError, 딕셔너리에 없는 키를 쓰면 KeyError, 만들지 않은 이름을 쓰면 NameError이다.",
    "오류 메시지는 맨 아랫줄에서 오류 이름을, line 뒤의 숫자에서 줄 번호를 읽는다.",
    "메서드의 첫 매개변수로 self를 빠뜨리면 메서드를 부르는 줄에서 TypeError가 난다."
   ],
   "sources": [
    {
     "title": "Python 공식 문서 - Errors and Exceptions",
     "url": "https://docs.python.org/3/tutorial/errors.html"
    },
    {
     "title": "Python 공식 문서 - Built-in Exceptions",
     "url": "https://docs.python.org/3/library/exceptions.html"
    }
   ]
  },
  {
   "id": "rp1-u05-c01",
   "summary": "같은 일을 하는 코드를 C, Java, Python으로 비교해 자료형, 번역 방식, 문자열 비교, 나눗셈, 메모리 관리의 차이를 정리한다. 끝에는 결과를 바꾸지 않고 코드를 가볍게 만드는 방법을 다룬다.",
   "body": "## 같은 코드, 세 언어\n1부터 5까지의 합을 구하는 부분이다.\n```c\nint sum = 0;                       // C\nfor (int i = 1; i <= 5; i++) {\n    sum += i;\n}\nprintf(\"%d\", sum);\n```\n```python\ntotal = 0                          # Python\nfor i in range(1, 6):\n    total += i\nprint(total)\n```\nJava는 C와 반복문이 같고 출력만 `System.out.print(sum);`으로 바뀐다.\n\n## 특성 비교\n| 항목 | C | Java | Python |\n|---|---|---|---|\n| 자료형 | 정적: 선언할 때 정한다 | 정적 | 동적: 실행 중 값에 따라 정해진다 |\n| 번역 | 컴파일해 기계어로 | 바이트코드로 컴파일해 JVM이 실행 | 인터프리터가 실행 |\n| 프로그래밍 방식 | 절차 지향 | 객체 지향 | 여러 방식을 함께 쓸 수 있다 |\n| 블록 | 중괄호 `{ }` | 중괄호 `{ }` | 들여쓰기 |\n| 여러 값 저장 | 배열(크기 고정) | 배열(크기 고정), ArrayList | 리스트(크기 변함, 자료형 섞기 가능) |\n| 논리값 | 0은 거짓, 0이 아니면 참 | `true`, `false` | `True`, `False` |\n| 문자열 비교 | `strcmp(a, b) == 0` | `a.equals(b)` | `a == b` |\n| `7 / 2` | 3 | 3 | 3.5 (몫은 `7 // 2`) |\n| 메모리 해제 | `free`로 직접 | 가비지 컬렉션 | 가비지 컬렉션 |\n\n- **정적 타입**은 자료형이 맞지 않으면 실행 전에 알 수 있다. **동적 타입**은 같은 변수에 정수를 넣었다가 문자열을 넣을 수 있는 대신 실행해 봐야 오류가 드러난다.\n- Java의 `if`에는 논리값만 쓸 수 있다. int 변수 n을 `if (n)`처럼 쓰면 C에서는 되지만 Java에서는 컴파일 오류이다.\n- C에서 `a == b`는 문자열의 내용이 아니라 주소를 비교한다.\n\n## 음수의 나눗셈\n| 식 | C·Java (`/`, `%`) | Python (`//`, `%`) |\n|---|---|---|\n| -7을 2로 나눈 몫 | -3 (0 쪽으로 버림) | -4 (작은 쪽으로 내림) |\n| -7을 2로 나눈 나머지 | -1 | 1 |\n\n## 메모리와 매개변수 전달\n- C는 `malloc`으로 빌린 메모리를 `free`로 돌려준다. 잊으면 메모리 누수가 생긴다. Java와 Python은 더는 쓰지 않는 객체를 자동으로 회수하며 이를 **가비지 컬렉션**(Garbage Collection)이라 한다.\n- C 함수는 값을 복사해 받는다. 원래 변수를 바꾸려면 주소(`&a`)를 넘기고 포인터로 받는다.\n- Java도 값을 복사해 받는다. 배열이나 객체는 위치를 나타내는 참조 값이 복사되므로, 메서드에서 배열 요소를 바꾸면 원래 배열도 바뀐다. Python의 리스트도 마찬가지이다.\n\n## 간단한 최적화\n최적화는 **결과를 그대로 두고** 시간이나 메모리를 줄이는 것이다.\n\n| 줄이는 것 | 고치기 전 | 고친 뒤 |\n|---|---|---|\n| 반복 안의 같은 계산 | `for (i = 0; i < strlen(s); i++)` | `int len = strlen(s);`를 먼저 두고 `i < len` |\n| 필요 없는 조건 | `if (ok == true)` | `if (ok)` |\n| 한 번만 쓰는 변수 | `int r = a + b; return r;` | `return a + b;` |\n| 반복 자체 | 1부터 n까지 더하는 반복문 | `n * (n + 1) / 2` |\n\nstrlen은 널 문자를 만날 때까지 글자를 세므로 조건식에 두면 반복할 때마다 다시 센다. 반복하는 동안 s의 길이가 변하지 않을 때만 밖으로 뺄 수 있다.\n\n> 암기: C는 직접 관리하고 빠르다, Java는 JVM 위에서 돈다, Python은 선언 없이 짧게 쓴다.",
   "keyPoints": [
    "C와 Java는 변수를 선언할 때 자료형을 정하는 정적 타입, Python은 실행 중에 정해지는 동적 타입 언어이다.",
    "문자열 내용 비교는 C가 strcmp, Java가 equals, Python이 ==이다.",
    "7 / 2는 C와 Java에서 3, Python에서 3.5이다.",
    "C는 malloc으로 받은 메모리를 free로 해제하고, Java와 Python은 가비지 컬렉션이 자동으로 회수한다.",
    "Python은 중괄호 대신 들여쓰기로 블록을 나타낸다.",
    "반복문 안에서 값이 변하지 않는 계산은 반복문 밖으로 뺀다."
   ],
   "sources": [
    {
     "title": "cppreference - Arithmetic operators (정수 나눗셈)",
     "url": "https://en.cppreference.com/w/c/language/operator_arithmetic"
    },
    {
     "title": "Java Language Specification 21 - 15.17 Multiplicative Operators",
     "url": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.17"
    },
    {
     "title": "Python 공식 문서 - Expressions (// 와 %)",
     "url": "https://docs.python.org/3/reference/expressions.html#binary-arithmetic-operations"
    }
   ]
  },
  {
   "id": "rp2-u01-c02",
   "summary": "SELECT 절에서 별칭, 산술식, 단일행 함수, CASE 식으로 결과의 모양을 바꾸는 방법을 다룬다. 같은 기능도 DBMS마다 함수 이름이 다르므로 짝지어 외운다.",
   "body": "## 별칭과 산술식\n```sql\nSELECT 이름, 급여 * 12 AS 연봉\nFROM 사원;\n```\n- `AS` 뒤의 이름이 결과의 열 제목이 된다. AS는 생략할 수 있다.\n- 별칭에 공백이 있으면 큰따옴표로 감싼다(표준 SQL, Oracle): `AS \"올해 연봉\"`\n- `SELECT DISTINCT 부서`는 같은 값을 한 번만 보여 준다.\n- **NULL이 들어간 산술식의 결과는 NULL**이다. 급여가 300이고 보너스가 NULL이면 `급여 + 보너스`는 300이 아니라 NULL이다.\n\n## 단일행 함수\n행 하나에 결과 하나를 돌려주는 함수이다.\n\n| 기능 | 함수 | 예와 결과 |\n|---|---|---|\n| 대문자 / 소문자 | UPPER, LOWER | `UPPER('sql')` → SQL |\n| 부분 문자열 | SUBSTR(문자열, 시작, 개수) | `SUBSTR('DATABASE', 5, 4)` → BASE |\n| 길이 | LENGTH | `LENGTH('SQL')` → 3 |\n| 양쪽 공백 제거 | TRIM | `TRIM('  A  ')` → A |\n| 바꾸기 | REPLACE(문자열, 찾을 것, 바꿀 것) | `REPLACE('2027-01', '-', '/')` → 2027/01 |\n| 반올림 | ROUND(수, 자릿수) | `ROUND(45.678, 2)` → 45.68 |\n| 버림 | TRUNC(수, 자릿수) | `TRUNC(45.678, 2)` → 45.67 |\n| 나머지 | MOD(수, 나눌 수) | `MOD(17, 5)` → 2 |\n\nSUBSTR의 시작 위치는 0이 아니라 **1부터** 센다.\n\n## DBMS마다 다른 이름\n| 기능 | Oracle | MySQL | SQL Server |\n|---|---|---|---|\n| NULL 대체 | NVL | IFNULL | ISNULL |\n| 문자열 연결 | `||`, CONCAT | CONCAT | `+`, CONCAT |\n| 글자 수 | LENGTH | CHAR_LENGTH | LEN |\n| 부분 문자열 | SUBSTR | SUBSTR, SUBSTRING | SUBSTRING |\n| 버림 | TRUNC | TRUNCATE | ROUND(수, 자릿수, 1) |\n\n- `COALESCE(a, b, ...)`는 처음으로 NULL이 아닌 값을 돌려주는 **표준** 함수로, 세 DBMS에서 모두 쓸 수 있다.\n- MySQL의 LENGTH는 글자 수가 아니라 바이트 수를 센다. 영문은 같지만 한글은 다르다.\n- Oracle의 CONCAT은 인자를 두 개 받는다(19c 기준). 셋 이상은 `||`로 잇는다.\n\n## CASE 식\n```sql\nSELECT 이름,\n       CASE WHEN 점수 >= 90 THEN '우수'\n            WHEN 점수 >= 70 THEN '합격'\n            ELSE '불합격'\n       END AS 결과\nFROM 성적;\n```\n위에서부터 검사해 **처음 참인 WHEN**의 값을 돌려준다. 맞는 것이 없고 ELSE도 없으면 NULL이다. 끝에는 `END`를 쓴다.\n\n## LIKE 패턴\n`%`는 0글자 이상, `_`는 정확히 한 글자이다. `'김%'`는 김으로 시작하는 모든 값, `'김_'`는 김으로 시작하는 두 글자 값이다.\n\n## 예제\n[사원] 표에 (가영, 300, NULL), (나연, 400, 50)이 (이름, 급여, 보너스)로 있을 때\n```sql\nSELECT 이름, 급여 + COALESCE(보너스, 0) AS 총액\nFROM 사원;\n```\n| 이름 | 총액 |\n|---|---|\n| 가영 | 300 |\n| 나연 | 450 |\n\n> 암기: NULL 대체는 Oracle NVL, MySQL IFNULL, 표준 COALESCE. 반올림은 ROUND, 버림은 TRUNC.",
   "keyPoints": [
    "NULL이 들어간 산술식의 결과는 NULL이므로 COALESCE, NVL, IFNULL로 바꾼 뒤 계산한다.",
    "NULL 대체 함수는 Oracle이 NVL, MySQL이 IFNULL, 표준 SQL이 COALESCE이다.",
    "SUBSTR의 시작 위치는 1부터 센다.",
    "ROUND는 반올림, TRUNC(MySQL은 TRUNCATE)는 버림, MOD는 나머지이다.",
    "CASE 식은 처음 참이 되는 WHEN의 값을 돌려주고, 맞는 것이 없고 ELSE도 없으면 NULL이다.",
    "LIKE에서 %는 0글자 이상, _는 정확히 한 글자를 뜻한다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - NVL",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/NVL.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - CASE Expressions",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CASE-Expressions.html"
    },
    {
     "title": "MariaDB 문서 - LENGTH (MySQL 계열, 바이트 수)",
     "url": "https://mariadb.com/docs/server/reference/sql-functions/string-functions/length"
    }
   ]
  },
  {
   "id": "rp2-u02-c03",
   "summary": "INSERT, UPDATE, DELETE를 차례로 실행한 뒤 표에 무엇이 남는지 구한다. 문장마다 표를 고쳐 쓰면서, 제약조건 때문에 실패하는 문장과 ROLLBACK으로 되돌아가는 범위를 함께 본다.",
   "body": "## 푸는 방법\n1. 처음 표를 옮겨 적는다.\n2. 문장을 하나씩 실행하며 **바로 앞 문장의 결과**에서 표를 고친다.\n3. 실패하는 문장(제약조건 위반)은 표를 바꾸지 않는다.\n4. ROLLBACK이 있으면 어디까지 되돌아가는지 표시한다.\n\n## 한 문장씩 따라가기\n[상품] 처음 상태: (1, 펜, 500), (2, 공책, 1500), (3, 자, 800) — (번호, 이름, 가격)\n```sql\nUPDATE 상품 SET 가격 = 가격 + 300 WHERE 가격 < 1000;\nDELETE FROM 상품 WHERE 가격 > 1000;\nINSERT INTO 상품 VALUES (4, '풀', 700);\n```\n| 실행한 문장 | 표의 내용 | 행 수 |\n|---|---|---|\n| UPDATE | 펜 800, 공책 1500, 자 1100 | 3 |\n| DELETE | 펜 800 | 1 |\n| INSERT | 펜 800, 풀 700 | 2 |\n\n자는 처음에 800이었지만 UPDATE로 1100이 되었으므로 DELETE의 대상이 된다.\n\n## WHERE가 없으면\n- `UPDATE 상품 SET 가격 = 0;` → **모든 행**의 가격이 0이 된다.\n- `DELETE FROM 상품;` → 모든 행이 지워지고 빈 표가 남는다.\n\n## 칼럼을 생략한 INSERT\n목록에서 빠진 칼럼에는 기본값(DEFAULT)이 들어가고, 기본값이 없으면 NULL이 들어간다.\n```sql\nCREATE TABLE 회원 (\n  번호 INT PRIMARY KEY,\n  이름 VARCHAR(20) NOT NULL,\n  등급 VARCHAR(10) DEFAULT '일반',\n  전화 VARCHAR(20)\n);\nINSERT INTO 회원 (번호, 이름) VALUES (1, '가영');\n```\n결과는 (1, 가영, 일반, NULL)이다. 이름을 빠뜨리면 NOT NULL 위반으로 실패한다.\n\n## 실패하는 문장 찾기\n| 위반 | 실패하는 경우 |\n|---|---|\n| 기본키 | 이미 있는 값이나 NULL을 기본키에 넣는다 |\n| 외래키(자식 쪽) | 부모 표에 없는 값을 넣는다. NULL은 넣을 수 있다 |\n| 외래키(부모 쪽) | 자식이 참조하는 부모 행을 지운다(CASCADE 같은 옵션이 없을 때) |\n| NOT NULL, CHECK | NULL을 넣거나 조건에 맞지 않는 값을 넣는다 |\n\n## COMMIT, ROLLBACK, SAVEPOINT\n| 명령 | 하는 일 |\n|---|---|\n| COMMIT | 지금까지의 변경을 확정한다. 이후에는 되돌릴 수 없다 |\n| ROLLBACK | 마지막 COMMIT 다음의 변경을 모두 취소한다 |\n| SAVEPOINT 이름 | 되돌아갈 위치를 표시한다 |\n| ROLLBACK TO 이름 | 그 위치 다음의 변경만 취소한다. 앞의 변경은 남는다 |\n\n문장마다 자동으로 확정하는 자동 커밋이 꺼져 있다고 보고 푼다.\n\n## DELETE, TRUNCATE, DROP\n| 구분 | DELETE | TRUNCATE | DROP |\n|---|---|---|---|\n| 분류 | DML | DDL | DDL |\n| 지우는 것 | 행(WHERE로 골라서 가능) | 모든 행(WHERE 불가) | 표의 구조까지 전부 |\n| 실행 뒤의 표 | 남는다 | 빈 표가 남는다 | 없어진다 |\n| ROLLBACK (Oracle) | 가능 | 불가 | 불가 |\n\nTRUNCATE의 ROLLBACK 여부는 DBMS마다 다르다. Oracle과 MySQL은 실행하면서 자동으로 COMMIT되어 되돌릴 수 없고, PostgreSQL은 트랜잭션 안에서 되돌릴 수 있다.\n\n> 주의: COUNT(*)나 SUM을 물으면 마지막 표를 완성한 뒤에 센다. UPDATE로 바뀐 값이 다음 문장의 조건에 걸리는지 꼭 확인한다.",
   "keyPoints": [
    "문장은 차례로 실행되므로 UPDATE로 바뀐 값을 기준으로 다음 문장의 WHERE를 검사한다.",
    "WHERE가 없는 UPDATE와 DELETE는 모든 행에 적용된다.",
    "INSERT에서 생략한 칼럼에는 DEFAULT 값이, 없으면 NULL이 들어간다.",
    "기본키 중복·NULL, 부모에 없는 외래키 값을 넣는 문장은 실패하고 표는 그대로이다.",
    "ROLLBACK TO 저장점은 저장점 다음의 변경만 취소하고 그 앞의 변경은 남긴다.",
    "DELETE는 행을, TRUNCATE는 모든 행을, DROP은 표 자체를 없앤다."
   ],
   "sources": [
    {
     "title": "Oracle Database 19c SQL Language Reference - INSERT",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/INSERT.html"
    },
    {
     "title": "Oracle Database 19c SQL Language Reference - TRUNCATE TABLE",
     "url": "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/TRUNCATE-TABLE.html"
    },
    {
     "title": "PostgreSQL Documentation - Constraints",
     "url": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "rp1-u02-c08-q1",
   "conceptId": "rp1-u02-c08",
   "type": "short",
   "stem": "다음은 나이를 입력받아 1을 더해 출력하는 C 프로그램이다. 오류가 두 줄에 있다. 세미콜론이 빠진 줄의 번호 ①과, 주소를 넘기지 않아 잘못된 줄의 번호 ②를 쓰고, ②의 줄을 바르게 고친 코드 ③을 쓰시오.",
   "code": "1  #include <stdio.h>\n2  int main(void) {\n3      int age\n4      scanf(\"%d\", age);\n5      printf(\"%d\", age + 1);\n6      return 0;\n7  }",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "3",
     "3행",
     "3줄",
     "3번",
     "3번줄",
     "3번째줄",
     "3번째",
     "line3"
    ],
    [
     "4",
     "4행",
     "4줄",
     "4번",
     "4번줄",
     "4번째줄",
     "4번째",
     "line4"
    ],
    [
     "scanf(\"%d\", &age);"
    ]
   ],
   "explanation": "3행은 문장 끝에 세미콜론이 없어 컴파일 오류가 난다. 컴파일러가 다음 줄인 4행을 가리키더라도 고칠 곳은 3행이다. 4행은 scanf에 age의 값을 넘겼다. scanf는 값을 저장할 주소가 필요하므로 &age로 고친다. 두 줄을 고친 뒤 20을 입력하면 21이 출력된다.",
   "difficulty": 1
  },
  {
   "id": "rp1-u02-c08-q2",
   "conceptId": "rp1-u02-c08",
   "type": "short",
   "stem": "다음 C 프로그램은 x가 5일 때만 YES를 출력하려고 만들었지만 x가 3인데도 YES가 출력된다. 잘못된 줄의 번호 ①과, 그 줄의 괄호 안에 들어갈 바른 조건식 ②를 쓰시오.",
   "code": "1  #include <stdio.h>\n2  int main(void) {\n3      int x = 3;\n4      if (x = 5)\n5          printf(\"YES\");\n6      else\n7          printf(\"NO\");\n8      return 0;\n9  }",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "4",
     "4행",
     "4줄",
     "4번",
     "4번줄",
     "4번째줄",
     "4번째",
     "line4"
    ],
    [
     "x == 5",
     "5 == x",
     "(x == 5)",
     "(5 == x)"
    ]
   ],
   "explanation": "4행의 x = 5는 비교가 아니라 대입이다. x에 5가 들어가고 식의 값도 5(0이 아니므로 참)가 되어 항상 YES가 출력된다. 같은지 비교하려면 x == 5로 써야 하며, 고치면 x가 3이므로 NO가 출력된다.",
   "difficulty": 1
  },
  {
   "id": "rp1-u02-c08-q3",
   "conceptId": "rp1-u02-c08",
   "type": "short",
   "stem": "다음 C 프로그램은 7과 2의 나눗셈으로 평균을 구하려고 만들었지만 소수 부분이 사라진다. 지금 그대로 실행했을 때의 출력 ①과, 4행의 sum / n을 (double)sum / n으로 고쳤을 때의 출력 ②를 쓰시오.",
   "code": "1  #include <stdio.h>\n2  int main(void) {\n3      int sum = 7, n = 2;\n4      double avg = sum / n;\n5      printf(\"%.1f\", avg);\n6      return 0;\n7  }",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "3.0"
    ],
    [
     "3.5"
    ]
   ],
   "explanation": "sum과 n이 모두 int라서 7 / 2는 소수점 아래를 버린 3이 되고, 그 값이 double에 들어가 3.0이 출력된다. (double)sum / n은 나누기 전에 sum을 7.0으로 바꾸므로 7.0 / 2 = 3.5가 된다. 받는 변수만 double이라고 해서 나눗셈이 실수로 계산되지는 않는다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u02-c08-q4",
   "conceptId": "rp1-u02-c08",
   "type": "short",
   "stem": "다음 C 프로그램을 그대로 실행했을 때의 출력 ①을 쓰고, n이 2일 때 B만 출력되도록 각 case의 printf 다음에 넣어야 할 문장 ②를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    int n = 2;\n    switch (n) {\n        case 1: printf(\"A\");\n        case 2: printf(\"B\");\n        case 3: printf(\"C\");\n        default: printf(\"D\");\n    }\n    return 0;\n}",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "BCD"
    ],
    [
     "break;"
    ]
   ],
   "explanation": "n이 2이므로 case 2부터 실행한다. break가 없어 아래의 case 3과 default까지 이어서 실행되어 BCD가 출력된다. 각 case 끝에 break;를 넣으면 switch를 빠져나가므로 B만 출력된다. case 1은 맞지 않으므로 A는 출력되지 않는다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u02-c08-q5",
   "conceptId": "rp1-u02-c08",
   "type": "short",
   "stem": "다음 C 프로그램은 배열의 합을 구하려고 만들었지만 배열의 범위를 벗어난다. 잘못된 줄의 번호 ①과, 그 줄의 반복 조건식을 바르게 고친 것 ②를 쓰고, 고친 뒤의 출력 ③을 쓰시오.",
   "code": "1  #include <stdio.h>\n2  int main(void) {\n3      int a[5] = {2, 4, 6, 8, 10};\n4      int sum = 0;\n5      for (int i = 0; i <= 5; i++)\n6          sum += a[i];\n7      printf(\"%d\", sum);\n8      return 0;\n9  }",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "5",
     "5행",
     "5줄",
     "5번",
     "5번줄",
     "5번째줄",
     "5번째",
     "line5"
    ],
    [
     "i < 5",
     "i <= 4",
     "5 > i",
     "4 >= i",
     "i != 5"
    ],
    [
     "30"
    ]
   ],
   "explanation": "크기가 5인 배열의 인덱스는 0부터 4까지이다. 5행의 i <= 5는 i가 5일 때 배열 밖인 a[5]를 읽는다. i < 5로 고치면 다섯 요소만 더해 2 + 4 + 6 + 8 + 10 = 30이 출력된다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u02-c08-q6",
   "conceptId": "rp1-u02-c08",
   "type": "mc",
   "stem": "다음 C 코드의 문제점을 바르게 설명한 것은?",
   "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[5];\n    strcpy(s, \"HELLO\");\n    printf(\"%s\", s);\n    return 0;\n}",
   "choices": [
    "strcpy의 두 인자 순서가 바뀌었다.",
    "널 문자까지 담으려면 배열 크기가 6 이상이어야 한다.",
    "배열 이름 앞에 &를 붙여 strcpy(&s, \"HELLO\")로 써야 한다.",
    "문자열을 출력하려면 %s가 아니라 %c를 써야 한다."
   ],
   "answer": 1,
   "explanation": "문자열 \"HELLO\"는 글자 5개 뒤에 널 문자가 붙어 6칸을 차지한다. 크기가 5인 배열에 복사하면 널 문자가 배열 밖에 쓰이므로 char s[6] 이상으로 선언해야 한다. strcpy는 (받을 곳, 원본) 순서라 인자 순서는 맞고, 배열 이름이 곧 주소라서 &를 붙일 필요도 없다. 문자열을 출력하는 서식은 %s가 맞다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u03-c07-q1",
   "conceptId": "rp1-u03-c07",
   "type": "short",
   "stem": "다음 Java 프로그램은 컴파일 오류가 난다. 오류가 나는 줄의 번호 ①을 쓰고, 정사각형의 넓이가 출력되도록 그 줄의 new 뒤에 써야 할 클래스 이름 ②와, 고친 뒤의 출력 ③을 쓰시오.",
   "code": " 1  abstract class Shape {\n 2      abstract double area();\n 3  }\n 4  class Square extends Shape {\n 5      double side = 3.0;\n 6      double area() { return side * side; }\n 7  }\n 8  public class Main {\n 9      public static void main(String[] args) {\n10          Shape s = new Shape();\n11          System.out.print(s.area());\n12      }\n13  }",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "10",
     "10행",
     "10줄",
     "10번",
     "10번줄",
     "10번째줄",
     "10번째",
     "line10"
    ],
    [
     "Square",
     "Square()",
     "new Square()"
    ],
    [
     "9.0"
    ]
   ],
   "explanation": "Shape는 abstract로 선언한 추상 클래스라 객체를 만들 수 없으므로 10행의 new Shape()가 오류이다. 추상 메서드 area()를 구현한 자식 클래스 Square로 객체를 만들면 되고, Shape형 변수로 받아도 된다. 3.0 * 3.0은 double이라 9.0이 출력된다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u03-c07-q2",
   "conceptId": "rp1-u03-c07",
   "type": "short",
   "stem": "다음 Java 프로그램은 Child 생성자 때문에 컴파일되지 않는다. 10이 출력되도록 ( ① )에 넣을 문장을 쓰시오.",
   "code": "class Parent {\n    int n;\n    Parent(int n) { this.n = n; }\n}\nclass Child extends Parent {\n    Child() {\n        ( ① )\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Child c = new Child();\n        System.out.print(c.n);\n    }\n}",
   "answers": [
    [
     "super(10);"
    ]
   ],
   "explanation": "Parent에는 int를 받는 생성자만 있다. Child 생성자에서 부모 생성자를 부르지 않으면 컴파일러가 super();를 넣는데, 매개변수 없는 부모 생성자가 없어 오류가 난다. 생성자의 첫 문장으로 super(10);을 쓰면 n에 10이 들어간다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u03-c07-q3",
   "conceptId": "rp1-u03-c07",
   "type": "short",
   "stem": "다음 Java 프로그램은 4행과 9행에서 컴파일 오류가 난다. 2행만 고쳐 오류를 없애려고 한다. int 앞에 붙일 키워드 ①과, 고친 뒤의 출력 ②를 쓰시오.",
   "code": " 1  public class Main {\n 2      int count = 0;\n 3      static void add() {\n 4          count++;\n 5      }\n 6      public static void main(String[] args) {\n 7          add();\n 8          add();\n 9          System.out.print(count);\n10      }\n11  }",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "static"
    ],
    [
     "2"
    ]
   ],
   "explanation": "add()와 main()은 static 메서드라 객체 없이 실행된다. 그래서 객체마다 따로 있는 인스턴스 변수 count를 이름만으로 쓸 수 없다. count를 static 변수로 선언하면 클래스에 하나만 있는 변수가 되어 쓸 수 있고, add()를 두 번 불렀으므로 2가 출력된다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u03-c07-q4",
   "conceptId": "rp1-u03-c07",
   "type": "short",
   "stem": "다음 Java 문장을 각각 main 메서드 안에서 실행할 때 발생하는 예외의 이름을 쓰시오. (대소문자를 구분한다)",
   "code": "① int[] a = {1, 2, 3};\n   System.out.print(a[3]);\n\n② String s = null;\n   System.out.print(s.length());\n\n③ int zero = 0;\n   System.out.print(10 / zero);",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "ArrayIndexOutOfBoundsException",
     "java.lang.ArrayIndexOutOfBoundsException"
    ],
    [
     "NullPointerException",
     "java.lang.NullPointerException"
    ],
    [
     "ArithmeticException",
     "java.lang.ArithmeticException"
    ]
   ],
   "explanation": "①은 인덱스가 0~2인 배열에서 a[3]에 접근해 ArrayIndexOutOfBoundsException이 난다. ②는 가리키는 객체가 없는 null에서 메서드를 불러 NullPointerException이 난다. ③은 정수를 0으로 나누어 ArithmeticException이 난다. 셋 다 컴파일은 된다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u03-c07-q5",
   "conceptId": "rp1-u03-c07",
   "type": "mc",
   "stem": "다음 중 컴파일은 되지만 실행할 때 예외가 발생하는 Java 문장은?",
   "choices": [
    "`int n = 3.5;`",
    "`final int M = 1; M = 2;`",
    "`String s = 10;`",
    "`int n = Integer.parseInt(\"12a\");`"
   ],
   "answer": 3,
   "explanation": "Integer.parseInt는 문자열을 받는 메서드이므로 문법은 맞다. 그러나 \"12a\"는 숫자로 바꿀 수 없어 실행할 때 NumberFormatException이 난다. 실수를 int에 넣기, final 변수에 다시 대입하기, 숫자를 String에 넣기는 모두 컴파일할 때 걸린다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u03-c07-q6",
   "conceptId": "rp1-u03-c07",
   "type": "short",
   "stem": "다음 Java 프로그램은 두 문자열의 내용이 같으면 SAME을 출력하려고 만들었다. 지금 그대로 실행했을 때의 출력 ①과, 내용을 비교하도록 if의 괄호 안을 고칠 때 빈칸에 들어갈 메서드 이름 ②를 쓰시오. 고친 조건: a.( ② )(b)",
   "code": "public class Main {\n    public static void main(String[] args) {\n        String a = new String(\"java\");\n        String b = new String(\"java\");\n        if (a == b)\n            System.out.print(\"SAME\");\n        else\n            System.out.print(\"DIFF\");\n    }\n}",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "DIFF"
    ],
    [
     "equals",
     "equals()",
     ".equals"
    ]
   ],
   "explanation": "new String으로 만든 a와 b는 내용이 같아도 서로 다른 객체이다. ==는 같은 객체인지 비교하므로 false가 되어 DIFF가 출력된다. 내용을 비교하려면 a.equals(b)를 쓰며, 이때는 SAME이 출력된다.",
   "difficulty": 1
  },
  {
   "id": "rp1-u04-c01-q1",
   "conceptId": "rp1-u04-c01",
   "type": "short",
   "stem": "다음 Python 프로그램을 실행하고 첫 줄에 7, 둘째 줄에 3을 입력했다. 출력 결과를 쓰시오. (출력되는 기호까지 그대로 쓴다)",
   "code": "a = input()\nb = input()\nprint(a + b, int(a) + int(b), sep=\"/\")",
   "answers": [
    [
     "73/10"
    ]
   ],
   "explanation": "input()이 돌려주는 값은 문자열이므로 a + b는 \"7\"과 \"3\"을 이어 붙인 73이다. int()로 바꾼 뒤 더하면 7 + 3 = 10이다. sep=\"/\"이므로 두 값 사이에 /가 들어간다.",
   "difficulty": 1
  },
  {
   "id": "rp1-u04-c01-q2",
   "conceptId": "rp1-u04-c01",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오. (값 사이는 공백으로 구분한다)",
   "code": "print(17 // 5, 17 % 5, 2 ** 3, not 3 in [1, 2])",
   "answers": [
    [
     "3 2 8 True"
    ]
   ],
   "explanation": "17 // 5는 몫 3, 17 % 5는 나머지 2, 2 ** 3은 2의 세제곱 8이다. 3 in [1, 2]는 False이고, 비교와 in을 먼저 계산한 뒤 not을 적용하므로 not (3 in [1, 2])는 True이다. True의 첫 글자는 대문자로 출력된다.",
   "difficulty": 1
  },
  {
   "id": "rp1-u04-c01-q3",
   "conceptId": "rp1-u04-c01",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오. (값 사이는 공백으로 구분한다)",
   "code": "total = 0\nfor i in range(1, 11):\n    if i % 2 == 0:\n        continue\n    if i > 7:\n        break\n    total += i\nprint(total, i)",
   "answers": [
    [
     "16 9"
    ]
   ],
   "explanation": "짝수는 continue로 건너뛰므로 1, 3, 5, 7만 차례로 더해 total은 16이 된다. i가 8일 때는 짝수라 건너뛰고, i가 9일 때 i > 7이 참이라 더하기 전에 break로 끝난다. 그래서 total은 16, i는 9로 남는다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u04-c01-q4",
   "conceptId": "rp1-u04-c01",
   "type": "mc",
   "stem": "다음 Python 코드의 실행 결과는?",
   "code": "n = 7\nfor i in range(2, n):\n    if n % i == 0:\n        print(\"A\", end=\"\")\n        break\nelse:\n    print(\"B\", end=\"\")\nprint(\"C\")",
   "choices": [
    "AC",
    "C",
    "ABC",
    "BC"
   ],
   "answer": 3,
   "explanation": "7은 2부터 6까지의 어떤 수로도 나누어떨어지지 않으므로 break를 만나지 않는다. 반복문이 끝까지 돌았기 때문에 else의 print(\"B\")가 실행되고, 이어서 반복문 밖의 print(\"C\")가 실행된다. end=\"\"라 한 줄에 BC로 붙는다. n이 6이었다면 AC가 출력된다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u04-c01-q5",
   "conceptId": "rp1-u04-c01",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오. (값 사이는 공백으로 구분한다)",
   "code": "n = 385\ns = 0\nc = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10\n    c += 1\nprint(s, c)",
   "answers": [
    [
     "16 3"
    ]
   ],
   "explanation": "n % 10은 마지막 자리, n //= 10은 마지막 자리를 떼어 내는 계산이다. n은 385 → 38 → 3 → 0으로 줄고, s에는 5, 8, 3이 차례로 더해져 16이 된다. 반복은 자릿수와 같은 3번이므로 c는 3이다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u04-c01-q6",
   "conceptId": "rp1-u04-c01",
   "type": "mc",
   "stem": "다음 Python 코드의 실행 결과는?",
   "code": "for i in range(10, 0, -3):\n    print(i, end=\" \")",
   "choices": [
    "10 7 4 1",
    "10 7 4",
    "10 7 4 1 0",
    "9 6 3 0"
   ],
   "answer": 0,
   "explanation": "10에서 시작해 3씩 줄이면 10, 7, 4, 1이고 다음 값 -2는 끝값 0을 지나므로 멈춘다. 1은 아직 0보다 크므로 포함된다. 시작값 10도 포함되므로 9부터 시작하지 않는다.",
   "difficulty": 1
  },
  {
   "id": "rp1-u04-c06-q1",
   "conceptId": "rp1-u04-c06",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 출력 형식(대괄호 포함) 그대로 쓰시오.",
   "code": "s = []\ns.append(1)\ns.append(2)\ns.append(3)\ns.pop()\ns.append(4)\nprint(s.pop(), s.pop(), s)",
   "answers": [
    [
     "4 2 [1]"
    ]
   ],
   "explanation": "1, 2, 3을 넣고 pop()하면 마지막에 넣은 3이 빠져 [1, 2]가 된다. 4를 넣으면 [1, 2, 4]이다. 이어서 pop()을 두 번 하면 4, 2가 차례로 나오고 s에는 [1]이 남는다. print의 인자는 왼쪽부터 계산된다.",
   "difficulty": 1
  },
  {
   "id": "rp1-u04-c06-q2",
   "conceptId": "rp1-u04-c06",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 출력 형식(대괄호와 쉼표 포함) 그대로 쓰시오.",
   "code": "from collections import deque\nq = deque([10, 20, 30, 40])\nfor i in range(2):\n    x = q.popleft()\n    q.append(x)\nprint(list(q))",
   "answers": [
    [
     "[30, 40, 10, 20]",
     "30, 40, 10, 20"
    ]
   ],
   "explanation": "popleft()는 맨 앞의 값을 꺼내고 append()는 맨 뒤에 넣는다. 첫 번째 반복에서 10이 뒤로 가 20, 30, 40, 10이 되고, 두 번째 반복에서 20이 뒤로 가 30, 40, 10, 20이 된다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u04-c06-q3",
   "conceptId": "rp1-u04-c06",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오.",
   "code": "class Node:\n    def __init__(self, data, left=None, right=None):\n        self.data = data\n        self.left = left\n        self.right = right\n\ndef visit(n):\n    if n is None:\n        return\n    visit(n.left)\n    visit(n.right)\n    print(n.data, end=\"\")\n\nroot = Node(\"A\", Node(\"B\", None, Node(\"D\")), Node(\"C\", Node(\"E\"), Node(\"F\")))\nvisit(root)",
   "answers": [
    [
     "DBEFCA",
     "D B E F C A"
    ]
   ],
   "explanation": "print가 두 재귀 호출 뒤에 있으므로 왼쪽 → 오른쪽 → 루트 순서인 후위 순회이다. B는 왼쪽이 없고 오른쪽이 D이므로 B 덩어리는 DB, C 덩어리는 EFC이고 마지막에 루트 A가 나온다. 이어 쓰면 DBEFCA이다. 전위라면 ABDCEF, 중위라면 BDAECF이다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u04-c06-q4",
   "conceptId": "rp1-u04-c06",
   "type": "short",
   "stem": "다음은 이진 트리를 중위 순회하는 Python 함수이다. 트리의 각 노드는 data, left, right를 가진다. 빈칸 ①, ②에 들어갈 코드를 쓰시오.",
   "code": "def inorder(n):\n    if n is None:\n        return\n    inorder( ① )\n    print(n.data, end=\" \")\n    inorder( ② )",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "n.left"
    ],
    [
     "n.right"
    ]
   ],
   "explanation": "중위 순회는 왼쪽 → 루트 → 오른쪽 순서이다. 루트를 출력하는 print가 가운데 있으므로 앞의 호출에는 왼쪽 자식 n.left, 뒤의 호출에는 오른쪽 자식 n.right를 넘긴다. 둘을 바꾸면 오른쪽부터 거꾸로 방문하게 된다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u04-c06-q5",
   "conceptId": "rp1-u04-c06",
   "type": "mc",
   "stem": "다음 Python 코드의 실행 결과는?",
   "code": "from collections import deque\ng = {\"A\": [\"B\", \"C\"], \"B\": [\"D\", \"E\"], \"C\": [\"F\"],\n     \"D\": [], \"E\": [], \"F\": []}\nq = deque([\"A\"])\nwhile q:\n    v = q.popleft()\n    print(v, end=\" \")\n    for w in g[v]:\n        q.append(w)",
   "choices": [
    "A B D E C F",
    "A C F B E D",
    "A B C D E F",
    "D E B F C A"
   ],
   "answer": 2,
   "explanation": "deque를 큐로 쓰므로 가까운 정점부터 들르는 너비 우선 탐색이다. A를 꺼내며 B, C를 넣고, B를 꺼내며 D, E를, C를 꺼내며 F를 넣으므로 A B C D E F가 된다. A B D E C F는 한 길로 끝까지 가는 깊이 우선 탐색의 순서이다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u04-c07-q1",
   "conceptId": "rp1-u04-c07",
   "type": "short",
   "stem": "다음 JavaScript 코드의 실행 결과를 쓰시오. (값 사이는 공백으로 구분한다)",
   "code": "console.log(\"5\" + 3, \"5\" - 3, 1 + 2 + \"3\");",
   "answers": [
    [
     "53 2 33"
    ]
   ],
   "explanation": "\"5\" + 3은 한쪽이 문자열이라 이어 붙여 53이 된다. \"5\" - 3은 \"5\"를 숫자로 바꾸어 계산하므로 2이다. 1 + 2 + \"3\"은 왼쪽부터 계산해 1 + 2가 3이 된 뒤 \"3\"과 이어져 33이다.",
   "difficulty": 1
  },
  {
   "id": "rp1-u04-c07-q2",
   "conceptId": "rp1-u04-c07",
   "type": "mc",
   "stem": "다음 JavaScript 코드의 실행 결과는?",
   "code": "console.log(1 == \"1\", 1 === \"1\", 1 !== \"1\");",
   "choices": [
    "true true false",
    "true false true",
    "false false true",
    "true false false"
   ],
   "answer": 1,
   "explanation": "==는 자료형을 맞추어 비교하므로 1 == \"1\"은 true이다. ===는 자료형까지 비교하므로 숫자 1과 문자열 \"1\"은 달라 false이다. !==는 ===의 반대이므로 true가 된다.",
   "difficulty": 1
  },
  {
   "id": "rp1-u04-c07-q3",
   "conceptId": "rp1-u04-c07",
   "type": "short",
   "stem": "다음 JavaScript 코드의 실행 결과를 쓰시오.",
   "code": "const nums = [1, 2, 3, 4, 5, 6];\nconst result = nums.filter(x => x % 2 === 0).map(x => x * x);\nlet sum = 0;\nfor (const r of result) {\n    sum += r;\n}\nconsole.log(sum);",
   "answers": [
    [
     "56"
    ]
   ],
   "explanation": "filter는 짝수 2, 4, 6만 모은 배열을 만들고, map은 각 값을 제곱해 4, 16, 36으로 바꾼다. for-of로 하나씩 꺼내 더하면 4 + 16 + 36 = 56이다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u04-c07-q4",
   "conceptId": "rp1-u04-c07",
   "type": "short",
   "stem": "다음 JavaScript 코드의 실행 결과를 쓰시오. (출력되는 기호까지 그대로 쓴다)",
   "code": "const user = { name: \"Lee\", items: [10, 20, 30] };\nuser.items.push(40);\nconst part = user.items.slice(1, 3);\nconsole.log(`${user.name}:${part[0]}:${user.items.length}`);",
   "answers": [
    [
     "Lee:20:4"
    ]
   ],
   "explanation": "push(40)으로 items는 [10, 20, 30, 40]이 된다. slice(1, 3)은 인덱스 1과 2의 값인 [20, 30]을 새 배열로 만들 뿐 원래 배열은 바꾸지 않는다. 그래서 part[0]은 20이고 items의 길이는 4이다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u04-c08-q1",
   "conceptId": "rp1-u04-c08",
   "type": "short",
   "stem": "다음 Python 프로그램을 실행하고 20을 입력했더니 오류가 났다. 오류 이름 ①과 오류가 난 줄의 번호 ②를 쓰고, 21이 출력되도록 1행을 고친 코드 ③을 쓰시오.",
   "code": "1  age = input()\n2  next_age = age + 1\n3  print(next_age)",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "TypeError"
    ],
    [
     "2",
     "2행",
     "2줄",
     "2번",
     "2번줄",
     "2번째줄",
     "2번째",
     "line2"
    ],
    [
     "age = int(input())"
    ]
   ],
   "explanation": "input()은 문자열 \"20\"을 돌려주므로 2행에서 문자열과 숫자 1을 더하다가 TypeError가 난다. 1행에서 int()로 감싸 정수로 바꾸면 21이 출력된다. 오류가 난 줄은 2행이지만 고칠 곳은 1행이다.",
   "difficulty": 1
  },
  {
   "id": "rp1-u04-c08-q2",
   "conceptId": "rp1-u04-c08",
   "type": "short",
   "stem": "다음 Python 코드 ①~③을 각각 실행할 때 발생하는 오류의 이름을 쓰시오. (대소문자를 구분한다)",
   "code": "① score = 90\n  print(scor)\n\n② a = [1, 2, 3]\n  print(a[3])\n\n③ d = {\"kor\": 90, \"math\": 80}\n  print(d[\"eng\"])",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "NameError"
    ],
    [
     "IndexError"
    ],
    [
     "KeyError"
    ]
   ],
   "explanation": "①은 score를 scor로 잘못 써서 없는 이름을 찾으므로 NameError이다. ②는 길이가 3인 리스트의 인덱스가 0~2인데 3을 써서 IndexError이다. ③은 딕셔너리에 없는 키 \"eng\"를 찾아 KeyError이다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u04-c08-q3",
   "conceptId": "rp1-u04-c08",
   "type": "short",
   "stem": "다음 Python 프로그램은 SyntaxError가 난다. 잘못된 줄의 번호 ①과 그 줄에 빠진 기호 ②를 쓰고, 고친 뒤의 출력 ③을 쓰시오.",
   "code": "1  print(\"start\", end=\"\")\n2  total = 0\n3  for i in range(1, 6)\n4      total += i\n5  print(total)",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "3",
     "3행",
     "3줄",
     "3번",
     "3번줄",
     "3번째줄",
     "3번째",
     "line3"
    ],
    [
     ":",
     "콜론",
     "콜론(:)",
     ":(콜론)",
     "colon"
    ],
    [
     "start15"
    ]
   ],
   "explanation": "for 문의 첫 줄 끝에는 콜론(:)이 있어야 하는데 3행에 없다. SyntaxError는 실행 전에 발견되므로 1행의 start도 출력되지 않는다. 고치면 start는 그대로 출력되고, 1부터 5까지의 합 15가 이어져 start15가 된다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u04-c08-q4",
   "conceptId": "rp1-u04-c08",
   "type": "mc",
   "stem": "Python에서 `int(\"12a\")`를 실행할 때 발생하는 오류는?",
   "choices": [
    "TypeError",
    "NameError",
    "ValueError",
    "SyntaxError"
   ],
   "answer": 2,
   "explanation": "int()는 문자열을 받을 수 있으므로 자료형은 맞다. 그러나 \"12a\"는 정수로 읽을 수 없는 값이라 ValueError가 난다. TypeError는 int([1])처럼 받을 수 없는 자료형을 넘길 때, NameError는 만들지 않은 이름을 쓸 때, SyntaxError는 문법이 틀렸을 때 난다.",
   "difficulty": 1
  },
  {
   "id": "rp1-u04-c08-q5",
   "conceptId": "rp1-u04-c08",
   "type": "short",
   "stem": "다음 Python 프로그램을 실행하면 8행에서 오류가 난다. 오류 이름 ①, 고쳐야 할 줄의 번호 ②, 그 줄의 괄호 안에 넣을 이름 ③을 쓰시오.",
   "code": "1  class Counter:\n2      def __init__(self):\n3          self.n = 0\n4      def up():\n5          self.n += 1\n6\n7  c = Counter()\n8  c.up()\n9  print(c.n)",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "TypeError"
    ],
    [
     "4",
     "4행",
     "4줄",
     "4번",
     "4번줄",
     "4번째줄",
     "4번째",
     "line4"
    ],
    [
     "self"
    ]
   ],
   "explanation": "c.up()을 부르면 객체 c가 첫 인자로 넘어가는데, 4행의 up()에는 받을 매개변수가 없어 부르는 줄인 8행에서 TypeError가 난다. 4행을 def up(self):로 고치면 self.n을 쓸 수 있고 1이 출력된다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u04-c08-q6",
   "conceptId": "rp1-u04-c08",
   "type": "mc",
   "stem": "다음 Python 함수는 1부터 n까지의 합을 재귀로 구하려고 만들었지만 RecursionError가 난다. 6이 출력되도록 2행 앞에 넣을 코드로 옳은 것은?",
   "code": "1  def f(n):\n2      return n + f(n - 1)\n3\n4  print(f(3))",
   "choices": [
    "`if n == 0: return 0`",
    "`if n == 0: return`",
    "`if n > 0: return 0`",
    "`n = n - 1`"
   ],
   "answer": 0,
   "explanation": "재귀가 멈추려면 n이 0일 때 0을 돌려주는 종료 조건이 필요하다. 그러면 3 + 2 + 1 + 0 = 6이 된다. 값 없이 return만 쓰면 None이 돌아와 1 + None에서 TypeError가 난다. 조건을 n > 0으로 쓰면 f(3)이 바로 0을 돌려주고, n = n - 1은 멈추는 조건이 아니다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u05-c01-q1",
   "conceptId": "rp1-u05-c01",
   "type": "short",
   "stem": "다음 세 코드의 출력 결과를 각각 쓰시오.",
   "code": "① C       printf(\"%d\", 9 / 2);\n\n② Python  print(9 / 2)\n\n③ Python  print(-9 // 2)",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "4"
    ],
    [
     "4.5"
    ],
    [
     "-5"
    ]
   ],
   "explanation": "C와 Java는 정수끼리 나누면 소수점 아래를 버리므로 9 / 2가 4이다. Python의 /는 항상 실수 나눗셈이라 4.5가 나온다. ③의 //는 몫을 구하되 작은 쪽으로 내리므로 -4.5보다 작은 정수 -5가 된다. C에서 -9 / 2는 0 쪽으로 버려 -4이다.",
   "difficulty": 2
  },
  {
   "id": "rp1-u05-c01-q2",
   "conceptId": "rp1-u05-c01",
   "type": "mc",
   "stem": "C, Java, Python의 특성에 대한 설명으로 옳은 것은?",
   "choices": [
    "Python은 변수를 쓰기 전에 자료형을 반드시 선언해야 한다.",
    "Java는 소스를 바이트코드로 컴파일하고 JVM이 실행한다.",
    "Java는 malloc으로 받은 메모리를 free로 직접 해제한다.",
    "C는 중괄호 대신 들여쓰기로 블록을 나타낸다."
   ],
   "answer": 1,
   "explanation": "Java 소스는 바이트코드로 컴파일되고 JVM이 그것을 실행한다. Python은 동적 타입 언어라 변수의 자료형을 미리 선언하지 않는다. 메모리를 free로 직접 해제하는 언어는 C이고, 중괄호가 아니라 들여쓰기로 블록을 나타내는 언어는 Python이다.",
   "difficulty": 1
  },
  {
   "id": "rp1-u05-c01-q3",
   "conceptId": "rp1-u05-c01",
   "type": "short",
   "stem": "두 문자열 a와 b의 내용이 같은지 비교하는 조건문이다. 빈칸 ①~③에 들어갈 함수, 메서드, 연산자를 쓰시오.",
   "code": "C       if ( ① (a, b) == 0)\nJava    if (a. ② (b))\nPython  if a ③ b:",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "strcmp", "strcmp()"
    ],
    [
     "equals", "equals()", ".equals"
    ],
    [
     "=="
    ]
   ],
   "explanation": "C는 string.h의 strcmp를 쓰며 두 문자열이 같으면 0을 돌려준다. Java의 ==는 같은 객체인지를 보므로 내용은 equals로 비교한다. Python은 ==로 문자열의 내용을 비교한다.",
   "difficulty": 1
  },
  {
   "id": "rp1-u05-c01-q4",
   "conceptId": "rp1-u05-c01",
   "type": "short",
   "stem": "다음 설명의 빈칸 ①, ②에 들어갈 말을 쓰시오. C에서 malloc으로 할당한 메모리는 함수 ( ① )(으)로 직접 해제해야 한다. Java와 Python에서는 더는 쓰지 않는 객체의 메모리를 자동으로 회수하는데 이 기능을 ( ② )(이)라고 한다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "free",
     "free()"
    ],
    [
     "가비지 컬렉션",
     "가비지 컬렉터",
     "가비지 콜렉션",
     "가비지 콜렉터",
     "가비지 수집", "가비지 수집기", "쓰레기 수집",
     "GC",
     "garbage collection",
     "garbage collector"
    ]
   ],
   "explanation": "C는 프로그래머가 free로 메모리를 돌려주어야 하고, 잊으면 메모리 누수가 생긴다. Java와 Python은 가비지 컬렉션이 사용이 끝난 객체를 찾아 자동으로 회수한다. 객체를 만드는 new나 할당 함수 malloc과 혼동하지 않는다.",
   "difficulty": 1
  },
  {
   "id": "rp1-u05-c01-q5",
   "conceptId": "rp1-u05-c01",
   "type": "mc",
   "stem": "다음 C 코드는 문자열 s에서 문자 a의 개수를 센다. s의 내용은 바뀌지 않는다. 결과는 그대로 두고, 소스 코드에서 반복할 때마다 되풀이되는 계산을 없애는 방법으로 가장 알맞은 것은?",
   "code": "int count = 0;\nfor (int i = 0; i < strlen(s); i++) {\n    if (s[i] == 'a')\n        count++;\n}",
   "choices": [
    "조건식을 `i <= strlen(s) - 1`로 바꾼다.",
    "`count++`을 `count = count + 1`로 바꾼다.",
    "`i++`을 `++i`로 바꾼다.",
    "반복문 앞에 `int len = strlen(s);`를 두고 조건식을 `i < len`으로 바꾼다."
   ],
   "answer": 3,
   "explanation": "strlen은 널 문자를 만날 때까지 글자를 세는데 조건식에 있으면 반복할 때마다 다시 센다. s가 바뀌지 않으므로 길이를 한 번만 구해 변수에 두면 된다. strlen(s) - 1로 바꾸어도 호출은 그대로 되풀이되고, count++이나 i++의 표기를 바꾸는 것은 되풀이되는 계산과 관계없다.",
   "difficulty": 2
  },
  {
   "id": "rp2-u01-c02-q1",
   "conceptId": "rp2-u01-c02",
   "type": "short",
   "stem": "다음 [사원] 테이블에 SQL 문을 실행한 결과 ①, ②의 값을 쓰시오. (Oracle 기준, 영문은 대소문자를 구분해 쓴다)",
   "code": "[사원]\n사번 | 영문명\n-----+-------\n1    | jihoon\n2    | minsu\n3    | sora\n\nSELECT UPPER(SUBSTR(영문명, 1, 3)) AS ①,\n       LENGTH(영문명) AS ②\nFROM 사원\nWHERE 사번 = 2;",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "MIN"
    ],
    [
     "5"
    ]
   ],
   "explanation": "사번이 2인 행의 영문명은 minsu이다. SUBSTR은 1부터 세므로 첫 글자부터 3개인 min을 꺼내고 UPPER로 바꾸어 MIN이 된다. LENGTH는 전체 글자 수인 5이다.",
   "difficulty": 1
  },
  {
   "id": "rp2-u01-c02-q2",
   "conceptId": "rp2-u01-c02",
   "type": "short",
   "stem": "보너스가 NULL이면 0으로 바꾸어 보여 주려고 한다. Oracle에서 쓰는 세 글자 이름의 함수 ①, MySQL에서 쓰는 IF로 시작하는 함수 ②, 인자를 여러 개 받을 수 있는 표준 SQL 함수 ③의 이름을 쓰시오.",
   "code": "Oracle     SELECT ( ① )(보너스, 0) FROM 사원;\nMySQL      SELECT ( ② )(보너스, 0) FROM 사원;\n표준 SQL   SELECT ( ③ )(보너스, 0) FROM 사원;",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "NVL"
    ],
    [
     "IFNULL"
    ],
    [
     "COALESCE"
    ]
   ],
   "explanation": "Oracle은 NVL, MySQL은 IFNULL을 쓴다. 표준 SQL의 COALESCE는 인자를 여러 개 받아 처음으로 NULL이 아닌 값을 돌려주며 두 DBMS에서 모두 쓸 수 있다. SQL Server에서는 ISNULL이라는 이름을 쓴다.",
   "difficulty": 1
  },
  {
   "id": "rp2-u01-c02-q3",
   "conceptId": "rp2-u01-c02",
   "type": "short",
   "stem": "다음 [사원] 테이블에 SQL 문을 실행했을 때 이름이 가영인 행의 A 값 ①과 B 값 ②를 쓰시오. (값이 없으면 NULL이라고 쓴다)",
   "code": "[사원]\n이름 | 급여 | 보너스\n-----+------+-------\n가영 | 300  | NULL\n나연 | 400  | 50\n\nSELECT 이름,\n       급여 + 보너스 AS A,\n       급여 + COALESCE(보너스, 0) AS B\nFROM 사원;",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "NULL",
     "널"
    ],
    [
     "300"
    ]
   ],
   "explanation": "가영의 보너스는 NULL이다. NULL이 들어간 산술식은 NULL이므로 A는 NULL이 된다. B는 COALESCE가 NULL을 0으로 바꾼 뒤 더하므로 300 + 0 = 300이다. 나연은 A와 B가 모두 450이다.",
   "difficulty": 2
  },
  {
   "id": "rp2-u01-c02-q4",
   "conceptId": "rp2-u01-c02",
   "type": "mc",
   "stem": "다음 [성적] 테이블에 SQL 문을 실행했을 때 가영, 나연, 다인의 결과를 차례로 나열한 것은?",
   "code": "[성적]\n이름 | 점수\n-----+-----\n가영 | 95\n나연 | 72\n다인 | 60\n\nSELECT 이름,\n       CASE WHEN 점수 >= 70 THEN '합격'\n            WHEN 점수 >= 90 THEN '우수'\n            ELSE '불합격'\n       END AS 결과\nFROM 성적;",
   "choices": [
    "우수, 합격, 불합격",
    "우수, 합격, NULL",
    "합격, 합격, 불합격",
    "합격, 합격, NULL"
   ],
   "answer": 2,
   "explanation": "CASE는 위에서부터 검사해 처음 참인 WHEN의 값을 돌려준다. 가영의 95점은 첫 조건 점수 >= 70에서 이미 참이 되어 합격이고, 아래의 90점 조건은 검사하지 않는다. 나연의 72점도 합격, 다인의 60점은 맞는 조건이 없어 ELSE의 불합격이다. 우수를 나오게 하려면 90점 조건을 먼저 써야 한다.",
   "difficulty": 2
  },
  {
   "id": "rp2-u01-c02-q5",
   "conceptId": "rp2-u01-c02",
   "type": "short",
   "stem": "다음 Oracle SQL 문을 실행한 결과 ①~③의 값을 쓰시오.",
   "code": "SELECT ROUND(45.678, 1) AS ①,\n       TRUNC(45.678, 1) AS ②,\n       MOD(17, 5) AS ③\nFROM DUAL;",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "45.7"
    ],
    [
     "45.6"
    ],
    [
     "2"
    ]
   ],
   "explanation": "ROUND(45.678, 1)은 소수 둘째 자리 7을 반올림해 45.7이 된다. TRUNC(45.678, 1)은 소수 첫째 자리까지만 남기고 버려 45.6이다. MOD(17, 5)는 17을 5로 나눈 나머지 2이다.",
   "difficulty": 1
  },
  {
   "id": "rp2-u02-c03-q1",
   "conceptId": "rp2-u02-c03",
   "type": "short",
   "stem": "다음 [상품] 테이블에 SQL 문을 위에서부터 차례로 실행했을 때 마지막 SELECT 문의 결과 COUNT(*) ①과 SUM(가격) ②를 쓰시오.",
   "code": "[상품]\n번호 | 이름 | 가격\n-----+------+-----\n1    | 펜   | 1000\n2    | 공책 | 2000\n3    | 자   | 700\n4    | 풀   | 1300\n\nUPDATE 상품 SET 가격 = 가격 + 500 WHERE 가격 <= 1000;\nDELETE FROM 상품 WHERE 가격 >= 1500;\nINSERT INTO 상품 VALUES (5, '가위', 900);\nSELECT COUNT(*), SUM(가격) FROM 상품;",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "3",
     "3개",
     "3행"
    ],
    [
     "3400",
     "3,400"
    ]
   ],
   "explanation": "UPDATE로 가격이 1000 이하인 펜(1000 → 1500)과 자(700 → 1200)가 오른다. 이어서 DELETE는 바뀐 값을 기준으로 1500 이상인 펜(1500)과 공책(2000)을 지운다. 남은 자(1200)와 풀(1300)에 가위(900)가 추가되어 3행, 합계는 1200 + 1300 + 900 = 3400이다.",
   "difficulty": 2
  },
  {
   "id": "rp2-u02-c03-q2",
   "conceptId": "rp2-u02-c03",
   "type": "short",
   "stem": "다음 SQL 문을 차례로 실행했을 때 마지막 SELECT 문의 결과로 나오는 등급 ①과 전화 ②를 쓰시오. (값이 없으면 NULL이라고 쓴다)",
   "code": "CREATE TABLE 회원 (\n  번호 INT PRIMARY KEY,\n  이름 VARCHAR(20) NOT NULL,\n  등급 VARCHAR(10) DEFAULT '일반',\n  전화 VARCHAR(20)\n);\nINSERT INTO 회원 (번호, 이름) VALUES (7, '하나');\nSELECT 등급, 전화 FROM 회원 WHERE 번호 = 7;",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "일반",
     "'일반'"
    ],
    [
     "NULL",
     "널"
    ]
   ],
   "explanation": "INSERT의 칼럼 목록에서 등급과 전화가 빠졌다. 등급은 DEFAULT로 정한 일반이 들어가고, 전화는 기본값이 없으므로 NULL이 들어간다. 두 칼럼 모두 NOT NULL이 아니어서 INSERT는 성공한다.",
   "difficulty": 1
  },
  {
   "id": "rp2-u02-c03-q3",
   "conceptId": "rp2-u02-c03",
   "type": "short",
   "stem": "부서와 사원 테이블이 아래와 같을 때, 문장 (가)~(라)를 차례로 실행한다. 기본키 위반으로 실패하는 문장 ①과 외래키 위반으로 실패하는 문장 ②의 기호를 쓰시오.",
   "code": "[부서] 부서코드가 기본키\n부서코드 | 부서명\n---------+-------\nD1       | 영업\nD2       | 개발\n\n[사원] 사번이 기본키, 부서코드는 부서를 참조하는 외래키\n사번 | 이름 | 부서코드\n-----+------+---------\n1    | 가영 | D1\n\n(가) INSERT INTO 사원 VALUES (2, '나연', 'D2');\n(나) INSERT INTO 사원 VALUES (1, '다인', 'D2');\n(다) INSERT INTO 사원 VALUES (3, '라현', 'D9');\n(라) INSERT INTO 사원 VALUES (4, '마리', NULL);",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "나",
     "(나)"
    ],
    [
     "다",
     "(다)"
    ]
   ],
   "explanation": "(나)는 이미 있는 사번 1을 다시 넣으므로 기본키 위반이다. (다)는 부서 테이블에 없는 D9를 넣으므로 외래키 위반이다. (가)는 새 사번과 있는 부서라 성공하고, (라)는 외래키에 NULL을 넣는 것이 허용되므로 성공한다.",
   "difficulty": 2
  },
  {
   "id": "rp2-u02-c03-q4",
   "conceptId": "rp2-u02-c03",
   "type": "short",
   "stem": "빈 테이블 계좌(번호, 잔액)에 다음 문장을 차례로 실행했다. 자동 커밋은 꺼져 있다. 마지막 SELECT 문의 결과 COUNT(*) ①과 SUM(잔액) ②를 쓰시오.",
   "code": "INSERT INTO 계좌 VALUES (1, 100);\nINSERT INTO 계좌 VALUES (2, 200);\nSAVEPOINT sp;\nUPDATE 계좌 SET 잔액 = 500 WHERE 번호 = 1;\nDELETE FROM 계좌 WHERE 번호 = 2;\nROLLBACK TO sp;\nINSERT INTO 계좌 VALUES (3, 300);\nCOMMIT;\nSELECT COUNT(*), SUM(잔액) FROM 계좌;",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "3",
     "3개",
     "3행"
    ],
    [
     "600"
    ]
   ],
   "explanation": "SAVEPOINT sp 앞의 INSERT 두 개는 그대로 남고, 그 뒤의 UPDATE와 DELETE는 ROLLBACK TO sp로 취소된다. 그래서 (1, 100), (2, 200)에서 다시 시작해 (3, 300)이 추가된다. 3행이고 합계는 600이다.",
   "difficulty": 3
  },
  {
   "id": "rp2-u02-c03-q5",
   "conceptId": "rp2-u02-c03",
   "type": "mc",
   "stem": "행이 4개인 학생 테이블에 다음 문장을 차례로 실행했다. 자동 커밋은 꺼져 있다. 마지막 SELECT 문의 결과는?",
   "code": "[학생]\n학번 | 학년\n-----+-----\n1    | 1\n2    | 2\n3    | 3\n4    | 4\n\nUPDATE 학생 SET 학년 = 3;\nCOMMIT;\nDELETE FROM 학생;\nROLLBACK;\nSELECT COUNT(*) FROM 학생 WHERE 학년 = 3;",
   "choices": [
    "0",
    "1",
    "3",
    "4"
   ],
   "answer": 3,
   "explanation": "WHERE가 없는 UPDATE는 4행 모두의 학년을 3으로 바꾸고 COMMIT으로 확정된다. 그 뒤의 DELETE는 모든 행을 지우지만 ROLLBACK으로 취소된다. 그래서 학년이 3인 행 4개가 그대로 남는다. 확정된 UPDATE까지 취소되어 1이 된다고 생각하기 쉽지만 ROLLBACK은 마지막 COMMIT 다음만 되돌린다.",
   "difficulty": 2
  },
  {
   "id": "rp2-u02-c03-q6",
   "conceptId": "rp2-u02-c03",
   "type": "mc",
   "stem": "Oracle에서 DELETE, TRUNCATE, DROP을 비교한 설명으로 옳지 않은 것은?",
   "choices": [
    "DELETE는 COMMIT하기 전이면 ROLLBACK으로 되돌릴 수 있다.",
    "TRUNCATE TABLE은 WHERE 절로 일부 행만 골라 지울 수 있다.",
    "TRUNCATE TABLE을 실행하면 테이블 구조는 남는다.",
    "DROP TABLE은 테이블의 데이터와 구조를 모두 없앤다."
   ],
   "answer": 1,
   "explanation": "TRUNCATE는 모든 행을 한꺼번에 지우는 DDL이라 WHERE로 일부 행만 고를 수 없다. 일부 행만 지우려면 DELETE ~ WHERE를 쓴다. Oracle에서 DELETE는 COMMIT 전이면 ROLLBACK할 수 있고, TRUNCATE 뒤에는 빈 표가 남으며, DROP TABLE은 구조까지 없앤다.",
   "difficulty": 1
  }
 ]
}
);
