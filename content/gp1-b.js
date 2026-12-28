window.BB_CONTENT.push(
{
 "file": "gp1-b",
 "concepts": [
  {
   "id": "gp1-u02-c03",
   "summary": "static 변수는 객체마다 따로 생기지 않고 클래스에 하나만 있어 모든 객체가 공유한다. 실기에서는 static 변수에 값이 누적되는 과정, static 메서드에서 쓸 수 없는 것, 싱글톤 패턴의 getInstance()가 항상 같은 객체를 돌려주어 값이 이어서 쌓이는 코드를 추적하는 문제가 나온다.",
   "body": "## static 변수(클래스 변수)와 인스턴스 변수\n| 구분 | 인스턴스 변수 | static 변수(클래스 변수) |\n|---|---|---|\n| 선언 | `int count;` | `static int count;` |\n| 개수 | 객체를 만들 때마다 하나씩 | 클래스에 하나뿐 |\n| 생기는 때 | new로 객체를 만들 때 | 클래스가 처음 쓰일 때 한 번 (객체가 없어도 있다) |\n| 접근 | `참조변수.count` | `클래스이름.count` (참조변수.count로 써도 같은 칸) |\n\n핵심은 static 변수는 **모든 객체가 한 칸을 함께 쓴다**는 점이다. 어느 객체를 통해 바꾸든 같은 값이 바뀐다.\n\n```java\nclass Member {\n    static int total = 0;   // 모든 Member가 공유\n    int no;                 // 객체마다 따로\n    Member() {\n        total++;            // 객체가 만들어질 때마다 1 증가\n        no = total;         // 만들어진 순번 저장\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Member a = new Member();\n        Member b = new Member();\n        Member c = new Member();\n        System.out.print(a.no + \" \" + c.no + \" \" + Member.total + \" \" + a.total);\n    }\n}\n// 출력: 1 3 3 3\n```\na.no는 a가 만들어질 때의 total(1)을 저장해 두었으므로 1이다. `a.total`처럼 참조변수로 읽어도 a만의 값이 아니라 공유하는 Member.total(3)을 읽는다.\n\n```fig 객체 세 개를 만든 뒤: static 변수 total은 한 칸을 함께 쓰고, 인스턴스 변수 no는 객체마다 따로 있다\n<svg viewBox=\"0 0 400 216\">\n  <rect class=\"f-soft\" x=\"110\" y=\"8\" width=\"180\" height=\"60\"/>\n  <text class=\"t-sm t-b\" x=\"200\" y=\"22\">클래스 Member</text>\n  <text class=\"t-r t-mono t-sm\" x=\"212\" y=\"48\">static total</text>\n  <rect class=\"f-mark\" x=\"222\" y=\"35\" width=\"56\" height=\"26\"/>\n  <text class=\"t-mono t-b\" x=\"250\" y=\"48\">3</text>\n  <rect x=\"14\" y=\"112\" width=\"112\" height=\"56\"/>\n  <text class=\"t-sm t-pencil\" x=\"70\" y=\"126\">a가 가리키는 객체</text>\n  <text class=\"t-r t-mono t-sm\" x=\"58\" y=\"150\">no</text>\n  <rect class=\"f-blue\" x=\"66\" y=\"138\" width=\"44\" height=\"24\"/>\n  <text class=\"t-mono t-b\" x=\"88\" y=\"150\">1</text>\n  <line class=\"s-pencil dash\" x1=\"70\" y1=\"112\" x2=\"150\" y2=\"69\" marker-end=\"url(#bb-ar-p)\"/>\n  <rect x=\"144\" y=\"112\" width=\"112\" height=\"56\"/>\n  <text class=\"t-sm t-pencil\" x=\"200\" y=\"126\">b가 가리키는 객체</text>\n  <text class=\"t-r t-mono t-sm\" x=\"188\" y=\"150\">no</text>\n  <rect class=\"f-blue\" x=\"196\" y=\"138\" width=\"44\" height=\"24\"/>\n  <text class=\"t-mono t-b\" x=\"218\" y=\"150\">2</text>\n  <line class=\"s-pencil dash\" x1=\"200\" y1=\"112\" x2=\"200\" y2=\"69\" marker-end=\"url(#bb-ar-p)\"/>\n  <rect x=\"274\" y=\"112\" width=\"112\" height=\"56\"/>\n  <text class=\"t-sm t-pencil\" x=\"330\" y=\"126\">c가 가리키는 객체</text>\n  <text class=\"t-r t-mono t-sm\" x=\"318\" y=\"150\">no</text>\n  <rect class=\"f-blue\" x=\"326\" y=\"138\" width=\"44\" height=\"24\"/>\n  <text class=\"t-mono t-b\" x=\"348\" y=\"150\">3</text>\n  <line class=\"s-pencil dash\" x1=\"330\" y1=\"112\" x2=\"250\" y2=\"69\" marker-end=\"url(#bb-ar-p)\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"90\">함께 쓴다</text>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"188\">total은 클래스에 한 칸뿐이라 세 번 늘어 3</text>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"206\">no는 객체마다 한 칸씩이라 만들어질 때의 순번이 남는다</text>\n</svg>\n```\n\n## static 메서드의 제약\nstatic 메서드(클래스 메서드)는 객체 없이 `클래스이름.메서드()`로 호출한다. 호출할 때 '현재 객체'가 없으므로 다음 제약이 있다.\n- 메서드 안에서 `this`, `super`를 쓸 수 없다.\n- 인스턴스 변수와 인스턴스 메서드를 이름만으로 직접 쓸 수 없다(컴파일 오류). 객체를 만들어 `참조변수.멤버`로 쓰는 것은 가능하다.\n- static 변수와 다른 static 메서드는 바로 쓸 수 있다.\n- 반대로 인스턴스 메서드 안에서는 static 멤버를 자유롭게 쓸 수 있다.\n\n```java\npublic class Main {\n    int a = 1;                  // 인스턴스 변수\n    static int b = 2;           // static 변수\n    void show() { }             // 인스턴스 메서드\n    static void util() { }      // static 메서드\n\n    public static void main(String[] args) {   // main도 static 메서드이다\n        System.out.print(b);    // 가능\n        util();                 // 가능\n        // System.out.print(a);    컴파일 오류\n        // show();                 컴파일 오류\n        Main m = new Main();\n        m.show();               // 객체를 통해서는 가능\n        System.out.print(m.a);  // 가능\n    }\n}\n```\n\n`static { ... }` 형태의 static 블록은 클래스가 처음 쓰일 때 한 번만 실행되는 초기화 블록이다. main이 들어 있는 클래스의 static 블록은 main보다 먼저 실행된다.\n\n## 싱글톤 패턴 (Singleton Pattern)\n싱글톤은 클래스의 객체가 **오직 하나만** 만들어지도록 보장하고 어디서든 그 객체를 얻을 수 있게 하는 디자인 패턴으로, GoF 디자인 패턴 중 생성 패턴에 속한다. Java에서는 세 가지 장치로 만든다.\n1. `private static` 변수에 유일한 객체를 저장한다.\n2. 생성자를 `private`으로 선언해 클래스 밖에서 `new`를 못 하게 한다.\n3. `public static` 메서드 `getInstance()`가 객체가 없으면 처음 한 번만 만들고, 있으면 이미 만든 객체를 돌려준다.\n\n```java\nclass Counter {\n    private static Counter instance;     // 유일한 객체 (처음엔 null)\n    private int count = 0;\n    private Counter() { }                // 외부에서 new Counter() 불가\n    public static Counter getInstance() {\n        if (instance == null) {\n            instance = new Counter();    // 첫 호출 때만 생성\n        }\n        return instance;\n    }\n    public void inc() { count++; }\n    public int get() { return count; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Counter c1 = Counter.getInstance();\n        Counter c2 = Counter.getInstance();\n        c1.inc();\n        c2.inc();\n        Counter.getInstance().inc();\n        System.out.print(c1.get() + \" \" + (c1 == c2));\n    }\n}\n// 출력: 3 true\n```\nc1, c2, 세 번째 호출이 모두 같은 객체를 받으므로 count는 한 객체에 세 번 쌓여 3이 되고, `c1 == c2`(같은 객체인지 비교)는 true이다. count는 static이 아니지만 객체가 하나뿐이라 결과적으로 공유하는 것처럼 누적된다.\n\n```fig 싱글톤: c1, c2, instance가 모두 같은 Counter 객체 하나를 가리킨다\n<svg viewBox=\"0 0 400 204\">\n  <text class=\"t-r t-mono t-sm\" x=\"78\" y=\"36\">c1</text>\n  <rect x=\"86\" y=\"22\" width=\"40\" height=\"28\"/>\n  <circle class=\"f-ink\" cx=\"106\" cy=\"36\" r=\"3\"/>\n  <line x1=\"106\" y1=\"36\" x2=\"239\" y2=\"62\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-r t-mono t-sm\" x=\"78\" y=\"82\">c2</text>\n  <rect x=\"86\" y=\"68\" width=\"40\" height=\"28\"/>\n  <circle class=\"f-ink\" cx=\"106\" cy=\"82\" r=\"3\"/>\n  <line x1=\"106\" y1=\"82\" x2=\"239\" y2=\"82\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-r t-mono t-sm\" x=\"78\" y=\"128\">instance</text>\n  <rect class=\"f-soft\" x=\"86\" y=\"114\" width=\"40\" height=\"28\"/>\n  <circle class=\"f-ink\" cx=\"106\" cy=\"128\" r=\"3\"/>\n  <line x1=\"106\" y1=\"128\" x2=\"239\" y2=\"102\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-blue\" x=\"240\" y=\"40\" width=\"150\" height=\"84\"/>\n  <text class=\"t-sm t-b\" x=\"315\" y=\"56\">Counter 객체 (하나)</text>\n  <text class=\"t-r t-mono t-sm\" x=\"304\" y=\"92\">count</text>\n  <rect class=\"f-mark\" x=\"314\" y=\"78\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-b\" x=\"338\" y=\"92\">3</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"156\">(instance는 static 변수)</text>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"176\">new는 첫 getInstance() 때 한 번만 실행된다</text>\n  <text class=\"t-l t-sm\" x=\"8\" y=\"194\">inc()를 세 번 불러도 같은 객체이므로 count = 3</text>\n</svg>\n```\n\n- 위처럼 처음 필요할 때 만드는 방식을 지연 초기화(lazy initialization), `private static final Counter instance = new Counter();`처럼 클래스가 처음 쓰일 때 바로 만드는 방식을 이른 초기화(eager initialization)라 한다. 어느 쪽이든 객체는 하나다.\n- getInstance()가 static이어야 하는 이유: 생성자가 private이라 밖에서는 객체를 만들 수 없으므로, 객체 없이 `클래스이름.getInstance()`로 부를 수 있어야 한다.\n\n> 추적 요령: static 변수와 싱글톤 객체의 필드는 한 칸에 계속 누적된다. 참조를 여러 번 받았더라도 new가 실제로 몇 번 실행됐는지를 먼저 센다.",
   "keyPoints": [
    "static 변수는 클래스에 하나만 있어 모든 객체가 공유하며, `클래스이름.변수`로 쓰든 `참조변수.변수`로 쓰든 같은 칸을 가리킨다.",
    "인스턴스 변수는 new로 객체를 만들 때마다 따로 생기므로 객체별로 값이 다르다.",
    "static 메서드에서는 this·super를 쓸 수 없고 인스턴스 변수·메서드를 이름만으로 직접 쓸 수 없다(객체를 만들어 참조하면 가능).",
    "static 블록은 클래스가 처음 쓰일 때 한 번만 실행된다.",
    "싱글톤은 private static 인스턴스 변수, private 생성자, public static getInstance()로 객체를 하나만 만들게 하는 생성 패턴이다.",
    "getInstance()를 여러 번 호출해도 같은 객체가 반환되므로 그 객체의 필드 값은 계속 누적되고, 반환된 참조끼리 ==로 비교하면 true이다."
   ],
   "sources": [
    {
     "title": "Oracle Java Tutorials - Understanding Class Members",
     "url": "https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html"
    },
    {
     "title": "Oracle Java Tutorials - Initializing Fields (static 초기화 블록)",
     "url": "https://docs.oracle.com/javase/tutorial/java/javaOO/initial.html"
    },
    {
     "title": "Wikipedia - Singleton pattern",
     "url": "https://en.wikipedia.org/wiki/Singleton_pattern"
    }
   ]
  },
  {
   "id": "gp1-u02-c04",
   "summary": "추상 클래스는 몸체 없는 추상 메서드를 가질 수 있어 new로 직접 객체를 만들 수 없는 미완성 클래스이고, 인터페이스는 구현할 메서드의 목록만 정한 규격이다. 실기에서는 extends·implements·abstract 같은 빈칸 키워드와, 부모(인터페이스) 타입 변수로 자식 객체의 메서드를 호출한 결과를 묻는다.",
   "body": "## 추상 클래스 (abstract class)\n추상 메서드(abstract method)는 `abstract int area();`처럼 **몸체 { } 없이 세미콜론으로 끝나는** 메서드이다. 추상 메서드가 하나라도 있는 클래스는 반드시 `abstract class`로 선언해야 한다.\n- `new`로 객체를 직접 만들 수 없다. 자식 클래스가 `extends`로 상속해 추상 메서드를 모두 오버라이딩(구현)한 뒤 자식 객체를 만든다.\n- 자식이 추상 메서드를 하나라도 구현하지 않으면 그 자식도 abstract로 선언해야 한다.\n- 일반 필드, 몸체가 있는 일반 메서드, 생성자를 가질 수 있다. 추상 클래스의 생성자는 자식 객체를 만들 때 super()로 실행된다.\n- 추상 메서드가 하나도 없어도 abstract class로 선언할 수 있으며, 이때도 new는 불가하다.\n- 추상 클래스 타입의 변수와 배열은 만들 수 있다. `Shape s = new Rect(2, 3);`, `Shape[] arr = new Shape[3];`은 정상이다. 배열 생성은 Shape 객체 3개가 아니라 null이 든 참조 칸 3개를 만드는 것이기 때문이다.\n\n```java\nabstract class Shape {\n    String name;\n    Shape(String name) { this.name = name; }  // 추상 클래스도 생성자를 가진다\n    abstract int area();                       // 추상 메서드: 몸체 없음\n    void print() {                             // 일반 메서드\n        System.out.println(name + \"=\" + area());\n    }\n}\nclass Rect extends Shape {\n    int w, h;\n    Rect(int w, int h) { super(\"Rect\"); this.w = w; this.h = h; }\n    int area() { return w * h; }               // 추상 메서드 구현\n}\npublic class Main {\n    public static void main(String[] args) {\n        Shape s = new Rect(2, 3);\n        s.print();                    // Rect=6\n        // Shape t = new Shape(\"X\");     컴파일 오류: 추상 클래스는 new 불가\n    }\n}\n```\nShape의 print() 안에서 부른 area()는 실제 객체인 Rect의 area()로 실행된다.\n\n## 인터페이스 (interface)\n인터페이스는 클래스가 가져야 할 메서드의 목록(규격)을 정한 것이다.\n- 몸체 없는 메서드에는 자동으로 `public abstract`가, 필드에는 자동으로 `public static final`이 붙는다. 즉 필드는 모두 상수이며 `인터페이스이름.상수`로 쓸 수 있다.\n- 클래스는 `implements`로 인터페이스를 구현하며 여러 개를 쉼표로 나열할 수 있다: `class Duck implements Flyable, Swimmable`\n- 구현하는 메서드에는 `public`을 붙여야 한다. 인터페이스의 메서드가 public이므로 그보다 좁은 접근 범위로 오버라이딩할 수 없기 때문이다.\n- 인터페이스끼리는 `extends`로 상속하며 여러 개를 상속할 수 있다: `interface C extends A, B`\n- 상속과 구현을 함께 쓸 때는 extends를 먼저 쓴다: `class Dog extends Animal implements Pet`\n- Java 8부터 몸체가 있는 `default` 메서드와 `static` 메서드도 둘 수 있다.\n\n```java\ninterface Calc {\n    int BASE = 10;                  // public static final 상수\n    int run(int x);                 // public abstract 메서드\n}\nclass Twice implements Calc {\n    public int run(int x) { return x * 2; }     // public 필수\n}\nclass Plus implements Calc {\n    public int run(int x) { return x + BASE; }  // 상수 BASE 사용\n}\npublic class Main {\n    public static void main(String[] args) {\n        Calc[] list = { new Twice(), new Plus(), new Twice() };\n        int v = 1;\n        for (int i = 0; i < list.length; i++) {\n            v = list[i].run(v);\n        }\n        System.out.print(v);   // 1 → 2 → 12 → 24 이므로 24\n    }\n}\n```\n\n## 비교 정리\n| 구분 | 추상 클래스 | 인터페이스 |\n|---|---|---|\n| 선언 키워드 | abstract class | interface |\n| 자식(구현) 클래스가 쓰는 키워드 | extends (하나만) | implements (여러 개 가능) |\n| new로 객체 생성 | 불가 | 불가 |\n| 필드 | 일반 필드 가능 | 상수(public static final)만 |\n| 생성자 | 가질 수 있다 | 없다 |\n| 메서드 | 일반 메서드 + 추상 메서드 | 추상 메서드 (+ default, static 메서드) |\n\n빈칸 문제에 자주 나오는 키워드\n- 클래스가 클래스를 상속: `extends` / 클래스가 인터페이스를 구현: `implements` / 인터페이스가 인터페이스를 상속: `extends`\n- 몸체 없는 메서드와 그 메서드를 가진 클래스: `abstract` / 인터페이스 선언: `interface`\n- 객체 생성: `new` / 부모 생성자·부모 메서드 호출: `super`\n- abstract와 final은 함께 쓸 수 없다. abstract는 상속·오버라이딩을 전제로 하고 final은 그것을 막기 때문이다.\n\n> 암기: 클래스→클래스 extends, 클래스→인터페이스 implements, 인터페이스→인터페이스 extends. 추상 클래스와 인터페이스는 new 할 수 없지만 변수의 타입으로는 쓸 수 있다.",
   "keyPoints": [
    "추상 메서드는 몸체 없이 세미콜론으로 끝나며, 추상 메서드가 있는 클래스는 abstract로 선언해야 한다.",
    "추상 클래스와 인터페이스는 new로 객체를 만들 수 없지만 변수·배열의 타입으로는 쓸 수 있다.",
    "추상 클래스를 상속한 클래스는 추상 메서드를 모두 구현해야 하며, 하나라도 남기면 그 클래스도 abstract여야 한다. 추상 클래스도 생성자를 가질 수 있다.",
    "클래스는 extends로 한 클래스만 상속하고 implements로 여러 인터페이스를 구현하며, 인터페이스끼리는 extends로 여러 개를 상속한다.",
    "인터페이스의 필드는 public static final 상수, 몸체 없는 메서드는 public abstract가 되므로 구현 메서드에는 public을 붙여야 한다."
   ],
   "sources": [
    {
     "title": "Oracle Java Tutorials - Abstract Methods and Classes",
     "url": "https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html"
    },
    {
     "title": "Oracle Java Tutorials - Defining an Interface",
     "url": "https://docs.oracle.com/javase/tutorial/java/IandI/interfaceDef.html"
    },
    {
     "title": "Oracle Java Tutorials - Implementing an Interface",
     "url": "https://docs.oracle.com/javase/tutorial/java/IandI/usinginterface.html"
    }
   ]
  },
  {
   "id": "gp1-u02-c05",
   "summary": "Java에서 예외가 발생하면 try 블록의 나머지 문장은 건너뛰고, 예외 종류가 맞는 첫 catch 하나가 실행된 뒤 finally가 항상 실행된다. 실기에서는 이 순서대로 출력을 추적하는 문제, 예외 종류에 따라 어느 catch가 실행되는지, throw와 throws를 구분해 빈칸에 쓰는 문제가 나온다.",
   "body": "## 실행 순서 규칙\n```java\ntry {\n    문장1;\n    문장2;      // 여기서 예외 발생\n    문장3;      // 실행되지 않는다\n} catch (ArithmeticException e) {\n    ...         // 예외 종류가 맞으면 실행\n} catch (Exception e) {\n    ...         // 위 catch가 이미 잡았으면 실행되지 않는다\n} finally {\n    ...         // 항상 실행\n}\n다음 문장;      // 예외를 잡았으면 정상적으로 이어서 실행\n```\n1. try 안에서 예외가 나면 그 아래 문장은 건너뛰고 catch로 간다.\n2. catch는 위에서부터 검사해 **처음 맞는 catch 하나만** 실행한다. 부모 타입의 catch(Exception)는 자식 예외도 모두 잡는다.\n3. 예외가 없으면 catch는 모두 건너뛴다.\n4. finally는 예외 발생 여부, catch 실행 여부, try·catch 안의 return과 관계없이 항상 실행된다.\n5. 맞는 catch가 없으면 finally만 실행한 뒤 예외가 그 메서드를 호출한 쪽으로 넘어간다(전파). 그 메서드의 나머지 문장은 실행되지 않고, 호출한 쪽의 try-catch가 잡는다.\n\n## 자주 나오는 예외\n| 예외 | 발생 상황 | 예 |\n|---|---|---|\n| ArithmeticException | 정수를 0으로 나누거나 0으로 나머지 연산 | `10 / 0`, `10 % 0` |\n| ArrayIndexOutOfBoundsException | 배열 인덱스가 0 미만이거나 길이 이상 | `int[] a = new int[3]; a[3] = 1;` |\n| NullPointerException | null인 참조로 필드·메서드 사용 | `String s = null; s.length();` |\n| NumberFormatException | 숫자 형식이 아닌 문자열을 숫자로 변환 | `Integer.parseInt(\"12a\")` |\n| ClassCastException | 실제 객체와 맞지 않는 타입으로 형변환 | `Object o = \"A\"; Integer n = (Integer) o;` |\n\n- 위 예외는 모두 RuntimeException의 자식이고, RuntimeException은 Exception의 자식이다. 그래서 `catch (Exception e)`는 이 예외들을 모두 잡는다.\n- 실수(double) 나눗셈은 0으로 나눠도 예외가 나지 않는다. `10.0 / 0`의 결과는 Infinity이다.\n- catch는 자식 예외를 먼저, 부모 예외를 나중에 쓴다. `catch (Exception e)` 다음에 `catch (ArithmeticException e)`를 쓰면 도달할 수 없는 catch가 되어 컴파일 오류가 난다.\n- `catch (ArithmeticException | NullPointerException e)`처럼 `|`로 여러 예외를 한 catch에서 잡을 수 있다(Java 7부터).\n\n## throw와 throws\n| 키워드 | 쓰는 곳 | 의미 | 예 |\n|---|---|---|---|\n| throw | 메서드 안의 문장 | 예외 객체를 직접 발생시킨다 | `throw new Exception(\"음수\");` |\n| throws | 메서드 선언부 | 이 메서드에서 생긴 예외를 호출한 쪽으로 넘긴다 | `void f() throws Exception { ... }` |\n\n- 직접 만든 예외는 Exception(또는 RuntimeException)을 상속해 정의하고, `super(메시지)`로 넘긴 메시지는 `e.getMessage()`로 꺼낸다.\n- RuntimeException 계열이 아닌 예외(Exception, IOException 같은 검사 예외)를 던질 수 있는 메서드는 try-catch로 잡거나 throws로 선언해야 컴파일된다.\n\n```java\nclass MinusException extends Exception {\n    MinusException(String msg) { super(msg); }\n}\npublic class Main {\n    static int check(int n) throws MinusException {\n        if (n < 0) throw new MinusException(\"M\" + n);\n        return n * 2;\n    }\n    public static void main(String[] args) {\n        int[] data = {3, -1, 5};\n        for (int i = 0; i < data.length; i++) {\n            try {\n                System.out.print(check(data[i]));\n            } catch (MinusException e) {\n                System.out.print(e.getMessage());\n            } finally {\n                System.out.print(\"/\");\n            }\n        }\n    }\n}\n// 출력: 6/M-1/10/\n```\n\n## finally와 return\ntry나 catch에서 return을 만나도 메서드를 빠져나가기 전에 finally가 먼저 실행된다.\n\n```java\nstatic int f() {\n    int x = 1;\n    try {\n        return x;        // 돌려줄 값 1이 이 시점에 정해진다\n    } finally {\n        x = 5;           // 실행은 되지만 이미 정해진 반환값은 바뀌지 않는다\n        System.out.print(\"F\");\n    }\n}\n// System.out.print(f()); 의 출력: F1\n```\nf()를 호출하는 동안 finally의 F가 먼저 출력되고, 그 뒤 반환된 1이 출력된다.\n\n> 추적 요령: 예외가 난 줄에 표시 → 그 아래 try 문장은 건너뜀 → 맞는 catch 하나 → finally → try 문 다음 줄. 맞는 catch가 없으면 finally 뒤에 호출한 메서드로 올라간다.",
   "keyPoints": [
    "try에서 예외가 나면 나머지 try 문장은 건너뛰고, 위에서부터 처음 맞는 catch 하나만 실행된다.",
    "finally는 예외 발생 여부와 try·catch 안의 return에 관계없이 항상 실행되며, return이 있으면 메서드를 빠져나가기 전에 실행된다.",
    "맞는 catch가 없으면 finally를 실행한 뒤 예외가 호출한 메서드로 전파되고, 그 메서드의 남은 문장은 실행되지 않는다.",
    "정수를 0으로 나누면 ArithmeticException, 배열 범위를 벗어나면 ArrayIndexOutOfBoundsException, null 참조를 쓰면 NullPointerException, 숫자가 아닌 문자열을 변환하면 NumberFormatException이 발생한다.",
    "catch는 자식 예외를 먼저 써야 하며, 부모 예외(Exception)를 먼저 쓰면 아래 catch에 도달할 수 없어 컴파일 오류가 난다.",
    "throw는 예외를 직접 발생시키는 문장이고, throws는 메서드 선언부에 붙여 예외 처리를 호출한 쪽으로 넘기는 표시이다."
   ],
   "sources": [
    {
     "title": "Oracle Java Tutorials - The catch Blocks",
     "url": "https://docs.oracle.com/javase/tutorial/essential/exceptions/catch.html"
    },
    {
     "title": "Oracle Java Tutorials - The finally Block",
     "url": "https://docs.oracle.com/javase/tutorial/essential/exceptions/finally.html"
    },
    {
     "title": "Oracle Java Tutorials - How to Throw Exceptions",
     "url": "https://docs.oracle.com/javase/tutorial/essential/exceptions/throwing.html"
    }
   ]
  },
  {
   "id": "gp1-u02-c06",
   "summary": "Java에서 ==는 같은 객체인지, equals()는 문자열 내용이 같은지 비교한다. 실기에서는 문자열 리터럴과 new String()의 비교 결과, 향상된 for와 배열 참조, ArrayList·HashSet·HashMap 메서드를 차례로 적용한 결과, 제네릭과 스레드의 기본 문법을 묻는다.",
   "body": "## 문자열 비교: ==와 equals\n- `==`는 두 참조변수가 **같은 객체**를 가리키는지, `equals()`는 **문자열 내용**이 같은지 비교한다.\n- 내용이 같은 문자열 리터럴(\"java\")은 상수 풀(String pool)에 하나만 만들어져 공유된다. 그래서 리터럴끼리는 ==도 true이다.\n- `new String(\"java\")`는 내용이 같아도 항상 새 객체를 만든다.\n- 실행 중에 변수로 이어 붙인 문자열(`d + \"va\"`)도 새 객체이다. 반면 `\"ja\" + \"va\"`처럼 리터럴끼리 붙인 식은 컴파일할 때 \"java\"로 계산되어 풀의 객체를 쓴다.\n\n```java\nString a = \"java\";\nString b = \"java\";\nString c = new String(\"java\");\nString d = \"ja\";\nString e = d + \"va\";                     // 실행 중 연결 → 새 객체\nSystem.out.println(a == b);              // true  (같은 리터럴 공유)\nSystem.out.println(a == c);              // false (new는 새 객체)\nSystem.out.println(a.equals(c));         // true  (내용 비교)\nSystem.out.println(a == e);              // false\nSystem.out.println(a == \"ja\" + \"va\");    // true  (컴파일 때 \"java\"로 계산)\n```\n- String은 불변(immutable)이다. `s.toUpperCase()`, `s.replace(...)`는 새 문자열을 돌려줄 뿐 s를 바꾸지 않으므로 결과를 다시 대입해야 한다.\n- 자주 쓰는 메서드: `length()` 길이, `charAt(i)` i번째 문자, `substring(a, b)` a부터 b-1까지, `indexOf(\"x\")` 처음 위치(없으면 -1), `equalsIgnoreCase()` 대소문자 무시 비교.\n- `+`는 왼쪽부터 차례로 계산하며, 한쪽이 문자열이면 문자열 연결이 된다. `\"Y\" + 3 + 2`는 \"Y3\" + 2가 되어 \"Y32\"이고, `3 + 2 + \"Y\"`는 5 + \"Y\"가 되어 \"5Y\"이다.\n\n## 배열과 향상된 for\n- `int[] a = new int[3];`은 0으로 초기화된 칸 3개를 만든다(boolean은 false, 참조형은 null).\n- 길이: 배열은 `a.length`(괄호 없음), 문자열은 `s.length()`, ArrayList는 `list.size()`.\n- `int[] b = a;`는 배열을 복사하지 않고 같은 배열을 가리키게 한다. b[0]을 바꾸면 a[0]도 바뀐다.\n- 향상된 for `for (int x : a)`는 배열의 값을 하나씩 x에 **복사**해 꺼낸다. x를 바꿔도 배열은 바뀌지 않는다.\n\n```java\nint[] a = {1, 2, 3};\nint[] b = a;\nb[0] = 10;                      // a[0]도 10\nfor (int x : a) x = x * 100;    // 배열은 그대로\nint sum = 0;\nfor (int x : a) sum += x;\nSystem.out.print(sum);          // 10 + 2 + 3 = 15\n```\n\n## 컬렉션: ArrayList, HashSet, HashMap\n| 클래스 | 특징 | 주요 메서드 |\n|---|---|---|\n| ArrayList | 순서 있음, 중복 허용, 크기 자동 조절 | add(값), add(인덱스, 값), get(i), set(i, 값), remove(인덱스 또는 객체), size(), contains(값) |\n| HashSet | 중복 불허, 저장 순서 보장 안 됨 | add(값): 이미 있으면 추가하지 않고 false 반환, remove(값), contains(값), size() |\n| HashMap | 키-값 쌍, 키 중복 불허, 순서 보장 안 됨 | put(키, 값): 같은 키면 값을 덮어씀, get(키): 없으면 null, getOrDefault(키, 기본값), containsKey(키), remove(키), size() |\n\n- `ArrayList<Integer>`에서 `list.remove(1)`은 값 1이 아니라 **인덱스 1**의 요소를 지운다. 값 1을 지우려면 `list.remove(Integer.valueOf(1))`을 쓴다.\n- ArrayList를 그대로 출력하면 `[10, 20, 30]` 형식으로 나온다.\n- HashSet과 HashMap은 출력 순서가 보장되지 않으므로 시험에서는 주로 size()나 get() 결과를 묻는다.\n\n```java\nArrayList<String> list = new ArrayList<>();\nlist.add(\"A\"); list.add(\"B\"); list.add(\"C\");   // [A, B, C]\nlist.add(1, \"X\");                               // [A, X, B, C]\nlist.remove(2);                                 // [A, X, C]\nlist.set(0, \"Z\");                               // [Z, X, C]\nSystem.out.println(list + \" \" + list.size());   // [Z, X, C] 3\n\nHashMap<String, Integer> map = new HashMap<>();\nmap.put(\"kim\", 90);\nmap.put(\"lee\", 80);\nmap.put(\"kim\", 70);                             // 같은 키 → 값만 바뀜\nSystem.out.println(map.size() + \" \" + map.get(\"kim\") + \" \" + map.get(\"park\"));   // 2 70 null\n```\n\n## 제네릭 (Generic)\n`<T>`처럼 자료형을 매개변수로 받아 사용할 때 자료형을 정하는 기능이다. `ArrayList<String>`이 대표적이다.\n- 타입 인자에는 int 같은 기본형을 쓸 수 없고 Integer, Double 같은 래퍼 클래스를 쓴다: `ArrayList<Integer>`\n- `new ArrayList<>()`처럼 오른쪽의 타입 인자는 생략할 수 있다(다이아몬드 연산자, Java 7부터).\n- 제네릭 클래스는 `class Box<T> { T item; }`, 제네릭 메서드는 반환형 앞에 타입 매개변수를 쓴다: `static <T> T first(T[] arr) { return arr[0]; }`\n\n## 스레드 (Thread) 기초\n| 방법 | 코드 |\n|---|---|\n| Thread 클래스 상속 | `class A extends Thread { public void run() { ... } }` 후 `new A().start();` |\n| Runnable 인터페이스 구현 | `class B implements Runnable { public void run() { ... } }` 후 `new Thread(new B()).start();` |\n\n- 스레드가 할 일은 `run()`에 쓰고, 실행은 `start()`로 한다. start()가 새 스레드를 만들고 그 스레드에서 run()이 실행된다.\n- run()을 직접 호출하면 새 스레드가 생기지 않고 현재 스레드에서 일반 메서드처럼 실행된다.\n- 여러 스레드가 동시에 출력하면 순서가 실행할 때마다 달라질 수 있다. `join()`은 그 스레드가 끝날 때까지 기다린다.\n\n> 함정 정리: 문자열 내용 비교는 equals. `ArrayList<Integer>`의 remove(int)는 인덱스 삭제. 향상된 for의 변수는 복사본. 배열은 length, 문자열은 length(), 리스트는 size().",
   "keyPoints": [
    "==는 같은 객체인지, equals()는 문자열 내용이 같은지 비교한다. 같은 문자열 리터럴은 한 객체를 공유하지만 new String()은 항상 새 객체를 만든다.",
    "배열 길이는 length, 문자열 길이는 length(), ArrayList 크기는 size()로 구한다.",
    "향상된 for의 변수는 요소의 복사본이므로 그 변수를 바꿔도 배열은 바뀌지 않으며, 배열을 다른 변수에 대입하면 같은 배열을 공유한다.",
    "`ArrayList<Integer>`의 remove(1)은 인덱스 1을 삭제한다. HashSet은 중복을 저장하지 않고, HashMap은 같은 키로 put하면 값을 덮어쓰며 없는 키를 get하면 null을 반환한다.",
    "제네릭의 타입 인자에는 기본형 대신 래퍼 클래스(Integer 등)를 쓰고, 제네릭 메서드는 반환형 앞에 `<T>`를 쓴다.",
    "스레드는 Thread 상속이나 Runnable 구현으로 만들고, run()에 작업을 쓰며 start()로 새 스레드에서 실행한다."
   ],
   "sources": [
    {
     "title": "Oracle Java Tutorials - Comparing Strings and Portions of Strings",
     "url": "https://docs.oracle.com/javase/tutorial/java/data/comparestrings.html"
    },
    {
     "title": "Java Language Specification (SE 17) 3.10.5 String Literals",
     "url": "https://docs.oracle.com/javase/specs/jls/se17/html/jls-3.html#jls-3.10.5"
    },
    {
     "title": "Oracle Java Tutorials - Defining and Starting a Thread",
     "url": "https://docs.oracle.com/javase/tutorial/essential/concurrency/runthread.html"
    }
   ]
  },
  {
   "id": "gp1-u03-c01",
   "summary": "Python의 문자열과 리스트는 0부터 시작하는 인덱스와 뒤에서부터 세는 음수 인덱스를 쓰고, [시작:끝:간격] 슬라이싱으로 일부를 잘라 낸다. 실기에서는 슬라이싱 결과, split·join 같은 문자열 메서드, print의 sep·end와 포매팅 결과를 그대로 쓰는 문제가 자주 나온다.",
   "body": "## 인덱싱\n문자열(str), 리스트(list), 튜플(tuple)은 순서가 있는 자료형이라 위치 번호(인덱스)로 요소를 꺼낸다. 앞에서는 0부터, 뒤에서는 -1부터 센다.\n\n```\ns = \"PYTHON\"\n문자      P    Y    T    H    O    N\n인덱스    0    1    2    3    4    5\n음수     -6   -5   -4   -3   -2   -1\n```\n- `s[0]`은 'P', `s[-1]`은 마지막 문자 'N', `s[-2]`는 'O'이다.\n- 범위를 벗어난 인덱스(`s[6]`)는 IndexError가 난다.\n- 문자열은 바꿀 수 없는(immutable) 자료형이라 `s[0] = \"J\"`는 TypeError가 난다. 바꾸려면 `\"J\" + s[1:]`처럼 새 문자열을 만든다.\n\n## 슬라이싱 [시작:끝:간격]\n| 식 | 의미 | s = \"PYTHON\"일 때 |\n|---|---|---|\n| `s[1:4]` | 인덱스 1부터 3까지 (끝 4는 포함 안 함) | 'YTH' |\n| `s[:2]` | 처음부터 인덱스 1까지 | 'PY' |\n| `s[3:]` | 인덱스 3부터 끝까지 | 'HON' |\n| `s[-3:]` | 뒤에서 3개 | 'HON' |\n| `s[::2]` | 처음부터 2칸 간격 (인덱스 0, 2, 4) | 'PTO' |\n| `s[::-1]` | 거꾸로 전체 | 'NOHTYP' |\n| `s[4:1:-1]` | 인덱스 4부터 거꾸로, 끝 1은 포함 안 함 (4, 3, 2) | 'OHT' |\n\n```fig s = \"PYTHON\"의 양수·음수 인덱스와 슬라이싱 범위: 끝 위치의 칸은 포함하지 않고, 간격이 음수면 오른쪽에서 왼쪽으로 간다\n<svg viewBox=\"0 0 400 204\">\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"16\">인덱스</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"70\">음수</text>\n  <text class=\"t-mono t-sm\" x=\"106\" y=\"16\">0</text>\n  <rect class=\"f-soft\" x=\"84\" y=\"28\" width=\"44\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"106\" y=\"43\">P</text>\n  <text class=\"t-mono t-sm\" x=\"106\" y=\"70\">-6</text>\n  <text class=\"t-mono t-sm\" x=\"150\" y=\"16\">1</text>\n  <rect class=\"f-soft\" x=\"128\" y=\"28\" width=\"44\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"150\" y=\"43\">Y</text>\n  <text class=\"t-mono t-sm\" x=\"150\" y=\"70\">-5</text>\n  <text class=\"t-mono t-sm\" x=\"194\" y=\"16\">2</text>\n  <rect class=\"f-soft\" x=\"172\" y=\"28\" width=\"44\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"194\" y=\"43\">T</text>\n  <text class=\"t-mono t-sm\" x=\"194\" y=\"70\">-4</text>\n  <text class=\"t-mono t-sm\" x=\"238\" y=\"16\">3</text>\n  <rect class=\"f-soft\" x=\"216\" y=\"28\" width=\"44\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"238\" y=\"43\">H</text>\n  <text class=\"t-mono t-sm\" x=\"238\" y=\"70\">-3</text>\n  <text class=\"t-mono t-sm\" x=\"282\" y=\"16\">4</text>\n  <rect class=\"f-soft\" x=\"260\" y=\"28\" width=\"44\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"282\" y=\"43\">O</text>\n  <text class=\"t-mono t-sm\" x=\"282\" y=\"70\">-2</text>\n  <text class=\"t-mono t-sm\" x=\"326\" y=\"16\">5</text>\n  <rect class=\"f-soft\" x=\"304\" y=\"28\" width=\"44\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"326\" y=\"43\">N</text>\n  <text class=\"t-mono t-sm\" x=\"326\" y=\"70\">-1</text>\n  <text class=\"t-l t-mono t-sm\" x=\"8\" y=\"100\">s[1:4]</text>\n  <rect class=\"s-pencil dash\" x=\"264\" y=\"89\" width=\"36\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-pencil\" x=\"282\" y=\"100\">4</text>\n  <line class=\"s-blue w2\" x1=\"132\" y1=\"100\" x2=\"256\" y2=\"100\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue w2\" x1=\"132\" y1=\"93\" x2=\"132\" y2=\"107\"/>\n  <text class=\"t-l t-mono t-sm t-b\" x=\"356\" y=\"100\">'YTH'</text>\n  <text class=\"t-l t-mono t-sm\" x=\"8\" y=\"132\">s[-3:]</text>\n  <line class=\"s-blue w2\" x1=\"220\" y1=\"132\" x2=\"344\" y2=\"132\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue w2\" x1=\"220\" y1=\"125\" x2=\"220\" y2=\"139\"/>\n  <text class=\"t-l t-mono t-sm t-b\" x=\"356\" y=\"132\">'HON'</text>\n  <text class=\"t-l t-mono t-sm\" x=\"8\" y=\"164\">s[4:1:-1]</text>\n  <rect class=\"s-pencil dash\" x=\"132\" y=\"153\" width=\"36\" height=\"22\"/>\n  <text class=\"t-mono t-sm t-pencil\" x=\"150\" y=\"164\">1</text>\n  <line class=\"s-blue w2\" x1=\"300\" y1=\"164\" x2=\"176\" y2=\"164\" marker-end=\"url(#bb-ar-b)\"/>\n  <line class=\"s-blue w2\" x1=\"300\" y1=\"157\" x2=\"300\" y2=\"171\"/>\n  <text class=\"t-l t-mono t-sm t-b\" x=\"356\" y=\"164\">'OHT'</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"192\">점선 칸 = 끝 위치(포함하지 않음)</text>\n</svg>\n```\n\n- 시작을 생략하면 처음부터(간격이 음수면 맨 끝부터), 끝을 생략하면 끝까지(간격이 음수면 맨 앞까지)이다.\n- 간격이 음수인데 시작이 끝보다 작으면 결과는 비어 있다. `s[1:4:-1]`은 빈 문자열 ''이다.\n- 슬라이싱은 범위를 벗어나도 오류 없이 있는 만큼만 잘라 준다. `s[3:100]`은 'HON'이다.\n- 리스트도 똑같이 슬라이싱되며 결과는 새 리스트이다. `[10, 20, 30, 40][1:3]`은 `[20, 30]`이다.\n\n## 문자열 연산과 메서드\n| 코드 | 결과 | 설명 |\n|---|---|---|\n| `\"ab\" + \"cd\"` | 'abcd' | 연결 |\n| `\"ab\" * 3` | 'ababab' | 반복 |\n| `\"th\" in \"python\"` | True | 포함 여부 |\n| `len(\"python\")` | 6 | 길이 |\n| `\"a,b,,c\".split(\",\")` | ['a', 'b', '', 'c'] | 구분자로 나눠 리스트로 |\n| `\" a  b \".split()` | ['a', 'b'] | 인자가 없으면 공백 기준(연속 공백은 하나로) |\n| `\"-\".join([\"1\", \"2\", \"3\"])` | '1-2-3' | 요소 사이에 구분자를 넣어 하나로 |\n| `\"Hello\".upper()` / `.lower()` | 'HELLO' / 'hello' | 대문자 / 소문자 |\n| `\"  hi  \".strip()` | 'hi' | 양쪽 공백 제거 |\n| `\"banana\".replace(\"a\", \"o\")` | 'bonono' | 모두 바꿈 (세 번째 인자로 횟수 지정) |\n| `\"banana\".count(\"a\")` | 3 | 개수 (겹치지 않게 셈) |\n| `\"banana\".find(\"n\")` | 2 | 처음 위치, 없으면 -1 |\n| `\"banana\".index(\"z\")` | ValueError | find와 달리 없으면 오류 |\n\n- 메서드는 원래 문자열을 바꾸지 않고 새 문자열을 돌려준다. `s.upper()`만 쓰고 대입하지 않으면 s는 그대로이다.\n- join할 리스트의 요소는 모두 문자열이어야 한다. `\"-\".join([1, 2])`는 TypeError이다.\n- 숫자 문자열끼리 +는 연결이다. `\"04\" + \"18\"`은 '0418', `int(\"04\") + int(\"18\")`은 22이다.\n\n## print의 sep·end와 포매팅\n```python\nprint(\"A\", \"B\", \"C\")          # A B C   (sep 기본값은 공백 한 칸)\nprint(\"A\", \"B\", sep=\"\")       # AB\nprint(1, 2, 3, sep=\"-\")       # 1-2-3\nprint(\"X\", end=\"\")            # 줄을 바꾸지 않음 (end 기본값은 줄바꿈)\nprint(\"Y\")                    # 앞 줄에 이어서 XY\n```\n\n| 방식 | 예 | 결과 |\n|---|---|---|\n| f-string | `f\"{name}:{age}\"` (name=\"Kim\", age=20) | Kim:20 |\n| 소수 자리 | `f\"{3.14159:.2f}\"` | 3.14 |\n| 0으로 자리 채움 | `f\"{7:03d}\"` | 007 |\n| % 서식 | `\"%d개 %.1f점\" % (3, 4.56)` | 3개 4.6점 |\n| format() | `\"{}-{}\".format(\"a\", \"b\")` | a-b |\n| 순서 지정 | `\"{1}{0}\".format(\"a\", \"b\")` | ba |\n\n> 주의: 슬라이싱의 끝 위치는 포함되지 않는다. 문자열 메서드는 원본을 바꾸지 않는다. 간격이 음수면 오른쪽에서 왼쪽으로 진행한다.",
   "keyPoints": [
    "인덱스는 0부터 시작하고 -1은 마지막 요소이며, 범위를 벗어난 인덱스는 IndexError지만 슬라이싱은 오류 없이 있는 만큼 잘라 준다.",
    "s[시작:끝:간격]에서 끝 위치는 포함하지 않고, 간격이 음수면 뒤에서 앞으로 진행하며 s[::-1]은 전체를 뒤집는다.",
    "문자열은 불변이라 s[0] = 'x'는 TypeError이고, upper·replace 같은 메서드는 원본을 바꾸지 않고 새 문자열을 반환한다.",
    "split은 문자열을 나눠 리스트로, join은 문자열 리스트를 구분자로 이어 하나의 문자열로 만든다.",
    "print의 sep은 값 사이에, end는 출력 끝에 붙는 문자열이며 기본값은 각각 공백 한 칸과 줄바꿈이다."
   ],
   "sources": [
    {
     "title": "Python 공식 문서 - An Informal Introduction to Python (Text, Lists)",
     "url": "https://docs.python.org/3/tutorial/introduction.html"
    },
    {
     "title": "Python 공식 문서 - Built-in Types: String Methods",
     "url": "https://docs.python.org/3/library/stdtypes.html#string-methods"
    },
    {
     "title": "Python 공식 문서 - Built-in Functions: print",
     "url": "https://docs.python.org/3/library/functions.html#print"
    }
   ]
  },
  {
   "id": "gp1-u03-c02",
   "summary": "리스트는 순서가 있고 바꿀 수 있는 자료형, 튜플은 바꿀 수 없는 리스트, 딕셔너리는 키-값 쌍, 집합은 중복 없는 모음이다. 실기에서는 append·extend·pop·remove·sort 같은 메서드를 차례로 적용한 결과와, 대입으로 같은 객체를 공유해 값이 함께 바뀌는 문제가 나온다.",
   "body": "## 네 가지 자료형 비교\n| 자료형 | 표기 | 순서(인덱스) | 값 변경 | 중복 |\n|---|---|---|---|---|\n| 리스트 list | `[1, 2, 3]` | 있음 | 가능 | 허용 |\n| 튜플 tuple | `(1, 2, 3)` | 있음 | 불가 | 허용 |\n| 딕셔너리 dict | `{\"a\": 1, \"b\": 2}` | 키로 접근 | 가능 | 키는 중복 불가 |\n| 집합 set | `{1, 2, 3}` | 없음 | 가능 | 불가 |\n\n- 튜플은 만든 뒤 요소를 바꿀 수 없다. `t[0] = 5`는 TypeError이다. 요소가 하나인 튜플은 쉼표가 필요하다: `(5,)`. `(5)`는 그냥 정수 5이다.\n- `{}`는 빈 딕셔너리이고, 빈 집합은 `set()`으로 만든다.\n\n## 리스트 메서드\n```python\na = [3, 1, 2]\na.append(5)         # [3, 1, 2, 5]          끝에 요소 하나 추가\na.append([6, 7])    # [3, 1, 2, 5, [6, 7]]  리스트도 요소 하나로 들어감\na.pop()             # [6, 7]을 꺼내 반환 → a = [3, 1, 2, 5]\na.extend([6, 7])    # [3, 1, 2, 5, 6, 7]    요소를 하나씩 풀어서 추가\na.insert(1, 9)      # [3, 9, 1, 2, 5, 6, 7] 인덱스 1 자리에 삽입\na.remove(2)         # [3, 9, 1, 5, 6, 7]    값 2를 찾아 처음 것 하나 삭제\nx = a.pop(0)        # x = 3, a = [9, 1, 5, 6, 7]\na.sort()            # [1, 5, 6, 7, 9]       오름차순 정렬\na.sort(reverse=True)   # [9, 7, 6, 5, 1]    내림차순 정렬\n```\n- `pop()`은 마지막 요소를, `pop(i)`는 인덱스 i의 요소를 꺼내 **반환**한다. `remove(x)`는 **값** x를 지우고 None을 반환한다. 없는 값을 remove하면 ValueError이다.\n- `a.sort()`는 리스트 자체를 정렬하고 None을 반환한다. `sorted(a)`는 a를 그대로 두고 정렬된 새 리스트를 반환한다. 그래서 `print(a.sort())`는 None을 출력한다.\n- 그 밖에 `a.reverse()` 뒤집기, `a.index(x)` 위치, `a.count(x)` 개수, `del a[i]` 삭제, `a + b` 연결, `a * 2` 반복이 있다. `a += [5]`는 extend와 같다.\n\n## 딕셔너리\n```python\nd = {\"kim\": 80, \"lee\": 90}\nd[\"park\"] = 70           # 없는 키 → 추가\nd[\"kim\"] = 85            # 있는 키 → 값 변경\nprint(d[\"lee\"])          # 90\nprint(d.get(\"choi\"))     # None (없는 키도 오류 없음)\nprint(d.get(\"choi\", 0))  # 0\nprint(\"kim\" in d)        # True (in은 키를 검사)\nfor k, v in d.items():   # (키, 값) 쌍을 차례로 꺼냄\n    print(k, v)          # kim 85, lee 90, park 70 순서로 출력\n```\n- 없는 키를 `d[\"choi\"]`처럼 읽으면 KeyError이다.\n- `keys()` 키 목록, `values()` 값 목록, `items()` (키, 값) 쌍 목록을 돌려준다. `len(d)`는 키 개수, `del d[키]`나 `d.pop(키)`로 삭제한다.\n- Python 3.7부터 딕셔너리는 넣은 순서를 유지한다.\n\n## 집합\n```python\ns = {1, 2, 2, 3}        # 중복이 제거되어 원소는 1, 2, 3\ns.add(4)                # 원소 하나 추가\ns.add(2)                # 이미 있으므로 변화 없음\ns.update([5, 6, 1])     # 여러 원소 추가 → 1~6\ns.remove(6)             # 삭제 (없으면 KeyError)\ns.discard(9)            # 삭제 (없어도 오류 없음)\nprint(len(s))           # 5\na, b = {1, 2, 3}, {2, 3, 4}\nprint(a | b, a & b, a - b)   # {1, 2, 3, 4} {2, 3} {1}  합집합, 교집합, 차집합\n```\n- 집합은 순서가 없어 인덱스로 꺼낼 수 없고 출력 순서도 보장되지 않는다. 시험에서는 주로 len()이나 sum() 결과를 묻는다.\n- `set(리스트)`로 리스트의 중복을 없앨 수 있다.\n\n## 가변 객체와 참조 복사\n리스트·딕셔너리·집합은 값을 바꿀 수 있는 가변(mutable) 객체이고, 정수·실수·문자열·튜플은 불변(immutable) 객체이다. 변수는 객체에 붙인 이름표이므로 `b = a`는 복사가 아니라 **같은 객체에 이름을 하나 더 붙이는 것**이다.\n\n```python\na = [1, 2, 3]\nb = a           # 같은 리스트\nc = a[:]        # 새 리스트 (a.copy(), list(a)도 같음)\nb.append(4)\nprint(a)        # [1, 2, 3, 4]  b로 바꾼 것이 a에도 보인다\nprint(c)        # [1, 2, 3]\nprint(a is b, a is c)   # True False\n```\n- `is`는 같은 객체인지, `==`는 값이 같은지 비교한다.\n- `a[:]`, `a.copy()`는 바깥 리스트만 새로 만드는 얕은 복사이다. 안쪽에 리스트가 들어 있으면 안쪽 리스트는 여전히 공유된다.\n- `[[0] * 3] * 2`는 같은 안쪽 리스트를 두 번 담으므로 한 칸을 바꾸면 두 행이 함께 바뀐다. 서로 독립된 2차원 리스트는 `[[0] * 3 for _ in range(2)]`로 만든다.\n- 정수·문자열은 불변이라 `x = 5; y = x; y += 1` 뒤에도 x는 5이다.\n\n> 암기: append는 통째로 하나, extend는 풀어서 여러 개. pop은 인덱스로 꺼내 반환, remove는 값으로 삭제. b = a는 복사가 아니다.",
   "keyPoints": [
    "append(x)는 x를 요소 하나로 끝에 추가하고, extend(반복 가능한 객체)는 요소를 하나씩 풀어 추가한다.",
    "pop()은 마지막(또는 지정한 인덱스의) 요소를 꺼내 반환하고, remove(x)는 값 x 중 처음 것 하나를 삭제한다.",
    "sort()는 원본을 정렬하고 None을 반환하며, sorted()는 원본을 두고 정렬된 새 리스트를 반환한다.",
    "딕셔너리는 같은 키에 대입하면 값이 바뀌고, 없는 키를 d[키]로 읽으면 KeyError, get(키, 기본값)은 기본값을 반환한다.",
    "집합은 중복을 자동으로 없애고 순서가 없으며, add는 원소 하나, update는 여러 원소를 추가한다.",
    "b = a는 같은 객체를 공유하므로 b로 리스트를 바꾸면 a도 바뀐다. 독립된 복사본은 a[:]나 a.copy()로 만든다."
   ],
   "sources": [
    {
     "title": "Python 공식 문서 - Tutorial: Data Structures",
     "url": "https://docs.python.org/3/tutorial/datastructures.html"
    },
    {
     "title": "Python 공식 문서 - Built-in Types (list, dict, set)",
     "url": "https://docs.python.org/3/library/stdtypes.html"
    },
    {
     "title": "Python 공식 문서 - Programming FAQ",
     "url": "https://docs.python.org/3/faq/programming.html"
    }
   ]
  },
  {
   "id": "gp1-u03-c03",
   "summary": "Python 함수는 def로 정의하며 기본 인자, 키워드 인자, 가변 인자(*args, **kwargs)를 쓸 수 있다. 실기에서는 인자 전달 결과, lambda와 map·filter, 리스트 컴프리헨션, range를 쓴 중첩 반복, 재귀 함수의 결과값을 구하는 문제가 나온다.",
   "body": "## 함수 정의와 인자\n```python\ndef calc(a, b=2, c=3):         # b, c는 기본값이 있는 매개변수\n    return a * 100 + b * 10 + c\n\nprint(calc(1))                 # 123  b=2, c=3 사용\nprint(calc(1, 5))              # 153  b=5\nprint(calc(1, c=7))            # 127  키워드 인자로 c만 지정\nprint(calc(c=1, a=4))          # 421  키워드 인자는 순서와 무관\n```\n- 기본값이 있는 매개변수는 기본값이 없는 매개변수 뒤에 와야 한다. `def f(a=1, b):`는 문법 오류이다.\n- return이 없거나 값 없이 return하면 None을 반환한다. `return a, b`는 튜플 `(a, b)`를 반환하며 `x, y = f()`처럼 나눠 받을 수 있다.\n- 기본값은 함수를 정의할 때 **한 번만** 만들어진다. 리스트 같은 가변 객체를 기본값으로 쓰면 호출할 때마다 같은 리스트에 계속 쌓인다.\n\n```python\ndef add(x, box=[]):\n    box.append(x)\n    return box\nadd(1)\nadd(2)\nprint(add(3))      # [1, 2, 3]  같은 기본 리스트가 재사용됨\nprint(add(4, []))  # [4]        리스트를 직접 넘기면 그 리스트를 씀\n```\n\n## 가변 인자\n| 형태 | 받는 방식 | 예 |\n|---|---|---|\n| `*args` | 남는 위치 인자를 튜플로 묶어 받음 | `def f(*args)`에 `f(1, 2, 3)`을 호출하면 args는 (1, 2, 3) |\n| `**kwargs` | 남는 키워드 인자를 딕셔너리로 받음 | `def g(**kw)`에 `g(x=1, y=2)`를 호출하면 kw는 {'x': 1, 'y': 2} |\n\n```python\ndef total(first, *rest):\n    return first * 10 + sum(rest)\nprint(total(1, 2, 3, 4))       # first=1, rest=(2, 3, 4) → 10 + 9 = 19\n```\n\n## lambda, map, filter\n- `lambda 매개변수: 식`은 이름 없는 한 줄 함수로, 식의 결과를 반환한다. `(lambda x, y: x * y)(3, 4)`는 12이다.\n- `map(함수, 반복 가능한 객체)`는 각 요소에 함수를 적용하고, `filter(함수, 반복 가능한 객체)`는 함수 결과가 참인 요소만 남긴다. 둘 다 결과를 바로 리스트로 주지 않으므로 `list()`로 감싸야 리스트가 된다.\n- `sorted(리스트, key=lambda x: ...)`처럼 정렬 기준에도 람다를 쓴다.\n\n```python\nnums = [1, 2, 3, 4, 5]\nprint(list(map(lambda x: x * 3, nums)))           # [3, 6, 9, 12, 15]\nprint(list(filter(lambda x: x % 2 == 1, nums)))   # [1, 3, 5]\nprint(sorted([\"bb\", \"a\", \"ccc\"], key=lambda s: len(s), reverse=True))   # ['ccc', 'bb', 'a']\n```\n\n## 리스트 컴프리헨션 (List Comprehension)\n`[식 for 변수 in 반복 가능한 객체 if 조건]` 형태로 리스트를 한 줄에 만든다. for를 두 번 쓰면 **앞의 for가 바깥 반복**, 뒤의 for가 안쪽 반복이다.\n\n```python\n[x * x for x in range(5)]                     # [0, 1, 4, 9, 16]\n[x for x in range(10) if x % 3 == 0]          # [0, 3, 6, 9]\n[(i, j) for i in range(2) for j in range(2)]  # [(0, 0), (0, 1), (1, 0), (1, 1)]\n{x: x * 2 for x in [1, 2]}                    # {1: 2, 2: 4}  딕셔너리 컴프리헨션\n```\n\n## range와 중첩 반복\n`range(끝)`, `range(시작, 끝)`, `range(시작, 끝, 간격)`이며 **끝 값은 포함하지 않는다**. `range(5, 0, -2)`는 5, 3, 1이다.\n\n```python\ncount = 0\nfor i in range(1, 4):          # i = 1, 2, 3\n    for j in range(i):         # 안쪽은 i번 반복\n        count += 1\nprint(count)                   # 1 + 2 + 3 = 6\n```\n\n## 재귀 함수\n함수가 자기 자신을 호출하는 것으로, 반드시 멈추는 조건(기저 조건)이 있어야 한다. 호출이 쌓였다가 기저 조건에서 값이 정해지면 거꾸로 돌아오며 계산한다.\n\n```python\ndef fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\nprint(fact(5))          # 5 * 4 * 3 * 2 * 1 = 120\n\ndef digits(n):\n    if n < 10:\n        return n\n    return n % 10 + digits(n // 10)\nprint(digits(1234))     # 4 + 3 + 2 + 1 = 10\n```\n\n> 주의: map·filter 결과는 list()로 감싸야 리스트로 출력된다. range의 끝 값은 포함하지 않는다. 리스트 기본값은 호출마다 새로 만들어지지 않는다.",
   "keyPoints": [
    "기본값 매개변수는 기본값 없는 매개변수 뒤에 두며, 키워드 인자(c=7)로 원하는 매개변수만 골라 넘길 수 있다.",
    "`*args`는 남는 위치 인자를 튜플로, `**kwargs`는 남는 키워드 인자를 딕셔너리로 받는다.",
    "기본값은 함수 정의 때 한 번만 만들어지므로 리스트를 기본값으로 쓰면 호출 사이에 값이 누적된다.",
    "lambda 매개변수: 식 은 식의 결과를 반환하는 익명 함수이고, map은 모든 요소에 함수를 적용, filter는 결과가 참인 요소만 남기며 list()로 감싸 리스트로 만든다.",
    "리스트 컴프리헨션 [식 for x in 범위 if 조건]에서 for가 두 개면 앞의 for가 바깥 반복이다.",
    "range(시작, 끝, 간격)은 끝 값을 포함하지 않으며, 재귀 함수는 기저 조건에서 멈춘 뒤 돌아오며 값을 계산한다."
   ],
   "sources": [
    {
     "title": "Python 공식 문서 - More Control Flow Tools (함수 정의, 인자, lambda)",
     "url": "https://docs.python.org/3/tutorial/controlflow.html"
    },
    {
     "title": "Python 공식 문서 - Tutorial: Data Structures (List Comprehensions)",
     "url": "https://docs.python.org/3/tutorial/datastructures.html"
    },
    {
     "title": "Python 공식 문서 - Built-in Functions (map, filter, range, sorted)",
     "url": "https://docs.python.org/3/library/functions.html"
    }
   ]
  },
  {
   "id": "gp1-u03-c04",
   "summary": "Python 클래스는 __init__ 생성자와 self로 인스턴스 변수를 만들고, 클래스 본문에 쓴 변수는 모든 객체가 공유하는 클래스 변수가 된다. 실기에서는 클래스 변수와 인스턴스 변수의 구분, 상속·오버라이딩·super() 호출 결과, try-except-else-finally의 실행 순서를 묻는다.",
   "body": "## 클래스 기본\n```python\nclass Account:\n    bank = \"KB\"                           # 클래스 변수: 모든 객체가 공유\n    def __init__(self, owner, money=0):   # 생성자: 객체를 만들 때 자동 호출\n        self.owner = owner                # 인스턴스 변수: 객체마다 따로\n        self.money = money\n    def deposit(self, amount):            # 메서드: 첫 매개변수는 self\n        self.money += amount\n        return self.money\n\na = Account(\"Kim\", 100)                   # new 없이 클래스 이름으로 생성\nprint(a.deposit(50))                      # 150\nprint(a.owner, Account.bank, a.bank)      # Kim KB KB\n```\n- `self`는 메서드를 호출한 객체 자신이다. 정의할 때는 첫 매개변수로 쓰지만 호출할 때는 넘기지 않는다(`a.deposit(50)`).\n- 메서드 안에서 인스턴스 변수는 반드시 `self.이름`으로 쓴다. self 없이 `money`라고 쓰면 그 메서드의 지역 변수가 된다.\n\n## 클래스 변수와 인스턴스 변수\n| 구분 | 클래스 변수 | 인스턴스 변수 |\n|---|---|---|\n| 만드는 곳 | 클래스 본문 (메서드 밖) | 메서드 안에서 `self.이름 = 값` |\n| 개수 | 클래스에 하나 (모든 객체 공유) | 객체마다 하나 |\n| 접근 | `클래스이름.변수` (`객체.변수`로 읽기도 가능) | `객체.변수` |\n\n- `객체.이름`으로 **읽으면** 먼저 객체 자신의 인스턴스 변수를 찾고, 없으면 클래스 변수를 찾는다.\n- `객체.이름 = 값`으로 **대입하면** 클래스 변수가 바뀌는 것이 아니라 그 객체에만 같은 이름의 인스턴스 변수가 새로 생겨 클래스 변수를 가린다. 클래스 변수를 바꾸려면 `클래스이름.이름 = 값`으로 쓴다.\n\n```python\nclass Counter:\n    count = 0\n    def __init__(self):\n        Counter.count += 1          # 클래스 변수 증가\na = Counter()\nb = Counter()\nb.count = 100                       # b에만 인스턴스 변수 count가 생김\nc = Counter()\nprint(a.count, b.count, Counter.count)   # 3 100 3\n```\n\n## 상속과 오버라이딩\n- `class 자식(부모):`로 상속한다. 자식에서 같은 이름의 메서드를 정의하면 오버라이딩되어 자식의 것이 실행된다.\n- `super().메서드()`로 부모의 메서드를, `super().__init__(...)`로 부모의 생성자를 호출한다. 자식이 __init__을 정의하면 부모의 __init__은 자동으로 호출되지 않으므로 필요하면 직접 부른다. 자식에 __init__이 없으면 부모의 __init__이 쓰인다.\n- 부모 메서드 안의 `self.메서드()` 호출도 실제 객체(자식)의 메서드로 실행된다.\n- Python에는 Java식 오버로딩이 없다. 한 클래스에 같은 이름의 메서드를 두 번 정의하면 마지막 정의만 남는다.\n\n```python\nclass Animal:\n    def __init__(self, name):\n        self.name = name\n    def sound(self):\n        return \"...\"\n    def speak(self):\n        return self.name + \":\" + self.sound()\n\nclass Dog(Animal):\n    def sound(self):                    # 오버라이딩\n        return \"wang\"\n\nclass Puppy(Dog):\n    def __init__(self, name):\n        super().__init__(name + \"2\")    # 부모 생성자 호출\n    def sound(self):\n        return super().sound() * 2      # 부모의 sound() 결과를 두 번 반복\n\nprint(Animal(\"a\").speak())    # a:...\nprint(Dog(\"d\").speak())       # d:wang\nprint(Puppy(\"p\").speak())     # p2:wangwang\n```\n\n## 예외 처리 try-except-else-finally\n```python\ndef div(a, b):\n    try:\n        r = a // b\n    except ZeroDivisionError:\n        print(\"zero\", end=\" \")\n        return None\n    else:                       # 예외가 없을 때만 실행\n        print(\"ok\", end=\" \")\n        return r\n    finally:                    # 항상 실행 (return으로 나가기 직전에도)\n        print(\"end\", end=\" \")\n\nprint(div(7, 2))    # ok end 3\nprint(div(7, 0))    # zero end None\n```\n\n| 예외 | 발생 상황 |\n|---|---|\n| ZeroDivisionError | 0으로 나눔 (`/`, `//`, `%`) |\n| IndexError | 리스트·문자열 인덱스 범위 초과 |\n| KeyError | 딕셔너리에 없는 키 |\n| ValueError | 자료형은 맞지만 값이 부적절 (`int(\"3a\")`) |\n| TypeError | 자료형이 맞지 않는 연산 (`\"1\" + 1`) |\n| NameError | 정의되지 않은 이름 사용 |\n\n- except는 위에서부터 검사해 처음 맞는 하나만 실행한다. `except Exception:`은 대부분의 예외를 잡으므로 맨 뒤에 둔다. `except (ValueError, KeyError):`처럼 여러 예외를 묶을 수 있다.\n- `except ValueError as e:`로 예외 객체를 받고, `raise ValueError(\"메시지\")`로 예외를 직접 발생시킨다. `print(e)`는 메시지를 출력한다.\n- 맞는 except가 없으면 finally를 실행한 뒤 예외가 함수를 호출한 쪽으로 전달된다.\n\n> 정리: 클래스 변수는 클래스이름으로 바꾼다. 객체.변수 = 값은 그 객체에만 새 변수를 만든다. else는 예외가 없을 때만, finally는 항상 실행된다.",
   "keyPoints": [
    "__init__은 객체를 만들 때 자동 호출되는 생성자이고, self는 메서드를 호출한 객체 자신이며 호출할 때는 넘기지 않는다.",
    "클래스 본문의 변수는 모든 객체가 공유하는 클래스 변수, self.이름 = 값으로 만든 변수는 객체마다 따로인 인스턴스 변수이다.",
    "객체.변수 = 값으로 대입하면 그 객체에만 인스턴스 변수가 생겨 클래스 변수를 가린다. 클래스 변수는 클래스이름.변수로 바꾼다.",
    "자식 클래스는 class 자식(부모):로 상속하고 같은 이름의 메서드로 오버라이딩하며, super()로 부모의 메서드와 생성자를 호출한다.",
    "try에서 예외가 나면 처음 맞는 except 하나가, 예외가 없으면 else가 실행되고, finally는 return이 있어도 항상 실행된다."
   ],
   "sources": [
    {
     "title": "Python 공식 문서 - Tutorial: Classes",
     "url": "https://docs.python.org/3/tutorial/classes.html"
    },
    {
     "title": "Python 공식 문서 - Tutorial: Errors and Exceptions",
     "url": "https://docs.python.org/3/tutorial/errors.html"
    },
    {
     "title": "Python 공식 문서 - Built-in Exceptions",
     "url": "https://docs.python.org/3/library/exceptions.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "gp1-u02-c03-q1",
   "conceptId": "gp1-u02-c03",
   "type": "short",
   "stem": "다음 Java 프로그램의 실행 결과를 쓰시오. (출력되는 쉼표까지 그대로 쓴다)",
   "code": "class Box {\n    static int total = 0;\n    int mine = 0;\n    void add(int n) {\n        mine += n;\n        total += n;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Box a = new Box();\n        Box b = new Box();\n        a.add(3);\n        b.add(5);\n        a.add(4);\n        System.out.print(a.mine + \",\" + b.mine + \",\" + Box.total);\n    }\n}",
   "answers": [
    [
     "7,5,12"
    ]
   ],
   "explanation": "mine은 객체마다 따로 있는 인스턴스 변수라 a는 3 + 4 = 7, b는 5가 된다. total은 static 변수로 a와 b가 한 칸을 공유하므로 3 + 5 + 4 = 12가 누적된다. 따라서 7,5,12가 출력된다.",
   "difficulty": 1
  },
  {
   "id": "gp1-u02-c03-q2",
   "conceptId": "gp1-u02-c03",
   "type": "short",
   "stem": "다음 Java 프로그램의 실행 결과를 쓰시오.",
   "code": "class Ticket {\n    private static Ticket inst;\n    private int no = 100;\n    private Ticket() { }\n    public static Ticket getInstance() {\n        if (inst == null) inst = new Ticket();\n        return inst;\n    }\n    public int next() { return ++no; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Ticket t1 = Ticket.getInstance();\n        Ticket t2 = Ticket.getInstance();\n        t1.next();\n        t2.next();\n        t1.next();\n        System.out.print(Ticket.getInstance().next());\n    }\n}",
   "answers": [
    [
     "104"
    ]
   ],
   "explanation": "getInstance()는 inst가 null인 첫 호출에서만 객체를 만들고 이후에는 같은 객체를 돌려준다. t1, t2와 마지막 호출이 모두 한 객체이므로 no는 100에서 next()가 네 번 실행되어 101, 102, 103, 104가 된다. ++no는 증가한 뒤의 값을 반환하므로 마지막 next()의 반환값 104가 출력된다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c03-q3",
   "conceptId": "gp1-u02-c03",
   "type": "short",
   "stem": "다음은 객체를 하나만 만들도록 한 싱글톤 패턴 코드이다. 클래스 밖에서 `new Logger()`를 쓸 수 없게 하는 ①과, 객체 없이 `Logger.getInstance()`로 호출할 수 있게 하는 ②에 들어갈 Java 키워드를 각각 쓰시오.",
   "code": "class Logger {\n    private static Logger one;\n    ( ① ) Logger() { }\n    public ( ② ) Logger getInstance() {\n        if (one == null) one = new Logger();\n        return one;\n    }\n}",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "private"
    ],
    [
     "static"
    ]
   ],
   "explanation": "싱글톤은 생성자를 private으로 선언해 클래스 밖에서 new를 막고, 객체가 없어도 호출할 수 있도록 getInstance()를 static 메서드로 만든다. static이 없으면 getInstance()를 부르기 위해 객체가 먼저 있어야 하는데, 생성자가 private이라 밖에서는 객체를 만들 수 없다.",
   "difficulty": 1
  },
  {
   "id": "gp1-u02-c03-q4",
   "conceptId": "gp1-u02-c03",
   "type": "mc",
   "stem": "다음 Java 코드의 main 메서드 안 주석 자리에 한 문장을 넣으려 한다. 넣었을 때 컴파일 오류가 나는 문장은?",
   "code": "public class Main {\n    int a = 10;\n    static int b = 20;\n    void f() { System.out.print(a); }\n    static void g() { System.out.print(b); }\n    public static void main(String[] args) {\n        // 이 자리\n    }\n}",
   "choices": [
    "`g();`",
    "`f();`",
    "`new Main().f();`",
    "`System.out.print(b + new Main().a);`"
   ],
   "answer": 1,
   "explanation": "main은 static 메서드이므로 인스턴스 메서드 f()를 객체 없이 이름만으로 호출하면 컴파일 오류가 난다. static 메서드 g()와 static 변수 b는 바로 쓸 수 있고, new Main().f()나 new Main().a처럼 객체를 만들어 참조하면 인스턴스 멤버도 쓸 수 있다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c03-q5",
   "conceptId": "gp1-u02-c03",
   "type": "short",
   "stem": "다음 Java 프로그램의 실행 결과를 쓰시오. (출력되는 쉼표까지 그대로 쓴다)",
   "code": "class Item {\n    static int s = 10;\n    int m = 10;\n}\npublic class Main {\n    public static void main(String[] args) {\n        Item x = new Item();\n        Item y = new Item();\n        x.s = 20;\n        x.m = 20;\n        y.s += 5;\n        y.m += 5;\n        System.out.print(x.s + \",\" + x.m + \",\" + y.s + \",\" + y.m);\n    }\n}",
   "answers": [
    [
     "25,20,25,15"
    ]
   ],
   "explanation": "s는 static 변수라 x.s와 y.s가 같은 칸이다. x.s = 20 다음 y.s += 5로 25가 되므로 x.s와 y.s 모두 25이다. m은 인스턴스 변수라 x.m은 20, y.m은 자기 초깃값 10에 5를 더한 15이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c03-q6",
   "conceptId": "gp1-u02-c03",
   "type": "mc",
   "stem": "다음 Java 프로그램의 실행 결과는?",
   "code": "class Conn {\n    static int created = 0;\n    private static Conn inst;\n    int used = 0;\n    private Conn() { created++; }\n    static Conn get() {\n        if (inst == null) inst = new Conn();\n        inst.used++;\n        return inst;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Conn a = Conn.get();\n        Conn b = Conn.get();\n        Conn c = Conn.get();\n        System.out.print(Conn.created + \",\" + a.used + \",\" + (a == c));\n    }\n}",
   "choices": [
    "1,3,true",
    "3,3,true",
    "3,1,false",
    "1,1,true"
   ],
   "answer": 0,
   "explanation": "생성자는 inst가 null인 첫 get() 호출에서 한 번만 실행되므로 created는 1이다. get()을 부를 때마다 같은 객체의 used가 1씩 늘어 3이 되고, a와 c는 같은 객체를 가리키므로 a == c는 true이다. get()을 세 번 불렀다고 객체가 세 개 생기지 않는다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c04-q1",
   "conceptId": "gp1-u02-c04",
   "type": "short",
   "stem": "다음 Java 코드에서 Dog 클래스가 추상 클래스 Animal을 상속하고 인터페이스 Pet을 구현하도록 빈칸 ①, ②에 들어갈 키워드를 각각 쓰시오.",
   "code": "abstract class Animal {\n    abstract String sound();\n}\ninterface Pet {\n    String name();\n}\nclass Dog ( ① ) Animal ( ② ) Pet {\n    String sound() { return \"bark\"; }\n    public String name() { return \"Bori\"; }\n}",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "extends"
    ],
    [
     "implements"
    ]
   ],
   "explanation": "클래스가 클래스(추상 클래스 포함)를 상속할 때는 extends, 인터페이스를 구현할 때는 implements를 쓰며, 둘을 함께 쓸 때는 extends를 먼저 쓴다. 인터페이스의 메서드는 자동으로 public이므로 Dog의 name()에도 public을 붙였다.",
   "difficulty": 1
  },
  {
   "id": "gp1-u02-c04-q2",
   "conceptId": "gp1-u02-c04",
   "type": "short",
   "stem": "다음 Java 프로그램의 실행 결과를 쓰시오.",
   "code": "abstract class Shape {\n    abstract int area();\n    int twice() { return area() * 2; }\n}\nclass Rect extends Shape {\n    int w, h;\n    Rect(int w, int h) { this.w = w; this.h = h; }\n    int area() { return w * h; }\n}\nclass Tri extends Rect {\n    Tri(int w, int h) { super(w, h); }\n    int area() { return w * h / 2; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Shape[] s = { new Rect(3, 4), new Tri(3, 5) };\n        int sum = 0;\n        for (int i = 0; i < s.length; i++) {\n            sum += s[i].twice();\n        }\n        System.out.print(sum);\n    }\n}",
   "answers": [
    [
     "38"
    ]
   ],
   "explanation": "twice()는 Shape에 정의되어 있지만 그 안의 area()는 실제 객체의 메서드로 실행된다. Rect(3, 4)는 12 × 2 = 24이고, Tri(3, 5)는 Tri의 area()가 15 / 2 = 7(정수 나눗셈이라 소수점 버림)을 반환해 7 × 2 = 14이다. 합은 24 + 14 = 38이다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u02-c04-q3",
   "conceptId": "gp1-u02-c04",
   "type": "mc",
   "stem": "다음과 같이 Animal과 Dog가 정의되어 있다. main 메서드 안에 썼을 때 컴파일 오류가 나는 문장은?",
   "code": "abstract class Animal {\n    abstract void cry();\n}\nclass Dog extends Animal {\n    void cry() { System.out.print(\"woof\"); }\n}",
   "choices": [
    "`Animal a = new Dog();`",
    "`Animal[] arr = new Animal[3];`",
    "`Animal a = new Animal();`",
    "`Dog d = new Dog();`"
   ],
   "answer": 2,
   "explanation": "추상 클래스는 new로 직접 객체를 만들 수 없으므로 new Animal()이 컴파일 오류이다. 추상 클래스 타입 변수에 자식 객체를 담는 것과, 추상 클래스 타입의 배열(null이 담긴 참조 칸 3개)을 만드는 것은 허용된다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c04-q4",
   "conceptId": "gp1-u02-c04",
   "type": "mc",
   "stem": "Java의 추상 클래스와 인터페이스에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "추상 클래스는 생성자를 가질 수 있으며, 그 생성자는 자식 객체를 만들 때 실행된다.",
    "인터페이스에 선언한 필드는 자동으로 public static final 상수가 된다.",
    "한 클래스는 implements 뒤에 여러 인터페이스를 쉼표로 나열해 구현할 수 있다.",
    "인터페이스의 추상 메서드를 구현할 때는 접근 제어자를 생략해 default 접근으로 선언해도 된다."
   ],
   "answer": 3,
   "explanation": "인터페이스의 추상 메서드는 자동으로 public이므로 구현하는 메서드도 public으로 선언해야 한다. 접근 제어자를 생략하면 더 좁은 default 접근으로 오버라이딩하는 것이 되어 컴파일 오류가 난다. 추상 클래스의 생성자, 인터페이스 상수, 여러 인터페이스 구현에 대한 설명은 맞다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c04-q5",
   "conceptId": "gp1-u02-c04",
   "type": "short",
   "stem": "다음 Java 프로그램의 실행 결과를 쓰시오.",
   "code": "interface Discount {\n    int RATE = 10;\n    int apply(int price);\n}\nclass Member implements Discount {\n    public int apply(int price) { return price - price * RATE / 100; }\n}\nclass Coupon implements Discount {\n    public int apply(int price) { return price - 1000; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Discount[] ds = { new Coupon(), new Member() };\n        int p = 20000;\n        for (int i = 0; i < ds.length; i++) {\n            p = ds[i].apply(p);\n        }\n        System.out.print(p + Discount.RATE);\n    }\n}",
   "answers": [
    [
     "17110"
    ]
   ],
   "explanation": "배열 순서대로 Coupon이 먼저 적용되어 20000 - 1000 = 19000, 이어서 Member가 19000 - 19000 * 10 / 100 = 19000 - 1900 = 17100을 만든다. 마지막 p + Discount.RATE는 정수끼리의 덧셈이므로 17100 + 10 = 17110이 출력된다. RATE는 인터페이스 상수(public static final)라 Discount.RATE로 쓸 수 있다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c05-q1",
   "conceptId": "gp1-u02-c05",
   "type": "short",
   "stem": "다음 Java 프로그램의 실행 결과를 쓰시오.",
   "code": "public class Main {\n    public static void main(String[] args) {\n        int a = 10, b = 0;\n        try {\n            System.out.print(\"A\");\n            int c = a / b;\n            System.out.print(\"B\");\n        } catch (ArithmeticException e) {\n            System.out.print(\"C\");\n        } catch (Exception e) {\n            System.out.print(\"D\");\n        } finally {\n            System.out.print(\"E\");\n        }\n        System.out.print(\"F\");\n    }\n}",
   "answers": [
    [
     "ACEF"
    ]
   ],
   "explanation": "A를 출력한 뒤 a / b에서 정수를 0으로 나누어 ArithmeticException이 발생하므로 B는 건너뛴다. 처음 맞는 catch(ArithmeticException)만 실행되어 C가 출력되고 Exception의 catch는 실행되지 않는다. 이어서 finally의 E, try 문 다음의 F가 출력된다.",
   "difficulty": 1
  },
  {
   "id": "gp1-u02-c05-q2",
   "conceptId": "gp1-u02-c05",
   "type": "short",
   "stem": "다음 Java 프로그램의 실행 결과를 쓰시오.",
   "code": "public class Main {\n    public static void main(String[] args) {\n        String[] arr = {\"ab\", null, \"cde\"};\n        int total = 0;\n        for (int i = 0; i <= arr.length; i++) {\n            try {\n                total += arr[i].length();\n            } catch (NullPointerException e) {\n                total += 10;\n            } catch (ArrayIndexOutOfBoundsException e) {\n                total += 100;\n            } finally {\n                total += 1;\n            }\n        }\n        System.out.print(total);\n    }\n}",
   "answers": [
    [
     "119"
    ]
   ],
   "explanation": "반복은 i = 0~3으로 네 번이다. i=0은 \"ab\".length()로 2, i=1은 null에 length()를 호출해 NullPointerException이 나서 10, i=2는 3, i=3은 arr[3]이 범위를 벗어나 ArrayIndexOutOfBoundsException이 나서 100이 더해진다. 매번 finally에서 1씩 더해지므로 2 + 10 + 3 + 100 + 4 = 119이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c05-q3",
   "conceptId": "gp1-u02-c05",
   "type": "short",
   "stem": "다음 Java 프로그램의 실행 결과를 쓰시오.",
   "code": "public class Main {\n    static void inner(int n) {\n        try {\n            System.out.print(\"1\");\n            int[] a = new int[n];\n            a[n] = 5;\n            System.out.print(\"2\");\n        } finally {\n            System.out.print(\"3\");\n        }\n        System.out.print(\"4\");\n    }\n    public static void main(String[] args) {\n        try {\n            inner(2);\n            System.out.print(\"5\");\n        } catch (ArrayIndexOutOfBoundsException e) {\n            System.out.print(\"6\");\n        }\n        System.out.print(\"7\");\n    }\n}",
   "answers": [
    [
     "1367"
    ]
   ],
   "explanation": "inner(2)에서 1을 출력한 뒤 길이 2인 배열의 a[2]에 접근해 ArrayIndexOutOfBoundsException이 발생한다. inner에는 catch가 없으므로 finally의 3만 출력하고 예외가 main으로 전파되어 4와 5는 출력되지 않는다. main의 catch가 6을 출력하고, try 문 다음의 7이 출력된다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u02-c05-q4",
   "conceptId": "gp1-u02-c05",
   "type": "short",
   "stem": "다음 Java 코드에서 ①은 메서드에서 생길 수 있는 예외의 처리를 호출한 쪽으로 넘긴다는 선언이고, ②는 예외 객체를 직접 발생시키는 문장이다. 빈칸에 들어갈 키워드를 각각 쓰시오.",
   "code": "class Bank {\n    int balance = 1000;\n    void withdraw(int money) ( ① ) Exception {\n        if (money > balance) {\n            ( ② ) new Exception(\"잔액 부족\");\n        }\n        balance -= money;\n    }\n}",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "throws"
    ],
    [
     "throw"
    ]
   ],
   "explanation": "메서드 선언부에 붙여 예외 처리를 호출한 쪽으로 넘기는 키워드는 throws이고, 메서드 안에서 예외 객체를 직접 발생시키는 문장은 throw이다. Exception은 검사 예외이므로 throw로 던지려면 throws 선언이나 try-catch가 있어야 컴파일된다.",
   "difficulty": 1
  },
  {
   "id": "gp1-u02-c05-q5",
   "conceptId": "gp1-u02-c05",
   "type": "mc",
   "stem": "다음 Java 프로그램의 실행 결과는?",
   "code": "public class Main {\n    static int calc(int x) {\n        try {\n            if (x == 0) throw new RuntimeException();\n            return 10 / x;\n        } catch (RuntimeException e) {\n            return -1;\n        } finally {\n            System.out.print(\"F\");\n        }\n    }\n    public static void main(String[] args) {\n        System.out.print(calc(5));\n        System.out.print(calc(0));\n    }\n}",
   "choices": [
    "2F-1F",
    "F2F-1",
    "2-1",
    "F2F"
   ],
   "answer": 1,
   "explanation": "calc(5)는 try에서 return 10 / 5로 2를 반환하려 하지만 메서드를 빠져나가기 전에 finally가 실행되어 F가 먼저 출력되고, 그 뒤 main의 print가 2를 출력한다. calc(0)은 throw로 RuntimeException이 발생해 catch에서 -1을 반환하며, 이때도 finally의 F가 먼저 출력된다. 따라서 F2F-1이다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u02-c06-q1",
   "conceptId": "gp1-u02-c06",
   "type": "short",
   "stem": "다음 Java 프로그램의 실행 결과를 쓰시오. (출력되는 쉼표까지 그대로 쓴다)",
   "code": "public class Main {\n    public static void main(String[] args) {\n        String s1 = \"hello\";\n        String s2 = \"hello\";\n        String s3 = new String(\"hello\");\n        String s4 = s3;\n        System.out.print((s1 == s2) + \",\" + (s1 == s3) + \",\"\n                + s1.equals(s3) + \",\" + (s3 == s4));\n    }\n}",
   "answers": [
    [
     "true,false,true,true"
    ]
   ],
   "explanation": "s1과 s2는 같은 문자열 리터럴이라 상수 풀의 한 객체를 공유하므로 ==가 true이다. s3은 new로 만든 별도 객체라 s1 == s3은 false지만 내용은 같아 equals는 true이다. s4 = s3은 같은 객체를 가리키게 하므로 s3 == s4는 true이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c06-q2",
   "conceptId": "gp1-u02-c06",
   "type": "short",
   "stem": "다음 Java 프로그램의 실행 결과를 출력 형식(대괄호와 쉼표 포함) 그대로 쓰시오.",
   "code": "import java.util.ArrayList;\n\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<Integer> list = new ArrayList<>();\n        for (int i = 1; i <= 5; i++) {\n            list.add(i * 10);\n        }\n        list.remove(1);\n        list.remove(Integer.valueOf(40));\n        list.add(1, 99);\n        System.out.print(list);\n    }\n}",
   "answers": [
    [
     "[10, 99, 30, 50]",
     "10,99,30,50"
    ]
   ],
   "explanation": "list는 [10, 20, 30, 40, 50]으로 시작한다. remove(1)은 int 인자라 인덱스 1의 20을 지우고, remove(Integer.valueOf(40))은 값 40을 지워 [10, 30, 50]이 된다. add(1, 99)는 인덱스 1 자리에 99를 끼워 넣으므로 [10, 99, 30, 50]이 출력된다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u02-c06-q3",
   "conceptId": "gp1-u02-c06",
   "type": "short",
   "stem": "다음 Java 프로그램의 실행 결과를 쓰시오. (출력되는 쉼표까지 그대로 쓴다)",
   "code": "import java.util.HashMap;\nimport java.util.HashSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        String[] words = {\"a\", \"b\", \"a\", \"c\", \"b\", \"a\"};\n        HashMap<String, Integer> map = new HashMap<>();\n        HashSet<String> set = new HashSet<>();\n        for (String w : words) {\n            map.put(w, map.getOrDefault(w, 0) + 1);\n            set.add(w);\n        }\n        System.out.print(set.size() + \",\" + map.get(\"a\") + \",\" + map.get(\"c\"));\n    }\n}",
   "answers": [
    [
     "3,3,1"
    ]
   ],
   "explanation": "HashSet은 중복을 저장하지 않으므로 a, b, c 세 개만 남아 size()는 3이다. HashMap에는 단어마다 getOrDefault로 기존 값(없으면 0)에 1을 더해 다시 put하므로 같은 키의 값이 덮어써지며 a는 3, c는 1이 된다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c06-q4",
   "conceptId": "gp1-u02-c06",
   "type": "short",
   "stem": "다음 Java 프로그램의 실행 결과를 쓰시오. (출력되는 쉼표까지 그대로 쓴다)",
   "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 4};\n        int[] b = a;\n        for (int x : a) {\n            x += 10;\n        }\n        b[3] = 0;\n        int sum = 0;\n        for (int x : a) {\n            sum += x;\n        }\n        System.out.print(sum + \",\" + a.length);\n    }\n}",
   "answers": [
    [
     "6,4"
    ]
   ],
   "explanation": "향상된 for의 x는 요소의 복사본이라 x += 10은 배열을 바꾸지 않는다. b = a는 같은 배열을 가리키므로 b[3] = 0으로 a[3]도 0이 되어 a는 {1, 2, 3, 0}이고 합은 6이다. 배열의 길이 a.length는 4이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c06-q5",
   "conceptId": "gp1-u02-c06",
   "type": "mc",
   "stem": "Java의 스레드와 제네릭에 대한 설명으로 옳지 않은 것은?",
   "choices": [
    "Runnable 인터페이스를 구현한 클래스는 run() 메서드에 스레드가 할 일을 작성한다.",
    "start()를 호출하면 새 스레드가 만들어지고 그 스레드에서 run()이 실행된다.",
    "run()을 직접 호출해도 start()와 똑같이 새 스레드가 만들어져 실행된다.",
    "제네릭의 타입 인자에는 기본형 int 대신 래퍼 클래스 Integer를 써서 `ArrayList<Integer>`처럼 선언한다."
   ],
   "answer": 2,
   "explanation": "run()을 직접 호출하면 새 스레드가 생기지 않고 현재 스레드에서 일반 메서드처럼 실행된다. 새 스레드에서 실행하려면 start()를 호출해야 한다. 작업은 run()에 쓴다는 설명과 제네릭에 래퍼 클래스를 쓴다는 설명은 맞다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c06-q6",
   "conceptId": "gp1-u02-c06",
   "type": "short",
   "stem": "다음 Java 프로그램의 실행 결과를 쓰시오.",
   "code": "public class Main {\n    static <T> T pick(T a, T b, boolean first) {\n        return first ? a : b;\n    }\n    public static void main(String[] args) {\n        String s = pick(\"X\", \"Y\", false);\n        Integer n = pick(3, 7, true);\n        System.out.print(s + n + pick(1, 2, false));\n    }\n}",
   "answers": [
    [
     "Y32"
    ]
   ],
   "explanation": "pick은 제네릭 메서드라 T가 호출마다 String, Integer로 정해진다. s는 first가 false이므로 두 번째 값 \"Y\", n은 true이므로 3, 마지막 pick(1, 2, false)는 2이다. 출력식은 왼쪽부터 \"Y\" + 3 → \"Y3\", 이어서 \"Y3\" + 2 → \"Y32\"로 문자열이 연결된다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c01-q1",
   "conceptId": "gp1-u03-c01",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오. (출력되는 쉼표까지 그대로 쓴다)",
   "code": "s = \"INFORMATION\"\nprint(s[2:7], s[-3:], s[::3], sep=\",\")",
   "answers": [
    [
     "FORMA,ION,IOAO"
    ]
   ],
   "explanation": "s의 인덱스는 I(0) N(1) F(2) O(3) R(4) M(5) A(6) T(7) I(8) O(9) N(10)이다. s[2:7]은 인덱스 2~6인 FORMA, s[-3:]은 뒤의 세 글자 ION, s[::3]은 인덱스 0, 3, 6, 9의 I, O, A, O를 이은 IOAO이다. sep=\",\"이므로 값 사이에 쉼표가 들어간다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c01-q2",
   "conceptId": "gp1-u03-c01",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 출력 형식(대괄호와 쉼표 포함) 그대로 쓰시오.",
   "code": "a = [10, 20, 30, 40, 50, 60, 70]\nb = a[5:0:-2]\nprint(b)",
   "answers": [
    [
     "[60, 40, 20]",
     "60,40,20"
    ]
   ],
   "explanation": "간격이 -2이므로 인덱스 5에서 시작해 2씩 줄어들며 끝 인덱스 0 직전까지 진행한다. 인덱스 5, 3, 1의 값 60, 40, 20을 담은 새 리스트가 출력된다. 끝 위치 0은 포함되지 않으므로 10은 빠진다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c01-q3",
   "conceptId": "gp1-u03-c01",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오. (출력되는 쉼표까지 그대로 쓴다)",
   "code": "date = \"2027-04-18\"\np = date.split(\"-\")\nprint(p[1] + p[2], int(p[1]) + int(p[2]), sep=\",\")",
   "answers": [
    [
     "0418,22"
    ]
   ],
   "explanation": "split(\"-\")의 결과 p는 ['2027', '04', '18']로 요소가 모두 문자열이다. 문자열끼리의 +는 연결이므로 p[1] + p[2]는 0418이고, int()로 바꾼 4 + 18은 22이다. sep=\",\"이므로 0418,22가 출력된다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c01-q4",
   "conceptId": "gp1-u03-c01",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오. 출력은 한 줄이다.",
   "code": "print(\"A\", \"B\", sep=\"-\", end=\"*\")\nprint(\"C\", end=\"\")\nprint(\"D\", \"E\", sep=\"\")",
   "answers": [
    [
     "A-B*CDE"
    ]
   ],
   "explanation": "첫 print는 A와 B 사이에 sep인 -를 넣고 끝에 줄바꿈 대신 *를 붙여 A-B*를 출력한다. 두 번째 print는 end=\"\"라 줄을 바꾸지 않고 C를 이어 쓰고, 세 번째 print는 sep=\"\"로 D와 E를 붙여 쓴다. 따라서 한 줄에 A-B*CDE가 출력된다.",
   "difficulty": 1
  },
  {
   "id": "gp1-u03-c01-q5",
   "conceptId": "gp1-u03-c01",
   "type": "mc",
   "stem": "다음 Python 코드의 실행 결과는?",
   "code": "words = [\"code\", \"is\", \"fun\"]\ns = \" \".join(words)\nprint(s.upper()[::-1][:3])",
   "choices": [
    "FUN",
    "NUF",
    "nuf",
    "EDO"
   ],
   "answer": 1,
   "explanation": "join으로 s는 \"code is fun\"이 되고, upper()로 \"CODE IS FUN\", [::-1]로 뒤집으면 \"NUF SI EDOC\"이다. 그 앞의 세 글자 [:3]은 NUF이다. 뒤집기 전에 자르거나(FUN) upper()를 빼먹는(nuf) 실수에 주의한다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c01-q6",
   "conceptId": "gp1-u03-c01",
   "type": "mc",
   "stem": "다음 Python 코드의 실행 결과는?",
   "code": "name = \"Lee\"\nscore = 87.456\nprint(f\"{name}:{score:.1f}\", \"%03d\" % 7, sep=\"|\")",
   "choices": [
    "Lee:87.4|007",
    "Lee:87.456|007",
    "Lee:87.5|7",
    "Lee:87.5|007"
   ],
   "answer": 3,
   "explanation": ":.1f는 소수점 아래 한 자리로 반올림해 87.5를 만들고, %03d는 전체 3자리에 빈 앞자리를 0으로 채워 007을 만든다. 두 값 사이에는 sep인 |가 들어가므로 Lee:87.5|007이 출력된다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c01-q7",
   "conceptId": "gp1-u03-c01",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오. (출력되는 쉼표까지 그대로 쓴다)",
   "code": "s = \"banana\"\nprint(s.count(\"an\"), s.find(\"na\"), s.find(\"x\"), sep=\",\")",
   "answers": [
    [
     "2,2,-1"
    ]
   ],
   "explanation": "count(\"an\")은 겹치지 않게 \"an\"을 세어 인덱스 1과 3에서 찾으므로 2이다. find(\"na\")는 처음 나오는 위치인 인덱스 2를, 없는 문자열을 찾는 find(\"x\")는 -1을 반환한다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c02-q1",
   "conceptId": "gp1-u03-c02",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 출력 형식(대괄호와 쉼표 포함) 그대로 쓰시오.",
   "code": "a = [5, 3, 8]\na.append(1)\na.insert(1, 7)\na.remove(8)\na.append(a.pop(0))\na.sort(reverse=True)\nprint(a)",
   "answers": [
    [
     "[7, 5, 3, 1]",
     "7,5,3,1"
    ]
   ],
   "explanation": "a는 append(1)로 [5, 3, 8, 1], insert(1, 7)로 [5, 7, 3, 8, 1], remove(8)로 [5, 7, 3, 1]이 된다. pop(0)이 꺼낸 5를 다시 끝에 붙여 [7, 3, 1, 5]가 되고, 내림차순 정렬하면 [7, 5, 3, 1]이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c02-q2",
   "conceptId": "gp1-u03-c02",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오. (출력되는 쉼표까지 그대로 쓴다)",
   "code": "a = [1, 2]\nb = [3, 4]\na.append(b)\na.extend(b)\na += [5]\nprint(len(a), a[2][1], a[-1], sep=\",\")",
   "answers": [
    [
     "6,4,5"
    ]
   ],
   "explanation": "append(b)는 리스트 b를 요소 하나로 넣어 [1, 2, [3, 4]]를 만들고, extend(b)는 3과 4를 풀어서 넣어 [1, 2, [3, 4], 3, 4]가 된다. a += [5]로 끝에 5가 붙어 길이는 6이다. a[2]는 [3, 4]이므로 a[2][1]은 4, a[-1]은 5이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c02-q3",
   "conceptId": "gp1-u03-c02",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오. (출력되는 쉼표까지 그대로 쓴다)",
   "code": "a = [1, 2, 3]\nb = a\nc = a.copy()\nb[0] = 9\nc[1] = 8\nprint(a[0] + a[1], c[0] + c[1], sep=\",\")",
   "answers": [
    [
     "11,9"
    ]
   ],
   "explanation": "b = a는 같은 리스트를 가리키므로 b[0] = 9로 a도 [9, 2, 3]이 된다. c는 copy()로 만든 별도 리스트라 c[1] = 8은 a에 영향을 주지 않고 c만 [1, 8, 3]이 된다. 따라서 a[0] + a[1]은 11, c[0] + c[1]은 9이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c02-q4",
   "conceptId": "gp1-u03-c02",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오. (출력되는 쉼표까지 그대로 쓴다)",
   "code": "s = {1, 2, 3}\ns.add(2)\ns.add(4)\ns.update([4, 5, 6])\ns.discard(1)\ns.discard(10)\nprint(len(s), sum(s), sep=\",\")",
   "answers": [
    [
     "5,20"
    ]
   ],
   "explanation": "집합은 중복을 저장하지 않으므로 add(2)는 변화가 없고, add(4)와 update([4, 5, 6])로 원소는 1~6이 된다. discard(1)로 1이 빠지고, 없는 10을 discard해도 오류 없이 넘어간다. 남은 원소 2, 3, 4, 5, 6은 5개이고 합은 20이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c02-q5",
   "conceptId": "gp1-u03-c02",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오. (출력되는 쉼표까지 그대로 쓴다)",
   "code": "text = \"banana\"\ncnt = {}\nfor ch in text:\n    cnt[ch] = cnt.get(ch, 0) + 1\nprint(cnt[\"a\"], cnt[\"n\"], len(cnt), sep=\",\")",
   "answers": [
    [
     "3,2,3"
    ]
   ],
   "explanation": "get(ch, 0)은 키가 없을 때 0을 돌려주므로 처음 나온 문자는 1로 등록되고, 다시 나오면 기존 값에 1이 더해진다. banana에서 a는 3번, n은 2번, b는 1번 나오므로 cnt[\"a\"]는 3, cnt[\"n\"]은 2이고 키는 b, a, n 세 개이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c02-q6",
   "conceptId": "gp1-u03-c02",
   "type": "mc",
   "stem": "다음 Python 코드의 실행 결과는?",
   "code": "a = [[0] * 2] * 3\na[0][0] = 1\nprint(a)",
   "choices": [
    "[[1, 0], [0, 0], [0, 0]]",
    "[[1, 1], [0, 0], [0, 0]]",
    "TypeError 발생",
    "[[1, 0], [1, 0], [1, 0]]"
   ],
   "answer": 3,
   "explanation": "[[0] * 2] * 3은 안쪽 리스트 [0, 0] 하나를 세 번 참조하는 리스트를 만든다. 세 행이 모두 같은 객체이므로 a[0][0] = 1로 바꾸면 모든 행에서 바뀐 것으로 보인다. 행마다 독립된 리스트를 만들려면 [[0] * 2 for _ in range(3)]을 쓴다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u03-c02-q7",
   "conceptId": "gp1-u03-c02",
   "type": "mc",
   "stem": "다음 Python 코드의 실행 결과는?",
   "code": "a = [3, 1, 2]\nb = a.sort()\nc = sorted([3, 1, 2], reverse=True)\nprint(b, a, c)",
   "choices": [
    "[1, 2, 3] [1, 2, 3] [3, 2, 1]",
    "None [1, 2, 3] [3, 2, 1]",
    "None [3, 1, 2] [3, 2, 1]",
    "[1, 2, 3] [3, 1, 2] [1, 2, 3]"
   ],
   "answer": 1,
   "explanation": "a.sort()는 a 자체를 [1, 2, 3]으로 정렬하고 None을 반환하므로 b는 None이다. sorted()는 정렬된 새 리스트를 반환하며 reverse=True이므로 c는 [3, 2, 1]이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c03-q1",
   "conceptId": "gp1-u03-c03",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오. (출력되는 쉼표까지 그대로 쓴다)",
   "code": "def f(a, b=3, c=5):\n    return a + b * c\n\nprint(f(1), f(1, 2), f(1, c=2), f(c=1, b=0, a=9), sep=\",\")",
   "answers": [
    [
     "16,11,7,9"
    ]
   ],
   "explanation": "f(1)은 b=3, c=5를 써서 1 + 15 = 16, f(1, 2)는 b=2로 1 + 10 = 11, f(1, c=2)는 b=3, c=2로 1 + 6 = 7이다. 마지막은 키워드 인자로 a=9, b=0, c=1이 되어 9 + 0 = 9이다.",
   "difficulty": 1
  },
  {
   "id": "gp1-u03-c03-q2",
   "conceptId": "gp1-u03-c03",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오.",
   "code": "def stat(*nums):\n    return max(nums) - min(nums), len(nums)\n\nr, n = stat(4, 9, 1, 7)\nprint(r * n)",
   "answers": [
    [
     "32"
    ]
   ],
   "explanation": "*nums는 넘어온 인자를 튜플 (4, 9, 1, 7)로 받는다. 함수는 (9 - 1, 4)인 튜플 (8, 4)를 반환하고 r = 8, n = 4로 나눠 받으므로 r * n은 32이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c03-q3",
   "conceptId": "gp1-u03-c03",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 출력 형식(대괄호와 쉼표 포함) 그대로 쓰시오.",
   "code": "nums = [1, 2, 3, 4, 5, 6]\nr = list(map(lambda x: x * x, filter(lambda x: x % 2 == 0, nums)))\nprint(r)",
   "answers": [
    [
     "[4, 16, 36]",
     "4,16,36"
    ]
   ],
   "explanation": "filter가 먼저 짝수 2, 4, 6만 남기고, map이 각각을 제곱해 4, 16, 36을 만든다. list()로 감쌌으므로 [4, 16, 36]이 출력된다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c03-q4",
   "conceptId": "gp1-u03-c03",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오. (출력되는 쉼표까지 그대로 쓴다)",
   "code": "r = [i * j for i in range(1, 4) for j in range(i, 4)]\nprint(sum(r), len(r), sep=\",\")",
   "answers": [
    [
     "25,6"
    ]
   ],
   "explanation": "앞의 for가 바깥 반복이다. i=1일 때 j=1, 2, 3으로 1, 2, 3, i=2일 때 j=2, 3으로 4, 6, i=3일 때 j=3으로 9가 만들어진다. 요소는 6개이고 합은 1 + 2 + 3 + 4 + 6 + 9 = 25이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c03-q5",
   "conceptId": "gp1-u03-c03",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오.",
   "code": "def g(s):\n    if len(s) <= 1:\n        return s\n    return g(s[1:]) + s[0]\n\nprint(g(\"abcde\"))",
   "answers": [
    [
     "edcba"
    ]
   ],
   "explanation": "g는 첫 글자를 떼어 나머지를 먼저 처리한 결과 뒤에 붙인다. g(\"e\")가 \"e\"를 반환하면 돌아오면서 d, c, b, a가 차례로 뒤에 붙어 edcba가 된다. 결국 문자열을 뒤집는 재귀 함수이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c03-q6",
   "conceptId": "gp1-u03-c03",
   "type": "mc",
   "stem": "다음 Python 코드의 실행 결과는?",
   "code": "def push(x, box=[]):\n    box.append(x)\n    return len(box)\n\na = push(10)\nb = push(20)\nc = push(30, [])\nd = push(40)\nprint(a, b, c, d)",
   "choices": [
    "1 1 1 1",
    "1 2 3 4",
    "1 2 1 3",
    "1 2 1 1"
   ],
   "answer": 2,
   "explanation": "기본값 리스트는 함수를 정의할 때 한 번만 만들어져 box를 넘기지 않은 호출끼리 공유된다. 그래서 a는 1, b는 2이다. c는 새 빈 리스트를 직접 넘겼으므로 1이고, d는 다시 기본 리스트에 추가되어 [10, 20, 40]의 길이 3이 된다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u03-c04-q1",
   "conceptId": "gp1-u03-c04",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오. (출력되는 쉼표까지 그대로 쓴다)",
   "code": "class Ticket:\n    issued = 0\n    def __init__(self):\n        Ticket.issued += 1\n        self.no = Ticket.issued * 10\n\na = Ticket()\nb = Ticket()\nc = Ticket()\nprint(a.no, c.no, b.issued, sep=\",\")",
   "answers": [
    [
     "10,30,3"
    ]
   ],
   "explanation": "issued는 클래스 변수라 객체를 만들 때마다 1씩 늘어 최종 3이 된다. no는 인스턴스 변수로 만들어질 때의 issued × 10을 저장하므로 a는 10, c는 30이다. b.issued는 b에 같은 이름의 인스턴스 변수가 없으므로 클래스 변수 3을 읽는다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c04-q2",
   "conceptId": "gp1-u03-c04",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오. (출력되는 쉼표까지 그대로 쓴다)",
   "code": "class A:\n    x = 10\n\na = A()\nb = A()\na.x = 20\nA.x = 30\nc = A()\nprint(a.x, b.x, c.x, sep=\",\")",
   "answers": [
    [
     "20,30,30"
    ]
   ],
   "explanation": "a.x = 20은 클래스 변수를 바꾸지 않고 a에만 인스턴스 변수 x를 만든다. A.x = 30으로 클래스 변수가 30이 되므로, 자기 x가 없는 b와 c는 클래스 변수 30을 읽고 a는 자기 인스턴스 변수 20을 읽는다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u03-c04-q3",
   "conceptId": "gp1-u03-c04",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오.",
   "code": "class Shape:\n    def __init__(self, n):\n        self.n = n\n    def area(self):\n        return 0\n    def show(self):\n        return self.area() + self.n\n\nclass Square(Shape):\n    def area(self):\n        return self.n * self.n\n\nclass Cube(Square):\n    def __init__(self, n):\n        super().__init__(n + 1)\n    def area(self):\n        return super().area() * 6\n\ntotal = 0\nfor s in [Shape(2), Square(3), Cube(1)]:\n    total += s.show()\nprint(total)",
   "answers": [
    [
     "40"
    ]
   ],
   "explanation": "show() 안의 self.area()는 실제 객체의 area()로 실행된다. Shape(2)는 0 + 2 = 2, Square(3)은 9 + 3 = 12이다. Cube(1)은 부모 생성자에 2를 넘겨 n = 2가 되고, area()는 Square의 area() 결과 4에 6을 곱한 24라 show()는 24 + 2 = 26이다. 합은 2 + 12 + 26 = 40이다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u03-c04-q4",
   "conceptId": "gp1-u03-c04",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오. 출력은 한 줄이다.",
   "code": "def f(x):\n    try:\n        r = 10 // x\n    except ZeroDivisionError:\n        print(\"Z\", end=\"\")\n        return -1\n    else:\n        print(\"E\", end=\"\")\n        return r\n    finally:\n        print(\"F\", end=\"\")\n\nprint(f(5), end=\"\")\nprint(f(0))",
   "answers": [
    [
     "EF2ZF-1"
    ]
   ],
   "explanation": "f(5)는 예외가 없어 else에서 E를 출력하고 2를 반환하려 하지만, 빠져나가기 전에 finally의 F가 출력된 뒤 print가 2를 출력한다. f(0)은 ZeroDivisionError로 except에서 Z를 출력하고 -1을 반환하며, 이때도 F가 먼저 출력된다. 따라서 EF2ZF-1이다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u03-c04-q5",
   "conceptId": "gp1-u03-c04",
   "type": "short",
   "stem": "다음 Python 코드의 실행 결과를 쓰시오.",
   "code": "def test(key, idx):\n    data = {\"a\": [1, 2, 3]}\n    try:\n        return data[key][idx]\n    except KeyError:\n        return \"K\"\n    except IndexError:\n        return \"I\"\n\nfor k, i in [(\"a\", 1), (\"b\", 0), (\"a\", 5)]:\n    print(test(k, i), end=\"\")",
   "answers": [
    [
     "2KI"
    ]
   ],
   "explanation": "(\"a\", 1)은 data[\"a\"][1]로 2를 반환한다. (\"b\", 0)은 없는 키 b에 접근해 KeyError가 나서 K를, (\"a\", 5)는 길이 3인 리스트의 인덱스 5에 접근해 IndexError가 나서 I를 반환한다. end=\"\"이므로 한 줄에 2KI가 출력된다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u03-c04-q6",
   "conceptId": "gp1-u03-c04",
   "type": "mc",
   "stem": "다음 Python 코드의 실행 결과는?",
   "code": "nums = [1, 2, 3]\ntry:\n    x = nums[1] + int(\"3a\")\n    print(\"OK\", end=\"\")\nexcept IndexError:\n    print(\"I\", end=\"\")\nexcept ValueError:\n    print(\"V\", end=\"\")\nexcept Exception:\n    print(\"E\", end=\"\")\nelse:\n    print(\"L\", end=\"\")\nfinally:\n    print(\"F\", end=\"\")",
   "choices": [
    "VF",
    "VEF",
    "VLF",
    "OKLF"
   ],
   "answer": 0,
   "explanation": "nums[1]은 정상이지만 int(\"3a\")는 숫자로 바꿀 수 없어 ValueError가 발생하므로 OK는 출력되지 않는다. except는 처음 맞는 하나만 실행되어 V를 출력하고 Exception 쪽은 건너뛴다. 예외가 났으므로 else는 실행되지 않고 finally의 F가 출력되어 VF이다.",
   "difficulty": 2
  }
 ]
}
);
