window.BB_CONTENT.push(
{
 "file": "gp1-a",
 "concepts": [
  {
   "id": "gp1-u01-c01",
   "summary": "C 코드의 출력값을 구하려면 연산자 우선순위, 증감 연산의 전위·후위 차이, 단락 평가, 정수 나눗셈과 형 변환, printf 서식, 반복문과 switch의 흐름을 정확히 따라가야 한다. 실기 코드 문제 전체의 바탕이 되는 추적 규칙이다.",
   "body": "## 추적표로 따라가기\n실기 코드 문제는 대부분 \"출력 결과를 쓰시오\"이다. 변수마다 칸을 만든 추적표(trace table)를 그리고, 한 줄 실행할 때마다 바뀐 값을 적는다. 반복문은 회차마다 한 줄씩 쓰고, 반복이 끝난 뒤 반복 변수의 값도 적어 둔다. 예를 들어 `for (i = 0; i < 5; i++)`가 끝나면 i는 5이다.\n\n## 연산자 우선순위 (높은 것부터)\n| 순위 | 연산자 | 결합 방향 |\n|---|---|---|\n| 1 | `()` `[]` `.` `->` 후위 `a++` `a--` | 왼쪽부터 |\n| 2 | 단항: `!` `~` `++a` `--a` `-a` `*p` `&a` `(int)` `sizeof` | 오른쪽부터 |\n| 3 | `*` `/` `%` | 왼쪽부터 |\n| 4 | `+` `-` | 왼쪽부터 |\n| 5 | `<<` `>>` | 왼쪽부터 |\n| 6 | `<` `<=` `>` `>=` | 왼쪽부터 |\n| 7 | `==` `!=` | 왼쪽부터 |\n| 8 | 비트 `&` → `^` → `|` | 왼쪽부터 |\n| 9 | 논리 `&&` → `||` | 왼쪽부터 |\n| 10 | 조건 `? :` | 오른쪽부터 |\n| 11 | 대입 `=` `+=` `-=` `*=` 등 | 오른쪽부터 |\n| 12 | 콤마 `,` | 왼쪽부터 |\n\n> 암기: 단항 → 산술 → 시프트 → 관계 → 비트 → 논리 → 조건 → 대입. 그래서 `a & b == c`는 `a & (b == c)`이다.\n\n## 증감 연산자와 복합 대입\n- `a++`(후위)는 현재 값을 식에 쓴 뒤 1 증가하고, `++a`(전위)는 먼저 1 증가한 뒤 그 값을 쓴다.\n- `x *= y + 1`은 `x = x * (y + 1)`이다. 복합 대입은 오른쪽 식 전체를 먼저 계산한다.\n- `i = i++ + ++i`처럼 한 식에서 같은 변수를 두 번 이상 바꾸는 식은 C에서 결과가 정의되지 않으므로 값을 따지지 않는다.\n\n## 관계·논리 연산과 단락 평가\n- 관계·논리 연산의 결과는 참이면 1, 거짓이면 0인 정수이다. 0이 아닌 값은 모두 참으로 본다: `!5`는 0, `!0`은 1.\n- `A && B`는 A가 거짓이면 B를 계산하지 않고, `A || B`는 A가 참이면 B를 계산하지 않는다(단락 평가, short-circuit). 그래서 B 안의 증감 연산이 실행되지 않을 수 있다.\n- 조건 연산자 `조건 ? 값1 : 값2`는 조건이 참이면 값1, 거짓이면 값2이다.\n\n```c\nint x = 0, y = 10;\nint r = (x != 0) && (y++ > 5);   /* 왼쪽이 거짓 → y++ 실행 안 됨: r = 0, y = 10 */\nint t = (y > 5) || (x++ > 0);     /* 왼쪽이 참 → x++ 실행 안 됨: t = 1, x = 0 */\n```\n\n## 정수 나눗셈과 형 변환\n- 정수끼리의 `/`는 몫만 남긴다(0 쪽으로 버림): `7 / 2` = 3, `-7 / 2` = -3. `%`의 부호는 왼쪽 피연산자를 따른다: `-7 % 2` = -1.\n- 한쪽이라도 실수이면 실수 나눗셈이다: `7 / 2.0` = 3.5.\n- 캐스트 `(자료형)`은 단항 연산자라 곱셈·나눗셈보다 먼저 적용된다: `(double)7 / 2` = 3.5, `(double)(7 / 2)` = 3.0.\n- 실수를 정수로 바꾸면 소수 부분을 버린다: `(int)3.9` = 3, `(int)-3.9` = -3.\n- `double d = 7 / 2;`는 정수 나눗셈 결과 3을 넣으므로 d는 3.0이다.\n- char는 작은 정수(ASCII 코드)이다: `'A'` = 65, `'a'` = 97, `'0'` = 48. `'A' + 2`는 67이고 `%c`로 출력하면 C이다.\n\n## printf 서식 지정자\n| 서식 | 의미 | 예와 출력 |\n|---|---|---|\n| `%d` | 10진 정수 | `printf(\"%d\", 'A')` → 65 |\n| `%c` | 문자 1개 | `printf(\"%c\", 66)` → B |\n| `%f` | 실수, 기본 소수점 6자리 | `printf(\"%f\", 1.5)` → 1.500000 |\n| `%.2f` | 소수점 2자리까지 | `printf(\"%.2f\", 3.14159)` → 3.14 |\n| `%o` | 8진수 | 10 → 12 |\n| `%x`, `%X` | 16진수(소문자, 대문자) | 255 → ff, FF |\n| `%s` | 문자열 | `printf(\"%s\", \"Hi\")` → Hi |\n| `%%` | % 문자 | `printf(\"%d%%\", 50)` → 50% |\n\n폭과 채움 문자는 대괄호를 붙여 보면 쉽게 보인다.\n```c\nprintf(\"[%5d]\\n\", 42);         /* [   42]  폭 5칸, 오른쪽 정렬(기본) */\nprintf(\"[%-5d]\\n\", 42);        /* [42   ]  - 플래그: 왼쪽 정렬 */\nprintf(\"[%05d]\\n\", 42);        /* [00042]  0 플래그: 빈칸을 0으로 */\nprintf(\"[%2d]\\n\", 12345);      /* [12345]  폭보다 길면 자르지 않고 모두 출력 */\nprintf(\"[%6.2f]\\n\", 3.14159);  /* [  3.14] 전체 폭 6칸, 소수 2자리 */\n```\n\n## 반복문과 분기\n- `for (초기식; 조건식; 증감식)`: 초기식 1번 → 조건 검사 → 본문 → 증감식 → 조건 검사 순서로 돈다.\n- `while`은 조건을 먼저 검사하고, `do { } while (조건);`은 본문을 먼저 실행한 뒤 검사한다. 그래서 do-while은 조건이 처음부터 거짓이어도 1번은 실행된다.\n- `break`는 자신을 감싼 가장 가까운 반복문(또는 switch) 하나만 빠져나간다. 중첩 반복문의 안쪽 break는 바깥 반복을 끝내지 않는다.\n- `continue`는 본문의 나머지를 건너뛰고 다음 회차로 간다. for문에서는 증감식을 실행한 뒤 조건을 검사한다.\n\n## switch와 break 누락\nswitch는 식의 값과 같은 case로 이동한 뒤 break를 만날 때까지 아래쪽 문장을 계속 실행한다(fall-through). 일치하는 case가 없으면 default로 간다. 위의 case에서 break 없이 내려오면 그 아래에 있는 default의 문장도 실행된다.\n\n```c\nint n = 2, s = 0;\nswitch (n) {\n    case 1: s += 1;\n    case 2: s += 2;      /* 여기로 이동 */\n    case 3: s += 3;      /* break가 없어 계속 실행 */\n            break;       /* switch 종료 */\n    default: s += 100;\n}\n/* s = 5 */\n```\n\n> 출력 문제의 단골 함정: switch의 break 누락, 단락 평가로 실행되지 않는 증감, 정수 나눗셈의 버림, 반복이 끝난 뒤 반복 변수의 값.",
   "keyPoints": [
    "후위 a++는 현재 값을 쓴 뒤 증가하고, 전위 ++a는 증가한 뒤 그 값을 쓴다.",
    "&&는 왼쪽이 거짓이면, ||는 왼쪽이 참이면 오른쪽을 계산하지 않는다(단락 평가). 관계·논리 연산의 결과는 1 또는 0이다.",
    "정수끼리의 나눗셈은 소수 부분을 버리고, (double)a / b처럼 캐스트는 나눗셈보다 먼저 적용된다.",
    "%f는 기본 소수점 6자리, %.2f는 2자리, %5d는 폭 5칸 오른쪽 정렬, %-5d는 왼쪽 정렬, %05d는 빈칸을 0으로 채운다.",
    "switch는 일치한 case부터 break를 만날 때까지 아래 문장을 모두 실행한다.",
    "break는 자신을 감싼 가장 가까운 반복문 또는 switch 하나만 빠져나가고(반복문 안의 switch에서 쓴 break는 switch만 끝낸다), continue는 가장 가까운 반복문의 다음 회차로 넘어간다."
   ],
   "sources": [
    {
     "title": "cppreference - C Operator Precedence",
     "url": "https://en.cppreference.com/w/c/language/operator_precedence"
    },
    {
     "title": "cppreference - Arithmetic operators (C): 정수 나눗셈, 나머지, 시프트",
     "url": "https://en.cppreference.com/w/c/language/operator_arithmetic"
    },
    {
     "title": "cppreference - printf, fprintf, sprintf (서식 지정자와 플래그)",
     "url": "https://en.cppreference.com/w/c/io/fprintf"
    }
   ]
  },
  {
   "id": "gp1-u01-c02",
   "summary": "배열은 같은 자료형의 값을 연속된 공간에 저장하고 0부터 시작하는 인덱스로 접근한다. 부분 초기화, 2차원 배열의 행 우선 저장, 최댓값·석차·교환·뒤집기 같은 배열 순회 코드의 결과를 묻는 문제가 자주 나온다.",
   "body": "## 1차원 배열 선언과 초기화\n```c\nint a[5] = {3, 1, 4};      /* a[3], a[4]는 0 */\nint b[] = {2, 7, 1, 8};    /* 크기를 생략하면 초기값 개수(4)로 정해짐 */\nint c[5] = {0};            /* 전부 0 */\nint n = sizeof(b) / sizeof(b[0]);   /* 원소 수 = 4 */\n```\n- 인덱스는 0부터 n-1까지이다. 크기 5인 배열의 마지막 원소는 a[4]이다.\n- 초기값이 원소 수보다 적으면 나머지는 0이 된다. 초기화하지 않은 지역 배열의 값은 정해져 있지 않다(쓰레기 값).\n- C는 인덱스 범위를 검사하지 않는다. a[5]처럼 범위를 벗어난 접근은 정의되지 않은 동작이다.\n- 배열끼리 `=`로 통째로 대입할 수 없다. 원소를 하나씩 복사한다.\n\n## 자주 나오는 1차원 배열 패턴\n| 패턴 | 핵심 코드 | 주의점 |\n|---|---|---|\n| 합계·평균 | `sum += a[i];` | 정수로 나누면 평균의 소수 부분이 버려진다 |\n| 최댓값과 위치 | `if (a[i] > mx) { mx = a[i]; pos = i; }` | `>`는 같은 값 중 첫 위치, `>=`는 마지막 위치가 남는다 |\n| 교환(swap) | `t = a[i]; a[i] = a[j]; a[j] = t;` | 임시 변수 없이 `a[i] = a[j]; a[j] = a[i];`라고 쓰면 두 칸이 같은 값이 된다 |\n| 뒤집기 | `i < n / 2` 동안 a[i]와 a[n-1-i] 교환 | n번 모두 교환하면 두 번 바뀌어 원래대로 돌아온다 |\n| 석차 | `r[i] = 1;` 후 `a[j] > a[i]`일 때마다 `r[i]++` | 같은 점수는 같은 석차가 된다 |\n| 빈도 세기 | `cnt[a[i]]++;` | 값을 인덱스로 쓴다 |\n| 왼쪽 회전 | `t = a[0];` 후 `a[i] = a[i + 1];`, 끝에 `a[n-1] = t;` | 앞에서부터 덮어써야 한다 |\n\n## 2차원 배열 선언과 초기화\n```c\nint m[2][3] = {{1, 2, 3}, {4, 5, 6}};   /* 2행 3열, m[행][열] */\nint k[2][3] = {1, 2, 3, 4};             /* 행 순서로 채움: {1,2,3}, {4,0,0} */\nint z[2][3] = {{1}, {4, 5}};            /* {1,0,0}, {4,5,0} */\nint r[][3] = {1, 2, 3, 4, 5};           /* 열이 3이므로 행 수는 2로 정해짐 */\n```\n- 안쪽 중괄호가 없으면 초기값을 0행부터 차례로 열 수만큼씩 채우고, 안쪽 중괄호가 있으면 그 행만 채우고 나머지 칸은 0이 된다.\n- 행 수는 생략할 수 있지만 열 수는 생략할 수 없다. 행 수를 생략하면 초기값을 다 담을 만큼의 행이 만들어진다.\n- 메모리에는 행 우선(row-major)으로 m[0][0], m[0][1], m[0][2], m[1][0] … 순서로 저장된다. m[i][j]는 처음부터 (i × 열 수 + j)번째 칸이다.\n- 행 수는 `sizeof(m) / sizeof(m[0])`, 열 수는 `sizeof(m[0]) / sizeof(m[0][0])`이다.\n\n```fig int m[2][3]은 메모리에 행 우선으로 한 줄로 저장되어, m[i][j]는 (i × 열 수 + j)번 칸에 놓인다\n<svg viewBox=\"0 0 400 266\">\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"62\">표로 보면</text>\n  <text class=\"t-sm t-pencil\" x=\"174\" y=\"22\">0열</text>\n  <text class=\"t-sm t-pencil\" x=\"222\" y=\"22\">1열</text>\n  <text class=\"t-sm t-pencil\" x=\"270\" y=\"22\">2열</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"140\" y=\"48\">0행</text>\n  <rect class=\"f-soft\" x=\"150\" y=\"34\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"174\" y=\"48\">1</text>\n  <rect class=\"f-soft\" x=\"198\" y=\"34\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"222\" y=\"48\">2</text>\n  <rect class=\"f-soft\" x=\"246\" y=\"34\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"270\" y=\"48\">3</text>\n  <text class=\"t-r t-sm t-pencil\" x=\"140\" y=\"76\">1행</text>\n  <rect class=\"f-soft\" x=\"150\" y=\"62\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"174\" y=\"76\">4</text>\n  <rect class=\"f-mark\" x=\"198\" y=\"62\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"222\" y=\"76\">5</text>\n  <rect class=\"f-soft\" x=\"246\" y=\"62\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"270\" y=\"76\">6</text>\n  <line x1=\"222\" y1=\"96\" x2=\"222\" y2=\"124\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"232\" y=\"110\">행 우선으로 한 줄로 저장</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"149\">메모리</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"178\">원소</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"198\">칸 번호</text>\n  <rect class=\"f-soft\" x=\"56\" y=\"134\" width=\"56\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"84\" y=\"149\">1</text>\n  <text class=\"t-mono t-sm\" x=\"84\" y=\"178\">m[0][0]</text>\n  <text class=\"t-sm t-pencil\" x=\"84\" y=\"198\">0</text>\n  <rect class=\"f-soft\" x=\"112\" y=\"134\" width=\"56\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"140\" y=\"149\">2</text>\n  <text class=\"t-mono t-sm\" x=\"140\" y=\"178\">m[0][1]</text>\n  <text class=\"t-sm t-pencil\" x=\"140\" y=\"198\">1</text>\n  <rect class=\"f-soft\" x=\"168\" y=\"134\" width=\"56\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"196\" y=\"149\">3</text>\n  <text class=\"t-mono t-sm\" x=\"196\" y=\"178\">m[0][2]</text>\n  <text class=\"t-sm t-pencil\" x=\"196\" y=\"198\">2</text>\n  <rect class=\"f-soft\" x=\"224\" y=\"134\" width=\"56\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"252\" y=\"149\">4</text>\n  <text class=\"t-mono t-sm\" x=\"252\" y=\"178\">m[1][0]</text>\n  <text class=\"t-sm t-pencil\" x=\"252\" y=\"198\">3</text>\n  <rect class=\"f-mark\" x=\"280\" y=\"134\" width=\"56\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"308\" y=\"149\">5</text>\n  <text class=\"t-mono t-sm\" x=\"308\" y=\"178\">m[1][1]</text>\n  <text class=\"t-sm t-pencil\" x=\"308\" y=\"198\">4</text>\n  <rect class=\"f-soft\" x=\"336\" y=\"134\" width=\"56\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"364\" y=\"149\">6</text>\n  <text class=\"t-mono t-sm\" x=\"364\" y=\"178\">m[1][2]</text>\n  <text class=\"t-sm t-pencil\" x=\"364\" y=\"198\">5</text>\n  <path class=\"s-pencil\" d=\"M60 208 V214 H220 V208\"/>\n  <text class=\"t-sm t-pencil\" x=\"140\" y=\"228\">0행</text>\n  <path class=\"s-pencil\" d=\"M228 208 V214 H388 V208\"/>\n  <text class=\"t-sm t-pencil\" x=\"308\" y=\"228\">1행</text>\n  <text x=\"200\" y=\"252\">m[1][1] → 1 × 3 + 1 = 4번 칸</text>\n</svg>\n```\n\n## 2차원 배열 순회\n```c\nint m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\nfor (i = 0; i < 3; i++) {\n    for (j = 0; j < 3; j++) {\n        if (i == j) d1 += m[i][j];        /* 주대각선 1 + 5 + 9 = 15 */\n        if (i + j == 2) d2 += m[i][j];    /* 반대 대각선 3 + 5 + 7 = 15 */\n        row[i] += m[i][j];               /* 행 합: 6, 15, 24 */\n        col[j] += m[i][j];               /* 열 합: 12, 15, 18 */\n    }\n}\n```\n- 바깥 반복이 행(i), 안쪽 반복이 열(j)이면 값을 가로로 채운다. 바깥이 열이고 안쪽이 행이면 세로로 채운다.\n- 행 번호가 짝수일 때와 홀수일 때 열 방향을 바꾸면 지그재그(ㄹ자) 모양으로 채워진다.\n- 전치(transpose, 행과 열 바꾸기)는 `t[j][i] = m[i][j];`이다.\n\n> 2차원 배열 문제는 행과 열 칸이 있는 표를 직접 그려 값을 채우면 실수가 줄어든다.",
   "keyPoints": [
    "배열 인덱스는 0부터 n-1까지이고, 초기값이 부족하면 나머지 원소는 0이 된다.",
    "int a[] = {…}처럼 크기를 생략하면 초기값 개수로 크기가 정해지고, 원소 수는 sizeof(a) / sizeof(a[0])로 구한다.",
    "2차원 배열은 행 우선으로 저장되며 m[i][j]는 처음부터 (i × 열 수 + j)번째 칸이다.",
    "2차원 배열 선언에서 행 수는 생략할 수 있지만 열 수는 생략할 수 없다.",
    "최댓값을 찾을 때 >는 같은 값 중 첫 위치, >=는 마지막 위치를 남긴다.",
    "배열 뒤집기는 a[i]와 a[n-1-i]를 n / 2번만 교환한다."
   ],
   "sources": [
    {
     "title": "cppreference - Array declaration (C)",
     "url": "https://en.cppreference.com/w/c/language/array"
    },
    {
     "title": "cppreference - Array initialization (C)",
     "url": "https://en.cppreference.com/w/c/language/array_initialization"
    }
   ]
  },
  {
   "id": "gp1-u01-c03",
   "summary": "포인터는 주소를 저장하는 변수이며 &로 주소를 구하고 *로 그 주소의 값을 다룬다. 포인터 산술, *p++와 (*p)++의 차이, 2차원 배열과 포인터, 이중 포인터, 포인터 배열, 주소를 넘기는 함수의 결과를 추적하는 문제가 실기에 자주 나온다.",
   "body": "## 포인터 기본\n```c\nint x = 10;\nint *p = &x;     /* 선언의 *는 '포인터형'이라는 표시: p에 x의 주소 저장 */\n*p = 20;         /* 실행문의 *는 간접 참조: p가 가리키는 x가 20이 됨 */\nprintf(\"%d %d\\n\", x, *p);   /* 20 20 */\n```\n- `&변수`는 변수의 주소, `*포인터`는 그 주소에 있는 값이다. `*p`로 값을 읽을 수도, 바꿀 수도 있다.\n- 포인터에 정수 n을 더하면 '가리키는 자료형의 크기 × n'만큼 주소가 이동한다. int 포인터 p의 p + 1은 바로 다음 int 원소를 가리킨다.\n- 같은 배열 안을 가리키는 두 포인터의 뺄셈 결과는 바이트 수가 아니라 원소 개수 차이이다: `&a[5] - &a[1]`은 4.\n- 주소값 자체는 실행할 때마다 달라질 수 있으므로, 추적할 때는 '몇 번째 원소를 가리키는가'로 생각한다.\n\n## 배열 이름과 포인터\n| 표현 | 같은 의미 |\n|---|---|\n| `a` | `&a[0]` (첫 원소의 주소) |\n| `a + i` | `&a[i]` |\n| `*(a + i)` | `a[i]` |\n| `p[i]` (p = a일 때) | `*(p + i)`, `a[i]` |\n| `*a + 1` | `a[0] + 1` (`*`가 `+`보다 먼저) |\n\n- 포인터 변수는 `p++`처럼 다른 곳을 가리키도록 바꿀 수 있지만, 배열 이름은 바꿀 수 없는 주소라 `a++`는 컴파일 오류이다.\n\n## 증감 연산과 함께 쓰는 포인터\n후위 `++`는 `*`보다 우선순위가 높고, 전위 `++`와 `*`는 같은 단항 연산자라 오른쪽부터 결합한다. 아래 표는 각각 p가 a[0](값 10)을 가리키고 a[1]이 20인 상태에서 시작한다.\n\n| 식 | 해석 | 식의 값과 변화 |\n|---|---|---|\n| `*p++` | `*(p++)` | 값 10, 그 뒤 p는 a[1]로 이동 |\n| `(*p)++` | 가리키는 값을 후위 증가 | 값 10, 그 뒤 a[0]은 11 |\n| `*++p` | `*(++p)` | p를 먼저 a[1]로 옮김, 값 20 |\n| `++*p` | `++(*p)` | a[0]을 먼저 11로 만듦, 값 11 |\n\n## 2차원 배열과 포인터\n```c\nint m[2][3] = {{1, 2, 3}, {4, 5, 6}};\nint *p = &m[0][0];   /* 원소 하나를 가리킴: 행 우선으로 한 칸씩 이동 */\nint (*q)[3] = m;     /* 배열 포인터: 열 3개짜리 '행'을 가리킴, q + 1은 다음 행 */\n\n/* *(p + 4)        = m[1][1] = 5   (0행 3칸 + 1칸) */\n/* *(*(q + 1) + 2) = m[1][2] = 6   (q[1][2]와 같음) */\n/* *m[1]           = m[1][0] = 4 */\n/* *m[0] + 1       = 1 + 1 = 2 */\n```\n\n```fig int m[2][3]에서 p + 1은 다음 원소로, q + 1은 다음 행으로 옮겨 가므로 *(p + 4)는 m[1][1]의 5이다\n<svg viewBox=\"0 0 400 214\">\n  <text class=\"t-l t-mono t-sm\" x=\"8\" y=\"14\">int *p = &amp;m[0][0];</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"160\" y=\"14\">→ 원소(int) 하나씩 이동</text>\n  <text class=\"t-mono t-sm\" x=\"84\" y=\"38\">p</text>\n  <line x1=\"84\" y1=\"46\" x2=\"84\" y2=\"70\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-mono t-sm\" x=\"140\" y=\"38\">p + 1</text>\n  <line x1=\"140\" y1=\"46\" x2=\"140\" y2=\"70\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"308\" y=\"38\">p + 4</text>\n  <line x1=\"308\" y1=\"46\" x2=\"308\" y2=\"70\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-soft\" x=\"56\" y=\"72\" width=\"56\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"84\" y=\"87\">1</text>\n  <text class=\"t-mono t-sm\" x=\"84\" y=\"118\">m[0][0]</text>\n  <rect class=\"f-soft\" x=\"112\" y=\"72\" width=\"56\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"140\" y=\"87\">2</text>\n  <text class=\"t-mono t-sm\" x=\"140\" y=\"118\">m[0][1]</text>\n  <rect class=\"f-soft\" x=\"168\" y=\"72\" width=\"56\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"196\" y=\"87\">3</text>\n  <text class=\"t-mono t-sm\" x=\"196\" y=\"118\">m[0][2]</text>\n  <rect class=\"f-soft\" x=\"224\" y=\"72\" width=\"56\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"252\" y=\"87\">4</text>\n  <text class=\"t-mono t-sm\" x=\"252\" y=\"118\">m[1][0]</text>\n  <rect class=\"f-mark\" x=\"280\" y=\"72\" width=\"56\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"308\" y=\"87\">5</text>\n  <text class=\"t-mono t-sm\" x=\"308\" y=\"118\">m[1][1]</text>\n  <rect class=\"f-soft\" x=\"336\" y=\"72\" width=\"56\" height=\"30\"/>\n  <text class=\"t-mono\" x=\"364\" y=\"87\">6</text>\n  <text class=\"t-mono t-sm\" x=\"364\" y=\"118\">m[1][2]</text>\n  <path d=\"M60 132 V138 H220 V132\"/>\n  <path d=\"M228 132 V138 H388 V132\"/>\n  <line x1=\"140\" y1=\"164\" x2=\"140\" y2=\"140\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-mono t-sm\" x=\"140\" y=\"176\">q</text>\n  <line x1=\"308\" y1=\"164\" x2=\"308\" y2=\"140\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-mono t-sm\" x=\"308\" y=\"176\">q + 1</text>\n  <text class=\"t-l t-mono t-sm\" x=\"8\" y=\"202\">int (*q)[3] = m;</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"160\" y=\"202\">→ 행(int 3개) 하나씩 이동</text>\n</svg>\n```\n\n- m[i]는 i행의 시작 주소이고 `m[i][j]` = `*(m[i] + j)` = `*(*(m + i) + j)`이다.\n- `int (*q)[3]`(배열 포인터, 행 하나를 가리킴)과 `int *q[3]`(포인터 배열, 포인터 3개)은 다르다.\n\n## 포인터 배열과 이중 포인터\n```c\nint a = 1, b = 2;\nint *arr[2] = {&a, &b};   /* 포인터 배열: 원소 하나하나가 주소 */\n*arr[1] = 9;              /* arr[1]이 가리키는 b가 9가 됨 */\n\nint *p = &a;\nint **pp = &p;            /* 이중 포인터: 포인터 p의 주소를 저장 */\n/* *pp는 p(= &a),  **pp는 a */\n*pp = &b;                 /* p 자체가 바뀌어 이제 b를 가리킴 */\n```\n- 이중 포인터에 `*`를 한 번 붙이면 포인터(주소), 두 번 붙이면 최종 값이다.\n\n## 함수에 주소 전달 (Call by Reference)\nC는 인수를 값으로 복사해 넘긴다. 주소를 넘기면 함수 안에서 `*매개변수`로 호출한 쪽의 변수를 바꿀 수 있다. 배열을 넘기면 첫 원소의 주소가 전달되므로 함수 안에서 `p[i]`를 바꾸면 원래 배열이 바뀐다.\n\n```c\nvoid swap(int *x, int *y) { int t = *x; *x = *y; *y = t; }\nvoid inc(int n) { n++; }    /* 복사본만 증가: 호출한 쪽 변수는 그대로 */\n/* swap(&a, &b);는 a와 b를 실제로 바꾼다 */\n```\n\n> 추적 요령: 포인터마다 '지금 어느 변수(몇 번째 원소)를 가리키는지'를 화살표로 그려 두고, 포인터 대입이 일어나면 화살표를, 간접 참조 대입이 일어나면 값을 고친다.",
   "keyPoints": [
    "&는 주소를 구하고 *는 그 주소의 값을 읽거나 바꾼다. 배열 이름 a는 &a[0]이고 a[i]는 *(a + i)이다.",
    "포인터 + 1은 다음 원소를 가리키며, 같은 배열 안의 두 포인터의 차이는 원소 개수이다.",
    "*p++는 값을 쓴 뒤 포인터를 옮기고, (*p)++는 가리키는 값을 1 증가시키며, *++p는 포인터를 먼저 옮긴 뒤 값을 읽는다.",
    "2차원 배열에서 m[i][j] = *(m[i] + j) = *(*(m + i) + j)이고, int (*q)[3]은 행 단위로 이동하는 배열 포인터이다.",
    "이중 포인터 pp에서 *pp는 포인터 자체, *(*pp)는 최종 값이다.",
    "주소를 인수로 넘기면 함수 안에서 *매개변수로 호출한 쪽 변수를 바꿀 수 있다."
   ],
   "sources": [
    {
     "title": "cppreference - Pointer declaration (C)",
     "url": "https://en.cppreference.com/w/c/language/pointer"
    },
    {
     "title": "cppreference - Member access operators (subscript, address-of, dereference)",
     "url": "https://en.cppreference.com/w/c/language/operator_member_access"
    },
    {
     "title": "cppreference - C Operator Precedence",
     "url": "https://en.cppreference.com/w/c/language/operator_precedence"
    }
   ]
  },
  {
   "id": "gp1-u01-c04",
   "summary": "C에는 문자열 자료형이 없고, 널 문자 '\\0'으로 끝나는 char 배열이나 문자열 포인터로 문자열을 다룬다. strlen·strcpy·strcat·strcmp의 동작, 대소문자 변환·숫자 문자 변환·뒤집기 같은 문자 단위 조작, %s와 %c 출력의 차이를 이용한 출력 문제가 자주 나온다.",
   "body": "## 문자열의 구조\n```c\nchar s[] = \"CODE\";      /* 'C','O','D','E','\\0' → 5바이트, 내용 변경 가능 */\nchar t[10] = \"AB\";      /* 'A','B','\\0', 남은 칸도 모두 0 */\nchar *p = \"CODE\";       /* 문자열 상수를 가리키는 포인터: 읽기만 한다 */\n```\n- 문자열은 널 문자 `'\\0'`(값 0)으로 끝난다. 문자열 함수와 `%s`는 '\\0'을 만날 때까지 처리한다.\n- `sizeof(s)`는 배열 전체 크기(널 문자 포함)인 5, `strlen(s)`는 널 문자 앞까지의 글자 수인 4이다. `char t[10] = \"AB\";`이면 sizeof는 10, strlen은 2이다.\n- `char *p = \"CODE\";`에서 p가 가리키는 문자열 상수를 `p[0] = 'X';`처럼 바꾸는 것은 정의되지 않은 동작이다. 내용을 바꾸려면 char 배열에 저장한다.\n- 배열 이름 s는 다른 곳을 가리키게 바꿀 수 없지만, 포인터 p는 `p++`로 다음 글자를 가리키게 할 수 있다.\n- `'A'`는 문자 하나(정수 65)이고, `\"A\"`는 'A'와 '\\0'으로 된 2바이트 문자열이다.\n\n```fig 문자 배열과 문자열 포인터가 메모리에 놓인 모습 (노란 칸이 문자열의 끝을 알리는 널 문자)\n<svg viewBox=\"0 0 400 362\">\n  <text class=\"t-l t-mono t-sm t-b\" x=\"8\" y=\"14\">char s[] = \"CODE\";</text>\n  <text class=\"t-mono t-sm t-pencil\" x=\"62\" y=\"33\">[0]</text>\n  <text class=\"t-mono t-sm t-pencil\" x=\"98\" y=\"33\">[1]</text>\n  <text class=\"t-mono t-sm t-pencil\" x=\"134\" y=\"33\">[2]</text>\n  <text class=\"t-mono t-sm t-pencil\" x=\"170\" y=\"33\">[3]</text>\n  <text class=\"t-mono t-sm t-pencil\" x=\"206\" y=\"33\">[4]</text>\n  <text class=\"t-mono t-l\" x=\"16\" y=\"56\">s</text>\n  <rect class=\"f-soft\" x=\"44\" y=\"42\" width=\"36\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"62\" y=\"56\">'C'</text>\n  <rect class=\"f-soft\" x=\"80\" y=\"42\" width=\"36\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"98\" y=\"56\">'O'</text>\n  <rect class=\"f-soft\" x=\"116\" y=\"42\" width=\"36\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"134\" y=\"56\">'D'</text>\n  <rect class=\"f-soft\" x=\"152\" y=\"42\" width=\"36\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"170\" y=\"56\">'E'</text>\n  <rect class=\"f-mark\" x=\"188\" y=\"42\" width=\"36\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"206\" y=\"56\">'\\0'</text>\n  <path d=\"M44 76 v6 h144 v-6\"/>\n  <text class=\"t-sm t-mono\" x=\"116\" y=\"93\">strlen(s) = 4</text>\n  <path d=\"M44 106 v6 h180 v-6\"/>\n  <text class=\"t-sm t-mono\" x=\"134\" y=\"123\">sizeof(s) = 5</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"236\" y=\"56\">내용 변경 가능</text>\n  <line class=\"s-rule\" x1=\"8\" y1=\"138\" x2=\"392\" y2=\"138\"/>\n  <text class=\"t-l t-mono t-sm t-b\" x=\"8\" y=\"156\">char t[10] = \"AB\";</text>\n  <text class=\"t-mono t-l\" x=\"16\" y=\"186\">t</text>\n  <rect class=\"f-soft\" x=\"44\" y=\"172\" width=\"34\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"61\" y=\"186\">'A'</text>\n  <rect class=\"f-soft\" x=\"78\" y=\"172\" width=\"34\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"95\" y=\"186\">'B'</text>\n  <rect class=\"f-mark\" x=\"112\" y=\"172\" width=\"34\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"129\" y=\"186\">'\\0'</text>\n  <rect class=\"f-soft\" x=\"146\" y=\"172\" width=\"34\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"163\" y=\"186\">0</text>\n  <rect class=\"f-soft\" x=\"180\" y=\"172\" width=\"34\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"197\" y=\"186\">0</text>\n  <rect class=\"f-soft\" x=\"214\" y=\"172\" width=\"34\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"231\" y=\"186\">0</text>\n  <rect class=\"f-soft\" x=\"248\" y=\"172\" width=\"34\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"265\" y=\"186\">0</text>\n  <rect class=\"f-soft\" x=\"282\" y=\"172\" width=\"34\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"299\" y=\"186\">0</text>\n  <rect class=\"f-soft\" x=\"316\" y=\"172\" width=\"34\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"333\" y=\"186\">0</text>\n  <rect class=\"f-soft\" x=\"350\" y=\"172\" width=\"34\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"367\" y=\"186\">0</text>\n  <path d=\"M44 206 v6 h68 v-6\"/>\n  <text class=\"t-sm t-mono\" x=\"78\" y=\"223\">strlen(t) = 2</text>\n  <path d=\"M44 236 v6 h340 v-6\"/>\n  <text class=\"t-sm t-mono\" x=\"214\" y=\"253\">sizeof(t) = 10</text>\n  <line class=\"s-rule\" x1=\"8\" y1=\"268\" x2=\"392\" y2=\"268\"/>\n  <text class=\"t-l t-mono t-sm t-b\" x=\"8\" y=\"286\">char *p = \"CODE\";</text>\n  <text class=\"t-mono t-l\" x=\"16\" y=\"323\">p</text>\n  <rect x=\"44\" y=\"309\" width=\"44\" height=\"28\"/>\n  <circle class=\"f-ink\" cx=\"66\" cy=\"323\" r=\"3\"/>\n  <line x1=\"66\" y1=\"323\" x2=\"149\" y2=\"323\" marker-end=\"url(#bb-ar)\"/>\n  <rect x=\"150\" y=\"309\" width=\"36\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"168\" y=\"323\">'C'</text>\n  <rect x=\"186\" y=\"309\" width=\"36\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"204\" y=\"323\">'O'</text>\n  <rect x=\"222\" y=\"309\" width=\"36\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"240\" y=\"323\">'D'</text>\n  <rect x=\"258\" y=\"309\" width=\"36\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"276\" y=\"323\">'E'</text>\n  <rect class=\"f-mark\" x=\"294\" y=\"309\" width=\"36\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"312\" y=\"323\">'\\0'</text>\n  <text class=\"t-sm t-pencil\" x=\"240\" y=\"350\">문자열 상수: 읽기만 한다</text>\n  <text class=\"t-sm t-pencil\" x=\"66\" y=\"350\">주소 저장</text>\n</svg>\n```\n\n## %s와 %c\n| 코드 (p = \"CODE\") | 출력 | 이유 |\n|---|---|---|\n| `printf(\"%s\", p)` | CODE | 주소부터 '\\0' 앞까지 |\n| `printf(\"%s\", p + 2)` | DE | 세 번째 글자부터 끝까지 |\n| `printf(\"%c\", *(p + 2))` | D | 글자 하나 |\n| `printf(\"%c\", p[1] + 1)` | P | 'O'(79) + 1 = 80 = 'P' |\n| `printf(\"%d\", p[0])` | 67 | 'C'의 ASCII 코드 |\n\n- %s에는 주소(포인터)를, %c에는 문자 값을 넘긴다.\n\n## string.h 주요 함수\n| 함수 | 동작 | 예 |\n|---|---|---|\n| `strlen(s)` | 널 문자 앞까지의 길이 | `strlen(\"data\")` → 4 |\n| `strcpy(d, s)` | s를 '\\0'까지 d에 복사(d의 이전 내용은 덮어씀) | `strcpy(d, \"SQL\")` → d는 \"SQL\" |\n| `strcat(d, s)` | d의 '\\0' 자리부터 s를 이어 붙임 | \"data\"에 \"base\" → \"database\" |\n| `strcmp(a, b)` | 사전 순 비교: 같으면 0, a가 앞이면 음수, 뒤이면 양수 | `strcmp(\"abc\", \"abd\")` < 0 |\n\n- strcpy·strcat의 d에는 결과를 담을 공간이 충분해야 한다. 넘치면 정의되지 않은 동작이다.\n- strcmp는 앞에서부터 한 글자씩 코드값을 비교해 처음 다른 글자로 결정한다. 앞부분이 같고 한쪽이 먼저 끝나면 짧은 쪽이 앞이다: \"pea\"는 \"peach\"보다 앞이다. 대문자(65~90)는 소문자(97~122)보다 코드가 작아 앞에 온다.\n- strcmp의 반환값은 부호(0, 음수, 양수)만 정해져 있고 정확한 크기는 구현마다 다를 수 있다. 그래서 `== 0`, `< 0`, `> 0`처럼 부호로 판단한다.\n- strcpy는 '\\0'까지 복사하므로 `char b[] = \"base\"; strcpy(b, \"SQL\");` 후 strlen(b)는 3이지만 sizeof(b)는 배열 크기 그대로 5이다.\n\n## 문자 단위 조작\n```c\nfor (i = 0; s[i] != '\\0'; i++) {                      /* 또는 for (p = s; *p; p++) */\n    if (s[i] >= 'a' && s[i] <= 'z') s[i] -= 32;       /* 소문자 → 대문자 */\n    else if (s[i] >= '0' && s[i] <= '9')\n        n = n * 10 + (s[i] - '0');                    /* 숫자 문자 → 정수 */\n}\n```\n- 대소문자의 코드 차이는 32이다: `'a' - 'A'` = 32. ctype.h의 `toupper(c)`, `tolower(c)`, `isdigit(c)`, `isalpha(c)`도 같은 일을 한다.\n- 숫자 문자에서 `'0'`을 빼면 정수가 된다: `'7' - '0'` = 7.\n- 소문자→대문자 변환과 대문자→소문자 변환을 else 없이 if 두 개로 연달아 쓰면, 한 글자가 두 번 바뀌어 원래대로 돌아올 수 있다.\n\n## 길이 구하기와 뒤집기\n```c\nint len = 0;\nwhile (s[len] != '\\0') len++;            /* strlen을 직접 구현 */\nfor (i = 0; i < len / 2; i++) {          /* 양 끝을 바꾸며 가운데로 */\n    char t = s[i];\n    s[i] = s[len - 1 - i];\n    s[len - 1 - i] = t;\n}\n```\n- 마지막 글자의 인덱스는 len - 1이다. 인덱스 len 자리에는 '\\0'이 있다.\n\n> 문자열 문제는 글자마다 인덱스와 ASCII 값을 적은 표를 만들고, 맨 끝에 '\\0' 칸을 꼭 그린다.",
   "keyPoints": [
    "문자열은 널 문자 '\\0'으로 끝나며, sizeof는 '\\0'을 포함한 배열 크기, strlen은 '\\0' 앞까지의 글자 수이다.",
    "%s는 주어진 주소부터 '\\0' 앞까지 출력하고 %c는 글자 하나를 출력한다. p + 2를 %s로 출력하면 세 번째 글자부터 끝까지 나온다.",
    "strcpy(d, s)는 s를 d에 덮어쓰고, strcat(d, s)는 d의 끝에 s를 이어 붙인다.",
    "strcmp(a, b)는 같으면 0, a가 사전 순으로 앞이면 음수, 뒤이면 양수이며, 앞부분이 같으면 짧은 문자열이 앞이다.",
    "소문자와 대문자의 ASCII 코드 차이는 32이고, 숫자 문자에서 '0'을 빼면 정수가 된다.",
    "char *p = \"...\"처럼 문자열 상수를 가리키는 포인터로는 내용을 바꾸면 안 되고, 바꾸려면 char 배열을 쓴다."
   ],
   "sources": [
    {
     "title": "cppreference - strlen",
     "url": "https://en.cppreference.com/w/c/string/byte/strlen"
    },
    {
     "title": "cppreference - strcmp (반환값은 부호만 정의됨)",
     "url": "https://en.cppreference.com/w/c/string/byte/strcmp"
    },
    {
     "title": "cppreference - Array initialization (C): 문자열 리터럴로 char 배열 초기화",
     "url": "https://en.cppreference.com/w/c/language/array_initialization"
    }
   ]
  },
  {
   "id": "gp1-u01-c05",
   "summary": "구조체(struct)는 서로 다른 자료형의 변수를 하나로 묶은 사용자 정의 자료형이다. 멤버 접근 연산자 .과 ->, 구조체 배열과 구조체 포인터, 자기 참조 구조체로 만든 연결 리스트의 순회·삽입·삭제·뒤집기 코드를 추적하는 문제가 출제된다.",
   "body": "## 구조체 정의와 사용\n```c\nstruct Student {               /* 구조체 형식 정의: 끝에 세미콜론 */\n    char name[10];\n    int score;\n};\nstruct Student s1 = {\"Kim\", 90};   /* 멤버 순서대로 초기화 */\nstruct Student s2;\ns2 = s1;                       /* 같은 형식끼리는 = 로 통째 복사 */\ns2.score = 70;                 /* s1.score는 90 그대로 */\ntypedef struct Student Stu;    /* 별칭: Stu s3; 처럼 선언 가능 */\n```\n- 구조체 변수는 `.`(점)으로 멤버에 접근한다: `s1.score`, `s1.name[0]`.\n- 구조체 대입은 멤버를 모두 복사한다(배열 멤버도 복사된다). 복사본을 바꿔도 원본은 그대로이다.\n\n## 구조체 포인터와 ->\n```c\nstruct Student *p = &s1;\np->score = 95;        /* (*p).score = 95 와 같음 */\n```\n- `p->멤버`는 `(*p).멤버`와 같다. `*p.score`는 `.`이 `*`보다 우선순위가 높아 `*(p.score)`로 해석되므로 틀린 표현이다.\n- 구조체 배열 `struct Student cls[3];`에서 `p = cls;`이면 `p + 1`은 다음 구조체 원소 cls[1]이다. `(p + 1)->score` = `p[1].score` = `cls[1].score`.\n- `p++`를 하면 p는 다음 원소로 옮겨 가고, 그 뒤 `p->score`는 cls[1]의 점수이다.\n\n## 구조체와 함수\n| 전달 방식 | 선언 | 함수 안에서 멤버를 바꾸면 |\n|---|---|---|\n| 값 전달 | `void f(struct Student s)` | 복사본만 바뀌고 원본은 그대로 |\n| 주소 전달 | `void g(struct Student *s)` | `s->score = 0;`이 원본을 바꿈 |\n\n## 자기 참조 구조체와 연결 리스트\n자기와 같은 형식의 구조체를 가리키는 포인터 멤버를 가진 구조체를 자기 참조 구조체라 한다. 노드(node)마다 데이터와 다음 노드의 주소(next)를 저장해 줄줄이 이은 것이 연결 리스트(linked list)이고, 마지막 노드의 next는 NULL이다.\n\n```c\nstruct Node {\n    int data;\n    struct Node *next;          /* 다음 노드의 주소 */\n};\nstruct Node n1 = {1, NULL}, n2 = {2, NULL}, n3 = {3, NULL};\nstruct Node *head = &n1, *p;\nn1.next = &n2;\nn2.next = &n3;                  /* head → 1 → 2 → 3 → NULL */\n\nfor (p = head; p != NULL; p = p->next)   /* 순회 */\n    printf(\"%d \", p->data);              /* 1 2 3 */\n/* head->next->next->data 는 3 */\n```\n\n## 연결 리스트의 기본 연산\n| 연산 | 코드 (x는 새 노드) | 결과 (처음: head → 1 → 2 → 3) |\n|---|---|---|\n| 맨 앞 삽입 | `x.next = head; head = &x;` | head → x → 1 → 2 → 3 |\n| p 뒤에 삽입 | `x.next = p->next; p->next = &x;` | 두 문장의 순서를 바꾸면 뒤쪽 노드를 잃는다 |\n| p 다음 노드 삭제 | `p->next = p->next->next;` | p가 1이면 head → 1 → 3 |\n| 마지막 노드 찾기 | `while (p->next != NULL) p = p->next;` | p는 3을 가리킴 |\n\n```fig 노드는 data와 다음 노드의 주소(next)를 갖고, p 다음 노드를 삭제하면 p의 next가 그 노드를 건너뛰어 다음 노드를 가리킨다\n<svg viewBox=\"0 0 400 234\">\n  <text class=\"t-l t-sm t-b\" x=\"8\" y=\"14\">처음 상태</text>\n  <text class=\"t-mono t-sm\" x=\"30\" y=\"28\">head</text>\n  <rect x=\"14\" y=\"40\" width=\"32\" height=\"28\"/>\n  <circle class=\"f-ink\" cx=\"30\" cy=\"54\" r=\"3\"/>\n  <line x1=\"30\" y1=\"54\" x2=\"80\" y2=\"54\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-mono t-sm t-pencil\" x=\"116\" y=\"28\">n1</text>\n  <rect class=\"f-soft\" x=\"80\" y=\"40\" width=\"32\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"96\" y=\"54\">1</text>\n  <rect x=\"112\" y=\"40\" width=\"40\" height=\"28\"/>\n  <circle class=\"f-ink\" cx=\"132\" cy=\"54\" r=\"3\"/>\n  <line x1=\"132\" y1=\"54\" x2=\"190\" y2=\"54\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-mono t-sm t-pencil\" x=\"226\" y=\"28\">n2</text>\n  <rect class=\"f-soft\" x=\"190\" y=\"40\" width=\"32\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"206\" y=\"54\">2</text>\n  <rect x=\"222\" y=\"40\" width=\"40\" height=\"28\"/>\n  <circle class=\"f-ink\" cx=\"242\" cy=\"54\" r=\"3\"/>\n  <line x1=\"242\" y1=\"54\" x2=\"300\" y2=\"54\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-mono t-sm t-pencil\" x=\"336\" y=\"28\">n3</text>\n  <rect class=\"f-soft\" x=\"300\" y=\"40\" width=\"32\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"316\" y=\"54\">3</text>\n  <rect x=\"332\" y=\"40\" width=\"40\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"352\" y=\"54\">NULL</text>\n  <text class=\"t-sm t-pencil t-mono\" x=\"96\" y=\"82\">data</text>\n  <text class=\"t-sm t-pencil t-mono\" x=\"132\" y=\"82\">next</text>\n  <text class=\"t-l t-sm t-b\" x=\"8\" y=\"118\">p가 1일 때</text>\n  <text class=\"t-l t-mono t-sm\" x=\"84\" y=\"118\">p->next = p->next->next;</text>\n  <text class=\"t-mono t-sm\" x=\"30\" y=\"150\">head</text>\n  <rect x=\"14\" y=\"162\" width=\"32\" height=\"28\"/>\n  <circle class=\"f-ink\" cx=\"30\" cy=\"176\" r=\"3\"/>\n  <line x1=\"30\" y1=\"176\" x2=\"80\" y2=\"176\" marker-end=\"url(#bb-ar)\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"116\" y=\"132\">p</text>\n  <line x1=\"116\" y1=\"140\" x2=\"116\" y2=\"160\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-soft\" x=\"80\" y=\"162\" width=\"32\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"96\" y=\"176\">1</text>\n  <rect x=\"112\" y=\"162\" width=\"40\" height=\"28\"/>\n  <circle class=\"f-ink\" cx=\"132\" cy=\"176\" r=\"3\"/>\n  <rect class=\"s-pencil dash\" x=\"190\" y=\"162\" width=\"32\" height=\"28\"/>\n  <text class=\"t-mono t-pencil\" x=\"206\" y=\"176\">2</text>\n  <rect class=\"s-pencil dash\" x=\"222\" y=\"162\" width=\"40\" height=\"28\"/>\n  <circle class=\"f-pencil\" cx=\"242\" cy=\"176\" r=\"3\"/>\n  <line class=\"s-pencil dash\" x1=\"242\" y1=\"176\" x2=\"300\" y2=\"176\" marker-end=\"url(#bb-ar-p)\"/>\n  <text class=\"t-sm t-pencil\" x=\"226\" y=\"148\">n2 (건너뜀)</text>\n  <rect class=\"f-soft\" x=\"300\" y=\"162\" width=\"32\" height=\"28\"/>\n  <text class=\"t-mono\" x=\"316\" y=\"176\">3</text>\n  <rect x=\"332\" y=\"162\" width=\"40\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"352\" y=\"176\">NULL</text>\n  <path class=\"s-blue w2\" d=\"M132 176 V208 H316 V192\" marker-end=\"url(#bb-ar-b)\"/>\n  <text class=\"t-sm t-blue\" x=\"224\" y=\"220\">head → 1 → 3</text>\n</svg>\n```\n\n노드를 동적으로 만들 때는 stdlib.h의 malloc을 쓴다.\n```c\nstruct Node *n = (struct Node *)malloc(sizeof(struct Node));\nn->data = 10;\nn->next = head;     /* 새 노드를 맨 앞에 붙임 */\nhead = n;           /* 맨 앞 삽입을 반복하면 넣은 순서의 반대로 연결된다 */\n```\n\n## 연결 리스트 뒤집기\n```c\nstruct Node *prev = NULL, *cur = head, *nx;\nwhile (cur != NULL) {\n    nx = cur->next;     /* 다음 노드 기억 */\n    cur->next = prev;   /* 화살표 방향 뒤집기 */\n    prev = cur;\n    cur = nx;\n}\nhead = prev;            /* 원래의 마지막 노드가 새 head */\n```\n- 뒤집은 뒤에는 원래 첫 노드의 next가 NULL이 된다. 원래 첫 노드를 가리키던 포인터로 순회하면 노드 하나만 나온다.\n\n> 연결 리스트 문제는 노드를 상자로, next를 화살표로 그리고, 대입문 하나마다 화살표를 다시 그린다.",
   "keyPoints": [
    "구조체 변수는 .으로, 구조체 포인터는 ->로 멤버에 접근하며 p->m은 (*p).m과 같다.",
    "구조체끼리 =로 대입하면 멤버 전체가 복사되고, 복사본을 바꿔도 원본은 바뀌지 않는다.",
    "구조체 배열을 가리키는 포인터 p에서 p + 1은 다음 구조체 원소이다.",
    "연결 리스트의 노드는 데이터와 다음 노드의 주소(next)를 가지며, 마지막 노드의 next는 NULL이다.",
    "순회는 for (p = head; p != NULL; p = p->next) 형태이고, p 다음 노드 삭제는 p->next = p->next->next이다.",
    "맨 앞 삽입을 반복하면 넣은 순서의 반대로 연결된다."
   ],
   "sources": [
    {
     "title": "cppreference - Struct declaration (C)",
     "url": "https://en.cppreference.com/w/c/language/struct"
    },
    {
     "title": "cppreference - Member access operators (C)",
     "url": "https://en.cppreference.com/w/c/language/operator_member_access"
    }
   ]
  },
  {
   "id": "gp1-u01-c06",
   "summary": "함수 호출의 흐름, 재귀 호출의 전개 순서, static 지역 변수의 값 유지, 전역 변수와 같은 이름의 지역 변수가 가리는(shadowing) 규칙을 이용한 출력 문제가 자주 나온다. 재귀는 호출 트리를 그려서, static 변수는 호출마다 값을 이어서 추적한다.",
   "body": "## 변수의 종류와 수명\n| 종류 | 선언 위치 | 쓸 수 있는 범위 | 수명 | 초기값을 안 주면 |\n|---|---|---|---|---|\n| 지역 변수(자동 변수) | 함수·블록 안 | 그 블록 안 | 블록에 들어갈 때 생기고 나갈 때 사라짐 | 정해지지 않은 값(쓰레기 값) |\n| static 지역 변수 | 함수 안, static을 붙임 | 그 함수 안 | 프로그램이 끝날 때까지 | 0 |\n| 전역 변수 | 함수 밖 | 선언 아래쪽 전체 | 프로그램이 끝날 때까지 | 0 |\n\n- static 지역 변수는 main이 시작되기 전에 단 한 번 초기화된다. 함수가 다시 호출되어도 `static int s = 0;`의 초기화가 다시 일어나지 않으므로 이전 호출에서 바뀐 값이 이어진다.\n\n```c\nint f(void) {\n    static int s = 0;   /* 한 번만 초기화 */\n    int t = 0;          /* 호출할 때마다 새로 0 */\n    s++; t++;\n    return s * 10 + t;\n}\n/* f()를 세 번 호출하면 11, 21, 31을 반환 */\n```\n\n## 같은 이름의 변수 가리기 (Shadowing)\n- 안쪽 블록에서 바깥과 같은 이름의 변수를 선언하면, 그 블록 안에서는 안쪽 변수가 쓰이고 바깥 변수는 가려진다. 블록을 벗어나면 다시 바깥 변수가 보인다.\n- 전역 변수와 이름이 같은 매개변수·지역 변수가 있으면 그 함수 안에서는 지역 쪽이 쓰인다. 지역 쪽을 바꿔도 전역 변수는 그대로이다.\n- 같은 이름의 지역 변수가 없는 함수에서 그 이름을 쓰면 전역 변수를 직접 읽고 바꾼다.\n\n```c\nint x = 1;                    /* 전역 */\nvoid g(void) { x = x + 10; }  /* 지역 x가 없으므로 전역 x를 바꿈 */\nint main(void) {\n    int x = 5;                /* main의 지역 x가 전역 x를 가림 */\n    g();                      /* 전역 x = 11 */\n    { int x = 100; x++; }     /* 블록 안의 x만 101 */\n    printf(\"%d\\n\", x);        /* main의 지역 x: 5 */\n    return 0;\n}\n```\n\n## 재귀 호출\n재귀 함수는 자기 자신을 다시 호출한다. 호출마다 매개변수와 지역 변수가 새로 만들어져 스택에 쌓이고, 종료 조건에 닿으면 나중에 호출된 것부터 거꾸로 돌아온다. 종료 조건이 없으면 호출이 끝없이 쌓여 스택 오버플로가 난다.\n\n| 유형 | 재귀 정의 | 예 |\n|---|---|---|\n| 팩토리얼 | `n <= 1 ? 1 : n * f(n - 1)` | f(5) = 120 |\n| 피보나치 | `n <= 1 ? n : f(n - 1) + f(n - 2)` | f(0)부터 f(7)까지 0 1 1 2 3 5 8 13 |\n| 거듭제곱 | `e == 0 ? 1 : b * p(b, e - 1)` | p(2, 5) = 32 |\n| 1부터 n까지 합 | `n == 0 ? 0 : n + s(n - 1)` | s(10) = 55 |\n\n```fig f(5) 팩토리얼 재귀: 호출이 f(1)까지 스택에 쌓인 뒤, 나중에 호출된 것부터 거꾸로 값을 돌려준다\n<svg viewBox=\"0 0 400 276\">\n  <text class=\"t-sm t-pencil\" x=\"180\" y=\"14\">f(5)를 호출한 곳</text>\n  <line x1=\"132\" y1=\"22\" x2=\"132\" y2=\"38\" marker-end=\"url(#bb-ar)\"/>\n  <line class=\"s-blue\" x1=\"228\" y1=\"40\" x2=\"228\" y2=\"24\" marker-end=\"url(#bb-ar-b)\"/>\n  <text class=\"t-r t-sm t-pencil\" x=\"122\" y=\"31\">호출</text>\n  <rect class=\"f-soft\" x=\"100\" y=\"40\" width=\"160\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"180\" y=\"54\">f(5) = 5 × f(4)</text>\n  <line x1=\"132\" y1=\"68\" x2=\"132\" y2=\"88\" marker-end=\"url(#bb-ar)\"/>\n  <line class=\"s-blue\" x1=\"228\" y1=\"90\" x2=\"228\" y2=\"70\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect class=\"f-soft\" x=\"100\" y=\"90\" width=\"160\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"180\" y=\"104\">f(4) = 4 × f(3)</text>\n  <line x1=\"132\" y1=\"118\" x2=\"132\" y2=\"138\" marker-end=\"url(#bb-ar)\"/>\n  <line class=\"s-blue\" x1=\"228\" y1=\"140\" x2=\"228\" y2=\"120\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect class=\"f-soft\" x=\"100\" y=\"140\" width=\"160\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"180\" y=\"154\">f(3) = 3 × f(2)</text>\n  <line x1=\"132\" y1=\"168\" x2=\"132\" y2=\"188\" marker-end=\"url(#bb-ar)\"/>\n  <line class=\"s-blue\" x1=\"228\" y1=\"190\" x2=\"228\" y2=\"170\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect class=\"f-soft\" x=\"100\" y=\"190\" width=\"160\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"180\" y=\"204\">f(2) = 2 × f(1)</text>\n  <line x1=\"132\" y1=\"218\" x2=\"132\" y2=\"238\" marker-end=\"url(#bb-ar)\"/>\n  <line class=\"s-blue\" x1=\"228\" y1=\"240\" x2=\"228\" y2=\"220\" marker-end=\"url(#bb-ar-b)\"/>\n  <rect class=\"f-mark\" x=\"100\" y=\"240\" width=\"160\" height=\"28\"/>\n  <text class=\"t-sm\" x=\"180\" y=\"254\"><tspan class=\"t-mono\">f(1) = 1</tspan><tspan class=\"t-pencil\" dx=\"8\">(종료 조건)</tspan></text>\n  <text class=\"t-l t-mono t-sm t-blue\" x=\"238\" y=\"31\">120 (= 5 × 24)</text>\n  <text class=\"t-l t-mono t-sm t-blue\" x=\"238\" y=\"79\">24 (= 4 × 6)</text>\n  <text class=\"t-l t-mono t-sm t-blue\" x=\"238\" y=\"129\">6 (= 3 × 2)</text>\n  <text class=\"t-l t-mono t-sm t-blue\" x=\"238\" y=\"179\">2 (= 2 × 1)</text>\n  <text class=\"t-l t-mono t-sm t-blue\" x=\"238\" y=\"229\">1</text>\n</svg>\n```\n\n- 피보나치 재귀는 같은 값을 여러 번 다시 계산한다. fib(n)의 전체 호출 횟수 C(n)은 C(n) = C(n-1) + C(n-2) + 1 (C(0) = C(1) = 1)이므로 C(2) = 3, C(3) = 5, C(4) = 9, C(5) = 15이다.\n\n## 출력 위치에 따른 순서\n```c\nvoid up(int n)   { if (n == 0) return; up(n - 1); printf(\"%d\", n); }   /* up(3): 123 */\nvoid down(int n) { if (n == 0) return; printf(\"%d\", n); down(n - 1); } /* down(3): 321 */\n```\n- 재귀 호출보다 앞에서 출력하면 호출되는(내려가는) 순서대로, 뒤에서 출력하면 돌아오는(거꾸로) 순서대로 찍힌다.\n- 진법 변환 재귀는 `conv(n / b, b)`를 먼저 호출하고 돌아온 뒤 `n % b`를 출력하므로, 가장 높은 자리부터 올바른 순서로 출력된다. 13을 2진수로 바꾸면 1101이다.\n\n## 하노이 탑\n```c\nvoid hanoi(int n, char from, char to, char via) {\n    if (n == 0) return;\n    hanoi(n - 1, from, via, to);   /* 위의 n-1개를 보조 기둥으로 */\n    printf(\"%c->%c \", from, to);   /* 가장 큰 원판을 목표 기둥으로 */\n    hanoi(n - 1, via, to, from);   /* n-1개를 목표 기둥으로 */\n}\n/* hanoi(2, 'A', 'C', 'B')의 출력: A->B A->C B->C */\n```\n- 원판 n개를 옮기는 이동 횟수는 2ⁿ - 1이다(n = 3이면 7번, n = 4이면 15번).\n\n> 재귀 추적 요령: 호출을 나무 모양(호출 트리)으로 그리고, 각 호출 상자 안에 '재귀 앞 출력 → 재귀 호출 → 재귀 뒤 출력' 순서를 적은 뒤 위에서 아래, 왼쪽에서 오른쪽으로 읽는다.",
   "keyPoints": [
    "static 지역 변수는 한 번만 초기화되고 함수가 끝나도 값이 남아 다음 호출에서 이어서 쓰인다. 초기값을 주지 않으면 0이다.",
    "지역 변수는 호출할 때마다 새로 만들어지며, 전역 변수와 이름이 같으면 그 범위 안에서는 지역 변수가 전역 변수를 가린다.",
    "재귀 함수에는 종료 조건이 있어야 하며, 나중에 호출된 것부터 거꾸로 돌아온다.",
    "재귀 호출 앞에서 출력하면 호출 순서대로, 뒤에서 출력하면 거꾸로 출력된다.",
    "하노이 탑에서 원판 n개의 이동 횟수는 2ⁿ - 1이다.",
    "피보나치 재귀 fib(n)의 호출 횟수는 C(n) = C(n-1) + C(n-2) + 1 (C(0) = C(1) = 1)이다."
   ],
   "sources": [
    {
     "title": "cppreference - Storage duration (C): static 변수는 main 이전에 한 번 초기화",
     "url": "https://en.cppreference.com/w/c/language/storage_duration"
    },
    {
     "title": "cppreference - Other operators: function call (C, 값에 의한 전달)",
     "url": "https://en.cppreference.com/w/c/language/operator_other"
    }
   ]
  },
  {
   "id": "gp1-u01-c07",
   "summary": "비트 연산자(&, |, ^, ~, <<, >>)의 계산과 2진수·8진수·16진수 변환, 그리고 정렬·소수·약수·최대공약수·스택·큐처럼 모양이 정해진 알고리즘 코드의 결과를 추적하는 문제가 출제된다. 틀을 알아 두면 추적 시간이 크게 줄어든다.",
   "body": "## 진법 변환\n- 10진수 → 2진수: 2로 계속 나누고 나머지를 마지막 것부터 거꾸로 읽는다. 13 → 1101.\n- 2진수 → 10진수: 자리마다 2의 거듭제곱(…, 8, 4, 2, 1)을 곱해 더한다. 1101 = 8 + 4 + 0 + 1 = 13.\n- 2진수 → 8진수는 오른쪽부터 3자리씩, 16진수는 4자리씩 묶는다. 11010110은 16진수로 D6(1101 = D, 0110 = 6), 8진수로 326(11 / 010 / 110)이며 10진수로 214이다.\n- 16진수의 A~F는 10~15이다.\n\n## 비트 연산자 (a = 6 = 0110, b = 3 = 0011)\n| 연산 | 규칙 | 계산 | 결과 |\n|---|---|---|---|\n| `a & b` (AND) | 둘 다 1이면 1 | `0110 & 0011 = 0010` | 2 |\n| `a | b` (OR) | 하나라도 1이면 1 | `0110 | 0011 = 0111` | 7 |\n| `a ^ b` (XOR) | 서로 다르면 1 | `0110 ^ 0011 = 0101` | 5 |\n| `~a` (NOT) | 모든 비트 반전 | 2의 보수 표현에서 `~x` = -(x + 1) | -7 |\n| `a << 2` | 왼쪽으로 2비트 이동, 빈자리는 0 | `011000` | 24 (6 × 4) |\n| `a >> 1` | 오른쪽으로 1비트 이동 | `0011` | 3 (6 ÷ 2의 몫) |\n\n- 넘침이 없으면 `x << n`은 x × 2ⁿ이고, 0 이상인 x의 `x >> n`은 x ÷ 2ⁿ의 몫이다.\n- C에서 음수를 오른쪽으로 시프트한 결과는 구현마다 다를 수 있고(구현 정의), 음수를 왼쪽으로 시프트하는 것은 정의되지 않은 동작이다.\n- 우선순위: 시프트는 `+` `-`보다 낮고 관계 연산보다 높다. 비트 `&` `^` `|`는 `==`보다 낮다. 그래서 `x & 1 == 0`은 `x & (1 == 0)`으로 계산되며, 짝수 검사는 `(x & 1) == 0`처럼 괄호를 친다.\n\n## 비트 마스크 활용\n```c\nx & 1            /* 1이면 홀수, 0이면 짝수 */\nx & (1 << k)     /* k번째 비트(오른쪽 끝이 0번)가 1인지 검사 */\nx | (1 << k)     /* k번째 비트를 1로 */\nx & ~(1 << k)    /* k번째 비트를 0으로 */\nx ^ (1 << k)     /* k번째 비트를 반전 */\na ^= b; b ^= a; a ^= b;                      /* 임시 변수 없이 a, b 교환 (XOR 교환) */\nwhile (n > 0) { cnt += n & 1; n >>= 1; }     /* 1인 비트 개수 세기 */\n```\n- XOR은 같은 값을 두 번 적용하면 원래대로 돌아온다: `(x ^ k) ^ k` = x.\n\n## 정렬 알고리즘\n| 정렬 | 방법 | 한 회전(pass)이 끝나면 |\n|---|---|---|\n| 버블 정렬 | 이웃한 두 값을 비교해 순서가 틀리면 교환 | 가장 큰 값이 맨 뒤로 간다 |\n| 선택 정렬 | 남은 구간에서 최솟값을 찾아 구간의 맨 앞과 교환 | 가장 작은 값이 맨 앞에 확정된다 |\n| 삽입 정렬 | 앞쪽의 정렬된 부분에서 알맞은 자리를 찾아 현재 값을 끼워 넣음 | 앞쪽 부분이 정렬된 상태로 한 칸 늘어난다 |\n\n```c\n/* 버블 정렬 (오름차순) */\nfor (i = 0; i < n - 1; i++)\n    for (j = 0; j < n - 1 - i; j++)\n        if (a[j] > a[j + 1]) { t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }\n\n/* 선택 정렬 (오름차순) */\nfor (i = 0; i < n - 1; i++) {\n    min = i;\n    for (j = i + 1; j < n; j++)\n        if (a[j] < a[min]) min = j;\n    t = a[i]; a[i] = a[min]; a[min] = t;\n}\n```\n- 예: {5, 2, 4, 1}을 1회전하면 버블 정렬은 2 4 1 5, 선택 정렬은 1 2 4 5가 된다.\n- 비교 부등호를 반대로 바꾸면 내림차순이 된다. 바깥 반복 횟수를 줄여 놓은 문제는 중간 상태를 묻는 것이므로 회전마다 배열을 한 줄씩 적는다.\n\n## 수학 알고리즘\n| 알고리즘 | 핵심 코드·정의 | 예 |\n|---|---|---|\n| 약수의 합 | `for (d = 1; d < n; d++) if (n % d == 0) s += d;` | 12 → 1 + 2 + 3 + 4 + 6 = 16 |\n| 완전수 | 자기 자신을 뺀 약수의 합이 자기 자신과 같은 수 | 6 = 1 + 2 + 3, 28, 496 |\n| 소수 | 1과 자기 자신만 약수로 가진 2 이상의 수 | 2, 3, 5, 7, 11, 13 … (1은 소수가 아님) |\n| 최대공약수(유클리드 호제법) | `gcd(a, b) = (b == 0) ? a : gcd(b, a % b)` | gcd(48, 18) = 6 |\n| 최소공배수 | `a / gcd(a, b) * b` | lcm(48, 18) = 144 |\n| 자릿수 합·뒤집기 | `s += n % 10; r = r * 10 + n % 10; n /= 10;` | 1234 → 합 10, 뒤집기 4321 |\n\n- 소수 판별은 2부터 n-1(또는 √n)까지 나누어떨어지는 수가 하나도 없는지 확인한다. 2 이상의 n에서 '자기 자신을 뺀 약수의 합이 1'인 것도 소수라는 뜻이다.\n\n## 스택과 큐의 배열 구현\n```c\nint st[10], top = -1;                     /* 스택: 후입선출(LIFO) */\nvoid push(int x) { st[++top] = x; }       /* top을 올린 뒤 저장 */\nint pop(void) { return st[top--]; }       /* 꺼낸 뒤 top을 내림 */\n\nint qu[10], front = 0, rear = 0;          /* 큐: 선입선출(FIFO) */\nvoid enq(int x) { qu[rear++] = x; }       /* 뒤(rear)에 넣기 */\nint deq(void) { return qu[front++]; }     /* 앞(front)에서 꺼내기 */\n```\n- 스택은 마지막에 넣은 값이 먼저 나오고, 큐는 먼저 넣은 값이 먼저 나온다.\n- 위 구현에서 빈 스택의 top은 -1이고 스택에 든 개수는 top + 1이다. 큐에 든 개수는 rear - front이다.\n- 원형 큐는 `rear = (rear + 1) % N`처럼 나머지 연산으로 인덱스를 처음으로 되돌린다.\n\n> 알고리즘 코드는 모양이 정해져 있다. 모양을 보고 결과를 먼저 예상한 뒤, 반복 횟수와 경계 조건(< 와 <=, n-1)을 추적으로 확인한다.",
   "keyPoints": [
    "&는 둘 다 1, |는 하나라도 1, ^는 서로 다를 때 1이고, 2의 보수 표현에서 ~x는 -(x + 1)이다.",
    "넘침이 없으면 x << n은 x × 2ⁿ, 0 이상인 x의 x >> n은 x ÷ 2ⁿ의 몫이다.",
    "비트 연산자 &, ^, |는 ==보다 우선순위가 낮으므로 (x & 1) == 0처럼 괄호를 친다.",
    "버블 정렬은 한 회전마다 가장 큰 값이 맨 뒤로 가고, 선택 정렬은 가장 작은 값이 맨 앞에 확정된다.",
    "유클리드 호제법은 gcd(a, b) = gcd(b, a % b)를 b가 0이 될 때까지 반복하며, 최소공배수는 a / gcd × b이다.",
    "자기 자신을 뺀 약수의 합이 자신과 같으면 완전수(6, 28, 496)이고, 그 합이 1이면 소수이다.",
    "스택은 후입선출(LIFO)로 top 하나를, 큐는 선입선출(FIFO)로 front와 rear를 쓴다."
   ],
   "sources": [
    {
     "title": "cppreference - Arithmetic operators (C): 비트 연산과 시프트",
     "url": "https://en.cppreference.com/w/c/language/operator_arithmetic"
    },
    {
     "title": "cppreference - C Operator Precedence",
     "url": "https://en.cppreference.com/w/c/language/operator_precedence"
    }
   ]
  },
  {
   "id": "gp1-u02-c01",
   "summary": "Java에서 자식 객체를 만들면 부모 생성자가 먼저 끝까지 실행되고, 자식의 필드 초기화는 부모 생성자가 끝난 직후 자식 생성자 본문보다 먼저 일어난다. this(...)·super(...)로 이어지는 생성자 호출 순서, 필드와 매개변수 이름이 같을 때의 this, 오버로딩된 메서드의 선택 규칙으로 출력 순서를 묻는 문제가 자주 나온다.",
   "body": "## 클래스, 객체, 생성자\n```java\nclass Car {\n    String name;           // 필드: 값을 주지 않으면 기본값 null\n    int speed = 10;        // 필드 초기화식\n    Car(String name) {     // 생성자: 클래스 이름과 같고 반환형이 없다\n        this.name = name;  // this.name은 필드, name은 매개변수\n    }\n}\nCar c = new Car(\"K5\");     // new가 객체를 만들고 생성자를 호출\n```\n- 필드의 기본값: 정수 0, 실수 0.0, boolean false, char '\\u0000', 참조형 null. 지역 변수에는 기본값이 없어 값을 넣기 전에 읽으면 컴파일 오류이다.\n- 생성자를 하나도 쓰지 않으면 컴파일러가 매개변수 없는 기본 생성자를 넣는다. 생성자를 하나라도 직접 만들면 기본 생성자는 자동으로 생기지 않는다.\n- 매개변수(또는 지역 변수)와 필드의 이름이 같으면 이름만 쓴 것은 매개변수를 뜻한다. 필드는 `this.이름`으로 쓴다. `name = name;`은 매개변수에 자기 값을 다시 넣을 뿐 필드는 바뀌지 않는다.\n- 메서드가 `return this;`로 자기 객체를 돌려주면 `c.add(1).add(2)`처럼 같은 객체에 이어서 호출할 수 있다.\n\n## this(...)와 super(...)\n| 표현 | 뜻 |\n|---|---|\n| `this(인수)` | 같은 클래스의 다른 생성자 호출 |\n| `super(인수)` | 부모 클래스의 생성자 호출 |\n| `this.필드`, `this.메서드()` | 현재 객체의 멤버 |\n| `super.메서드()` | 부모 클래스에 정의된 메서드 호출 |\n\n- 한 생성자에서 this(...)와 super(...) 중 하나만 쓸 수 있다. Java 24까지는(정식 기능 기준) 반드시 생성자의 첫 문장이어야 했고, Java 25부터는 객체 자신(this)을 쓰지 않는 문장(인수 검사 등)을 그 앞에 둘 수 있다. 어느 경우든 아래의 실행 순서 규칙은 같다.\n- 생성자에 this(...)도 super(...)도 없으면 컴파일러가 `super();`를 자동으로 넣는다. 그래서 부모에 매개변수 없는 생성자가 없으면(매개변수 있는 생성자만 직접 정의했으면) 자식 생성자에서 `super(인수)`를 직접 호출해야 하고, 그렇지 않으면 컴파일 오류이다.\n\n## 객체 생성 순서 (JLS 12.5)\n`new 자식(…)`을 실행하면 다음 순서로 진행된다.\n1. 모든 필드가 기본값(0, null 등)인 객체가 만들어진다.\n2. 호출된 생성자가 this(...)를 부르면 그 생성자로 먼저 간다.\n3. super(...)(직접 쓴 것이든 자동으로 들어간 것이든)로 부모 생성자를 먼저 끝까지 실행한다. 부모도 같은 순서를 따른다.\n4. 부모 생성자가 끝나면 이 클래스의 필드 초기화식과 초기화 블록 `{ }`을 위에서부터 차례로 실행한다.\n5. 생성자 본문의 나머지를 실행한다.\n\n- this(...)로 다른 생성자에 넘긴 생성자는 4단계를 직접 하지 않는다. 필드 초기화는 super를 부르는 쪽 생성자에서 한 번만 일어나고, this(...)를 부른 생성자의 나머지 본문은 그 뒤에 실행된다.\n\n```java\nclass P {\n    P() { System.out.print(\"P \"); }\n}\nclass C extends P {\n    int v = init();                               // 4단계: 부모 생성자가 끝난 뒤 실행\n    int init() { System.out.print(\"F \"); return 1; }\n    C() { this(5); System.out.print(\"C \"); }\n    C(int x) { System.out.print(\"Cx \"); }         // 첫 줄에 super()가 자동으로 들어감\n}\n// new C(); 의 출력: P F Cx C\n```\n\n```fig new C()의 호출 구조: 부모까지 올라간 뒤 ①부터 ④까지 차례로 실행되어 P F Cx C가 출력된다\n<svg viewBox=\"0 0 400 306\">\n  <text class=\"t-sm t-pencil\" x=\"364\" y=\"16\">출력</text>\n  <text class=\"t-l t-mono t-b\" x=\"8\" y=\"16\">new C();</text>\n  <rect x=\"8\" y=\"30\" width=\"312\" height=\"268\"/>\n  <text class=\"t-l t-mono t-b\" x=\"18\" y=\"46\">C()</text>\n  <text class=\"t-l t-sm\" x=\"18\" y=\"68\">this(5)로 먼저 간다</text>\n  <rect class=\"f-soft\" x=\"28\" y=\"82\" width=\"282\" height=\"168\"/>\n  <text class=\"t-l t-mono t-b\" x=\"38\" y=\"98\">C(int x)</text>\n  <text class=\"t-l t-sm\" x=\"38\" y=\"120\">자동으로 들어간 super()로 먼저 간다</text>\n  <rect class=\"f-blue\" x=\"48\" y=\"134\" width=\"252\" height=\"36\"/>\n  <text class=\"t-l t-mono t-b\" x=\"58\" y=\"152\">P()</text>\n  <text class=\"t-l t-sm\" x=\"92\" y=\"152\">① 부모 생성자 본문</text>\n  <text class=\"t-l t-sm\" x=\"38\" y=\"194\">② 필드 초기화 v = init()</text>\n  <text class=\"t-l t-sm\" x=\"38\" y=\"228\">③ C(int x)의 나머지 본문</text>\n  <text class=\"t-l t-sm\" x=\"18\" y=\"276\">④ C()의 나머지 본문</text>\n  <line class=\"s-pencil dot\" x1=\"206\" y1=\"152\" x2=\"338\" y2=\"152\" marker-end=\"url(#bb-ar-p)\"/>\n  <rect class=\"f-mark\" x=\"338\" y=\"139\" width=\"52\" height=\"26\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"364\" y=\"152\">P</text>\n  <line class=\"s-pencil dot\" x1=\"186\" y1=\"194\" x2=\"338\" y2=\"194\" marker-end=\"url(#bb-ar-p)\"/>\n  <rect class=\"f-mark\" x=\"338\" y=\"181\" width=\"52\" height=\"26\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"364\" y=\"194\">F</text>\n  <line class=\"s-pencil dot\" x1=\"188\" y1=\"228\" x2=\"338\" y2=\"228\" marker-end=\"url(#bb-ar-p)\"/>\n  <rect class=\"f-mark\" x=\"338\" y=\"215\" width=\"52\" height=\"26\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"364\" y=\"228\">Cx</text>\n  <line class=\"s-pencil dot\" x1=\"146\" y1=\"276\" x2=\"338\" y2=\"276\" marker-end=\"url(#bb-ar-p)\"/>\n  <rect class=\"f-mark\" x=\"338\" y=\"263\" width=\"52\" height=\"26\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"364\" y=\"276\">C</text>\n</svg>\n```\n\n## 오버로딩된 메서드 선택\n오버로딩(Overloading)은 같은 이름의 메서드를 매개변수의 개수나 자료형을 다르게 해서 여러 개 정의하는 것이다. 어느 메서드를 부를지는 컴파일할 때 인수의 선언된 자료형으로 정해진다.\n1. 인수를 그대로(또는 자동 넓히기 변환으로) 받을 수 있는 메서드 중 가장 구체적인 것을 고른다. 넓히기 변환은 byte → short → int → long → float → double, char → int 방향이다. 자료형이 정확히 같은 메서드가 있으면 그것이 가장 구체적이다.\n2. 없으면 int ↔ Integer 같은 박싱·언박싱까지 허용해 찾는다.\n3. 그래도 없으면 가변 인자(...) 메서드를 찾는다.\n\n| 호출 (정의: f(int), f(double), f(String)) | 선택 | 이유 |\n|---|---|---|\n| `f(5)` | f(int) | 정확히 일치 |\n| `f(2.5f)` | f(double) | float → double 넓히기 |\n| `f('A')` | f(int) | char → int 넓히기, 매개변수 값은 65 |\n| `f(10L)` | f(double) | long → int는 좁히기라 불가, long → double은 넓히기 |\n| `f(\"7\")` | f(String) | 정확히 일치 |\n\n- 반환형만 다른 메서드는 오버로딩이 되지 않는다(컴파일 오류).\n- 생성자도 오버로딩할 수 있다. `new B()`와 `new B(3)`은 서로 다른 생성자를 부른다.\n- 인수가 참조형이면 변수에 담긴 실제 객체가 아니라 변수의 선언 타입으로 고른다. 이 점은 다형성과 함께 다음 개념에서 다시 다룬다.\n- 인수가 식이면 식의 결과 자료형으로 고른다. `+`의 한쪽이 문자열이면 문자열 연결이므로 `3 + \"4\"`는 String \"34\"이고, `7 / 2`는 정수 나눗셈이라 int 3이다.\n\n> 생성자 문제 풀이 순서: new로 부른 생성자에서 this(...)를 따라간 뒤 super로 맨 위 부모까지 올라간다. 그다음 맨 위 클래스부터 '필드 초기화 → 생성자 본문'을 차례로 내려오며 출력을 적는다.",
   "keyPoints": [
    "자식 객체를 만들면 부모 생성자가 먼저 끝까지 실행되고, 그다음 자식의 필드 초기화, 마지막으로 자식 생성자 본문이 실행된다.",
    "this(...)·super(...)가 없는 생성자에는 super()가 자동으로 들어가며, 이때 부모에 매개변수 없는 생성자가 없으면 컴파일 오류이다.",
    "생성자를 하나라도 직접 정의하면 기본 생성자는 자동으로 만들어지지 않는다.",
    "필드와 매개변수 이름이 같으면 이름만 쓴 것은 매개변수이고, 필드는 this.이름으로 접근한다.",
    "오버로딩된 메서드는 컴파일 시 인수의 선언 타입으로 고르며, 정확히 일치·넓히기 변환 → 박싱 → 가변 인자 순으로 찾는다.",
    "필드 기본값은 정수 0, 실수 0.0, boolean false, 참조형 null이다."
   ],
   "sources": [
    {
     "title": "Java Language Specification (SE 21) 12.5 Creation of New Class Instances",
     "url": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-12.html#jls-12.5"
    },
    {
     "title": "Java Language Specification (SE 21) 15.12.2 Compile-Time Step 2: Determine Method Signature",
     "url": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12.2"
    },
    {
     "title": "Java SE 25 Language Updates - Flexible Constructor Bodies",
     "url": "https://docs.oracle.com/en/java/javase/25/language/flexible-constructor-bodies.html"
    }
   ]
  },
  {
   "id": "gp1-u02-c02",
   "summary": "부모 타입 변수에 자식 객체를 담는 업캐스팅에서, 오버라이딩된 인스턴스 메서드는 실제 객체의 것이 실행(동적 바인딩)되지만 필드와 static 메서드는 변수의 선언 타입을 따른다. 이 차이와 super 호출, 부모 생성자 안의 메서드 호출, 재귀와 결합된 다형성 문제가 실기에 자주 나온다.",
   "body": "## 업캐스팅과 다운캐스팅\n```java\nclass Animal { void sound() { System.out.print(\"...\"); } }\nclass Dog extends Animal {\n    void sound() { System.out.print(\"woof\"); }   // 오버라이딩\n    void fetch() { System.out.print(\"ball\"); }   // Dog에만 있는 메서드\n}\nAnimal a = new Dog();   // 업캐스팅: 자동으로 된다\na.sound();              // woof (실제 객체 Dog의 메서드)\n// a.fetch();           // 컴파일 오류: Animal 타입에는 fetch가 없다\nDog d = (Dog) a;        // 다운캐스팅: 직접 써야 한다\nd.fetch();              // ball\n```\n- 변수의 선언 타입은 '무엇을 호출할 수 있는가'(컴파일 검사)를 정하고, 실제 객체는 '오버라이딩된 메서드 중 어느 것이 실행되는가'를 정한다.\n- 실제 객체가 Dog가 아닌데 `(Dog)`로 바꾸면 실행 중 ClassCastException이 발생한다. `a instanceof Dog`로 먼저 확인할 수 있다.\n\n## 실제 객체를 따르는 것과 선언 타입을 따르는 것\n| 구분 | 결정 기준 | 결정 시점 |\n|---|---|---|\n| 오버라이딩된 인스턴스 메서드 | 실제 객체(new로 만든 클래스) | 실행 시(동적 바인딩) |\n| 필드(같은 이름이면 부모 필드를 가림, hiding) | 변수의 선언 타입 | 컴파일 시 |\n| static 메서드(같은 시그니처면 가림, hiding) | 변수의 선언 타입 | 컴파일 시 |\n| 오버로딩된 메서드 중 어느 것인가 | 인수의 선언 타입 | 컴파일 시 |\n\n- 메서드 안에서 이름만 쓴 필드는 그 메서드가 정의된 클래스의 필드이다. 부모에만 정의된 메서드가 x를 읽으면, 자식에 같은 이름의 x가 있어도 부모의 x를 읽는다.\n- 자식 클래스 안에서 가려진 부모 필드는 `super.x`로 읽는다.\n\n```java\nclass A {\n    int x = 1;\n    static String s() { return \"As\"; }\n    String m() { return \"Am\" + x; }\n}\nclass B extends A {\n    int x = 2;                            // A의 x를 가림\n    static String s() { return \"Bs\"; }   // A의 s()를 가림\n    String m() { return \"Bm\" + x; }      // 오버라이딩\n}\nA a = new B();\n// a.x       → 1    (선언 타입 A의 필드)\n// a.s()     → As   (static은 선언 타입 A 기준)\n// a.m()     → Bm2  (실제 객체 B의 메서드, 그 안의 x는 B의 x)\n// ((B) a).x → 2\n```\n\n```fig A a = new B()일 때: B 객체 안에는 A의 x(1)와 B의 x(2)가 함께 있고, a.x는 선언 타입 A의 필드를, a.m()은 실제 객체 B의 메서드를 쓴다\n<svg viewBox=\"0 0 400 190\">\n  <text class=\"t-mono t-sm\" x=\"50\" y=\"40\">A a</text>\n  <rect x=\"30\" y=\"52\" width=\"40\" height=\"28\"/>\n  <circle class=\"f-ink\" cx=\"50\" cy=\"66\" r=\"3\"/>\n  <text class=\"t-sm t-pencil\" x=\"50\" y=\"94\">선언 타입 A</text>\n  <line x1=\"50\" y1=\"66\" x2=\"140\" y2=\"66\" marker-end=\"url(#bb-ar)\"/>\n  <rect x=\"140\" y=\"20\" width=\"252\" height=\"98\"/>\n  <text class=\"t-sm t-b\" x=\"266\" y=\"34\">실제 객체: new B()</text>\n  <rect class=\"f-soft\" x=\"150\" y=\"44\" width=\"232\" height=\"32\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"158\" y=\"60\">A의 필드</text>\n  <text class=\"t-l t-mono t-sm\" x=\"226\" y=\"60\">x = 1</text>\n  <text class=\"t-l t-sm t-blue t-mono\" x=\"290\" y=\"60\">← a.x</text>\n  <rect class=\"f-soft\" x=\"150\" y=\"82\" width=\"232\" height=\"32\"/>\n  <text class=\"t-l t-sm t-pencil\" x=\"158\" y=\"98\">B의 필드</text>\n  <text class=\"t-l t-mono t-sm\" x=\"226\" y=\"98\">x = 2</text>\n  <text class=\"t-l t-sm t-blue t-mono\" x=\"290\" y=\"98\">← ((B) a).x</text>\n  <text class=\"t-l t-sm t-pencil\" x=\"8\" y=\"140\">메서드는 실제 객체 기준 (동적 바인딩)</text>\n  <rect x=\"8\" y=\"150\" width=\"64\" height=\"28\"/>\n  <text class=\"t-mono t-sm\" x=\"40\" y=\"164\">a.m()</text>\n  <line x1=\"72\" y1=\"164\" x2=\"86\" y2=\"164\" marker-end=\"url(#bb-ar)\"/>\n  <rect x=\"86\" y=\"150\" width=\"110\" height=\"28\"/>\n  <text class=\"t-sm\" x=\"141\" y=\"164\">B의 m() 실행</text>\n  <line x1=\"196\" y1=\"164\" x2=\"218\" y2=\"164\" marker-end=\"url(#bb-ar)\"/>\n  <rect x=\"218\" y=\"150\" width=\"104\" height=\"28\"/>\n  <text class=\"t-sm\" x=\"270\" y=\"164\">x는 B의 x = 2</text>\n  <line x1=\"322\" y1=\"164\" x2=\"344\" y2=\"164\" marker-end=\"url(#bb-ar)\"/>\n  <rect class=\"f-mark\" x=\"344\" y=\"150\" width=\"48\" height=\"28\"/>\n  <text class=\"t-mono t-sm t-b\" x=\"368\" y=\"164\">Bm2</text>\n</svg>\n```\n\n## super.메서드()와 동적 바인딩\n- `super.m()`은 부모 클래스의 m()을 직접 실행한다(동적 바인딩을 거치지 않는다).\n- 그런데 부모의 m() 안에서 다른 메서드 g()를 부르면 그 호출은 `this.g()`이므로 다시 실제 객체 기준으로 정해진다. g()가 자식에서 오버라이딩되어 있으면 자식의 g()가 실행된다.\n- 재귀도 같다. 부모 메서드 f() 안의 `f(n - 1)`은 `this.f(n - 1)`이므로 실제 객체가 자식이면 자식의 f()가 호출된다.\n\n```java\nclass P {\n    int f(int n) { return n <= 0 ? 0 : 1 + f(n - 1); }        // this.f(): 동적 바인딩\n}\nclass C extends P {\n    int f(int n) { return n <= 0 ? 0 : 10 + super.f(n - 1); } // 부모의 f를 직접\n}\n// new C().f(3) = 10 + P.f(2) = 10 + 1 + C.f(1) = 10 + 1 + 10 + P.f(0) = 21\n```\n\n## 부모 생성자에서 오버라이딩된 메서드를 부르면\n- 부모 생성자 안에서 호출한 메서드도 동적 바인딩되어, 자식이 오버라이딩했다면 자식의 메서드가 실행된다.\n- 자식의 필드 초기화식은 부모 생성자가 끝난 뒤에 실행되므로, 이때 자식 필드는 아직 기본값(0, null 등)이다.\n\n```java\nclass Base {\n    Base() { print(); }\n    void print() { System.out.print(\"base \"); }\n}\nclass Sub extends Base {\n    String msg = \"sub\";\n    void print() { System.out.print(msg + \" \"); }\n}\n// new Sub(); 의 출력: null  (msg가 초기화되기 전에 Sub의 print()가 실행됨)\n```\n\n## 오버로딩과 오버라이딩이 섞일 때\n오버로딩된 메서드 중 무엇을 부를지는 인수의 선언 타입으로 컴파일할 때 정하고, 그 안에서 부른 오버라이딩 메서드는 실행할 때 실제 객체로 정한다.\n\n```java\nvoid show(Animal x) { System.out.print(\"A\"); }\nvoid show(Dog x)    { System.out.print(\"D\"); }\nAnimal p = new Dog();\nshow(p);          // A  (p의 선언 타입이 Animal)\nshow((Dog) p);    // D\n```\n\n> 판단 순서: 먼저 선언 타입으로 '어느 메서드(시그니처)인가'를 정하고, 그것이 오버라이딩된 인스턴스 메서드일 때만 실제 객체의 것으로 바꾼다. 필드와 static 메서드는 바꾸지 않는다.",
   "keyPoints": [
    "Parent p = new Child();에서 오버라이딩된 인스턴스 메서드는 실제 객체(Child)의 것이 실행된다(동적 바인딩).",
    "필드와 static 메서드는 오버라이딩되지 않고 가려지며(hiding), 변수의 선언 타입을 따른다.",
    "부모 타입 변수로는 자식에만 있는 메서드를 호출할 수 없고(컴파일 오류), 다운캐스팅이 필요하다. 실제 객체와 맞지 않는 다운캐스팅은 ClassCastException이다.",
    "super.m()은 부모의 m()을 실행하지만, 그 안에서 부른 다른 메서드나 재귀 호출은 다시 실제 객체 기준으로 결정된다.",
    "부모 생성자에서 오버라이딩된 메서드를 부르면 자식 메서드가 실행되며, 그때 자식 필드는 아직 기본값이다.",
    "오버로딩 선택은 인수의 선언 타입(컴파일 시), 오버라이딩 선택은 실제 객체(실행 시)로 정해진다."
   ],
   "sources": [
    {
     "title": "Oracle Java Tutorials - Overriding and Hiding Methods",
     "url": "https://docs.oracle.com/javase/tutorial/java/IandI/override.html"
    },
    {
     "title": "Oracle Java Tutorials - Hiding Fields",
     "url": "https://docs.oracle.com/javase/tutorial/java/IandI/hidevariables.html"
    },
    {
     "title": "Java Language Specification (SE 21) 12.5 (생성자 안의 오버라이딩 메서드 호출 예)",
     "url": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-12.html#jls-12.5"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "gp1-u01-c01-q1",
   "conceptId": "gp1-u01-c01",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    int i, s = 0;\n    for (i = 1; i <= 5; i++) {\n        switch (i % 3) {\n            case 0: s += 1;\n            case 1: s += 10; break;\n            case 2: s += 100;\n            default: s += 1000;\n        }\n    }\n    printf(\"%d\\n\", s);\n    return 0;\n}",
   "answers": [
    [
     "2231"
    ]
   ],
   "explanation": "i % 3의 값과 같은 case로 이동한 뒤 break를 만날 때까지 내려간다. 나머지 1(i=1, 4)은 +10, 나머지 2(i=2, 5)는 case 2와 그 아래 default까지 실행해 +1100, 나머지 0(i=3)은 case 0과 case 1을 실행해 +11이다. 합은 10 + 1100 + 11 + 10 + 1100 = 2231이다. case 2에 break가 없어 default까지 실행된다는 점이 함정이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c01-q2",
   "conceptId": "gp1-u01-c01",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    int a = 3, b = 5, c, d;\n    c = a++ > 3 && ++b > 5;\n    d = a-- > 3 || b++ > 5;\n    printf(\"%d,%d,%d,%d\\n\", a, b, c, d);\n    return 0;\n}",
   "answers": [
    [
     "3,5,0,1"
    ]
   ],
   "explanation": "a++ > 3은 현재 값 3으로 비교해 거짓이고 a는 4가 된다. &&의 왼쪽이 거짓이므로 ++b는 실행되지 않아 b = 5, c = 0이다. a-- > 3은 4 > 3으로 참이고 a는 3이 된다. ||의 왼쪽이 참이므로 b++는 실행되지 않아 b = 5, d = 1이다. 따라서 3,5,0,1이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c01-q3",
   "conceptId": "gp1-u01-c01",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과로 옳은 것은?",
   "code": "#include <stdio.h>\nint main(void) {\n    int a = 7, b = 2;\n    double x = a / b;\n    double y = (double)a / b;\n    int z = (int)(y * 3);\n    printf(\"%.1f %.2f %d\\n\", x, y, z);\n    return 0;\n}",
   "choices": [
    "3.5 3.50 10",
    "3.0 3.50 10",
    "3.0 3.50 11",
    "3.0 3.5 10"
   ],
   "answer": 1,
   "explanation": "a / b는 정수끼리의 나눗셈이라 3이 되고, 이를 double x에 넣어도 3.0이므로 %.1f로 3.0이 출력된다. (double)a / b는 캐스트가 먼저 적용되어 3.5이고 %.2f로 3.50이다. y * 3 = 10.5를 (int)로 바꾸면 소수 부분을 버려 10이다. x를 3.5로 보거나 10.5를 반올림해 11로 보는 것이 흔한 실수이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c01-q4",
   "conceptId": "gp1-u01-c01",
   "type": "mc",
   "stem": "다음 C 문장의 출력 결과로 옳은 것은? (보기의 공백 한 칸은 출력된 공백 문자 하나를 뜻한다)",
   "code": "printf(\"[%5d][%-4d][%03d][%x]\\n\", 42, 7, 5, 31);",
   "choices": [
    "`[   42][7   ][005][1f]`",
    "`[42   ][   7][005][1f]`",
    "`[   42][7   ][  5][1f]`",
    "`[   42][7   ][005][37]`"
   ],
   "answer": 0,
   "explanation": "%5d는 폭 5칸 오른쪽 정렬이라 42 앞에 공백 3칸, %-4d는 왼쪽 정렬이라 7 뒤에 공백 3칸, %03d는 빈칸을 0으로 채워 005, %x는 31을 16진수로 바꾼 1f(16 + 15)이다. 37은 31을 8진수(%o)로 바꾼 값이고, 0 플래그를 무시하면 공백으로 채운 결과가 된다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c01-q5",
   "conceptId": "gp1-u01-c01",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    int i = 0, s = 0;\n    while (i < 10) {\n        i++;\n        if (i % 2 == 0) continue;\n        if (i > 7) break;\n        s += i;\n    }\n    printf(\"%d,%d\\n\", i, s);\n    return 0;\n}",
   "answers": [
    [
     "9,16"
    ]
   ],
   "explanation": "i를 먼저 1 증가시킨 뒤 검사한다. 짝수는 continue로 건너뛰고, 홀수 1, 3, 5, 7은 s에 더해져 s = 16이 된다. i = 8은 짝수라 건너뛰고, i = 9는 홀수이면서 7보다 커서 break로 반복이 끝난다. 따라서 i = 9, s = 16이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c01-q6",
   "conceptId": "gp1-u01-c01",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    int i, j, cnt = 0;\n    for (i = 1; i <= 4; i++) {\n        for (j = 1; j <= 4; j++) {\n            if (j > i) break;\n            if ((i + j) % 2 == 0) continue;\n            cnt += i * j;\n        }\n    }\n    printf(\"%d\\n\", cnt);\n    return 0;\n}",
   "answers": [
    [
     "24"
    ]
   ],
   "explanation": "안쪽 반복은 j > i가 되면 break로 끝나므로 j는 1부터 i까지만 돈다. 그중 (i + j)가 홀수인 경우만 i * j를 더한다: (2,1)은 2, (3,2)는 6, (4,1)은 4, (4,3)은 12이다. 합은 24이다. 안쪽 break는 바깥 for문을 끝내지 않으므로 i는 4까지 모두 돈다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u01-c02-q1",
   "conceptId": "gp1-u01-c02",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    int a[2][3] = {{1, 2}, {3}};\n    int b[][3] = {1, 2, 3, 4};\n    printf(\"%d,%d,%d\\n\", a[0][2] + a[1][0], b[1][0],\n           (int)(sizeof(b) / sizeof(b[0])));\n    return 0;\n}",
   "answers": [
    [
     "3,4,2"
    ]
   ],
   "explanation": "a는 안쪽 중괄호대로 {1, 2, 0}, {3, 0, 0}이 되므로 a[0][2] + a[1][0] = 0 + 3 = 3이다. b는 안쪽 중괄호가 없어 1, 2, 3이 0행, 4가 1행 첫 칸에 들어가므로 b[1][0] = 4이다. 초기값 4개를 3열에 담으려면 2행이 필요하므로 sizeof(b) / sizeof(b[0])는 2이다.",
   "difficulty": 1
  },
  {
   "id": "gp1-u01-c02-q2",
   "conceptId": "gp1-u01-c02",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    int a[] = {7, 3, 9, 2, 9, 5};\n    int n = sizeof(a) / sizeof(a[0]);\n    int i, mx = a[0], pos = 0;\n    for (i = 1; i < n; i++) {\n        if (a[i] >= mx) {\n            mx = a[i];\n            pos = i;\n        }\n    }\n    printf(\"%d,%d\\n\", mx, pos);\n    return 0;\n}",
   "answers": [
    [
     "9,4"
    ]
   ],
   "explanation": "n은 6이다. 비교가 >=이므로 최댓값과 같은 값을 만나도 mx와 pos를 다시 저장한다. 9가 인덱스 2와 4에 있으므로 마지막 위치인 4가 남아 9,4가 출력된다. >로 비교했다면 첫 위치인 2가 남는다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c02-q3",
   "conceptId": "gp1-u01-c02",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    int s[5] = {80, 95, 70, 95, 85};\n    int r[5], i, j;\n    for (i = 0; i < 5; i++) {\n        r[i] = 1;\n        for (j = 0; j < 5; j++)\n            if (s[j] > s[i]) r[i]++;\n    }\n    for (i = 0; i < 5; i++)\n        printf(\"%d\", r[i]);\n    return 0;\n}",
   "answers": [
    [
     "41513"
    ]
   ],
   "explanation": "r[i]는 1에서 시작해 자기보다 큰 점수가 하나 있을 때마다 1씩 커진다. 80보다 큰 점수는 95, 95, 85의 3개라 4, 95는 더 큰 점수가 없어 둘 다 1, 70은 4개가 커서 5, 85는 95 두 개가 커서 3이다. 따라서 41513이 출력된다. 같은 점수는 같은 석차를 받는다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c02-q4",
   "conceptId": "gp1-u01-c02",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    int m[3][4];\n    int i, j, k = 1;\n    for (j = 0; j < 4; j++)\n        for (i = 0; i < 3; i++)\n            m[i][j] = k++;\n    printf(\"%d,%d,%d\\n\", m[1][2], m[2][3], m[0][1] + m[2][0]);\n    return 0;\n}",
   "answers": [
    [
     "8,12,7"
    ]
   ],
   "explanation": "바깥 반복이 열 j, 안쪽 반복이 행 i이므로 0열에 위에서부터 1, 2, 3, 1열에 4, 5, 6, 2열에 7, 8, 9, 3열에 10, 11, 12가 세로로 채워진다. 즉 m[i][j] = j × 3 + i + 1이다. m[1][2] = 8, m[2][3] = 12, m[0][1] + m[2][0] = 4 + 3 = 7이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c02-q5",
   "conceptId": "gp1-u01-c02",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과로 옳은 것은?",
   "code": "#include <stdio.h>\nint main(void) {\n    int m[3][3];\n    int i, j, k = 1, s = 0;\n    for (i = 0; i < 3; i++) {\n        if (i % 2 == 0)\n            for (j = 0; j < 3; j++) m[i][j] = k++;\n        else\n            for (j = 2; j >= 0; j--) m[i][j] = k++;\n    }\n    for (i = 0; i < 3; i++)\n        s += m[i][2];\n    printf(\"%d %d %d %d\\n\", m[1][0], m[1][1], m[1][2], s);\n    return 0;\n}",
   "choices": [
    "4 5 6 18",
    "6 5 4 16",
    "4 5 6 16",
    "6 5 4 18"
   ],
   "answer": 1,
   "explanation": "0행은 왼쪽부터 1, 2, 3, 1행은 오른쪽부터 m[1][2] = 4, m[1][1] = 5, m[1][0] = 6, 2행은 다시 왼쪽부터 7, 8, 9가 채워진다. 1행을 0열부터 출력하면 6 5 4이고, 2열의 합은 3 + 4 + 9 = 16이다. 방향이 바뀌지 않는다고 보면 4 5 6과 18이 나온다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c02-q6",
   "conceptId": "gp1-u01-c02",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과로 옳은 것은?",
   "code": "#include <stdio.h>\nint main(void) {\n    int a[6] = {1, 2, 3, 4, 5, 6};\n    int i, t;\n    for (i = 0; i < 6; i += 2) {\n        t = a[i]; a[i] = a[i + 1]; a[i + 1] = t;\n    }\n    for (i = 0; i < 3; i++) {\n        t = a[i]; a[i] = a[5 - i]; a[5 - i] = t;\n    }\n    for (i = 0; i < 6; i++)\n        printf(\"%d\", a[i]);\n    return 0;\n}",
   "choices": [
    "214365",
    "654321",
    "563412",
    "341256"
   ],
   "answer": 2,
   "explanation": "첫 반복은 인덱스 0과 1, 2와 3, 4와 5를 바꿔 2 1 4 3 6 5를 만든다. 두 번째 반복은 i < 3 동안 a[i]와 a[5 - i]를 바꾸는 뒤집기이므로 5 6 3 4 1 2가 된다. 뒤집기를 6번 돌렸다면 원래대로 돌아와 214365가 되고, 처음 배열을 바로 뒤집으면 654321이 된다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c03-q1",
   "conceptId": "gp1-u01-c03",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    int a[] = {10, 20, 30, 40};\n    int *p = a;\n    int x = *p++;\n    int y = (*p)++;\n    int z = *++p;\n    printf(\"%d,%d,%d,%d\\n\", x, y, z, a[1]);\n    return 0;\n}",
   "answers": [
    [
     "10,20,30,21"
    ]
   ],
   "explanation": "*p++는 a[0]의 값 10을 x에 넣고 p를 a[1]로 옮긴다. (*p)++는 a[1]의 값 20을 y에 넣은 뒤 a[1]을 21로 만든다. *++p는 p를 a[2]로 먼저 옮기고 30을 z에 넣는다. 따라서 10,20,30,21이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c03-q2",
   "conceptId": "gp1-u01-c03",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\n    int *p = &m[0][0];\n    int (*q)[3] = m;\n    printf(\"%d,%d,%d\\n\", *(p + 5), *(*(q + 2) + 1), **q + 2);\n    return 0;\n}",
   "answers": [
    [
     "6,8,3"
    ]
   ],
   "explanation": "p는 원소 단위로 움직이므로 p + 5는 행 우선으로 0행 3칸을 지나 1행의 세 번째 칸 m[1][2] = 6이다. q는 행 단위로 움직이므로 *(q + 2)는 2행이고 거기서 한 칸 뒤가 m[2][1] = 8이다. 마지막 식은 q를 두 번 역참조한 m[0][0] = 1에 2를 더해 3이다. 역참조가 덧셈보다 먼저 계산된다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u01-c03-q3",
   "conceptId": "gp1-u01-c03",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과로 옳은 것은?",
   "code": "#include <stdio.h>\nint main(void) {\n    int a = 5, b = 10;\n    int *p = &a;\n    int **pp = &p;\n    **pp += 3;\n    *pp = &b;\n    *p *= 2;\n    printf(\"%d %d %d\\n\", a, b, **pp);\n    return 0;\n}",
   "choices": [
    "5 20 20",
    "8 10 8",
    "16 10 16",
    "8 20 20"
   ],
   "answer": 3,
   "explanation": "pp는 p의 주소이므로 pp를 두 번 따라가면 a이고, 첫 대입으로 a는 8이 된다. *pp = &b는 p 자체를 바꿔 p가 b를 가리키게 하고, *p *= 2로 b는 20이 된다. 마지막 출력에서 pp → p → b이므로 20이다. *pp = &b를 a의 값이 바뀌는 문장으로 보면 틀린다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c03-q4",
   "conceptId": "gp1-u01-c03",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nvoid f(int *x, int y, int *z) {\n    *x = *x + y;\n    y = *x * 2;\n    *z = y + *z;\n}\nint main(void) {\n    int a = 1, b = 2, c = 3;\n    f(&a, b, &c);\n    printf(\"%d,%d,%d\\n\", a, b, c);\n    return 0;\n}",
   "answers": [
    [
     "3,2,9"
    ]
   ],
   "explanation": "x는 a의 주소, z는 c의 주소를 받고 y에는 b의 값 2가 복사된다. *x = 1 + 2로 a = 3, y = 3 × 2 = 6(함수 안의 복사본만 바뀜), *z = 6 + 3으로 c = 9가 된다. b는 값으로 전달되었으므로 2 그대로이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c03-q5",
   "conceptId": "gp1-u01-c03",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과로 옳은 것은?",
   "code": "#include <stdio.h>\nint main(void) {\n    int a = 1, b = 2, c = 3;\n    int *arr[3] = {&c, &a, &b};\n    int i, s = 0;\n    for (i = 0; i < 3; i++)\n        s = s * 10 + *arr[i];\n    *arr[0] = 7;\n    printf(\"%d %d\\n\", s, c);\n    return 0;\n}",
   "choices": [
    "123 3",
    "312 7",
    "312 3",
    "123 7"
   ],
   "answer": 1,
   "explanation": "arr는 int 포인터 3개를 담은 포인터 배열로 차례로 c, a, b의 주소를 가진다. 반복문은 *arr[i]를 3, 1, 2 순서로 읽어 s = 312를 만든다. *arr[0] = 7은 arr[0]이 가리키는 c를 7로 바꾸므로 c는 7이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c03-q6",
   "conceptId": "gp1-u01-c03",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint sum(int *p, int n) {\n    int i, s = 0;\n    for (i = 0; i < n; i++)\n        s += p[i];\n    return s;\n}\nint main(void) {\n    int a[6] = {1, 2, 3, 4, 5, 6};\n    int *p = a + 1, *q = &a[5];\n    printf(\"%d,%d\\n\", (int)(q - p), sum(p, 3));\n    return 0;\n}",
   "answers": [
    [
     "4,9"
    ]
   ],
   "explanation": "p는 a[1], q는 a[5]를 가리키므로 q - p는 원소 개수 차이인 4이다(바이트 수가 아니다). sum(p, 3)은 p[0], p[1], p[2], 즉 a[1] + a[2] + a[3] = 2 + 3 + 4 = 9를 반환한다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c04-q1",
   "conceptId": "gp1-u01-c04",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    char *p = \"PROGRAM\";\n    printf(\"%s,\", p + 3);\n    printf(\"%c\", *(p + 1));\n    printf(\"%c\\n\", p[6] + 1);\n    return 0;\n}",
   "answers": [
    [
     "GRAM,RN"
    ]
   ],
   "explanation": "p + 3은 네 번째 글자 G의 주소이므로 %s는 거기서부터 끝까지 GRAM을 출력한다. *(p + 1)은 두 번째 글자 R이다. p[6]은 M이고 1을 더하면 다음 코드의 N이 되어 %c로 N이 출력된다. 따라서 GRAM,RN이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c04-q2",
   "conceptId": "gp1-u01-c04",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과로 옳은 것은?",
   "code": "#include <stdio.h>\nint main(void) {\n    char s[] = \"aB3cD!\";\n    int i;\n    for (i = 0; s[i] != '\\0'; i++) {\n        if (s[i] >= 'a' && s[i] <= 'z') s[i] -= 32;\n        else if (s[i] >= 'A' && s[i] <= 'Z') s[i] += 32;\n        else if (s[i] >= '0' && s[i] <= '9') s[i] = '#';\n    }\n    printf(\"%s\\n\", s);\n    return 0;\n}",
   "choices": [
    "AB#CD!",
    "ab#cd!",
    "Ab3Cd!",
    "Ab#Cd!"
   ],
   "answer": 3,
   "explanation": "소문자는 32를 빼 대문자로, 대문자는 32를 더해 소문자로, 숫자는 #으로 바꾸고 !는 그대로 둔다. else if로 이어져 있어 한 글자에 한 가지 변환만 일어나므로 a→A, B→b, 3→#, c→C, D→d가 되어 Ab#Cd!이다. else 없이 if 두 개였다면 소문자가 대문자로 바뀐 뒤 다시 소문자로 돌아와 ab#cd!가 된다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c04-q3",
   "conceptId": "gp1-u01-c04",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[] = \"ABCDEF\";\n    int i, n = strlen(s);\n    char t;\n    for (i = 0; i < n / 2; i += 2) {\n        t = s[i];\n        s[i] = s[n - 1 - i];\n        s[n - 1 - i] = t;\n    }\n    printf(\"%s\\n\", s);\n    return 0;\n}",
   "answers": [
    [
     "FBDCEA"
    ]
   ],
   "explanation": "n = 6이므로 i < 3인 동안 i는 0, 2만 돈다. i = 0에서 s[0]과 s[5]를 바꿔 FBCDEA, i = 2에서 s[2]와 s[3]을 바꿔 FBDCEA가 된다. i가 2씩 증가하므로 s[1]과 s[4]는 바뀌지 않는다. 완전히 뒤집힌 FEDCBA로 착각하지 않도록 증감식을 확인한다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c04-q4",
   "conceptId": "gp1-u01-c04",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과로 옳은 것은?",
   "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char a[20] = \"data\";\n    char b[] = \"base\";\n    strcat(a, b);\n    strcpy(b, \"SQL\");\n    printf(\"%s %d %d %d\\n\", a, (int)strlen(a), (int)sizeof(b), (int)strlen(b));\n    return 0;\n}",
   "choices": [
    "database 8 5 3",
    "database 8 4 3",
    "database 9 5 4",
    "dataSQL 7 5 3"
   ],
   "answer": 0,
   "explanation": "strcat으로 a는 database가 되고 길이는 8이다. b는 base와 널 문자를 담는 5바이트 배열이므로, strcpy로 내용이 SQL로 바뀌어도 sizeof(b)는 5이고 strlen(b)는 3이다. strcat은 strcpy보다 먼저 실행되었으므로 a에는 base가 붙어 있다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c04-q5",
   "conceptId": "gp1-u01-c04",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    char s[] = \"a1b22c333\";\n    char *p;\n    int sum = 0, cnt = 0;\n    for (p = s; *p; p++) {\n        if (*p >= '0' && *p <= '9') sum += *p - '0';\n        else cnt++;\n    }\n    printf(\"%d,%d\\n\", sum, cnt);\n    return 0;\n}",
   "answers": [
    [
     "14,3"
    ]
   ],
   "explanation": "*p가 널 문자 '\\0'(값 0)이 되면 조건이 거짓이라 반복이 끝난다. 숫자 문자는 '0'을 빼서 정수로 바꿔 더하므로 1 + 2 + 2 + 3 + 3 + 3 = 14이고, 나머지 a, b, c의 3글자는 cnt로 센다. 따라서 14,3이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c04-q6",
   "conceptId": "gp1-u01-c04",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char *w[4] = {\"peach\", \"pea\", \"pear\", \"melon\"};\n    int i, idx = 0;\n    for (i = 1; i < 4; i++)\n        if (strcmp(w[i], w[idx]) > 0) idx = i;\n    printf(\"%s,%d\\n\", w[idx] + 1, idx);\n    return 0;\n}",
   "answers": [
    [
     "ear,2"
    ]
   ],
   "explanation": "사전 순으로 가장 뒤에 오는 단어를 찾는다. pea는 peach의 앞부분과 같고 더 짧아서 앞에 오므로 idx는 그대로이다. pear와 peach는 네 번째 글자 r(114)과 c(99)에서 r이 커서 idx = 2가 된다. melon은 m이 p보다 작아 바뀌지 않는다. w[2] + 1은 두 번째 글자부터이므로 ear,2가 출력된다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c05-q1",
   "conceptId": "gp1-u01-c05",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nstruct Person {\n    char name[10];\n    int age;\n};\nint main(void) {\n    struct Person arr[3] = {{\"Kim\", 25}, {\"Lee\", 31}, {\"Park\", 28}};\n    struct Person *p = arr;\n    printf(\"%s,\", (p + 2)->name);\n    p++;\n    printf(\"%d,\", p->age + (*p).age);\n    printf(\"%c\\n\", arr[2].name[1]);\n    return 0;\n}",
   "answers": [
    [
     "Park,62,a"
    ]
   ],
   "explanation": "p + 2는 arr[2]를 가리키므로 Park이 출력된다. p++ 후 p는 arr[1]을 가리키고, p->age와 (*p).age는 같은 멤버이므로 31 + 31 = 62이다. arr[2].name[1]은 Park의 두 번째 글자 a이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c05-q2",
   "conceptId": "gp1-u01-c05",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과로 옳은 것은?",
   "code": "#include <stdio.h>\nstruct Pt { int x; int y; };\nvoid f(struct Pt s) { s.x = 100; }\nvoid g(struct Pt *s) { s->y = 200; }\nint main(void) {\n    struct Pt a = {1, 2}, b;\n    b = a;\n    b.x = 10;\n    f(a);\n    g(&b);\n    printf(\"%d %d %d %d\\n\", a.x, a.y, b.x, b.y);\n    return 0;\n}",
   "choices": [
    "100 2 10 200",
    "10 2 10 200",
    "1 2 10 200",
    "1 200 10 200"
   ],
   "answer": 2,
   "explanation": "b = a는 멤버를 복사하므로 b는 (1, 2)가 되고, b.x = 10은 b만 바꾼다. f(a)는 구조체를 값으로 받아 복사본의 x만 100으로 바꾸므로 a는 (1, 2) 그대로이다. g(&b)는 주소를 받아 원본 b의 y를 200으로 바꾼다. 따라서 1 2 10 200이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c05-q3",
   "conceptId": "gp1-u01-c05",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nstruct Node {\n    int data;\n    struct Node *next;\n};\nint main(void) {\n    struct Node n1 = {10, NULL}, n2 = {20, NULL};\n    struct Node n3 = {30, NULL}, n4 = {40, NULL};\n    struct Node *p;\n    n1.next = &n3;\n    n3.next = &n2;\n    n2.next = &n4;\n    printf(\"%d,\", n1.next->next->data);\n    for (p = &n1; p != NULL; p = p->next)\n        printf(\"%d\", p->data / 10);\n    return 0;\n}",
   "answers": [
    [
     "20,1324"
    ]
   ],
   "explanation": "연결 순서는 n1 → n3 → n2 → n4 → NULL이다. n1.next는 n3이고 그 next는 n2이므로 20이 출력된다. 반복문은 연결 순서대로 10, 30, 20, 40을 10으로 나눈 1, 3, 2, 4를 이어서 출력한다. 따라서 20,1324이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c05-q4",
   "conceptId": "gp1-u01-c05",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nstruct Node {\n    int data;\n    struct Node *next;\n};\nint main(void) {\n    struct Node a = {1, NULL}, b = {2, NULL}, c = {3, NULL}, d = {4, NULL};\n    struct Node *head = &a, *p;\n    a.next = &b; b.next = &c; c.next = &d;\n    head->next = head->next->next;\n    b.next = head;\n    head = &b;\n    c.next->data += 10;\n    for (p = head; p != NULL; p = p->next) {\n        printf(\"%d\", p->data);\n        if (p->next != NULL) printf(\",\");\n    }\n    return 0;\n}",
   "answers": [
    [
     "2,1,3,14"
    ]
   ],
   "explanation": "처음 리스트는 1 → 2 → 3 → 4이다. head->next = head->next->next로 a의 next가 c가 되어 b가 빠진다(1 → 3 → 4). b.next = head, head = &b로 b를 맨 앞에 붙여 2 → 1 → 3 → 4가 된다. c.next는 d이므로 d의 data가 14가 된다. 마지막 노드 뒤에는 쉼표를 찍지 않으므로 2,1,3,14이다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u01-c05-q5",
   "conceptId": "gp1-u01-c05",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과로 옳은 것은?",
   "code": "#include <stdio.h>\nstruct Node {\n    int data;\n    struct Node *next;\n};\nstruct Node *reverse(struct Node *h) {\n    struct Node *prev = NULL, *cur = h, *nx;\n    while (cur != NULL) {\n        nx = cur->next;\n        cur->next = prev;\n        prev = cur;\n        cur = nx;\n    }\n    return prev;\n}\nvoid show(struct Node *p) {\n    while (p != NULL) {\n        printf(\"%d\", p->data);\n        p = p->next;\n    }\n}\nint main(void) {\n    struct Node n[4] = {{1, NULL}, {2, NULL}, {3, NULL}, {4, NULL}};\n    struct Node *h = &n[0], *r;\n    int i;\n    for (i = 0; i < 3; i++)\n        n[i].next = &n[i + 1];\n    r = reverse(h);\n    show(r);\n    printf(\"/\");\n    show(h);\n    return 0;\n}",
   "choices": [
    "4321/1234",
    "1234/4321",
    "4321/1",
    "4321/4321"
   ],
   "answer": 2,
   "explanation": "reverse는 각 노드의 next를 이전 노드로 바꿔 4 → 3 → 2 → 1을 만들고 새 첫 노드 n[3]의 주소를 돌려준다. h는 여전히 n[0]을 가리키는데, n[0]은 이제 마지막 노드라 next가 NULL이다. 그래서 show(h)는 1만 출력한다. 뒤집기가 노드의 연결 자체를 바꾼다는 점을 놓치면 4321/1234를 고르게 된다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u01-c05-q6",
   "conceptId": "gp1-u01-c05",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\n#include <stdlib.h>\nstruct Node {\n    int data;\n    struct Node *next;\n};\nint main(void) {\n    struct Node *head = NULL, *p, *n;\n    int i, k = 0, s = 0;\n    for (i = 1; i <= 4; i++) {\n        n = (struct Node *)malloc(sizeof(struct Node));\n        n->data = i * i;\n        n->next = head;\n        head = n;\n    }\n    for (p = head; p != NULL; p = p->next) {\n        if (k % 2 == 0) s += p->data;\n        k++;\n    }\n    printf(\"%d,%d\\n\", head->next->data, s);\n    return 0;\n}",
   "answers": [
    [
     "9,20"
    ]
   ],
   "explanation": "새 노드를 매번 맨 앞에 붙이므로 리스트는 넣은 순서의 반대인 16 → 9 → 4 → 1이 된다. head->next->data는 9이다. k가 0과 2인 노드(16, 4)만 더하므로 s = 20이다. 넣은 순서대로 1 → 4 → 9 → 16이라고 보면 4,10이 나온다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c06-q1",
   "conceptId": "gp1-u01-c06",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint f(int x) {\n    static int s = 0;\n    int t = 0;\n    s += x;\n    t += x;\n    return s * 10 + t;\n}\nint main(void) {\n    int i, total = 0;\n    for (i = 1; i <= 3; i++)\n        total += f(i);\n    printf(\"%d\\n\", total);\n    return 0;\n}",
   "answers": [
    [
     "106"
    ]
   ],
   "explanation": "s는 static이라 호출 사이에 값이 이어지고, t는 호출마다 0에서 시작한다. f(1)은 s = 1, t = 1로 11, f(2)는 s = 3, t = 2로 32, f(3)은 s = 6, t = 3으로 63을 반환한다. 합계는 11 + 32 + 63 = 106이다. s도 매번 0으로 초기화된다고 보면 66이 나온다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c06-q2",
   "conceptId": "gp1-u01-c06",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint x = 5;\nvoid g(void) { x += 2; }\nint h(int x) {\n    x *= 3;\n    return x;\n}\nint main(void) {\n    int y = h(x);\n    g();\n    {\n        int x = 100;\n        x++;\n        y += x;\n    }\n    printf(\"%d,%d\\n\", x, y);\n    return 0;\n}",
   "answers": [
    [
     "7,116"
    ]
   ],
   "explanation": "h(x)는 전역 x의 값 5를 매개변수 x로 복사받아 15를 반환하므로 y = 15이고 전역 x는 그대로이다. g()에는 같은 이름의 지역 변수가 없어 전역 x를 7로 바꾼다. 블록 안의 x는 새 지역 변수라 101이 되어 y = 116이 되고, 블록이 끝난 뒤의 x는 다시 전역 x(7)이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c06-q3",
   "conceptId": "gp1-u01-c06",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint cnt = 0;\nint fib(int n) {\n    cnt++;\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}\nint main(void) {\n    int r = fib(6);\n    printf(\"%d,%d\\n\", r, cnt);\n    return 0;\n}",
   "answers": [
    [
     "8,25"
    ]
   ],
   "explanation": "fib의 값은 0, 1, 1, 2, 3, 5, 8이므로 fib(6) = 8이다. 호출 횟수는 C(n) = C(n-1) + C(n-2) + 1, C(0) = C(1) = 1이므로 C(2) = 3, C(3) = 5, C(4) = 9, C(5) = 15, C(6) = 25이다. cnt는 전역 변수라 모든 호출 횟수가 누적된다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u01-c06-q4",
   "conceptId": "gp1-u01-c06",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과로 옳은 것은?",
   "code": "#include <stdio.h>\nvoid conv(int n, int b) {\n    if (n >= b) conv(n / b, b);\n    printf(\"%d\", n % b);\n}\nint main(void) {\n    conv(25, 2);\n    printf(\" \");\n    conv(25, 3);\n    return 0;\n}",
   "choices": [
    "10011 122",
    "11001 122",
    "10011 221",
    "11001 221"
   ],
   "answer": 3,
   "explanation": "conv는 n / b로 먼저 재귀 호출하고 돌아온 뒤 n % b를 출력하므로 가장 높은 자리부터 출력된다. 25 = 16 + 8 + 1이므로 2진수는 11001이고, 25 = 2 × 9 + 2 × 3 + 1이므로 3진수는 221이다. 나머지를 구한 순서 그대로 출력된다고 보면 10011과 122가 나온다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c06-q5",
   "conceptId": "gp1-u01-c06",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint cnt = 0;\nvoid hanoi(int n, char from, char to, char via) {\n    if (n == 0) return;\n    hanoi(n - 1, from, via, to);\n    cnt++;\n    if (cnt == 5) printf(\"%c%c\", from, to);\n    hanoi(n - 1, via, to, from);\n}\nint main(void) {\n    hanoi(3, 'A', 'C', 'B');\n    printf(\",%d\\n\", cnt);\n    return 0;\n}",
   "answers": [
    [
     "BA,7"
    ]
   ],
   "explanation": "원판 3개를 A에서 C로 옮기는 이동 순서는 A→C, A→B, C→B, A→C, B→A, B→C, A→C의 7번이다. cnt가 5가 되는 다섯 번째 이동이 B에서 A로의 이동이므로 BA가 출력되고, 끝난 뒤 cnt는 2³ - 1 = 7이다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u01-c06-q6",
   "conceptId": "gp1-u01-c06",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nvoid f(int n) {\n    if (n > 0) {\n        f(n - 1);\n        printf(\"%d\", n);\n        f(n - 2);\n    }\n}\nint main(void) {\n    f(4);\n    return 0;\n}",
   "answers": [
    [
     "1231412"
    ]
   ],
   "explanation": "f(n)은 f(n-1)을 끝낸 뒤 n을 출력하고 이어서 f(n-2)를 실행하며, 0 이하에서는 아무것도 출력하지 않는다. f(1)은 1, f(2)는 f(1)의 1과 2로 12, f(3)은 f(2)의 12, 3, f(1)의 1로 1231이다. f(4)는 f(3)의 1231, 4, f(2)의 12로 1231412이다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u01-c07-q1",
   "conceptId": "gp1-u01-c07",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    int a = 12, b = 10;\n    printf(\"%d,%d,%d,%d,%d\\n\", a & b, a | b, a ^ b, a >> 2, ~a);\n    return 0;\n}",
   "answers": [
    [
     "8,14,6,3,-13"
    ]
   ],
   "explanation": "12는 1100, 10은 1010이다. AND는 1000 = 8, OR는 1110 = 14, XOR는 0110 = 6이다. 12 >> 2는 11 = 3(12 ÷ 4의 몫)이고, ~12는 2의 보수 표현에서 -(12 + 1) = -13이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c07-q2",
   "conceptId": "gp1-u01-c07",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과로 옳은 것은?",
   "code": "#include <stdio.h>\nint main(void) {\n    int a[5] = {7, 3, 9, 1, 5};\n    int i, j, t;\n    for (i = 0; i < 2; i++)\n        for (j = 0; j < 4 - i; j++)\n            if (a[j] > a[j + 1]) {\n                t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;\n            }\n    for (i = 0; i < 5; i++)\n        printf(\"%d \", a[i]);\n    return 0;\n}",
   "choices": [
    "3 1 5 7 9",
    "1 3 5 7 9",
    "1 3 9 7 5",
    "3 7 1 5 9"
   ],
   "answer": 0,
   "explanation": "바깥 반복이 2번뿐이므로 버블 정렬 2회전 뒤의 상태를 묻는다. 1회전에서 7과 3, 9와 1, 9와 5가 교환되어 3 7 1 5 9가 되고, 2회전에서 7과 1, 7과 5가 교환되어 3 1 5 7 9가 된다. 1 3 9 7 5는 선택 정렬 2회전의 결과이고, 3 7 1 5 9는 1회전 뒤의 상태이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c07-q3",
   "conceptId": "gp1-u01-c07",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint gcd(int a, int b) {\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\nint main(void) {\n    int g = gcd(84, 36);\n    int l = 84 / g * 36;\n    printf(\"%d,%d\\n\", g, l);\n    return 0;\n}",
   "answers": [
    [
     "12,252"
    ]
   ],
   "explanation": "gcd(84, 36)에서 84 % 36 = 12이므로 gcd(36, 12)를 부르고, 36 % 12 = 0이므로 gcd(12, 0)이 12를 반환한다. 최소공배수는 84 / 12 × 36 = 7 × 36 = 252이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u01-c07-q4",
   "conceptId": "gp1-u01-c07",
   "type": "short",
   "stem": "다음 C 프로그램의 출력 결과를 쓰시오.",
   "code": "#include <stdio.h>\nint main(void) {\n    int n, d, s, cnt = 0, sum = 0;\n    for (n = 2; n <= 30; n++) {\n        s = 0;\n        for (d = 1; d < n; d++)\n            if (n % d == 0) s += d;\n        if (s == n) sum += n;\n        if (s == 1) cnt++;\n    }\n    printf(\"%d,%d\\n\", sum, cnt);\n    return 0;\n}",
   "answers": [
    [
     "34,10"
    ]
   ],
   "explanation": "s는 n에서 자기 자신을 뺀 약수의 합이다. s == n인 완전수는 30 이하에서 6과 28이므로 sum = 34이다. s == 1인 수는 약수가 1과 자기 자신뿐인 소수이며, 30 이하의 소수는 2, 3, 5, 7, 11, 13, 17, 19, 23, 29의 10개이다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u01-c07-q5",
   "conceptId": "gp1-u01-c07",
   "type": "mc",
   "stem": "다음 C 프로그램의 출력 결과로 옳은 것은?",
   "code": "#include <stdio.h>\nint st[5], top = -1;\nint qu[5], front = 0, rear = 0;\nvoid push(int x) { st[++top] = x; }\nint pop(void) { return st[top--]; }\nvoid enq(int x) { qu[rear++] = x; }\nint deq(void) { return qu[front++]; }\nint main(void) {\n    int i, a, b;\n    for (i = 1; i <= 4; i++) {\n        push(i);\n        enq(i);\n    }\n    pop();\n    deq();\n    push(pop() * 10);\n    enq(deq() * 10);\n    a = pop();\n    b = deq();\n    printf(\"%d %d %d %d\\n\", a, b, top, rear - front);\n    return 0;\n}",
   "choices": [
    "30 20 1 2",
    "30 3 2 2",
    "30 3 1 2",
    "20 3 1 3"
   ],
   "answer": 2,
   "explanation": "1~4를 넣으면 스택은 1, 2, 3, 4(top = 3), 큐도 1, 2, 3, 4이다. pop()으로 4가, deq()로 1이 빠진다. push(pop() * 10)은 3을 꺼내 30을 넣고, enq(deq() * 10)은 2를 꺼내 20을 맨 뒤에 넣어 큐는 3, 4, 20이 된다. a = pop()은 30, b = deq()는 맨 앞의 3이며, 이후 top = 1, 큐에 남은 개수는 rear - front = 5 - 3 = 2이다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u02-c01-q1",
   "conceptId": "gp1-u02-c01",
   "type": "short",
   "stem": "다음 Java 프로그램의 출력 결과를 쓰시오.",
   "code": "class A {\n    A() { System.out.print(\"A\"); }\n    A(int x) {\n        this();\n        System.out.print(x);\n    }\n}\nclass B extends A {\n    B() {\n        super(1);\n        System.out.print(\"B\");\n    }\n    B(int y) {\n        this();\n        System.out.print(y);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new B(2);\n    }\n}",
   "answers": [
    [
     "A1B2"
    ]
   ],
   "explanation": "new B(2)는 B(int y)를 부르고, 첫 줄 this()로 B()로 간다. B()는 super(1)로 A(int x)를 부르고, A(int x)는 this()로 A()를 불러 A가 가장 먼저 출력된다. 이어서 돌아오면서 A(int x)가 1, B()가 B, B(int y)가 2를 출력하므로 A1B2이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c01-q2",
   "conceptId": "gp1-u02-c01",
   "type": "short",
   "stem": "다음 Java 프로그램의 출력 결과를 쓰시오.",
   "code": "class P {\n    int a = 10;\n    P() {\n        System.out.print(a + \",\");\n        a = 20;\n    }\n}\nclass C extends P {\n    int b = a + 5;\n    C() {\n        System.out.print(b + \",\");\n        b = a * 2;\n        System.out.print(b);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new C();\n    }\n}",
   "answers": [
    [
     "10,25,40"
    ]
   ],
   "explanation": "new C()는 먼저 부모 P의 생성 과정을 끝낸다. P의 필드 a = 10이 초기화된 뒤 P()가 10,을 출력하고 a를 20으로 바꾼다. 부모 생성자가 끝난 뒤에야 C의 필드 초기화 b = a + 5가 실행되어 b = 25가 되고, C()가 25,를 출력한 뒤 b = 20 × 2 = 40을 출력한다. b가 부모 생성자보다 먼저 초기화된다고 보면 15가 나온다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u02-c01-q3",
   "conceptId": "gp1-u02-c01",
   "type": "short",
   "stem": "다음 Java 프로그램의 출력 결과를 쓰시오.",
   "code": "class Counter {\n    int n = 1;\n    Counter(int n) {\n        n = n + 5;\n        this.n = this.n + n;\n    }\n    Counter add(int n) {\n        this.n += n;\n        return this;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Counter c = new Counter(3);\n        c.add(2).add(1);\n        System.out.println(c.n);\n    }\n}",
   "answers": [
    [
     "12"
    ]
   ],
   "explanation": "필드 n이 1로 초기화된 뒤 생성자 본문이 실행된다. 생성자 안에서 이름만 쓴 n은 매개변수이므로 n = 3 + 5 = 8은 매개변수만 바꾸고, this.n = 1 + 8 = 9가 된다. add는 필드에 인수를 더하고 자기 자신(this)을 반환하므로 같은 객체에 2와 1이 차례로 더해져 12가 된다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c01-q4",
   "conceptId": "gp1-u02-c01",
   "type": "mc",
   "stem": "다음 Java 프로그램의 출력 결과로 옳은 것은?",
   "code": "class Printer {\n    void show(int x) { System.out.print(\"I\" + x + \" \"); }\n    void show(double x) { System.out.print(\"D\" + x + \" \"); }\n    void show(String s) { System.out.print(\"S\" + s + \" \"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Printer p = new Printer();\n        p.show('A');\n        p.show(5L);\n        p.show(3 + \"4\");\n        p.show(7 / 2);\n    }\n}",
   "choices": [
    "`IA D5.0 S34 I3`",
    "`I65 D5.0 S34 I3`",
    "`I65 I5 S34 I3`",
    "`I65 D5.0 S34 D3.5`"
   ],
   "answer": 1,
   "explanation": "'A'는 char라서 넓히기 변환으로 show(int)가 선택되고 매개변수 x는 65이다. 5L은 long이므로 show(int)로는 받을 수 없고(좁히기) show(double)이 넓히기로 받아 5.0이 출력된다. 3 + \"4\"는 문자열 34이므로 show(String), 7 / 2는 정수 나눗셈 결과 3이므로 show(int)가 선택된다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c01-q5",
   "conceptId": "gp1-u02-c01",
   "type": "mc",
   "stem": "다음 중 컴파일 오류가 발생하는 것은? (각 보기는 두 클래스의 정의이다)",
   "choices": [
    "`class A { A(int x) { } }  class B extends A { B() { } }`",
    "`class A { A(int x) { } }  class B extends A { B() { super(5); } }`",
    "`class A { }  class B extends A { B(int x) { } }`",
    "`class A { A() { } A(int x) { this(); } }  class B extends A { }`"
   ],
   "answer": 0,
   "explanation": "B() 안에 this(...)나 super(...)가 없으면 super()가 자동으로 들어간다. 그런데 A는 A(int x)만 직접 정의했으므로 기본 생성자 A()가 만들어지지 않아 super()가 부를 생성자가 없어 컴파일 오류가 난다. A에 생성자가 하나도 없으면 기본 생성자가 자동으로 생기고, super(5)로 직접 부르거나 A()를 직접 정의한 경우는 오류가 없다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c01-q6",
   "conceptId": "gp1-u02-c01",
   "type": "short",
   "stem": "다음 Java 프로그램의 출력 결과를 쓰시오.",
   "code": "class Base {\n    int v;\n    Base(int v) {\n        this.v = v;\n        System.out.print(\"B\" + v);\n    }\n}\nclass Derived extends Base {\n    int w;\n    Derived() {\n        this(3);\n        System.out.print(\"D\" + w);\n    }\n    Derived(int k) {\n        super(k * 2);\n        w = v + k;\n        System.out.print(\"E\");\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new Derived();\n    }\n}",
   "answers": [
    [
     "B6ED9"
    ]
   ],
   "explanation": "new Derived()는 this(3)으로 Derived(int k)에 넘어가고, 그 첫 줄 super(6)으로 Base(6)이 실행되어 v = 6이 되고 B6이 출력된다. 이어서 Derived(int k)의 본문이 w = 6 + 3 = 9로 만들고 E를 출력한다. 마지막으로 Derived()로 돌아와 D와 w의 값 9를 출력하므로 B6ED9이다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u02-c02-q1",
   "conceptId": "gp1-u02-c02",
   "type": "short",
   "stem": "다음 Java 프로그램의 출력 결과를 쓰시오.",
   "code": "class A {\n    int x = 1;\n    int getX() { return x; }\n    int show() { return x * 10; }\n}\nclass B extends A {\n    int x = 2;\n    int getX() { return x; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        A a = new B();\n        System.out.println(a.x + \",\" + a.getX() + \",\" + a.show() + \",\" + ((B) a).x);\n    }\n}",
   "answers": [
    [
     "1,2,10,2"
    ]
   ],
   "explanation": "a.x는 선언 타입 A의 필드이므로 1이다. getX()는 B가 오버라이딩했으므로 실제 객체 B의 메서드가 실행되어 B의 x인 2를 반환한다. show()는 A에만 정의되어 있고 그 안의 x는 A의 x이므로 1 × 10 = 10이다. ((B) a).x는 선언 타입이 B가 되어 2이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c02-q2",
   "conceptId": "gp1-u02-c02",
   "type": "short",
   "stem": "다음 Java 프로그램의 출력 결과를 쓰시오.",
   "code": "class P {\n    static String s() { return \"PS\"; }\n    String i() { return \"PI\"; }\n}\nclass C extends P {\n    static String s() { return \"CS\"; }\n    String i() { return \"CI\"; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        P p = new C();\n        System.out.println(p.s() + p.i());\n    }\n}",
   "answers": [
    [
     "PSCI"
    ]
   ],
   "explanation": "static 메서드 s()는 오버라이딩되지 않고 가려질 뿐이므로 변수 p의 선언 타입 P의 s()가 호출되어 PS가 된다. 인스턴스 메서드 i()는 오버라이딩되었으므로 실제 객체 C의 i()가 실행되어 CI가 된다. 따라서 PSCI이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c02-q3",
   "conceptId": "gp1-u02-c02",
   "type": "mc",
   "stem": "다음 Java 프로그램의 출력 결과로 옳은 것은?",
   "code": "class Parent {\n    Parent() { show(); }\n    void show() { System.out.print(\"P\"); }\n}\nclass Child extends Parent {\n    int n = 7;\n    Child() { show(); }\n    void show() { System.out.print(n); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new Child();\n    }\n}",
   "choices": [
    "P7",
    "77",
    "70",
    "07"
   ],
   "answer": 3,
   "explanation": "new Child()는 먼저 Parent()를 실행하고, 그 안의 show()는 동적 바인딩으로 Child의 show()가 실행된다. 이 시점에는 Child의 필드 초기화 n = 7이 아직 실행되지 않아 n은 기본값 0이므로 0이 출력된다. 부모 생성자가 끝난 뒤 n = 7이 되고 Child()의 show()가 7을 출력해 07이다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u02-c02-q4",
   "conceptId": "gp1-u02-c02",
   "type": "short",
   "stem": "다음 Java 프로그램의 출력 결과를 쓰시오.",
   "code": "class Shape {\n    int area() { return 0; }\n}\nclass Rect extends Shape {\n    int w, h;\n    Rect(int w, int h) { this.w = w; this.h = h; }\n    int area() { return w * h; }\n}\nclass Square extends Rect {\n    Square(int s) { super(s, s); }\n    int area() { return super.area() + 1; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Shape[] arr = { new Rect(2, 3), new Square(3), new Shape() };\n        int sum = 0;\n        for (int i = 0; i < arr.length; i++)\n            sum += arr[i].area();\n        System.out.println(sum);\n    }\n}",
   "answers": [
    [
     "16"
    ]
   ],
   "explanation": "배열 원소의 선언 타입은 Shape이지만 area()는 실제 객체의 것이 실행된다. Rect(2, 3)은 6이다. Square(3)은 super(3, 3)으로 w = h = 3이 되고, super.area()가 Rect의 area()로 9를 반환한 뒤 1을 더해 10이다. Shape는 0이므로 합은 16이다.",
   "difficulty": 2
  },
  {
   "id": "gp1-u02-c02-q5",
   "conceptId": "gp1-u02-c02",
   "type": "short",
   "stem": "다음 Java 프로그램의 출력 결과를 쓰시오.",
   "code": "class P {\n    int f(int n) {\n        if (n <= 0) return 0;\n        return n + f(n - 1);\n    }\n}\nclass C extends P {\n    int f(int n) {\n        if (n <= 0) return 0;\n        return n * 2 + super.f(n - 1);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        P p = new C();\n        System.out.println(p.f(3) + \",\" + new P().f(3));\n    }\n}",
   "answers": [
    [
     "10,6"
    ]
   ],
   "explanation": "p의 실제 객체는 C이므로 C.f(3) = 6 + super.f(2)이다. P.f(2)는 2 + f(1)인데 이 f(1)은 this.f(1)이라 다시 C.f(1) = 2 + super.f(0) = 2 + 0 = 2가 된다. 따라서 P.f(2) = 4, C.f(3) = 10이다. new P().f(3)은 실제 객체가 P이므로 3 + 2 + 1 + 0 = 6이다.",
   "difficulty": 3
  },
  {
   "id": "gp1-u02-c02-q6",
   "conceptId": "gp1-u02-c02",
   "type": "mc",
   "stem": "다음 Java 프로그램의 출력 결과로 옳은 것은?",
   "code": "class Animal {\n    String who() { return \"A\"; }\n}\nclass Dog extends Animal {\n    String who() { return \"D\"; }\n}\nclass Vet {\n    String treat(Animal a) { return \"va\" + a.who(); }\n    String treat(Dog d) { return \"vd\" + d.who(); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Animal x = new Dog();\n        Dog y = new Dog();\n        Vet v = new Vet();\n        System.out.println(v.treat(x) + \" \" + v.treat(y));\n    }\n}",
   "choices": [
    "vdD vdD",
    "vaD vdD",
    "vaA vdD",
    "vaD vaD"
   ],
   "answer": 1,
   "explanation": "treat는 오버로딩되어 있어 인수의 선언 타입으로 고른다. x는 Animal로 선언되었으므로 treat(Animal)이, y는 Dog로 선언되었으므로 treat(Dog)이 선택된다. 그 안의 who()는 오버라이딩된 메서드라 실제 객체 Dog의 것이 실행되어 둘 다 D가 붙는다. 따라서 vaD vdD이다.",
   "difficulty": 3
  }
 ]
}
);
