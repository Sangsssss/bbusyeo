window.BB_CONTENT.push(
{
 "file": "aw-d",
 "concepts": [
  {
   "id": "ap1-u01-c05",
   "summary": "가로로 긴 표, JSON 문자열, 시각 기록처럼 바로 분석할 수 없는 자료를 여러 단계로 이어서 정리하는 방법이다. 단계마다 행 수를 확인하는 습관과 시차·결측 대치에서 누수를 막는 것이 핵심이다.",
   "body": "## 상황별 도구\n| 자료의 모습 | 할 일 | 도구 |\n|---|---|---|\n| 연도·월이 열 이름으로 늘어서 있다 | 세로로 길게 | `melt` |\n| 항목이 행에 쌓여 있다 | 항목을 열로 | `pivot_table`, `unstack` |\n| 열 이름이 두 층(MultiIndex)이다 | 한 층으로 합치기 | `'_'.join` |\n| 한 칸에 JSON 문자열이 있다 | 열로 펼치기 | `json.loads` → `pd.json_normalize` |\n| 한 칸에 리스트가 있다 | 원소마다 한 행으로 | `explode` |\n| 한 칸에 글자와 숫자가 섞여 있다 | 일부만 뽑기 | `str.extract` (정규식) |\n| 시각이 들쭉날쭉하다 | 일정한 간격으로 모으기 | `resample` |\n\n`unstack` 은 행 색인의 가장 안쪽 층을 열로 올리고, `stack` 은 반대로 열을 행 색인으로 내린다.\n\n## melt → extract → pivot\n```\nimport pandas as pd\nwide = pd.DataFrame({'store': ['A', 'B'],\n                     'sales_2024': [100, 80], 'sales_2025': [120, 60],\n                     'cost_2024': [70, 50], 'cost_2025': [90, 45]})\nlong = wide.melt(id_vars='store', var_name='key', value_name='won')\nlong[['item', 'year']] = long['key'].str.extract(r'(\\w+)_(\\d{4})')\nt = long.pivot_table(index=['store', 'year'], columns='item', values='won').reset_index()\nt['profit'] = t['sales'] - t['cost']\nprint(long.shape)\nprint(t[['store', 'year', 'profit']].values.tolist())\n```\n실행 결과:\n\n```\n(8, 5)\n[['A', '2024', 30.0], ['A', '2025', 30.0], ['B', '2024', 30.0], ['B', '2025', 15.0]]\n```\n`melt` 뒤의 행 수는 **원래 행 수 × 녹인 열 수**(2×4 = 8)이고, 열은 `id_vars` 에 이름 열과 값 열 2개가 붙는다. `str.extract` 는 괄호로 묶은 부분마다 열을 하나씩 만들며, 결과는 **문자열**이므로 계산하려면 `astype(int)` 로 바꾼다.\n\n집계 함수를 여러 개 쓰면 열이 두 층이 된다. `g.columns = ['_'.join(c) for c in g.columns]` 로 `won_mean` 처럼 합친다.\n\n## JSON 문자열 열 펼치기\n```\nimport json\nlog = pd.DataFrame({'id': [1, 2],\n    'info': ['{\"age\": 30, \"addr\": {\"city\": \"서울\"}, \"tags\": [\"a\", \"b\"]}',\n             '{\"age\": 41, \"addr\": {\"city\": \"부산\"}, \"tags\": [\"c\"]}']})\ninfo = pd.json_normalize(log['info'].apply(json.loads).tolist())\nd = pd.concat([log[['id']], info], axis=1)\nprint(list(d.columns))\nprint(d.explode('tags')[['id', 'tags']].values.tolist())\n```\n실행 결과:\n\n```\n['id', 'age', 'tags', 'addr.city']\n[[1, 'a'], [1, 'b'], [2, 'c']]\n```\n`json.loads` 가 문자열을 딕셔너리로 바꾸고, `json_normalize` 가 안쪽 딕셔너리를 `addr.city` 처럼 점으로 이은 열로 편다. 리스트는 그대로 남으므로 `explode` 로 푼다. 옆으로 붙이는 `concat` 은 색인을 기준으로 맞추므로, 앞에서 행을 걸러 냈다면 먼저 `reset_index(drop=True)` 를 한다.\n\n## 병합하기 전에 중복 점검\n양쪽 표에 같은 키가 2행, 3행 있으면 병합 결과는 2×3 = 6행으로 불어난다.\n\n- 점검: `df.duplicated(subset=['store', 'date']).sum()` 이 0인지 본다.\n- 강제: `merge(..., validate='many_to_one')` 은 오른쪽 키가 중복이면 오류를 낸다.\n- 확인: `indicator=True` 는 짝을 찾았는지 알려 주는 `_merge` 열을 만든다.\n\n## 시간 자료: resample, transform, lag\n```\ns = pd.DataFrame({'when': pd.to_datetime(['2026-03-01 09:10', '2026-03-01 18:30', '2026-03-03 11:00']),\n                  'won': [10, 20, 40]}).set_index('when')\nprint(s['won'].resample('D').sum().tolist())\nprint(s['won'].resample('D').mean().tolist())\n```\n실행 결과:\n\n```\n[30, 0, 40]\n[15.0, nan, 40.0]\n```\n기록이 없는 날도 행으로 생긴다. 이때 **합계는 0, 평균은 결측값**이다.\n\n- `groupby('store')['won'].transform('mean')` 은 원래 행 수를 지키므로 집단 평균과의 차이를 바로 열로 만들 수 있다.\n- 시차(lag) 특성은 정렬한 뒤 집단마다 민다: `df.sort_values(['store', 'date']).groupby('store')['won'].shift(1)`. `groupby` 를 빼면 다른 매장의 값이 넘어온다.\n- 이동평균 특성은 `shift(1)` 을 먼저 하고 `rolling` 을 해야 예측할 시점의 값이 섞이지 않는다.\n\n## 다른 열을 이용한 결측 대치\n| 도구 | 방식 |\n|---|---|\n| `KNNImputer(n_neighbors=k)` | 값이 있는 열로 거리를 재어 가까운 k개 행의 평균으로 채운다 |\n| `IterativeImputer()` | 결측이 있는 열을 다른 열로 회귀해 예측값으로 채우기를 되풀이한다 |\n\n```\nimport numpy as np\nfrom sklearn.impute import KNNImputer\nX = [[1, 5], [2, 7], [4, np.nan], [5, 11], [9, 30]]\nprint(KNNImputer(n_neighbors=2).fit_transform(X)[2].tolist())\n```\n실행 결과:\n\n```\n[4.0, 9.0]\n```\n첫 열이 4에 가까운 행은 5와 2이므로 (11+7)/2 = 9이다. 거리를 쓰므로 단위가 다르면 먼저 스케일링하고, `fit` 은 훈련 데이터에만 한다. `IterativeImputer` 는 버전에 따라 `from sklearn.experimental import enable_iterative_imputer` 를 먼저 적어야 불러올 수 있다.\n\n> 보고서에는 단계마다 `shape` 와 결측 수를 찍어 \"병합 전 1,000행, 병합 후 1,000행\"처럼 적으면 처리 과정을 증명할 수 있다.",
   "keyPoints": [
    "melt 뒤의 행 수는 원래 행 수 × 녹인 열 수이다.",
    "JSON 문자열 열은 json.loads로 딕셔너리로 바꾼 뒤 pd.json_normalize로 펼치고, 리스트는 explode로 행을 나눈다.",
    "병합 키가 양쪽에서 중복되면 행 수가 곱으로 늘어나므로 duplicated나 validate로 먼저 점검한다.",
    "resample로 생긴 빈 구간은 합계가 0, 평균이 결측값이다.",
    "lag 특성은 시간순으로 정렬한 뒤 groupby 안에서 shift 한다.",
    "KNNImputer는 가까운 k개 행의 평균으로 채우며, 스케일링한 뒤 훈련 데이터에만 fit 한다."
   ],
   "sources": [
    {
     "title": "pandas 사용자 안내서: Reshaping and pivot tables",
     "url": "https://pandas.pydata.org/docs/user_guide/reshaping.html"
    },
    {
     "title": "scikit-learn 사용자 안내서: Imputation of missing values",
     "url": "https://scikit-learn.org/stable/modules/impute.html"
    },
    {
     "title": "데이터자격검정 ADP 실기 출제 유형과 답안 고려사항",
     "url": "https://www.dataq.or.kr/www/sub/a_05.do"
    }
   ]
  },
  {
   "id": "ap1-u01-c06",
   "summary": "EDA부터 주성분분석, 군집분석, 이상치 탐지까지 코드로 구하고 출력값을 문장으로 해석하는 개념이다. 표준화를 먼저 하는지, 출력의 -1이 무엇을 뜻하는지, 주성분과 군집의 수를 무엇으로 정했는지가 채점 포인트가 되기 쉽다.",
   "body": "## EDA 결과는 세 가지를 붙여 쓴다\n그림이나 표만 내지 말고 **본 것(숫자) → 뜻 → 다음 처리** 순서로 쓴다.\n\n| 본 것 | 문장 예 |\n|---|---|\n| 왜도 2.8 | \"금액은 오른쪽으로 길게 치우쳐(왜도 2.8) 로그 변환한 뒤 모형에 넣는다.\" |\n| 상관계수 0.96 | \"두 변수의 상관이 0.96이라 다중공선성이 의심되므로 VIF를 확인한다.\" |\n| 집단별 중앙값 차이 | \"이탈 고객의 이용 기간 중앙값이 짧아 주요 예측 변수로 본다.\" |\n\n## VIF로 다중공선성 확인\n```\nimport pandas as pd\nimport statsmodels.api as sm\nfrom sklearn.datasets import load_iris\nfrom statsmodels.stats.outliers_influence import variance_inflation_factor\nX = load_iris(as_frame=True).data\nX.columns = ['sl', 'sw', 'pl', 'pw']      # 꽃받침 길이·너비, 꽃잎 길이·너비\nXc = sm.add_constant(X)\nfor i in range(1, Xc.shape[1]):\n    print(Xc.columns[i], round(float(variance_inflation_factor(Xc.values, i)), 1))\n```\n실행 결과:\n\n```\nsl 7.1\nsw 2.1\npl 31.3\npw 16.1\n```\n`add_constant` 로 상수항을 넣고 계산하며 `const` 의 VIF는 해석하지 않는다. 한꺼번에 지우지 말고 **가장 큰 변수 하나를 뺀 뒤 다시 계산**한다.\n\n## 표준화한 뒤 PCA\n```\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nZ = StandardScaler().fit_transform(X)\npca = PCA().fit(Z)\nprint(pca.explained_variance_ratio_.round(3))\nprint(pca.explained_variance_ratio_.cumsum().round(3))\nprint(pca.components_.shape)\n```\n실행 결과:\n\n```\n[0.73  0.229 0.037 0.005]\n[0.73  0.958 0.995 1.   ]\n(4, 4)\n```\n- `explained_variance_ratio_` 는 주성분마다 설명하는 분산의 비율이다. 누적 비율이 80~90%쯤 되는 곳이나 스크리 그림이 꺾이는 곳에서 개수를 정하고, 어떤 기준을 썼는지 적는다. 위에서는 2개로 약 95.8%를 설명한다.\n- `components_` 는 **행이 주성분, 열이 원래 변수**인 계수표이다. 절댓값이 큰 변수로 주성분의 뜻을 붙인다. 부호 전체가 뒤집혀 나와도 같은 주성분이다.\n- `PCA(n_components=0.9)` 처럼 소수를 주면 누적 비율이 그만큼 되는 개수를 알아서 고른다.\n\n## 군집 수 정하기\n```\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nfor k in [2, 3, 4]:\n    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(Z)\n    print(k, round(km.inertia_, 1), round(float(silhouette_score(Z, km.labels_)), 2))\n```\n실행 결과:\n\n```\n2 222.4 0.58\n3 139.8 0.46\n4 114.1 0.39\n```\n- **엘보**: `inertia_`(군집 안 제곱 거리 합)는 k가 늘면 계속 줄어든다. 가장 작은 값이 아니라 **줄어드는 폭이 급히 작아지는 지점**을 고른다.\n- **실루엣**: 한 점의 값은 (b-a)/max(a, b)이다. a는 같은 군집과의 평균 거리, b는 가장 가까운 다른 군집과의 평균 거리이다. -1에서 1 사이이고 평균이 클수록 좋다. 위에서는 k=2가 가장 높다.\n- 두 기준이 엇갈리면 군집의 크기와 해석 가능성까지 보고 고른 이유를 쓴다.\n\n## 계층적 군집과 DBSCAN\n| 도구 | 군집 수를 정하는 법 | 읽는 법 |\n|---|---|---|\n| `linkage(Z, 'ward')` → `fcluster` | `fcluster(L, t=3, criterion='maxclust')` 는 최대 3개로, `criterion='distance'` 는 거리 t 이하에서 합쳐진 것끼리 묶는다 | `linkage` 결과의 셋째 열이 합쳐진 거리이고, 군집 번호는 1부터다 |\n| `DBSCAN(eps, min_samples)` | 정하지 않는다. 반경 `eps` 안에 자신을 포함해 `min_samples` 개 이상이면 핵심점 | 번호는 0부터이고 **-1은 잡음**이다 |\n\n```\nimport numpy as np\nfrom sklearn.cluster import DBSCAN\nx = np.array([[1], [2], [3], [10], [11], [12], [30]])\nprint(DBSCAN(eps=1.5, min_samples=2).fit_predict(x))\n```\n실행 결과:\n\n```\n[ 0  0  0  1  1  1 -1]\n```\n\n## 군집 프로파일\n군집 번호는 이름표일 뿐이다. **표준화하기 전의 원래 값**으로 `X.groupby(km.labels_).mean()` 과 군집 크기를 구해 \"꽃잎이 짧고 좁은 군집\"처럼 이름을 붙이고, 군집마다 할 일을 제안한다.\n\n## 이상치 탐지\n| 모형 | 원리 | 주의 |\n|---|---|---|\n| `IsolationForest` | 무작위로 나눌 때 **적은 횟수로 홀로 떨어지면** 이상치 | `contamination` 은 이상치로 볼 비율 |\n| `LocalOutlierFactor` | 이웃보다 **주변 밀도가 낮으면** 이상치 | 새 자료에 `predict` 하려면 `novelty=True` |\n\n두 모형 모두 **이상치를 -1, 정상을 1**로 돌려준다. `contamination=0.05` 로 200행을 학습하면 그 200행 가운데 약 10행이 -1이 된다. 비율을 사람이 정한 것이므로 \"이상치가 5%임을 발견했다\"고 쓰면 안 된다.\n\n> 기억: PCA·KMeans·DBSCAN·LOF는 거리나 분산을 쓰므로 표준화부터. -1은 DBSCAN에서 잡음, 이상치 모형에서 이상치.",
   "keyPoints": [
    "EDA 결과는 숫자, 그 뜻, 다음 처리의 순서로 서술한다.",
    "VIF는 상수항을 넣고 계산하며, 가장 큰 변수부터 하나씩 빼고 다시 계산한다.",
    "explained_variance_ratio_의 누적합으로 주성분 수를 정하고, components_의 행은 주성분, 열은 변수이다.",
    "inertia_는 k가 늘면 계속 줄어들므로 꺾이는 지점을 보고, 실루엣 평균은 클수록 좋다.",
    "DBSCAN의 -1은 잡음이고, IsolationForest와 LOF의 -1은 이상치이다.",
    "군집 프로파일은 표준화하기 전의 원래 단위로 평균과 크기를 비교해 쓴다."
   ],
   "sources": [
    {
     "title": "scikit-learn 사용자 안내서: Clustering",
     "url": "https://scikit-learn.org/stable/modules/clustering.html"
    },
    {
     "title": "scikit-learn 사용자 안내서: Novelty and Outlier Detection",
     "url": "https://scikit-learn.org/stable/modules/outlier_detection.html"
    },
    {
     "title": "데이터자격검정 ADP 실기 출제 유형과 답안 고려사항",
     "url": "https://www.dataq.or.kr/www/sub/a_05.do"
    }
   ]
  },
  {
   "id": "ap1-u02-c06",
   "summary": "양성이 드문 분류 문제에서 불균형을 다루는 방법과, 잘못 예측했을 때의 비용이나 순이익을 기준으로 임계값을 정하는 방법이다. 샘플링은 훈련 데이터에만 적용하고, 임계값은 검증 데이터에서 고른다.",
   "body": "## 불균형이라고 판단한 근거 쓰기\n먼저 `y.value_counts(normalize=True)` 로 비율을 보인다. 양성이 3%라면 모두 음성으로 예측해도 정확도가 97%이므로, **정확도 대신 재현율·정밀도·F1·PR 곡선으로 평가한다**고 적는다.\n\n## 다루는 방법\n| 방법 | 하는 일 | 주의 |\n|---|---|---|\n| `class_weight='balanced'` | 자료는 그대로 두고 적은 범주의 오차에 큰 가중치를 준다 | 가장 간단하다 |\n| 과소표집(언더샘플링, Undersampling) | 많은 범주를 덜어 낸다 | 정보를 잃는다 |\n| 과대표집(오버샘플링, Oversampling) | 적은 범주를 복제하거나 만들어 늘린다 | 과대적합에 주의한다 |\n| SMOTE | 적은 범주의 점과 그 이웃을 잇는 선 위에 **새 점을 만든다** | 이웃 수(기본 5)보다 적은 범주의 행이 많아야 한다 |\n| 임계값 조정 | 확률은 그대로 두고 판정 기준만 바꾼다 | 다시 학습하지 않아도 된다 |\n\n```\nimport numpy as np\nfrom collections import Counter\nfrom imblearn.over_sampling import SMOTE\nX = np.arange(40).reshape(-1, 1) * 1.0\ny = np.array([0] * 30 + [1] * 10)\n_, y1 = SMOTE(random_state=0).fit_resample(X, y)\n_, y2 = SMOTE(sampling_strategy=0.5, random_state=0).fit_resample(X, y)\nprint(Counter(y1.tolist()), Counter(y2.tolist()))\n```\n실행 결과:\n\n```\nCounter({0: 30, 1: 30}) Counter({0: 30, 1: 15})\n```\n기본값은 두 범주의 수를 같게 만든다. `sampling_strategy=0.5` 는 적은 범주를 많은 범주의 0.5배까지 늘린다.\n\n## 샘플링은 훈련 데이터에만\n전체에 SMOTE를 적용한 뒤 나누면, 검증 데이터의 점을 이용해 만든 점이 훈련에 들어가 성능이 부풀려진다. 검증 데이터의 범주 비율도 실제와 달라진다. 순서는 **분할 → 훈련 데이터만 샘플링 → 학습 → 원래 비율의 검증 데이터로 평가**이다.\n\n교차검증에서는 `imblearn.pipeline` 의 `Pipeline` 으로 묶는다. 겹마다 훈련 부분에만 샘플링하고, 예측할 때는 샘플링 단계를 건너뛴다. scikit-learn의 `Pipeline` 에는 SMOTE를 넣을 수 없다. imblearn이 시험 환경에 없으면 `class_weight` 와 임계값 조정으로 대신한다.\n\n```\nfrom imblearn.pipeline import Pipeline\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score\npipe = Pipeline([('smote', SMOTE(random_state=0)), ('clf', LogisticRegression())])\nprint(len(cross_val_score(pipe, X, y, cv=5, scoring='average_precision')))\n```\n실행 결과:\n\n```\n5\n```\n\n## 정밀도-재현율 곡선\n임계값을 낮추면 양성으로 판정하는 수가 늘어 재현율은 오르거나 그대로이고, 정밀도는 대체로 내려간다. `precision_recall_curve(y, prob)` 가 임계값별 값을, `average_precision_score(y, prob)` 가 곡선의 요약값(AP)을 준다. 무작위로 예측할 때의 AP는 **양성 비율**쯤이다. 양성이 3%인 자료에서 AP 0.30은 기준선의 10배이다.\n\n## 비용이 가장 작은 임계값 찾기\n총비용 = FP 수 × FP 비용 + FN 수 × FN 비용\n\n```\ny_val = np.array([0, 0, 0, 0, 0, 0, 1, 0, 1, 1])\nprob  = np.array([0.05, 0.1, 0.2, 0.3, 0.35, 0.45, 0.4, 0.6, 0.7, 0.9])\ndef cost(t, c_fp=1, c_fn=5):\n    pred = (prob >= t).astype(int)\n    fp = ((pred == 1) & (y_val == 0)).sum()\n    fn = ((pred == 0) & (y_val == 1)).sum()\n    return int(fp * c_fp + fn * c_fn)\nres = {t: cost(t) for t in [0.3, 0.4, 0.5, 0.7]}\nprint(res, min(res, key=res.get))\n```\n실행 결과:\n\n```\n{0.3: 4, 0.4: 2, 0.5: 6, 0.7: 5} 0.4\n```\n기본값 0.5에서는 FP 1건과 FN 1건이라 1 + 5 = 6이지만, 0.4로 낮추면 FP 2건뿐이라 2가 된다. 실제로는 `np.arange(0.01, 1, 0.01)` 처럼 촘촘히 바꾸고 비용 곡선을 그린다.\n\n확률이 정확하고 맞힌 경우의 비용이 0이라면, 이론상 기준은 다음과 같다.\n\n`임계값 = FP 비용 ÷ (FP 비용 + FN 비용)`\n\n놓치는 비용(FN)이 클수록 임계값은 낮아진다. 가중치나 샘플링을 쓰면 확률이 양성 쪽으로 커지므로 이 식을 그대로 쓰지 말고 검증 데이터에서 찾는다. 임계값을 고른 자료로 성능까지 보고하면 낙관적이므로, **검증에서 고르고 테스트에서 한 번만 평가**한다.\n\n## 순이익 기준\n캠페인처럼 맞히면 이익이 나는 문제는 순이익이 가장 큰 임계값을 고른다.\n\n`순이익 = TP × 건당 순이익 - FP × 건당 비용`\n\n## 샘플링 전후 비교 서술\n\"SMOTE 적용 뒤 재현율은 0.42에서 0.71로 올랐고 정밀도는 0.66에서 0.48로 내렸다. 이탈 고객을 놓치는 손실이 더 크므로 적용한 모형을 택한다\"처럼 **얻은 것, 잃은 것, 고른 이유**를 함께 쓴다.\n\n> 기억: 나누고 나서 늘린다. 놓치면 비쌀수록 임계값은 낮춘다.",
   "keyPoints": [
    "양성이 드물면 정확도 대신 재현율, 정밀도, F1, PR 곡선으로 평가한다.",
    "SMOTE는 적은 범주의 점과 그 이웃 사이에 새 점을 만들며, 분할한 뒤 훈련 데이터에만 적용한다.",
    "교차검증에서 샘플링은 imblearn.pipeline의 Pipeline으로 묶어 누수를 막는다.",
    "총비용은 FP 수 × FP 비용 + FN 수 × FN 비용이며, 이 값이 가장 작은 임계값을 검증 데이터에서 찾는다.",
    "확률이 정확할 때 이론상 임계값은 FP 비용 ÷ (FP 비용 + FN 비용)이다.",
    "무작위 예측의 평균 정밀도(AP)는 양성 비율과 비슷하다."
   ],
   "sources": [
    {
     "title": "imbalanced-learn 문서: Common pitfalls and recommended practices",
     "url": "https://imbalanced-learn.org/stable/common_pitfalls.html"
    },
    {
     "title": "scikit-learn 사용자 안내서: Tuning the decision threshold",
     "url": "https://scikit-learn.org/stable/modules/classification_threshold.html"
    }
   ]
  },
  {
   "id": "ap1-u02-c07",
   "summary": "여러 모형을 같은 조건에서 교차검증해 비교하고, 고른 이유를 근거와 함께 쓰는 개념이다. 자료에 맞는 분할기, 파이프라인, 규제 회귀의 alpha 탐색, 통계 모형과 예측 모형의 목적 차이, 순열 중요도와 SHAP 해석을 다룬다.",
   "body": "## 자료에 맞는 분할기\n| 분할기 | 쓰는 때 |\n|---|---|\n| `KFold` | 일반 회귀. 기본은 섞지 않으므로 행이 정렬돼 있으면 `shuffle=True` |\n| `StratifiedKFold` | 분류. 겹마다 범주 비율을 비슷하게 맞춘다 |\n| `GroupKFold` | 같은 고객·환자의 행이 여러 개. 한 사람이 훈련과 검증에 나뉘지 않게 한다 |\n| `TimeSeriesSplit` | 시간 순서가 있는 자료. 언제나 **과거로 학습해 미래를 검증**한다 |\n\n```\nfrom sklearn.model_selection import TimeSeriesSplit\nfor tr, va in TimeSeriesSplit(n_splits=3).split(range(12)):\n    print(len(tr), va.tolist())\n```\n실행 결과:\n\n```\n3 [3, 4, 5]\n6 [6, 7, 8]\n9 [9, 10, 11]\n```\n검증 크기는 기본으로 `전체 행 수 // (n_splits + 1)` 이고, 훈련 구간은 점점 길어진다.\n\n## 전처리까지 묶어 비교하기\n겹마다 전처리를 새로 학습해야 누수가 없다. `ColumnTransformer` 로 열마다 다른 전처리를 정하고 `Pipeline` 으로 모형과 잇는다.\n\n```\nimport pandas as pd\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.linear_model import Ridge\nfrom sklearn.model_selection import GridSearchCV, KFold\nX = pd.DataFrame({'area': [10, 20, 30, 40, 50, 60], 'city': ['a', 'b', 'a', 'b', 'a', 'b']})\ny = [12, 25, 31, 46, 52, 65]\nprep = ColumnTransformer([('num', StandardScaler(), ['area']),\n                          ('cat', OneHotEncoder(handle_unknown='ignore'), ['city'])])\npipe = Pipeline([('prep', prep), ('model', Ridge())])\ncv = KFold(n_splits=3, shuffle=True, random_state=0)\ngs = GridSearchCV(pipe, {'model__alpha': [0.01, 0.1, 1, 10]}, cv=cv,\n                  scoring='neg_root_mean_squared_error').fit(X, y)\nprint(prep.fit_transform(X).shape, list(gs.best_params_))\n```\n실행 결과:\n\n```\n(6, 3) ['model__alpha']\n```\n파이프라인 안의 값은 **단계 이름 + 밑줄 두 개 + 인자 이름**으로 가리킨다. 모형끼리 비교할 때는 같은 `cv` 객체를 써서 같은 겹으로 잰다.\n\n## 규제 회귀: alpha 탐색과 계수\nscikit-learn의 `alpha` 는 벌점의 세기 λ이다. 계수의 크기로 벌점을 매기므로 표준화가 먼저다.\n\n```\nfrom sklearn.datasets import load_diabetes\nfrom sklearn.linear_model import Lasso\nd = load_diabetes()\nZ = StandardScaler().fit_transform(d.data)        # 변수 10개\nfor a in [0.1, 5, 20]:\n    lasso, ridge = Lasso(alpha=a).fit(Z, d.target), Ridge(alpha=a).fit(Z, d.target)\n    print(a, (lasso.coef_ != 0).sum(), (ridge.coef_ != 0).sum())\n```\n실행 결과:\n\n```\n0.1 9 10\n5 5 10\n20 3 10\n```\n라쏘는 `alpha` 가 커질수록 0이 되는 계수가 늘어 변수가 줄지만, 릿지는 줄이기만 하고 모두 남긴다. `ElasticNet` 의 `l1_ratio` 는 L1의 비중으로 1이면 라쏘와 같다. `LassoCV`, `RidgeCV`, `ElasticNetCV` 는 교차검증으로 `alpha` 를 골라 `alpha_` 에 담는다. 벌점으로 줄인 계수는 편향이 있으므로 크기를 효과의 추정값으로 단정하지 않는다.\n\n곡선 관계는 `PolynomialFeatures(degree=2)` 나 구간마다 다항식을 이어 붙이는 `SplineTransformer` 를 선형 모형 앞에 넣어 다룬다. 다항식은 차수가 높으면 자료의 끝에서 크게 출렁이고, 스플라인은 그 문제가 덜하다.\n\n## 통계 모형과 예측 모형\n| 구분 | statsmodels | scikit-learn |\n|---|---|---|\n| 목적 | 추론: 어떤 변수가 얼마나 영향을 주는가 | 예측: 새 자료를 얼마나 잘 맞히는가 |\n| 주로 보는 것 | 계수, 표준오차, p값, 신뢰구간 | 교차검증 점수 |\n| 쓰는 말 | \"광고비가 유의하다 (p = 0.01)\" | \"RMSE가 가장 작다\" |\n\n## 앙상블로 묶기\n- **보팅**: `VotingClassifier` 에서 `voting='hard'` 는 다수결, `'soft'` 는 확률의 평균으로 정한다.\n- **스태킹**: 여러 모형의 예측값을 입력으로 삼아 **마지막 모형(`final_estimator`)** 이 다시 학습한다. 교차검증 예측값으로 학습해 누수를 막는다.\n\n## 중요도 해석\n| 방법 | 뜻 | 주의 |\n|---|---|---|\n| 순열 중요도 | 한 열을 섞었을 때 점수가 떨어진 정도. 어떤 모형에도 쓴다 | 상관이 큰 변수끼리는 서로 대신해 중요도가 낮게 나온다 |\n| SHAP | 예측 하나를 변수별 기여로 나눈 값. 부호로 방향을 안다 | 인과관계가 아니라 **모형의 계산**을 설명한다 |\n\nSHAP은 **기준값 + 모든 변수의 SHAP 값 = 모형의 출력**이 성립한다. 기준값은 배경 자료에 대한 평균 출력이다. 예: 기준값 20, 기여 +5, -3, +1이면 예측은 23이다. 분류 모형에서는 출력이 확률이 아니라 로그오즈일 수 있으므로 단위를 확인한다.\n\n## 선정 이유 쓰기\n성능표에는 평균과 **표준편차**를 함께 적는다. 평균 차이가 겹 사이의 흔들림보다 작으면 더 단순하고 설명하기 쉬운 모형을 고를 근거가 된다. \"후보 → 비교 조건(같은 겹, 지표) → 결과 → 고른 이유 → 한계\" 순서로 쓴다.\n\n> 기억: 시계열은 섞지 않는다. 파이프라인의 인자는 밑줄 두 개.",
   "keyPoints": [
    "TimeSeriesSplit은 언제나 과거로 학습해 미래를 검증하며 훈련 구간이 점점 길어진다.",
    "파이프라인 안의 인자는 단계이름__인자이름처럼 밑줄 두 개로 가리킨다.",
    "alpha가 커지면 라쏘는 계수를 0으로 만들어 변수를 고르고, 릿지는 줄이기만 한다.",
    "statsmodels는 추론(계수와 p값), scikit-learn은 예측(교차검증 점수)에 초점을 둔다.",
    "순열 중요도는 한 열을 섞었을 때 점수가 떨어진 정도이며, 상관이 큰 변수끼리는 낮게 나올 수 있다.",
    "SHAP 값은 기준값에 모두 더하면 모형의 출력이 된다."
   ],
   "sources": [
    {
     "title": "scikit-learn 사용자 안내서: Cross-validation",
     "url": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
     "title": "scikit-learn 사용자 안내서: Permutation feature importance",
     "url": "https://scikit-learn.org/stable/modules/permutation_importance.html"
    },
    {
     "title": "SHAP 문서: An introduction to explainable AI with Shapley values",
     "url": "https://shap.readthedocs.io/en/latest/example_notebooks/overviews/An%20introduction%20to%20explainable%20AI%20with%20Shapley%20values.html"
    }
   ]
  },
  {
   "id": "ap2-u01-c01",
   "summary": "scipy.stats로 확률과 분위수를 구하고, 베이즈 계산, 신뢰구간, 요약통계량만 주어진 t 검정, 표본크기를 코드로 푸는 개념이다. '이상'과 '초과'의 경계, 분산과 표준편차의 구분, 표본크기의 올림에서 실수가 잦다.",
   "body": "## scipy.stats의 공통 함수\n| 함수 | 돌려주는 값 | 쓰는 때 |\n|---|---|---|\n| `pmf(k)` / `pdf(x)` | 이산형의 확률 / 연속형의 밀도 | 정확히 k번일 확률 |\n| `cdf(x)` | P(X ≤ x) | 이하 |\n| `sf(x)` | P(X > x) = 1 - cdf(x) | **초과** (x는 들어가지 않는다) |\n| `ppf(q)` | 누적확률이 q가 되는 값 | 임계값, 분위수 |\n\n| 분포 | 인자 |\n|---|---|\n| 이항 | `stats.binom.sf(k, n, p)` |\n| 포아송 | `stats.poisson.sf(k, mu)`, mu는 그 기간의 평균 횟수 |\n| 정규 | `stats.norm.sf(x, loc=평균, scale=표준편차)` |\n\n```\nfrom scipy import stats\nprint(round(stats.binom.pmf(2, 10, 0.1), 4))          # 정확히 2개\nprint(round(stats.binom.sf(2, 10, 0.1), 4))           # 3개 이상\nprint(round(stats.poisson.sf(4, 3), 4))               # 평균 3건일 때 5건 이상\nprint(round(stats.norm.sf(65, loc=50, scale=10), 4))  # 65 초과\nprint(round(stats.norm.ppf(0.95, loc=50, scale=10), 2))  # 상위 5% 경계\n```\n실행 결과:\n\n```\n0.1937\n0.0702\n0.1847\n0.0668\n66.45\n```\n이산형에서 **k 이상은 `sf(k-1)`** 이다. 문제에 N(50, 100)처럼 분산이 적혀 있으면 `scale` 에는 제곱근인 10을 넣는다. 포아송은 기간이 바뀌면 mu도 비례해서 바꾼다 (시간당 2건이면 3시간에 mu=6).\n\n## 전확률과 베이즈\n공장 A, B가 60%, 40%를 만들고 불량률이 2%, 5%일 때, 불량품이 B에서 나왔을 확률을 구한다.\n\n```\nimport numpy as np\nprior = np.array([0.6, 0.4])\nlike = np.array([0.02, 0.05])\njoint = prior * like\nprint(round(joint.sum(), 4), (joint / joint.sum()).round(3))\n```\n실행 결과:\n\n```\n0.032 [0.375 0.625]\n```\n불량일 전체 확률은 0.032이고, 불량품이 B에서 나왔을 확률은 0.02/0.032 = 0.625이다. 진단키트 문제도 같은 틀로, prior는 유병률과 1 - 유병률, like는 민감도와 **1 - 특이도**이다.\n\n## 신뢰구간\n```\nm, s, n = 50, 8, 16\nprint([round(float(v), 2) for v in stats.t.interval(0.95, df=n-1, loc=m, scale=s/np.sqrt(n))])\np, k = 0.4, 150\nz = stats.norm.ppf(0.975)\ne = z * np.sqrt(p * (1 - p) / k)\nprint(round(p - e, 3), round(p + e, 3))\ns2, n = 20, 10\nlo = (n - 1) * s2 / stats.chi2.ppf(0.975, n - 1)\nhi = (n - 1) * s2 / stats.chi2.ppf(0.025, n - 1)\nprint(round(lo, 2), round(hi, 2))\n```\n실행 결과:\n\n```\n[45.74, 54.26]\n0.322 0.478\n9.46 66.66\n```\n차례로 모평균(모분산을 모름), 모비율, 모분산의 95% 신뢰구간이다. 세 가지를 지킨다.\n\n- `interval` 의 `scale` 에는 표준편차가 아니라 **표준오차 s/√n** 을 넣는다.\n- 95% 구간의 z 값은 `ppf(0.95)` 가 아니라 `ppf(0.975)` 이다.\n- 모분산은 **큰 카이제곱 값으로 나눈 쪽이 하한**이다. 모표준편차의 구간은 양 끝에 제곱근을 씌운다.\n\n## 요약통계량만 있을 때의 t 검정\n원자료 없이 평균, 표준편차, 표본 수만 주어지면 `ttest_ind_from_stats` 를 쓴다.\n\n```\nres = stats.ttest_ind_from_stats(mean1=75, std1=8, nobs1=25,\n                                 mean2=70, std2=6, nobs2=25, equal_var=True)\nprint(round(res.statistic, 3), round(res.pvalue, 4))\n```\n실행 결과:\n\n```\n2.5 0.0159\n```\n`std1`, `std2` 는 **표본표준편차**(n-1로 나눈 것)이다. 분산이 주어졌다면 제곱근을 씌우고, 표준오차가 주어졌다면 √n을 곱해 넣는다.\n\n## 표본크기\n```\nz = stats.norm.ppf(0.975)\nn_mean = (z * 15 / 2) ** 2                 # 표준편차 15, 오차한계 2\nn_prop = z ** 2 * 0.5 * 0.5 / 0.03 ** 2    # 비율을 모름, 오차한계 0.03\nprint(round(n_mean, 2), int(np.ceil(n_mean)))\nprint(round(n_prop, 2), int(np.ceil(n_prop)))\n```\n실행 결과:\n\n```\n216.08 217\n1067.07 1068\n```\n오차한계를 지키려면 반드시 **올림**(`np.ceil`)한다. 비율을 모르면 가장 큰 표본이 나오는 0.5를 쓴다.\n\n## 기하평균과 조화평균\n| 평균 | 함수 | 쓰는 때 |\n|---|---|---|\n| 기하평균 | `stats.gmean` | 성장률처럼 곱해지는 비율의 평균 |\n| 조화평균 | `stats.hmean` | 같은 거리를 다른 속도로 갈 때의 평균 속도 |\n\n매출이 1.1배, 1.21배, 1.331배로 자랐다면 해마다 평균 (1.1×1.21×1.331)^(1/3) = 1.21배이다. 성장률이 10%이면 0.1이 아니라 **1.1을 넣고** 결과에서 1을 뺀다.\n\n## 반올림 지시\n중간값은 반올림하지 않고 **마지막에 한 번만** 반올림한다. 파이썬의 `round` 는 정확히 절반이면 짝수 쪽으로 보내 `round(2.5)` 가 2가 되므로, 경계에 걸린 값은 손으로 확인한다.\n\n> 기억: 이상은 sf(k-1), scale은 표준편차, 표본크기는 올림.",
   "keyPoints": [
    "이산형 분포에서 k 이상일 확률은 sf(k-1)이다.",
    "norm의 scale에는 분산이 아니라 표준편차를, t.interval의 scale에는 표준오차를 넣는다.",
    "95% 양측 신뢰구간의 z 값은 norm.ppf(0.975)이다.",
    "모분산의 신뢰구간은 (n-1)s²을 카이제곱의 0.975 분위수와 0.025 분위수로 나누어 하한과 상한을 얻는다.",
    "요약통계량만 있으면 ttest_ind_from_stats에 평균, 표본표준편차, 표본 수를 넣는다.",
    "표본크기는 계산값을 올림하고, 비율을 모르면 0.5를 쓴다."
   ],
   "sources": [
    {
     "title": "SciPy 안내서: Continuous Statistical Distributions",
     "url": "https://docs.scipy.org/doc/scipy/tutorial/stats/continuous.html"
    },
    {
     "title": "SciPy API: ttest_ind_from_stats",
     "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ttest_ind_from_stats.html"
    },
    {
     "title": "데이터자격검정 ADP 실기 출제 유형과 답안 고려사항",
     "url": "https://www.dataq.or.kr/www/sub/a_05.do"
    }
   ]
  },
  {
   "id": "ap2-u01-c06",
   "summary": "집단 크기가 다른 이원 분산분석의 제곱합 유형, 공분산분석, 반복측정, 맥니마·콜모고로프-스미르노프·프리드먼·런 검정, 편상관과 다중 비교 보정을 다룬다. 지문을 읽고 알맞은 검정을 고르는 것이 가장 중요하다.",
   "body": "## 상황을 읽고 검정 고르기\n| 상황 | 검정 | 코드 |\n|---|---|---|\n| 요인 2개가 평균에 주는 영향 | 이원 분산분석 | `ols('y ~ C(a)*C(b)')` |\n| 연속형 변수의 영향을 걷어 내고 집단 비교 | 공분산분석(ANCOVA) | `ols('y ~ C(g) + x')` |\n| 같은 대상을 세 번 이상 측정 (정규성 만족) | 반복측정 분산분석 | `AnovaRM` |\n| 같은 대상을 세 번 이상 측정 (정규성 불만족) | 프리드먼 검정 | `stats.friedmanchisquare(t1, t2, t3)` |\n| 같은 대상의 전후가 예/아니오 | 맥니마(McNemar) 검정 | `mcnemar(표)` |\n| 두 표본의 분포 모양 전체 비교 | 두 표본 K-S 검정 | `stats.ks_2samp(a, b)` |\n| 나온 순서가 무작위인가 | 런 검정 | `runstest_1samp(x)` |\n| 제3의 변수를 통제한 두 변수의 상관 | 편상관 | 아래 식 |\n\n## 제곱합 유형\n집단 크기가 모두 같으면 유형이 달라도 결과가 같다. 크기가 다르면 달라진다.\n\n| 유형 | 각 요인을 평가하는 법 |\n|---|---|\n| Type I (`typ=1`) | 식에 적은 **순서대로** 앞의 항을 고려한 뒤 더해지는 몫 |\n| Type II (`typ=2`) | 상호작용을 뺀 나머지 주효과를 모두 고려한 몫. 상호작용이 없을 때 알맞다 |\n| Type III (`typ=3`) | 상호작용까지 모두 고려한 몫. **합 대비(Sum)로 부호화해야** 주효과를 바르게 해석한다 |\n\n```\nimport pandas as pd\nfrom statsmodels.formula.api import ols\nfrom statsmodels.stats.anova import anova_lm\ndf = pd.DataFrame({'a': list('xxxxxyyyyyyy'), 'b': list('ppqqqppppqqq'),\n                   'y': [10, 12, 15, 16, 17, 11, 12, 13, 12, 20, 22, 21]})\ndef F(formula, typ, row):\n    table = anova_lm(ols(formula, data=df).fit(), typ=typ)\n    return round(float(table.loc[row, 'F']), 2)\nprint(F('y ~ C(a) * C(b)', 1, 'C(a)'), F('y ~ C(b) * C(a)', 1, 'C(a)'))\nprint(F('y ~ C(a) * C(b)', 3, 'C(a)'), F('y ~ C(a, Sum) * C(b, Sum)', 3, 'C(a, Sum)'))\n```\n실행 결과:\n\n```\n10.06 27.54\n1.33 25.41\n```\n같은 자료의 요인 a인데도 F가 달라진다. 첫 줄은 Type I에서 식의 순서만 바꾼 것이고, 둘째 줄은 Type III에서 기본 대비와 합 대비를 비교한 것이다. 기본 대비의 1.33은 a의 주효과가 아니라 b가 기준 수준일 때의 차이를 본 값이다.\n\n상호작용이 유의하면 주효과만 따로 결론짓지 않고, 한 요인의 수준마다 다른 요인의 효과를 나누어 본다.\n\n## 공분산분석과 반복측정\n공분산분석은 공변량(연속형 변수)의 기울기가 **집단마다 같다**고 가정한다. 먼저 `C(g):x` 상호작용이 유의하지 않은지 확인하고 `C(g) + x` 모형으로 집단 효과를 본다.\n\n반복측정은 한 행이 (대상, 시점, 값)인 긴 표로 만들어 `AnovaRM(df, 'y', 'id', within=['time']).fit()` 으로 돌린다. 대상마다 모든 시점의 값이 있어야 한다. 시점 사이 차이의 분산이 같다는 **구형성** 가정을 함께 적는다.\n\n## 맥니마 검정\n```\nfrom statsmodels.stats.contingency_tables import mcnemar\ntable = [[30, 12],     # 행: 전(만족, 불만족)\n         [4, 54]]      # 열: 후(만족, 불만족)\nprint(mcnemar(table, exact=False, correction=False).statistic)\nprint(mcnemar(table, exact=False, correction=True).statistic)\nres = mcnemar(table, exact=True)\nprint(res.statistic, round(res.pvalue, 4))\n```\n실행 결과:\n\n```\n4.0\n3.0625\n4.0 0.0768\n```\n응답이 **바뀐 두 칸** b=12, c=4만 쓴다. 귀무가설은 '전후의 비율이 같다'이다.\n\n- 수정 없음: (b-c)²/(b+c) = 64/16 = 4\n- 연속성 수정: (|b-c|-1)²/(b+c) = 49/16 = 3.0625\n- `exact=True` (기본값)는 이항분포로 p값을 구하고 통계량으로 b와 c 가운데 작은 값을 준다. 바뀐 건수가 적을 때 쓴다.\n\n## 프리드먼, K-S, 런 검정\n- **프리드먼**: 대상 안에서 순위를 매긴다. 인자는 사람별이 아니라 **조건(시점)별** 목록이다.\n- **두 표본 K-S**: 두 누적분포 사이의 가장 큰 차이가 통계량이다. 평균이 같아도 퍼진 정도나 모양이 다르면 기각할 수 있다. 귀무가설은 '두 분포가 같다'이다.\n- **런 검정**: 런은 같은 부호가 이어진 한 토막이다. `+ + - - - + -` 의 런은 4개이다. 런이 너무 적거나 많으면 '순서가 무작위'라는 귀무가설을 기각한다. 잔차의 독립성을 볼 때 쓴다.\n\n## 편상관계수\nz를 통제한 x와 y의 상관이다.\n\n`(r_xy - r_xz × r_yz) ÷ √{(1 - r_xz²)(1 - r_yz²)}`\n\n예: r_xy = 0.72, r_xz = 0.6, r_yz = 0.8이면 (0.72 - 0.48) ÷ (0.8 × 0.6) = 0.5이다. x와 y를 각각 z로 회귀한 **잔차끼리의 상관**과 같다.\n\n## 다중 비교 보정\n검정을 m번 하면 하나라도 잘못 기각할 확률이 커진다. `multipletests(p, method=...)` 로 보정한다.\n\n| 방법 | 기각 규칙 | 낮추려는 것 |\n|---|---|---|\n| 본페로니 `'bonferroni'` | p < α/m | 하나라도 잘못 기각할 확률 |\n| 홀름 `'holm'` | 작은 p부터 α/m, α/(m-1), …과 비교하다 처음 실패하면 멈춘다 | 위와 같고 덜 엄격하다 |\n| 벤저미니-호크버그 `'fdr_bh'` | 작은 순서로 i번째 p가 i×α/m 이하인 **가장 큰 i까지** 기각 | 기각한 것 가운데 잘못된 비율(FDR) |\n\n```\nfrom statsmodels.stats.multitest import multipletests\np = [0.01, 0.02, 0.04]\nfor m in ['bonferroni', 'holm', 'fdr_bh']:\n    print(m, multipletests(p, alpha=0.05, method=m)[1].round(3))\n```\n실행 결과:\n\n```\nbonferroni [0.03 0.06 0.12]\nholm [0.03 0.04 0.04]\nfdr_bh [0.03 0.03 0.04]\n```\n돌려주는 값의 둘째가 보정한 p값이며, 이것을 원래 유의수준과 비교한다.\n\n> 기억: 전후 예/아니오는 맥니마, 세 번 이상 반복이면 프리드먼. Type III에는 Sum.",
   "keyPoints": [
    "집단 크기가 다르면 Type I 제곱합은 식에 적은 순서에 따라 달라지고, Type III는 합 대비(Sum)와 함께 쓴다.",
    "공분산분석은 공변량의 기울기가 집단마다 같다고 가정하므로 상호작용을 먼저 확인한다.",
    "맥니마 검정은 응답이 바뀐 두 칸 b, c만 쓰며 통계량은 (b-c)²/(b+c)이다.",
    "프리드먼 검정은 같은 대상을 세 번 이상 측정했고 정규성을 만족하지 않을 때 쓴다.",
    "편상관계수는 x와 y를 각각 z로 회귀한 잔차끼리의 상관과 같다.",
    "본페로니는 α/m과 비교하고, 벤저미니-호크버그는 FDR을 제어해 더 많이 기각한다."
   ],
   "sources": [
    {
     "title": "statsmodels 문서: ANOVA",
     "url": "https://www.statsmodels.org/stable/anova.html"
    },
    {
     "title": "statsmodels API: mcnemar",
     "url": "https://www.statsmodels.org/stable/generated/statsmodels.stats.contingency_tables.mcnemar.html"
    },
    {
     "title": "statsmodels API: AnovaRM",
     "url": "https://www.statsmodels.org/stable/generated/statsmodels.stats.anova.AnovaRM.html"
    }
   ]
  },
  {
   "id": "ap2-u02-c03",
   "summary": "보통의 선형회귀가 맞지 않을 때 쓰는 분위수 회귀, 포아송 회귀와 음이항 회귀, 비선형 최소제곱, 베이지안 회귀를 다룬다. 출력에서 예측값을 손으로 구하고, 계수와 구간의 뜻을 모형에 맞게 말할 수 있어야 한다.",
   "body": "## 가정이 깨졌을 때의 대안\n| 상황 | 대안 |\n|---|---|\n| 이상값이 많거나 분산이 일정하지 않다, 상위·하위의 변화가 궁금하다 | 분위수 회귀 |\n| 종속변수가 건수(0, 1, 2, …)이다 | 포아송 회귀 |\n| 건수인데 분산이 평균보다 훨씬 크다 | 음이항 회귀 |\n| 이론으로 정해진 곡선식이 있다 | 비선형 최소제곱 |\n| 사전 지식을 반영하고 모수의 불확실성을 확률로 말하고 싶다 | 베이지안 회귀 |\n\n## 분위수 회귀\n평균 대신 **조건부 분위수**를 직선으로 나타낸다. q=0.5이면 중앙값 회귀이고, 잔차 절댓값의 합을 줄이므로 종속변수의 이상값에 덜 흔들린다.\n\n```\nimport numpy as np, pandas as pd\nimport statsmodels.formula.api as smf\nx = np.repeat(np.arange(1, 11), 3)\ny = x * np.tile([0.8, 1.0, 1.6], 10)      # x가 커질수록 더 퍼진다\ndf = pd.DataFrame({'x': x, 'y': y})\nfor q in [0.1, 0.5, 0.9]:\n    print(q, round(float(smf.quantreg('y ~ x', df).fit(q=q).params['x']), 2))\n```\n실행 결과:\n\n```\n0.1 0.8\n0.5 1.0\n0.9 1.6\n```\nq=0.9의 계수 1.6은 \"x가 1 늘 때 y의 **상위 10% 경계(90% 분위수)** 가 1.6 늘어난다\"는 뜻이다. 분위수마다 계수가 다르면 x가 평균뿐 아니라 퍼진 정도에도 영향을 준다고 본다.\n\n## 포아송 회귀\n평균의 로그를 직선으로 놓는다: `log(μ) = b0 + b1×x`, 따라서 `μ = exp(b0 + b1×x)`. 계수에 `exp` 를 씌우면 x가 1 늘 때 평균 건수가 **몇 배**가 되는지(발생률비)가 된다.\n\n```\nimport statsmodels.api as sm\nd = pd.DataFrame({'g': [0, 0, 0, 1, 1, 1], 'cnt': [0, 2, 4, 2, 6, 10]})\nm = smf.glm('cnt ~ g', data=d, family=sm.families.Poisson()).fit()\nprint(m.params.round(3).tolist())\nprint(round(float(np.exp(m.params['g'])), 2))\nprint(round(float(m.pearson_chi2 / m.df_resid), 2))\n```\n실행 결과:\n\n```\n[0.693, 1.099]\n3.0\n2.33\n```\ng=0의 평균은 2, g=1의 평균은 6이므로 3배이다. g=1의 예측값은 exp(0.693 + 1.099) = 6이다. 관측 기간이 서로 다르면 `offset=np.log(기간)` 을 넣어 단위 기간당 발생률로 맞춘다.\n\n**과대산포**(Overdispersion): 포아송은 분산이 평균과 같다고 가정한다. `피어슨 카이제곱 ÷ 잔차 자유도` 가 1보다 뚜렷이 크면 과대산포이다. 이때 포아송을 그대로 쓰면 표준오차가 작게 나와 유의하지 않은 변수가 유의해 보인다. 분산을 μ + αμ²으로 두는 **음이항 회귀**(`smf.negativebinomial`)로 바꾼다.\n\n## 비선형 최소제곱\n```\nfrom scipy.optimize import curve_fit\ndef f(t, a, b):\n    return a * np.exp(b * t)\nt = np.array([0, 1, 2, 3, 4])\npopt, pcov = curve_fit(f, t, 2 * np.exp(0.5 * t), p0=[1, 0.1])\nprint(popt.round(2), round(float(f(6, *popt)), 2))\n```\n실행 결과:\n\n```\n[2.  0.5] 40.17\n```\n함수의 첫 인자는 독립변수이고 나머지가 구할 모수이다. `p0` 는 시작값으로, 나쁘게 주면 수렴하지 않거나 엉뚱한 답에 멈춘다. 표준오차는 `np.sqrt(np.diag(pcov))` 이다.\n\n## 베이지안 회귀\n계수에 사전분포를 주고 자료로 갱신해 사후분포를 얻는다. 식으로 풀기 어려우면 MCMC로 사후분포의 표본을 뽑는다.\n\n```\nrng = np.random.default_rng(0)\nX = np.arange(1, 21); Y = 2.0 * X + rng.normal(0, 1, 20)\ndef logpost(b):                       # 사전분포 N(0, 10²), 오차의 표준편차 1\n    return -b**2 / 200 - ((Y - b * X)**2).sum() / 2\nb, draws = 0.0, []\nfor _ in range(6000):\n    new = b + rng.normal(0, 0.05)\n    if np.log(rng.uniform()) < logpost(new) - logpost(b):\n        b = new\n    draws.append(b)\npost = np.array(draws)[1000:]         # 번인 1,000개를 버린다\nprint(round(float(post.mean()), 2), np.percentile(post, [2.5, 97.5]).round(2))\n```\n실행 결과:\n\n```\n1.98 [1.94 2.02]\n```\n| 용어 | 뜻 |\n|---|---|\n| 번인(Burn-in) | 시작값의 영향이 남은 앞부분 표본을 버리는 것 |\n| 사후 평균 | 번인 뒤 표본의 평균. 계수의 점추정값으로 쓴다 |\n| 95% 신용구간 | 표본의 2.5%와 97.5% 분위수. **계수가 이 구간에 있을 확률이 95%** 라고 말할 수 있다 |\n\n신용구간에 0이 없으면 그 변수의 영향이 있다고 볼 근거가 된다. 새 x의 예측 평균은 표본마다 b×x를 구해 평균 낸다. 자료가 많아지면 사전분포의 영향은 줄어든다. 표본의 궤적 그림(trace plot)이 한쪽으로 흐르지 않고 고르게 오르내리면 수렴한 것으로 본다.\n\n> 기억: 포아송 계수는 exp를 씌워 '몇 배', 과대산포면 음이항, 앞부분을 버리는 것은 번인.",
   "keyPoints": [
    "분위수 회귀의 계수는 x가 1 늘 때 종속변수의 해당 분위수가 변하는 양이다.",
    "포아송 회귀의 예측값은 exp(절편 + 계수 × x)이고, exp(계수)는 평균 건수가 몇 배가 되는지를 뜻한다.",
    "피어슨 카이제곱 ÷ 잔차 자유도가 1보다 뚜렷이 크면 과대산포이며 음이항 회귀를 고려한다.",
    "curve_fit의 함수는 첫 인자가 독립변수이고, 시작값 p0에 따라 수렴이 달라질 수 있다.",
    "번인은 시작값의 영향이 남은 MCMC 앞부분 표본을 버리는 것이다.",
    "95% 신용구간은 모수가 그 구간에 있을 확률이 95%라고 해석한다."
   ],
   "sources": [
    {
     "title": "statsmodels API: QuantReg",
     "url": "https://www.statsmodels.org/stable/generated/statsmodels.regression.quantile_regression.QuantReg.html"
    },
    {
     "title": "statsmodels 문서: Generalized Linear Models",
     "url": "https://www.statsmodels.org/stable/glm.html"
    },
    {
     "title": "SciPy API: curve_fit",
     "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.curve_fit.html"
    }
   ]
  },
  {
   "id": "ap2-u02-c04",
   "summary": "시계열을 시간 색인으로 정리하고 정상성 확인, 차수 결정, 적합, 잔차 진단, 예측, 평가까지 잇는 코드이다. ADF와 융-박스 검정은 귀무가설이 서로 달라 p값을 읽는 방향이 반대이고, summary의 const는 평균이라는 점이 함정이다.",
   "body": "## 전체 순서\n| 단계 | 코드 | 확인할 것 |\n|---|---|---|\n| 1. 시간 색인 | `set_index('date').asfreq('D')` | 빠진 날짜가 결측 행으로 드러난다 |\n| 2. 분해 | `seasonal_decompose(y, model='additive', period=12)` | 추세, 계절의 유무 |\n| 3. 정상성 | `adfuller(y)` | p값이 작으면 정상 |\n| 4. 차수 | `plot_acf`, `plot_pacf` | 절단되는 시차 |\n| 5. 적합 | `ARIMA(y, order=(p, d, q), seasonal_order=(P, D, Q, s)).fit()` | AIC, 계수의 p값 |\n| 6. 진단 | `acorr_ljungbox(resid, lags=[10])` | p값이 **커야** 통과 |\n| 7. 예측 | `get_forecast(h)` | 예측값과 신뢰구간 |\n\n`asfreq` 는 간격만 맞추고 빈 시점을 결측으로 두므로 `interpolate()` 나 `ffill()` 로 채우고 이유를 적는다. 훈련과 검증은 섞지 않고 **마지막 구간을 검증용**으로 뗀다.\n\n## 정상성: ADF 검정과 차분\n귀무가설은 '단위근이 있다(비정상)'이다. 돌려주는 값의 첫째가 통계량, 둘째가 p값이다.\n\n```\nimport numpy as np, pandas as pd\nfrom statsmodels.tsa.stattools import adfuller\nrng = np.random.default_rng(0)\nwalk = pd.Series(rng.normal(size=200).cumsum())      # 확률보행\nprint(adfuller(walk)[1] < 0.05, adfuller(walk.diff().dropna())[1] < 0.05)\n```\n실행 결과:\n\n```\nFalse True\n```\n원래 자료는 기각하지 못하고 1차 차분하면 기각하므로 d = 1로 둔다. `diff()` 의 첫 값은 결측이라 `dropna()` 를 해야 한다. 계절이 있으면 `y.diff(12)` 처럼 계절차분을 한다. 길이는 1차 차분에서 1개, 12시점 계절차분에서 12개 줄어든다.\n\n## summary 읽기\n평균이 50, AR 계수가 0.6인 자료 300개에 ARIMA(1, 0, 0)을 적합한 결과이다.\n\n```\nfrom statsmodels.tsa.arima.model import ARIMA\ne = np.random.default_rng(3).normal(size=300)\na = np.zeros(300)\nfor i in range(1, 300):\n    a[i] = 0.6 * a[i-1] + e[i]\nm = ARIMA(a + 50, order=(1, 0, 0)).fit()\nprint(m.summary().tables[1])\n```\n실행 결과:\n\n```\n==============================================================================\n                 coef    std err          z      P>|z|      [0.025      0.975]\n------------------------------------------------------------------------------\nconst         50.1069      0.134    372.775      0.000      49.843      50.370\nar.L1          0.5681      0.050     11.278      0.000       0.469       0.667\nsigma2         1.0101      0.080     12.660      0.000       0.854       1.167\n==============================================================================\n```\n- `ar.L1` 은 시차 1의 AR 계수, `ma.L1` 은 시차 1의 MA 계수, `ar.S.L12` 는 계절 AR 계수, `sigma2` 는 오차의 분산이다.\n- `ARIMA` 의 **`const` 는 식의 절편이 아니라 평균**이다. 그래서 AR(1)의 예측은 `const + ar.L1 × (마지막 값 - const)` 로 구한다. 예: const가 50, ar.L1이 0.6, 마지막 값이 60이면 50 + 0.6×10 = 56이고, 그다음은 50 + 0.6×6 = 53.6이다. 예측은 갈수록 평균으로 돌아간다.\n- d가 1 이상이면 기본으로 상수항을 넣지 않는다.\n- 아래쪽 표의 `Prob(Q)` 는 시차 1까지 본 융-박스 검정의 p값이다. 0.05보다 크면 잔차에 자기상관이 남아 있다고 할 수 없다.\n\n계절 모형은 `SARIMAX` 로도 적합할 수 있다. 설명변수는 `exog` 인자로 넣으며, 이때는 예측할 기간의 `exog` 값도 주어야 한다.\n\n## 진단, 예측, 평가\n```\nfrom statsmodels.stats.diagnostic import acorr_ljungbox\nfrom statsmodels.tsa.holtwinters import ExponentialSmoothing\nidx = pd.date_range('2021-01-01', periods=72, freq='MS')\nseason = np.tile([0, 2, 5, 9, 12, 15, 18, 16, 10, 6, 3, 1], 6)\ny = pd.Series(100 + 0.8 * np.arange(72) + season\n              + np.random.default_rng(1).normal(0, 2, 72), index=idx)\ntr, te = y[:60], y[60:]\nfit = ARIMA(tr, order=(1, 1, 1), seasonal_order=(1, 1, 0, 12)).fit()\nprint(acorr_ljungbox(fit.resid[13:], lags=[10])['lb_pvalue'].iloc[0] > 0.05)\nfc = fit.get_forecast(12)\nci = fc.conf_int()                                   # 95% 신뢰구간 (하한, 상한)\nmape = ((te - fc.predicted_mean) / te).abs().mean() * 100\nhw = ExponentialSmoothing(tr, trend='add', seasonal='add', seasonal_periods=12).fit()\nmape_hw = ((te - hw.forecast(12)) / te).abs().mean() * 100\nprint(ci.shape, mape < 5, mape_hw < 5)\n```\n실행 결과:\n\n```\nTrue\n(12, 2) True True\n```\n차분한 모형은 앞쪽 잔차(여기서는 1+12 = 13개)가 시작값 때문에 크므로 빼고 진단한다. 예측이 멀어질수록 신뢰구간은 대체로 넓어진다.\n\n| 지표 | 식 | 특징 |\n|---|---|---|\n| MAPE | 평균(\\|실제 - 예측\\| ÷ \\|실제\\|) × 100 | 단위가 없다. 실제값이 0이면 쓸 수 없다 |\n| RMSE | √평균((실제 - 예측)²) | 원래 단위. 큰 오차에 민감하다 |\n\n예: 실제 100, 200과 예측 110, 190이면 MAPE = (10% + 5%)/2 = 7.5%, RMSE = √((100+100)/2) = 10이다.\n\n## 여러 시계열을 ACF로 군집\n수준이 아니라 **움직이는 모양**이 비슷한 것끼리 묶을 때 쓴다. 시계열마다 `acf(s, nlags=12)[1:]` 로 자기상관 벡터를 만들고, 벡터 사이의 유클리드 거리로 `linkage` 와 `fcluster` 를 적용한다. 시차 0의 값은 언제나 1이므로 뺀다.\n\n> 기억: ADF는 p가 작아야 정상, 융-박스는 p가 커야 통과. const는 평균.",
   "keyPoints": [
    "ADF 검정의 귀무가설은 단위근이 있다(비정상)이므로 p값이 작으면 정상으로 본다.",
    "융-박스 검정은 잔차에 자기상관이 없다는 것이 귀무가설이므로 p값이 커야 진단을 통과한다.",
    "statsmodels ARIMA의 const는 평균이며, AR(1)의 예측은 const + ar.L1 × (마지막 값 - const)이다.",
    "1차 차분은 1개, 주기 12의 계절차분은 12개만큼 자료가 줄어든다.",
    "훈련과 검증은 시간 순서로 나누고, 예측이 멀어질수록 신뢰구간은 대체로 넓어진다.",
    "MAPE는 단위가 없는 비율이고 실제값이 0이면 쓸 수 없으며, RMSE는 원래 단위이고 큰 오차에 민감하다."
   ],
   "sources": [
    {
     "title": "statsmodels API: ARIMA",
     "url": "https://www.statsmodels.org/stable/generated/statsmodels.tsa.arima.model.ARIMA.html"
    },
    {
     "title": "데이터자격검정 ADP 실기 출제 유형과 답안 고려사항",
     "url": "https://www.dataq.or.kr/www/sub/a_05.do"
    }
   ]
  },
  {
   "id": "ap2-u02-c05",
   "summary": "사건이 일어날 때까지 걸린 시간을 분석하는 방법이다. 관찰이 끝날 때까지 사건이 일어나지 않은 중도절단 자료를 버리지 않고 쓰는 것이 핵심이며, 카플란-마이어 손 계산과 콕스 모형의 위험비 해석이 자주 쓰인다.",
   "body": "## 중도절단\n**중도절단**(Censoring)은 관찰이 끝날 때까지 사건(사망, 고장, 이탈)을 보지 못해 \"적어도 t까지는 사건이 없었다\"는 것만 아는 자료이다. 연구 종료, 연락 두절, 중도 탈락이 원인이다.\n\n- 중도절단을 버리면 오래 버틴 대상이 빠져 생존시간을 **짧게** 추정한다.\n- 절단 시점에 사건이 난 것으로 처리해도 생존시간을 짧게 추정한다.\n- 그래서 자료에는 **기간(duration)** 과 **사건 여부(event, 1=발생, 0=중도절단)** 두 열이 필요하다.\n\n## 두 함수\n| 함수 | 뜻 | 성질 |\n|---|---|---|\n| 생존함수 S(t) | t를 넘어 생존할 확률 P(T > t) | 1에서 시작해 줄거나 그대로이다 |\n| 위험함수 h(t) | t까지 생존한 대상에게 바로 그 순간 사건이 일어날 비율 | 확률이 아니라서 1을 넘을 수 있다 |\n\n누적 불량률(t까지 고장 날 확률)은 **1 - S(t)** 이다.\n\n## 카플란-마이어 손 계산\n사건이 일어난 시점마다 `1 - 사건 수 ÷ 위험집합의 수` 를 곱한다. 위험집합은 그 시점 **직전까지 남아 있는** 대상이다. 같은 시점에 사건과 절단이 겹치면 절단된 대상도 그 시점의 위험집합에 넣는다.\n\n기간 2, 3, 3+, 5, 7+, 8, 8, 10+ (+는 중도절단)의 계산은 다음과 같다.\n\n| 시점 | 위험집합 | 사건 | 곱하는 값 | S(t) |\n|---|---|---|---|---|\n| 2 | 8 | 1 | 7/8 | 0.875 |\n| 3 | 7 | 1 | 6/7 | 0.750 |\n| 5 | 5 | 1 | 4/5 | 0.600 |\n| 8 | 3 | 2 | 1/3 | 0.200 |\n\n중도절단 시점에는 곡선이 내려가지 않고 다음 위험집합의 수만 줄어든다. 사건 사이의 구간에서는 값이 그대로이므로 S(6) = S(5) = 0.6이다.\n\n**중위생존시간**은 S(t)가 처음 0.5 이하가 되는 시점으로, 위에서는 8이다. 곡선이 0.5까지 내려가지 않으면 구할 수 없다.\n\n```\nfrom lifelines import KaplanMeierFitter\nT = [2, 3, 3, 5, 7, 8, 8, 10]\nE = [1, 1, 0, 1, 0, 1, 1, 0]\nkmf = KaplanMeierFitter().fit(durations=T, event_observed=E)\nprint(round(float(kmf.predict(6)), 3), kmf.median_survival_time_)\n```\n실행 결과:\n\n```\n0.6 8.0\n```\n`event_observed` 를 빠뜨리면 모두 사건이 일어난 것으로 계산한다. lifelines가 시험 환경에 없을 수도 있으므로 위의 손 계산도 할 수 있어야 한다. 곡선은 `kmf.plot_survival_function()`, 시점별 값은 `kmf.survival_function_` 에 있다.\n\n## 로그 순위 검정\n두 집단의 생존곡선을 비교한다. 귀무가설은 '두 집단의 생존함수가 같다'이다.\n\n```\nfrom lifelines.statistics import logrank_test\na, b = [6, 9, 12, 15, 18, 20], [2, 3, 4, 5, 7, 8]\nea, eb = [1, 1, 1, 0, 1, 0], [1, 1, 1, 1, 1, 1]\nres = logrank_test(a, b, event_observed_A=ea, event_observed_B=eb)\nprint(round(res.test_statistic, 2), round(res.p_value, 4))\n```\n실행 결과:\n\n```\n8.74 0.0031\n```\np < 0.05이므로 두 생존곡선은 다르다. 두 곡선이 서로 엇갈리면 이 검정은 차이를 잘 찾아내지 못한다.\n\n## 콕스 비례위험모형\n`h(t) = h₀(t) × exp(β₁x₁ + β₂x₂ + …)`\n\n기저위험 h₀(t)의 모양은 정하지 않고 변수의 효과만 추정하므로 준모수 모형이라고 한다. **exp(β)가 위험비**(Hazard Ratio)이다.\n\n| 위험비 | 해석 (다른 변수가 같을 때) |\n|---|---|\n| 1보다 크다 | 위험이 커진다. 1.10이면 x가 1 늘 때 위험이 10% 커진다 |\n| 1 | 영향이 없다 |\n| 1보다 작다 | 위험이 작아진다. 0.70이면 위험이 30% 작아진다 |\n\nx가 k만큼 늘면 exp(k×β), 즉 위험비의 k제곱이다. 아래는 출소자의 재범을 52주 동안 추적한 내장 자료이다.\n\n```\nfrom lifelines import CoxPHFitter\nfrom lifelines.datasets import load_rossi\nd = load_rossi()[['week', 'arrest', 'fin', 'age', 'prio']]\ncph = CoxPHFitter().fit(d, duration_col='week', event_col='arrest')\nprint(cph.summary[['coef', 'exp(coef)', 'p']].round(3))\n```\n실행 결과:\n\n```\n            coef  exp(coef)      p\ncovariate\nfin       -0.347      0.707  0.068\nage       -0.067      0.935  0.001\nprio       0.097      1.102  0.000\n```\n- `prio`(전과 수): 위험비 1.102, 전과가 1건 많으면 재범 위험이 약 10% 크다.\n- `age`(나이): 위험비 0.935, 한 살 많으면 위험이 약 6.5% 작다.\n- `fin`(재정 지원): p = 0.068이므로 유의수준 0.05에서 효과가 있다고 할 수 없다.\n\n**비례위험 가정**은 두 대상의 위험비가 시간이 지나도 일정하다는 것이다. `cph.check_assumptions(d)` 로 확인하며, 깨지면 그 변수로 층을 나누거나(`strata`) 시간에 따라 변하는 효과를 넣는다.\n\n> 기억: 절단은 버리지 말고 위험집합에서만 뺀다. 위험비는 exp(β), 1이 기준.",
   "keyPoints": [
    "중도절단 자료를 버리거나 사건으로 처리하면 생존시간을 짧게 추정한다.",
    "카플란-마이어 추정은 사건 시점마다 1 - 사건 수 ÷ 위험집합의 수를 곱하며, 절단 시점에는 값이 내려가지 않는다.",
    "중위생존시간은 생존함수가 처음 0.5 이하가 되는 시점이고, 누적 불량률은 1 - S(t)이다.",
    "로그 순위 검정의 귀무가설은 두 집단의 생존함수가 같다는 것이다.",
    "콕스 모형의 위험비는 exp(β)이며, x가 k만큼 늘면 exp(k×β)이다.",
    "비례위험 가정은 위험비가 시간에 관계없이 일정하다는 뜻이다."
   ],
   "sources": [
    {
     "title": "lifelines 문서: Introduction to survival analysis",
     "url": "https://lifelines.readthedocs.io/en/latest/Survival%20Analysis%20intro.html"
    },
    {
     "title": "lifelines 문서: Quickstart",
     "url": "https://lifelines.readthedocs.io/en/latest/Quickstart.html"
    },
    {
     "title": "lifelines 문서: Survival regression",
     "url": "https://lifelines.readthedocs.io/en/latest/Survival%20Regression.html"
    }
   ]
  },
  {
   "id": "ap2-u02-c06",
   "summary": "한정된 자원에서 이익을 가장 크게, 또는 비용을 가장 작게 하는 값을 찾는 문제이다. 결정변수, 목적함수, 제약식으로 옮기는 것이 먼저이고, 코드에서는 최대화의 부호와 부등호의 방향을 맞추는 것이 핵심이다.",
   "body": "> 시행처의 실기 출제 방향에는 '최적화'라는 이름이 없다. 응시자의 복원 문제에 나온 유형이라 다루며, 다시 나올지는 확실하지 않다.\n\n## 문제를 식으로 옮기기\n| 요소 | 뜻 | 예 |\n|---|---|---|\n| 결정변수 | 우리가 정할 값 | 제품 A, B의 생산량 x, y |\n| 목적함수 | 가장 크게 또는 작게 할 값 | 이익 4x + 3y 최대화 |\n| 제약식 | 지켜야 할 조건 | 재료 2x + y ≤ 10, 시간 x + y ≤ 8 |\n\n목적함수와 제약식이 모두 1차식이면 **선형계획**(Linear Programming), 변수가 정수여야 하면 **정수계획**(Integer Programming)이다. 모든 제약을 만족하는 값의 모임을 실행 가능 영역이라고 하며, 선형계획에 최적해가 있으면 그 영역의 **꼭짓점** 가운데 하나에서 얻을 수 있다.\n\n## linprog: 언제나 최소화\n`scipy.optimize.linprog` 는 `c·x` 를 **최소화**하고 부등식은 **≤ 꼴만** 받는다.\n\n| 하고 싶은 것 | 바꾸는 법 |\n|---|---|\n| 최대화 | 계수에 -1을 곱해 넣고, 결과 `fun` 의 부호를 되돌린다 |\n| ≥ 제약 | 양변에 -1을 곱해 ≤로 만든다 |\n| 등식 제약 | `A_eq`, `b_eq` 에 넣는다 |\n| 변수의 범위 | `bounds`. 생략하면 **0 이상**이다 |\n\n```\nfrom scipy.optimize import linprog\nres = linprog(c=[-4, -3], A_ub=[[2, 1], [1, 1]], b_ub=[10, 8])\nprint(res.success, res.x.round(2), round(-res.fun, 2))\n```\n실행 결과:\n\n```\nTrue [2. 6.] 26.0\n```\n손으로 확인하면 꼭짓점은 (0, 0), (5, 0), (2, 6), (0, 8)이고 이익은 0, 20, 26, 24이므로 (2, 6)에서 26이 최대이다. `res.slack` 은 제약마다 남은 자원의 양이다. 0이면 자원을 다 쓴 것이다. `res.success` 가 False이면 해가 없거나 한없이 커지는 경우이므로 `res.message` 를 본다.\n\n## 수송 문제\n창고 2곳(공급 30, 40)에서 매장 2곳(수요 20, 50)으로 보내는 비용을 가장 작게 한다. 결정변수는 창고×매장의 2×2 = 4개이다.\n\n| 단위 비용 | 매장 1 | 매장 2 |\n|---|---|---|\n| 창고 1 | 2 | 5 |\n| 창고 2 | 4 | 3 |\n\n```\ncost = [2, 5, 4, 3]                       # x11, x12, x21, x22\nA_ub = [[1, 1, 0, 0], [0, 0, 1, 1]]       # 창고마다 보낸 양 ≤ 공급\nA_eq = [[1, 0, 1, 0], [0, 1, 0, 1]]       # 매장마다 받은 양 = 수요\nres = linprog(cost, A_ub=A_ub, b_ub=[30, 40], A_eq=A_eq, b_eq=[20, 50])\nprint(res.x.round(1).reshape(2, 2).tolist(), round(res.fun, 1))\n```\n실행 결과:\n\n```\n[[20.0, 10.0], [0.0, 40.0]] 210.0\n```\n공급 제약은 같은 창고의 변수끼리, 수요 제약은 같은 매장의 변수끼리 더한다. 총공급이 총수요보다 작으면 해가 없다.\n\n## 0-1 정수계획: 투자 선택\n사업마다 할지(1) 말지(0)만 정하는 배낭 문제이다. `milp` 도 최소화이며, `integrality=1` 은 정수라는 표시이다. 범위를 0~1로 함께 주어야 0 또는 1이 된다.\n\n```\nimport numpy as np\nfrom scipy.optimize import milp, LinearConstraint, Bounds\nvalue  = np.array([9, 11, 6])\nbudget = np.array([4, 5, 3])              # 예산 8\nres = milp(c=-value, integrality=np.ones(3), bounds=Bounds(0, 1),\n           constraints=LinearConstraint(budget, ub=8))\nprint(res.x.round().astype(int).tolist(), round(-res.fun))\n```\n실행 결과:\n\n```\n[0, 1, 1] 17\n```\n비용 대비 가치가 가장 높은 첫째(9/4 = 2.25)부터 담으면 첫째와 셋째로 15에 그친다. 최적은 둘째와 셋째를 고른 17이다. 선형계획의 답을 반올림하는 것도 제약을 어기거나 최적이 아닐 수 있으므로 정수계획으로 푼다.\n\n조건은 식으로 바꾼다.\n\n| 말 | 식 (x는 0 또는 1) |\n|---|---|\n| A와 B 가운데 많아야 하나 | x_A + x_B ≤ 1 |\n| A를 하려면 B도 해야 한다 | x_A ≤ x_B |\n| 적어도 2개를 고른다 | x_A + x_B + x_C ≥ 2 |\n\n## pulp\n식을 그대로 적을 수 있는 라이브러리이다. 시험 환경에 설치되어 있는지 먼저 확인한다.\n\n| 코드 | 뜻 |\n|---|---|\n| `LpProblem('p', LpMaximize)` | 문제 만들기. 최대화를 바로 지정한다 |\n| `LpVariable('x', lowBound=0, cat='Integer')` | 변수 (3.x까지). 0-1 변수는 `cat='Binary'` |\n| `prob.add_variable('x', lowBound=0, cat='Integer')` | 변수 (4.0부터). 인자는 위와 같다 |\n| `prob += 4*x + 3*y` | 등호나 부등호가 없으면 목적함수 |\n| `prob += 2*x + y <= 10` | 부등호가 있으면 제약식 |\n| `prob.solve()`, `value(x)` | 풀고 값 꺼내기 |\n\n4.0부터는 `LpVariable(...)` 로 변수를 직접 만들면 오류가 난다. 푸는 프로그램(CBC)도 따로 설치해야 하므로 `pulp.__version__` 으로 버전을 본다.\n\n답안에는 \"A 2개, B 6개를 만들 때 이익이 26으로 가장 크고, 재료와 시간을 모두 쓴다\"처럼 **해와 목적함수 값, 남는 자원**을 말로 적는다.\n\n> 기억: linprog와 milp는 최소화와 ≤. 최대화는 부호를 바꿔 넣고 결과도 되돌린다.",
   "keyPoints": [
    "최적화 문제는 결정변수, 목적함수, 제약식의 순서로 세운다.",
    "linprog와 milp는 최소화를 하므로 최대화는 계수에 -1을 곱하고 결과의 부호를 되돌린다.",
    "linprog의 부등식은 ≤ 꼴이므로 ≥ 제약은 양변에 -1을 곱한다.",
    "bounds를 생략하면 모든 변수가 0 이상이다.",
    "수송 문제의 결정변수 수는 공급지 수 × 수요지 수이다.",
    "0-1 변수는 integrality=1과 범위 0~1을 함께 준다."
   ],
   "sources": [
    {
     "title": "SciPy API: linprog",
     "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.linprog.html"
    },
    {
     "title": "SciPy API: milp",
     "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.milp.html"
    },
    {
     "title": "PuLP 문서: A Blending Problem",
     "url": "https://www.coin-or.org/pulp/CaseStudies/a_blending_problem.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "ap1-u01-c05-q1",
   "conceptId": "ap1-u01-c05",
   "type": "short",
   "stem": "매장 5곳의 월별 매출이 한 행에 한 매장씩 들어 있다. 열은 store, region, m01, m02, …, m12의 14개이다. 다음 코드를 실행한 뒤 long의 ① 행 수와 ② 열 수를 쓰시오.",
   "code": "long = df.melt(id_vars=['store', 'region'],\n               var_name='month', value_name='won')\nprint(long.shape)",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "60",
     "60행",
     "60개"
    ],
    [
     "4",
     "4열",
     "4개"
    ]
   ],
   "explanation": "id_vars로 지정하지 않은 m01~m12의 12개 열이 녹으므로 행은 5×12 = 60이다. 열은 그대로 남는 store와 region에 이름 열 month, 값 열 won이 더해져 4개이다.",
   "difficulty": 1
  },
  {
   "id": "ap1-u01-c05-q2",
   "conceptId": "ap1-u01-c05",
   "type": "short",
   "stem": "한 열에 JSON 문자열이 들어 있는 데이터프레임 log를 열로 펼치려고 한다. 빈칸 ①, ②에 들어갈 함수 이름을 쓰시오.",
   "code": "import json\nimport pandas as pd\nlog = pd.DataFrame({'info': ['{\"age\": 30, \"addr\": {\"city\": \"서울\"}}',\n                             '{\"age\": 41, \"addr\": {\"city\": \"부산\"}}']})\nrows = log['info'].apply(json.( ① )).tolist()\ninfo = pd.( ② )(rows)\nprint(list(info.columns))\n\n[실행 결과]\n['age', 'addr.city']",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "loads",
     "json.loads",
     "loads()",
     "json.loads()"
    ],
    [
     "json_normalize",
     "pd.json_normalize",
     "json_normalize()",
     "pd.json_normalize()"
    ]
   ],
   "explanation": "json.loads는 문자열을 파이썬 딕셔너리로 바꾸고, pd.json_normalize는 딕셔너리 목록을 표로 펴면서 안쪽 딕셔너리를 addr.city 같은 열로 만든다. json.load는 문자열이 아니라 파일 객체를 읽는 함수이므로 여기서는 오류가 난다.",
   "difficulty": 2
  },
  {
   "id": "ap1-u01-c05-q3",
   "conceptId": "ap1-u01-c05",
   "type": "short",
   "stem": "다음 코드의 출력값을 쓰시오.",
   "code": "import pandas as pd\norders  = pd.DataFrame({'id': [1, 1, 2], 'won': [10, 20, 30]})\ncoupons = pd.DataFrame({'id': [1, 1, 3], 'code': ['a', 'b', 'c']})\nprint(len(orders.merge(coupons, on='id', how='left')))",
   "answers": [
    [
     "5",
     "5행"
    ]
   ],
   "explanation": "키 1은 왼쪽에 2행, 오른쪽에 2행 있으므로 2×2 = 4행이 된다. 키 2는 오른쪽에 짝이 없지만 왼쪽 조인이므로 1행이 남아 모두 5행이다. 오른쪽에만 있는 키 3은 결과에 들어가지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ap1-u01-c05-q4",
   "conceptId": "ap1-u01-c05",
   "type": "mc",
   "stem": "매장별 일 매출 데이터 df(열: store, date, won)에 '같은 매장의 전날 매출' 열을 만들려고 한다. 날짜가 빠짐없이 있으나 행 순서는 섞여 있다. 올바른 코드는?",
   "choices": [
    "df = df.sort_values(['store', 'date']); df['lag1'] = df.groupby('store')['won'].shift(1)",
    "df = df.sort_values(['store', 'date']); df['lag1'] = df['won'].shift(1)",
    "df = df.sort_values(['store', 'date']); df['lag1'] = df.groupby('store')['won'].shift(-1)",
    "df['lag1'] = df.groupby('store')['won'].transform('mean')"
   ],
   "answer": 0,
   "explanation": "시간순으로 정렬하고 매장 안에서 한 칸 밀면 전날 값이 온다. groupby 없이 밀면 매장이 바뀌는 첫 행에 다른 매장의 값이 들어간다. shift(-1)은 다음 날 값을 가져오므로 미래 정보가 새는 누수가 된다.",
   "difficulty": 2
  },
  {
   "id": "ap1-u01-c05-q5",
   "conceptId": "ap1-u01-c05",
   "type": "mc",
   "stem": "시각 색인이 있는 주문 기록 s를 하루 단위로 모았다. 3월 2일에는 주문이 한 건도 없었다. 결과에 대한 설명으로 옳은 것은?",
   "code": "a = s['won'].resample('D').sum()     # 기록: 3월 1일 2건, 3월 3일 1건\nb = s['won'].resample('D').mean()",
   "choices": [
    "a와 b 모두 3월 2일 행이 만들어지지 않는다",
    "a의 3월 2일 값은 0이고, b의 3월 2일 값은 결측값(NaN)이다",
    "a와 b 모두 3월 2일 값이 0이다",
    "a의 3월 2일 값은 결측값(NaN)이고, b의 3월 2일 값은 0이다"
   ],
   "answer": 1,
   "explanation": "resample은 첫날부터 마지막 날까지 빈 구간도 행으로 만든다. 더할 값이 없는 합계는 0이지만, 0건의 평균은 계산할 수 없어 결측값이 된다. 그래서 평균으로 모은 뒤에는 결측 처리를 따로 해야 한다.",
   "difficulty": 2
  },
  {
   "id": "ap1-u01-c05-q6",
   "conceptId": "ap1-u01-c05",
   "type": "short",
   "stem": "다음 코드에서 결측값 자리에 채워지는 값을 쓰시오.",
   "code": "import numpy as np\nfrom sklearn.impute import KNNImputer\nX = [[1, 10], [2, 20], [3, np.nan], [9, 90]]\nprint(KNNImputer(n_neighbors=2).fit_transform(X)[2, 1])",
   "answers": [
    [
     "15",
     "15.0"
    ]
   ],
   "explanation": "결측이 있는 행의 첫 열은 3이다. 첫 열로 잰 거리가 가까운 두 행은 2와 1이므로 둘째 열의 평균 (20+10)/2 = 15로 채운다. 전체 평균 40을 쓰는 것은 평균 대치이고, 멀리 있는 90은 k=2에서 쓰이지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ap1-u01-c06-q1",
   "conceptId": "ap1-u01-c06",
   "type": "short",
   "stem": "표준화한 변수 5개로 PCA를 실행했다. 누적 설명 분산 비율이 처음으로 85% 이상이 되는 주성분의 수를 쓰시오.",
   "code": "print(pca.explained_variance_ratio_)\n[0.46 0.27 0.14 0.08 0.05]",
   "answers": [
    [
     "3",
     "3개"
    ]
   ],
   "explanation": "누적하면 0.46, 0.73, 0.87이므로 셋째 주성분에서 처음 85%를 넘는다. 둘째까지는 73%라 기준에 못 미친다.",
   "difficulty": 1
  },
  {
   "id": "ap1-u01-c06-q2",
   "conceptId": "ap1-u01-c06",
   "type": "short",
   "stem": "다음은 DBSCAN의 결과이다. ① 만들어진 군집의 수와 ② 잡음으로 분류된 점의 수를 쓰시오.",
   "code": "labels = DBSCAN(eps=0.5, min_samples=5).fit_predict(Z)\nprint(labels[:12])          # 전체 12행\n[ 0  0  1  0 -1  1  2  2  1 -1  2  0]",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "3",
     "3개"
    ],
    [
     "2",
     "2개"
    ]
   ],
   "explanation": "-1은 군집이 아니라 잡음 표시이다. -1을 빼면 번호가 0, 1, 2이므로 군집은 3개이고, -1이 두 번 나오므로 잡음은 2개이다. np.unique(labels)의 길이 4를 그대로 군집 수로 쓰면 틀린다.",
   "difficulty": 1
  },
  {
   "id": "ap1-u01-c06-q3",
   "conceptId": "ap1-u01-c06",
   "type": "mc",
   "stem": "k를 바꾸며 KMeans를 실행한 결과가 다음과 같다. 해석으로 가장 알맞은 것은?",
   "code": "k   inertia   silhouette\n2      1000         0.41\n3       520         0.58\n4       470         0.44\n5       440         0.37\n6       420         0.33",
   "choices": [
    "inertia가 가장 작은 k=6이 가장 좋은 군집 수이다",
    "실루엣은 0에 가까울수록 좋으므로 k=6을 고른다",
    "k=3까지 inertia가 크게 줄고 그 뒤로는 완만하며 실루엣도 k=3에서 가장 높아, k=3이 알맞다",
    "inertia가 가장 많이 남아 있는 k=2가 정보 손실이 가장 적다"
   ],
   "answer": 2,
   "explanation": "inertia는 k를 늘리면 계속 줄어드는 값이라 가장 작은 k를 고르는 것은 의미가 없고, 줄어드는 폭이 급히 작아지는 지점을 본다. 1,000에서 520으로 크게 준 뒤 470, 440, 420으로 완만하다. 실루엣 평균은 클수록 좋은데 k=3의 0.58이 가장 크다.",
   "difficulty": 2
  },
  {
   "id": "ap1-u01-c06-q4",
   "conceptId": "ap1-u01-c06",
   "type": "short",
   "stem": "1차원 자료 5개에 단일 연결법(군집 사이의 가장 가까운 두 점의 거리로 합치는 방법)을 적용했다. 거리 3을 기준으로 자를 때 만들어지는 군집의 수를 쓰시오.",
   "code": "import numpy as np\nfrom scipy.cluster.hierarchy import linkage, fcluster\nx = np.array([[1], [2], [6], [7], [15]])\nL = linkage(x, 'single')\nprint(L[:, 2])              # [1. 1. 4. 8.]\nprint(fcluster(L, t=3, criterion='distance').max())",
   "answers": [
    [
     "3",
     "3개"
    ]
   ],
   "explanation": "합쳐진 거리는 1, 1, 4, 8이다. 거리 3 이하에서 합쳐진 것은 {1, 2}와 {6, 7}뿐이고 15는 혼자 남으므로 군집은 3개이다. criterion='distance'의 t는 군집 수가 아니라 거리이므로 답이 3인 것과 t=3은 관계가 없다.",
   "difficulty": 3
  },
  {
   "id": "ap1-u01-c06-q5",
   "conceptId": "ap1-u01-c06",
   "type": "mc",
   "stem": "다중회귀에 쓸 변수의 VIF를 구한 결과이다. 다음에 할 일로 가장 알맞은 것은?",
   "code": "const     212.4\nage         1.1\nwidth      14.8\nlength     17.3\narea       48.9",
   "choices": [
    "const의 VIF가 가장 크므로 상수항을 빼고 회귀모형을 만든다",
    "10을 넘는 width, length, area를 한꺼번에 모두 제거한다",
    "VIF가 가장 작은 age가 다른 변수와 겹치므로 먼저 제거한다",
    "area를 제거한 뒤 남은 변수로 VIF를 다시 계산해 본다"
   ],
   "answer": 3,
   "explanation": "VIF가 가장 큰 area를 하나 빼면 그와 겹치던 width와 length의 VIF도 함께 내려갈 수 있으므로, 하나씩 빼고 다시 계산한다. 한꺼번에 빼면 필요한 정보까지 잃는다. 상수항의 VIF는 해석 대상이 아니고, VIF가 1에 가까운 age는 다른 변수와 거의 겹치지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ap1-u01-c06-q6",
   "conceptId": "ap1-u01-c06",
   "type": "short",
   "stem": "500행의 데이터로 다음 코드를 실행했다. 출력될 것으로 기대되는 값을 쓰시오. (값이 같은 행은 없다)",
   "code": "from sklearn.ensemble import IsolationForest\niso = IsolationForest(contamination=0.03, random_state=0)\npred = iso.fit_predict(X)     # X: 500행\nprint((pred == -1).sum())",
   "answers": [
    [
     "15",
     "15개",
     "15행"
    ]
   ],
   "explanation": "contamination은 이상치로 볼 비율이므로 500×0.03 = 15행이 -1로 표시된다. 정상으로 본 485행은 1이다. 이 수는 분석자가 정한 비율에서 나온 것이지 자료에서 발견한 이상치의 비율이 아니다.",
   "difficulty": 2
  },
  {
   "id": "ap1-u02-c06-q1",
   "conceptId": "ap1-u02-c06",
   "type": "short",
   "stem": "불량(1)을 찾는 모형을 검증한 혼동행렬이 다음과 같다. 정상을 불량으로 잘못 판정하면 건당 2만 원, 불량을 놓치면 건당 30만 원의 손실이 난다. 총손실은 몇 만 원인지 쓰시오.",
   "code": "print(confusion_matrix(y_val, pred))\n[[900  50]\n [  5  45]]",
   "answers": [
    [
     "250",
     "250만원",
     "250만"
    ]
   ],
   "explanation": "confusion_matrix는 행이 정답, 열이 예측이므로 FP는 50, FN은 5이다. 총손실은 50×2 + 5×30 = 100 + 150 = 250만 원이다. 두 값을 뒤바꾸면 1,510이 된다.",
   "difficulty": 2
  },
  {
   "id": "ap1-u02-c06-q2",
   "conceptId": "ap1-u02-c06",
   "type": "short",
   "stem": "임계값별 결과가 다음과 같다. FP 1건의 비용이 1, FN 1건의 비용이 8일 때 ① 총비용이 가장 작은 임계값과 ② 그때의 총비용을 쓰시오.",
   "code": "임계값   FP   FN\n0.2     110    1\n0.3      60    4\n0.5      25   10\n0.7       8   18",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "0.3",
     ".3"
    ],
    [
     "92"
    ]
   ],
   "explanation": "총비용은 0.2에서 110+8 = 118, 0.3에서 60+32 = 92, 0.5에서 25+80 = 105, 0.7에서 8+144 = 152이다. 가장 작은 것은 임계값 0.3의 92이다. 틀린 건수의 합만 보면 0.7이 가장 적지만, 놓치는 비용이 크면 결론이 달라진다.",
   "difficulty": 2
  },
  {
   "id": "ap1-u02-c06-q3",
   "conceptId": "ap1-u02-c06",
   "type": "mc",
   "stem": "양성이 4%인 데이터에서 SMOTE를 쓰려고 한다. 절차로 가장 알맞은 것은?",
   "choices": [
    "전체 데이터에 SMOTE를 적용해 비율을 맞춘 뒤 훈련과 검증으로 나눈다",
    "훈련과 검증으로 나눈 뒤 두 데이터에 각각 SMOTE를 적용해 평가한다",
    "훈련과 검증으로 나눈 뒤 훈련 데이터에만 SMOTE를 적용하고, 원래 비율의 검증 데이터로 평가한다",
    "훈련 데이터는 그대로 두고 검증 데이터에만 SMOTE를 적용해 재현율을 잰다"
   ],
   "answer": 2,
   "explanation": "검증 데이터는 실제 상황을 흉내 내야 하므로 원래 비율을 지킨다. 나누기 전에 적용하면 검증할 점을 이용해 만든 점이 훈련에 섞여 성능이 부풀려진다. 검증 데이터에 적용하면 인공으로 만든 점으로 평가하는 셈이 되어 정밀도가 실제와 달라진다.",
   "difficulty": 1
  },
  {
   "id": "ap1-u02-c06-q4",
   "conceptId": "ap1-u02-c06",
   "type": "short",
   "stem": "모형이 내는 확률이 정확하고 맞힌 경우의 비용은 0이다. FP 비용이 2, FN 비용이 8일 때 기대 비용을 가장 작게 하는 임계값을 쓰시오. (소수로 쓰시오)",
   "answers": [
    [
     "0.2",
     ".2",
     "0.20"
    ]
   ],
   "explanation": "임계값 = FP 비용 ÷ (FP 비용 + FN 비용) = 2 ÷ 10 = 0.2이다. 확률이 p인 대상을 양성으로 판정하면 기대 비용이 (1-p)×2, 음성으로 판정하면 p×8이고 둘이 같아지는 p가 0.2이다. 0.8은 두 비용을 뒤바꾼 값이다.",
   "difficulty": 2
  },
  {
   "id": "ap1-u02-c06-q5",
   "conceptId": "ap1-u02-c06",
   "type": "short",
   "stem": "쿠폰을 보낼 고객을 고르려고 한다. 구매할 고객(TP)에게 보내면 건당 9천 원의 순이익이 나고, 구매하지 않을 고객(FP)에게 보내면 건당 1천 원의 손해가 난다. ① 순이익이 가장 큰 임계값과 ② 그때의 순이익(천 원)을 쓰시오.",
   "code": "임계값   TP    FP\n0.3     55   180\n0.5     40    60\n0.7     25    15",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "0.3",
     ".3"
    ],
    [
     "315",
     "315천원"
    ]
   ],
   "explanation": "순이익은 TP×9 - FP×1이다. 0.3에서 495-180 = 315, 0.5에서 360-60 = 300, 0.7에서 225-15 = 210이다. 정밀도는 0.7에서 가장 높지만 놓친 구매 고객이 많아 순이익은 오히려 가장 작다.",
   "difficulty": 2
  },
  {
   "id": "ap1-u02-c06-q6",
   "conceptId": "ap1-u02-c06",
   "type": "mc",
   "stem": "양성이 2%인 데이터로 만든 모형의 검증 결과를 해석한 문장으로 가장 알맞은 것은?",
   "code": "            정확도   정밀도   재현율\n적용 전      0.982     0.62     0.20\nSMOTE 적용   0.955     0.27     0.72",
   "choices": [
    "SMOTE를 쓰면 정확도가 떨어졌으므로 쓰지 않는 것이 언제나 낫다",
    "SMOTE 적용 모형은 재현율이 크게 올랐고 정밀도는 내렸으므로, 놓치는 손실이 더 큰 업무라면 적용 모형이 알맞다",
    "적용 전 모형의 정확도가 98%이므로 양성을 잘 찾아낸다고 볼 수 있다",
    "정밀도가 내렸다는 것은 적용 뒤에 놓친 양성이 늘었다는 뜻이다"
   ],
   "answer": 1,
   "explanation": "양성이 드물면 모두 음성으로 예측해도 정확도가 98%쯤 나오므로 정확도로 판단하지 않는다. 적용 전에는 양성의 20%만 찾았다. 놓친 양성의 비율은 재현율이 알려 주며, 정밀도가 내린 것은 양성으로 잘못 판정한 건이 늘었다는 뜻이다.",
   "difficulty": 2
  },
  {
   "id": "ap1-u02-c07-q1",
   "conceptId": "ap1-u02-c07",
   "type": "short",
   "stem": "시간순으로 정렬된 20행의 데이터를 TimeSeriesSplit(n_splits=4)로 나눈다. ① 첫 번째 겹의 훈련 행 수와 ② 마지막 겹의 훈련 행 수를 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "4",
     "4행",
     "4개"
    ],
    [
     "16",
     "16행",
     "16개"
    ]
   ],
   "explanation": "검증 크기는 20 // (4+1) = 4행이다. 마지막 4행이 마지막 검증이 되므로 훈련은 앞의 16행이고, 거꾸로 네 번 떼어 낸 첫 번째 겹의 훈련은 4행이다. 훈련 구간은 4, 8, 12, 16으로 길어진다.",
   "difficulty": 2
  },
  {
   "id": "ap1-u02-c07-q2",
   "conceptId": "ap1-u02-c07",
   "type": "short",
   "stem": "파이프라인 안에 있는 Lasso의 벌점 세기를 격자 탐색하려고 한다. 빈칸에 들어갈 문자열(따옴표 안의 내용)을 쓰시오.",
   "code": "pipe = Pipeline([('scale', StandardScaler()),\n                 ('reg', Lasso())])\ngs = GridSearchCV(pipe, {'(      )': [0.01, 0.1, 1]}, cv=5)",
   "answers": [
    [
     "reg__alpha",
     "'reg__alpha'",
     "\"reg__alpha\""
    ]
   ],
   "explanation": "파이프라인 안의 인자는 단계 이름과 인자 이름을 밑줄 두 개로 이어 reg__alpha로 쓴다. 단계 이름은 클래스 이름 lasso가 아니라 목록에 직접 적은 'reg'이다. alpha만 쓰면 파이프라인에 그런 인자가 없다는 오류가 난다.",
   "difficulty": 1
  },
  {
   "id": "ap1-u02-c07-q3",
   "conceptId": "ap1-u02-c07",
   "type": "mc",
   "stem": "같은 5겹으로 세 회귀 모형을 비교했다. 최종 모형을 고르고 쓴 이유로 가장 타당한 것은?",
   "code": "모형             검증 RMSE 평균   표준편차   훈련 RMSE\n릿지                  10.2          0.4         9.9\n랜덤 포레스트         10.1          1.9         3.8\n부스팅                10.2          2.1         2.5",
   "choices": [
    "랜덤 포레스트의 평균 RMSE가 0.1 작으므로 다른 사정과 관계없이 확실히 우수하다",
    "부스팅의 표준편차가 가장 크므로 가장 안정적인 모형이라 택한다",
    "훈련 데이터의 RMSE가 가장 작은 부스팅이 새 자료도 가장 잘 맞힌다",
    "평균 차이가 겹 사이의 표준편차보다 작으므로, 안정적이고 계수로 설명할 수 있는 릿지를 택한다"
   ],
   "answer": 3,
   "explanation": "평균 RMSE의 차이 0.1은 겹 사이의 흔들림 0.4~2.1보다 작아 성능 차이라고 보기 어렵다. 이럴 때는 안정성과 설명 가능성이 선정 근거가 된다. 표준편차가 크면 불안정하다는 뜻이고, 훈련 RMSE만 유난히 작은 것은 과대적합의 신호이다.",
   "difficulty": 2
  },
  {
   "id": "ap1-u02-c07-q4",
   "conceptId": "ap1-u02-c07",
   "type": "short",
   "stem": "표준화한 변수 8개로 라쏘 회귀를 학습한 결과이다. ① 모형이 고른 변수의 수를 쓰고, ② alpha를 더 키웠을 때 이 수가 대체로 어떻게 되는지 '증가' 또는 '감소'로 쓰시오.",
   "code": "print(lasso.coef_.round(1))\n[ 3.1  0.  -1.4  0.   0.6  0.   0.   2.2]",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "4",
     "4개"
    ],
    [
     "감소",
     "줄어든다",
     "감소한다"
    ]
   ],
   "explanation": "계수가 0이 아닌 변수는 3.1, -1.4, 0.6, 2.2의 4개이다. 음수 계수도 고른 변수로 센다. alpha는 벌점의 세기이므로 키우면 더 많은 계수가 0이 되어 남는 변수가 줄어든다.",
   "difficulty": 1
  },
  {
   "id": "ap1-u02-c07-q5",
   "conceptId": "ap1-u02-c07",
   "type": "short",
   "stem": "대출 연체 확률을 출력하는 모형의 예측 한 건을 SHAP으로 설명했다(출력 단위는 확률이다). 이 고객의 예측 확률을 쓰시오. (소수 둘째 자리까지 쓰시오)",
   "code": "기준값(평균 출력)     0.30\n변수          SHAP 값\n연체 이력      +0.12\n소득           -0.05\n대출 잔액      +0.08",
   "answers": [
    [
     "0.45",
     ".45",
     "45%"
    ]
   ],
   "explanation": "SHAP 값은 기준값에 모두 더하면 모형의 출력이 된다. 0.30 + 0.12 - 0.05 + 0.08 = 0.45이다. 음수인 소득은 이 고객의 연체 확률을 낮추는 쪽으로 작용했다는 뜻이다.",
   "difficulty": 2
  },
  {
   "id": "ap1-u02-c07-q6",
   "conceptId": "ap1-u02-c07",
   "type": "mc",
   "stem": "검증 데이터로 순열 중요도를 계산했더니, 상관계수가 0.98인 두 변수 a와 b의 중요도가 모두 0에 가까웠다. 해석으로 가장 알맞은 것은?",
   "choices": [
    "a와 b는 목표변수와 아무 관련이 없으므로 둘 다 제거해도 된다",
    "한 변수를 섞어도 모형이 다른 변수로 정보를 대신 얻어 중요도가 낮게 나왔을 수 있다",
    "순열 중요도는 나무 모형에서만 쓸 수 있으므로 계산이 잘못되었다",
    "중요도가 0에 가까우면 두 변수의 회귀계수도 반드시 0이다"
   ],
   "answer": 1,
   "explanation": "상관이 큰 변수끼리는 하나를 섞어도 다른 하나가 같은 정보를 주므로 점수가 거의 떨어지지 않는다. 둘 가운데 하나만 남기거나 함께 섞어 다시 확인한다. 순열 중요도는 점수만 계산할 수 있으면 어떤 모형에도 쓸 수 있다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u01-c01-q1",
   "conceptId": "ap2-u01-c01",
   "type": "short",
   "stem": "불량률이 5%인 제품 20개를 뽑을 때 불량품이 3개 이상일 확률을 구하려고 한다. 빈칸에 들어갈 숫자를 쓰시오.",
   "code": "from scipy import stats\np = stats.binom.sf((   ), 20, 0.05)",
   "answers": [
    [
     "2"
    ]
   ],
   "explanation": "sf(k)는 P(X > k)로 k 자신을 포함하지 않는다. 불량품의 수는 정수이므로 3개 이상은 2개 초과와 같아 sf(2, 20, 0.05)이다. 3을 넣으면 4개 이상일 확률이 된다.",
   "difficulty": 1
  },
  {
   "id": "ap2-u01-c01-q2",
   "conceptId": "ap2-u01-c01",
   "type": "short",
   "stem": "공장 A, B, C가 제품의 50%, 30%, 20%를 만들고 불량률은 각각 1%, 2%, 3%이다. 임의로 고른 제품이 불량품일 때 공장 C에서 만들었을 확률을 소수 셋째 자리까지 반올림하여 쓰시오.",
   "answers": [
    [
     "0.353",
     ".353",
     "35.3%"
    ]
   ],
   "explanation": "불량일 전체 확률은 0.5×0.01 + 0.3×0.02 + 0.2×0.03 = 0.005 + 0.006 + 0.006 = 0.017이다. 이 가운데 C의 몫은 0.006이므로 0.006/0.017 ≈ 0.353이다. C의 불량률 0.03이나 생산 비율 0.2를 그대로 답하면 안 된다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u01-c01-q3",
   "conceptId": "ap2-u01-c01",
   "type": "mc",
   "stem": "확률변수 X가 평균 100, 분산 16인 정규분포를 따를 때 P(X > 106)을 구하는 코드로 옳은 것은?",
   "choices": [
    "stats.norm.sf(106, loc=100, scale=16)",
    "stats.norm.sf(106, loc=100, scale=4)",
    "stats.norm.cdf(106, loc=100, scale=4)",
    "stats.norm.pdf(106, loc=100, scale=4)"
   ],
   "answer": 1,
   "explanation": "초과 확률은 sf이고, scale에는 분산 16의 제곱근인 표준편차 4를 넣는다. cdf는 106 이하일 확률이고, pdf는 확률이 아니라 그 지점의 밀도이다.",
   "difficulty": 1
  },
  {
   "id": "ap2-u01-c01-q4",
   "conceptId": "ap2-u01-c01",
   "type": "short",
   "stem": "모표준편차가 12인 모집단의 평균을 95% 신뢰수준에서 오차한계 2 이내로 추정하려고 한다. z = 1.96을 쓸 때 필요한 최소 표본크기를 쓰시오.",
   "answers": [
    [
     "139",
     "139개",
     "139명"
    ]
   ],
   "explanation": "n = (1.96×12/2)² = 11.76² = 138.30이다. 138이면 오차한계가 2를 조금 넘으므로 올림하여 139로 한다. 반올림하면 138이 되어 조건을 지키지 못한다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u01-c01-q5",
   "conceptId": "ap2-u01-c01",
   "type": "short",
   "stem": "다음 코드의 출력값을 쓰시오. ① 첫째 줄, ② 둘째 줄",
   "code": "from scipy import stats\nprint(round(float(stats.gmean([2, 8])), 1))\nprint(round(float(stats.hmean([40, 60])), 1))",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "4",
     "4.0"
    ],
    [
     "48",
     "48.0"
    ]
   ],
   "explanation": "기하평균은 √(2×8) = 4이다. 2배, 8배로 늘었다면 해마다 평균 4배라는 뜻이다. 조화평균은 2/(1/40+1/60) = 48로, 같은 거리를 시속 40과 60으로 오갔을 때의 평균 속도이다. 산술평균 5와 50은 이런 상황에 맞지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u01-c01-q6",
   "conceptId": "ap2-u01-c01",
   "type": "mc",
   "stem": "정규모집단에서 뽑은 표본의 크기가 n, 표본분산이 s2일 때 모분산의 95% 신뢰구간 (하한, 상한)을 구하는 코드로 옳은 것은? (c = stats.chi2)",
   "choices": [
    "((n-1)*s2/c.ppf(0.025, n-1), (n-1)*s2/c.ppf(0.975, n-1))",
    "((n-1)*s2/c.ppf(0.95, n-1), (n-1)*s2/c.ppf(0.05, n-1))",
    "(s2 - 1.96*s2/n**0.5, s2 + 1.96*s2/n**0.5)",
    "((n-1)*s2/c.ppf(0.975, n-1), (n-1)*s2/c.ppf(0.025, n-1))"
   ],
   "answer": 3,
   "explanation": "(n-1)s²을 큰 값인 0.975 분위수로 나누면 작은 쪽, 즉 하한이 된다. 두 분위수를 바꾸면 하한이 상한보다 커진다. 0.05와 0.95를 쓰면 90% 신뢰구간이고, 카이제곱분포는 대칭이 아니므로 s²에 같은 폭을 더하고 빼는 방식은 맞지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u01-c06-q1",
   "conceptId": "ap2-u01-c06",
   "type": "mc",
   "stem": "고객 200명에게 광고를 보여 주기 전과 후에 각각 '구매 의향이 있다/없다'를 물었다. 광고 전후로 의향이 있는 비율이 달라졌는지 알아보는 검정으로 가장 알맞은 것은?",
   "choices": [
    "맥니마 검정",
    "카이제곱 독립성 검정",
    "대응표본 t 검정",
    "두 표본 콜모고로프-스미르노프 검정"
   ],
   "answer": 0,
   "explanation": "같은 사람에게 두 번 물은 예/아니오 응답이므로 짝지은 범주형 자료를 다루는 맥니마 검정이 맞다. 카이제곱 독립성 검정은 서로 독립인 관측을 전제로 하고, 대응표본 t 검정은 연속형 값의 차이에 쓴다. 콜모고로프-스미르노프 검정은 독립인 두 표본의 분포를 비교한다.",
   "difficulty": 1
  },
  {
   "id": "ap2-u01-c06-q2",
   "conceptId": "ap2-u01-c06",
   "type": "short",
   "stem": "치료 전후의 증상 유무를 조사한 표이다. 맥니마 검정의 카이제곱 통계량을 ① 연속성 수정을 하지 않은 값과 ② 연속성 수정을 한 값으로 쓰시오.",
   "code": "              후: 있음   후: 없음\n전: 있음          40         20\n전: 없음           5         35",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "9",
     "9.0",
     "9.00"
    ],
    [
     "7.84"
    ]
   ],
   "explanation": "응답이 바뀐 두 칸 20과 5만 쓴다. 수정하지 않으면 (20-5)²/25 = 225/25 = 9이고, 수정하면 (15-1)²/25 = 196/25 = 7.84이다. 바뀌지 않은 40과 35는 계산에 들어가지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u01-c06-q3",
   "conceptId": "ap2-u01-c06",
   "type": "short",
   "stem": "광고비(x)와 매출(y)의 상관계수는 0.84, 광고비와 매장 크기(z)의 상관계수는 0.8, 매출과 매장 크기의 상관계수는 0.6이다. 매장 크기를 통제한 광고비와 매출의 편상관계수를 쓰시오. (소수 둘째 자리까지 쓰시오)",
   "answers": [
    [
     "0.75",
     ".75"
    ]
   ],
   "explanation": "(0.84 - 0.8×0.6) ÷ √{(1-0.64)(1-0.36)} = 0.36 ÷ (0.6×0.8) = 0.36 ÷ 0.48 = 0.75이다. 매장 크기의 영향을 걷어 내도 두 변수 사이에 양의 관계가 남는다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u01-c06-q4",
   "conceptId": "ap2-u01-c06",
   "type": "mc",
   "stem": "칸마다 관측 수가 다른 자료로 상호작용이 있는 이원 분산분석을 하려고 한다. 설명으로 옳은 것은?",
   "choices": [
    "Type I 제곱합은 식에 적은 요인의 순서를 바꾸어도 값이 달라지지 않는다",
    "관측 수가 다르면 상호작용은 검정할 수 없으므로 주효과만 넣는다",
    "Type III 제곱합으로 주효과를 해석하려면 C(a, Sum)처럼 합 대비를 쓴다",
    "제곱합 유형이 달라도 결과가 같으므로 typ은 지정할 필요가 없다"
   ],
   "answer": 2,
   "explanation": "Type III는 상호작용까지 고려한 상태에서 각 요인을 평가하므로, 기본 대비를 쓰면 다른 요인이 기준 수준일 때의 효과를 보게 된다. 합 대비를 써야 주효과로 해석할 수 있다. 유형과 식의 순서에 따라 결과가 같은 것은 관측 수가 모두 같은 균형 자료일 때이다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u01-c06-q5",
   "conceptId": "ap2-u01-c06",
   "type": "short",
   "stem": "네 번의 검정에서 얻은 p값이 0.004, 0.020, 0.030, 0.200이다. 유의수준 0.05에서 ① 본페로니 방법과 ② 벤저미니-호크버그(FDR) 방법으로 보정했을 때 기각하는 귀무가설의 수를 각각 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "1",
     "1개"
    ],
    [
     "3",
     "3개"
    ]
   ],
   "explanation": "본페로니는 0.05/4 = 0.0125와 비교하므로 0.004 하나만 기각한다. 벤저미니-호크버그는 작은 순서대로 0.0125, 0.025, 0.0375, 0.05와 비교하는데 셋째 0.030이 0.0375 이하이므로 셋째까지 기각한다. 보정하지 않았을 때의 3개와 수가 같지만 기준은 다르다.",
   "difficulty": 3
  },
  {
   "id": "ap2-u01-c06-q6",
   "conceptId": "ap2-u01-c06",
   "type": "short",
   "stem": "다음 상황에 알맞은 분석 방법의 이름을 쓰시오.\n\n① 세 가지 교수법의 기말 점수를 비교하되, 학생마다 다른 사전 점수(연속형)의 영향을 걷어 내려고 한다.\n② 같은 환자 12명의 통증 점수를 1주, 2주, 3주에 쟀는데 정규성을 만족하지 않는다. 세 시점에 차이가 있는지 순위로 검정하려고 한다.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "공분산분석",
     "ANCOVA",
     "공분산 분석",
     "analysis of covariance",
     "공분산분석(ANCOVA)",
     "일원 공분산분석",
     "ANCOVA 분석"
    ],
    [
     "프리드먼 검정",
     "프리드먼",
     "프리드만 검정",
     "프리드만",
     "friedman",
     "friedman test",
     "friedman검정",
     "friedmanchisquare",
     "프리드먼 검정(Friedman test)",
     "프리드먼 순위 검정",
     "프리드먼 순위합 검정",
     "프리드만 순위 검정"
    ]
   ],
   "explanation": "①은 공변량인 사전 점수를 모형에 함께 넣는 공분산분석(ANCOVA)이다. ②는 같은 대상을 세 번 잰 자료이고 정규성을 만족하지 않으므로 프리드먼 검정이다. 크루스칼-왈리스 검정은 집단이 서로 독립일 때 쓰므로 ②에 맞지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u02-c03-q1",
   "conceptId": "ap2-u02-c03",
   "type": "short",
   "stem": "하루 사고 건수에 대한 포아송 회귀의 결과이다. 강수량 rain이 5일 때 예측되는 평균 사고 건수를 소수 둘째 자리까지 반올림하여 쓰시오. (e² = 7.389)",
   "code": "              coef    P>|z|\nIntercept     0.50    0.001\nrain          0.30    0.000",
   "answers": [
    [
     "7.39",
     "7.39건"
    ]
   ],
   "explanation": "포아송 회귀는 평균의 로그가 직선이므로 exp(0.5 + 0.3×5) = exp(2.0) ≈ 7.39이다. 2.0을 그대로 답하면 로그를 되돌리지 않은 것이다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u02-c03-q2",
   "conceptId": "ap2-u02-c03",
   "type": "short",
   "stem": "포아송 회귀를 적합한 뒤 확인한 값이다. ① 과대산포를 판단하는 비율을 계산해 쓰고, ② 과대산포일 때 포아송 대신 쓰는, 분산을 μ + αμ²으로 두는 건수 회귀모형의 이름을 쓰시오.",
   "code": "print(m.pearson_chi2, m.df_resid)\n310.0 124",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "2.5",
     "2.50"
    ],
    [
     "음이항 회귀",
     "음이항",
     "음이항회귀모형",
     "음이항 모형",
     "음이항 회귀분석",
     "negative binomial",
     "negativebinomial",
     "negative binomial regression",
     "NB",
     "음이항 회귀모델",
     "음이항 모델",
     "음이항분포",
     "음이항분포 회귀",
     "음이항분포 회귀모형",
     "negative binomial model"
    ]
   ],
   "explanation": "비율은 피어슨 카이제곱 ÷ 잔차 자유도 = 310/124 = 2.5이다. 1보다 뚜렷이 크므로 분산이 평균보다 크다고 보고, 분산을 더 크게 둘 수 있는 음이항 회귀를 쓴다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u02-c03-q3",
   "conceptId": "ap2-u02-c03",
   "type": "mc",
   "stem": "배달 시간(분)을 거리(km)로 설명하는 분위수 회귀를 q=0.9로 적합했더니 거리의 계수가 4.2였다. 해석으로 옳은 것은?",
   "choices": [
    "거리가 1km 늘면 배달 시간의 평균이 4.2분 늘어난다",
    "거리가 1km 늘면 배달 시간의 90% 분위수가 4.2분 늘어난다",
    "전체 배달의 90%가 거리 1km마다 정확히 4.2분씩 더 걸린다",
    "거리가 배달 시간 변동의 90%를 설명한다"
   ],
   "answer": 1,
   "explanation": "분위수 회귀는 지정한 분위수가 x에 따라 어떻게 변하는지를 나타낸다. q=0.9이면 오래 걸리는 쪽 10%의 경계가 1km마다 4.2분씩 올라간다는 뜻이다. 평균의 변화는 보통의 선형회귀가 알려 주고, 변동을 설명하는 비율은 결정계수이다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u02-c03-q4",
   "conceptId": "ap2-u02-c03",
   "type": "short",
   "stem": "MCMC로 얻은 회귀계수의 표본 8개가 순서대로 다음과 같다. 앞의 3개를 번인으로 버릴 때 사후 평균을 쓰시오.",
   "code": "[9.0, 6.0, 3.5, 2.1, 1.8, 2.0, 2.2, 1.9]",
   "answers": [
    [
     "2",
     "2.0",
     "2.00"
    ]
   ],
   "explanation": "앞의 3개(9.0, 6.0, 3.5)를 버리면 2.1, 1.8, 2.0, 2.2, 1.9가 남고 합은 10.0, 평균은 2.0이다. 번인을 하지 않으면 시작값 쪽의 큰 값이 섞여 평균이 3.5625로 치우친다.",
   "difficulty": 1
  },
  {
   "id": "ap2-u02-c03-q5",
   "conceptId": "ap2-u02-c03",
   "type": "mc",
   "stem": "베이지안 회귀에서 어떤 계수의 사후 평균이 0.8, 95% 신용구간이 (0.3, 1.3)으로 나왔다. 해석으로 가장 알맞은 것은?",
   "choices": [
    "p값이 0.05라는 뜻이므로 귀무가설을 기각하기에 모자란다",
    "구간의 폭이 1.0이므로 이 계수는 유의하지 않다",
    "새로 관측할 종속변수의 95%가 0.3과 1.3 사이에 들어간다",
    "자료와 사전분포를 바탕으로 이 계수가 0.3과 1.3 사이에 있을 확률이 95%라고 본다"
   ],
   "answer": 3,
   "explanation": "신용구간은 모수를 확률분포를 갖는 대상으로 보므로 구간 안에 있을 확률로 해석한다. 구간에 0이 들어 있지 않아 양의 영향이 있다고 볼 근거가 된다. 이 구간은 계수에 대한 것이지 새 관측값의 범위가 아니다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u02-c04-q1",
   "conceptId": "ap2-u02-c04",
   "type": "short",
   "stem": "ADF 검정의 p값이 다음과 같다. 유의수준 0.05에서 판단할 때 ① 원래 시계열 y가 '정상'인지 '비정상'인지 쓰고, ② ARIMA(p, d, q)의 d로 알맞은 값을 쓰시오.",
   "code": "adfuller(y)[1]                          # 0.62\nadfuller(y.diff().dropna())[1]          # 0.001\nadfuller(y.diff().diff().dropna())[1]   # 0.000",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "비정상",
     "비정상 시계열",
     "비정상시계열"
    ],
    [
     "1",
     "d=1"
    ]
   ],
   "explanation": "ADF 검정의 귀무가설은 단위근이 있다(비정상)이다. 원래 시계열은 p = 0.62로 기각하지 못해 비정상으로 보고, 1차 차분한 뒤에는 기각하므로 d = 1이면 충분하다. 2차 차분까지 하면 필요 이상으로 차분한 것이 된다.",
   "difficulty": 1
  },
  {
   "id": "ap2-u02-c04-q2",
   "conceptId": "ap2-u02-c04",
   "type": "mc",
   "stem": "적합한 ARIMA 모형의 잔차를 진단한 결과이다. 해석으로 옳은 것은? (유의수준 0.05)",
   "code": "print(acorr_ljungbox(fit.resid, lags=[10]))\n     lb_stat  lb_pvalue\n10    7.8853     0.6400",
   "choices": [
    "귀무가설을 기각하므로 잔차가 정상성을 만족하지 않는다",
    "잔차에 자기상관이 남아 있으므로 차수를 늘려야 한다",
    "잔차에 자기상관이 있다고 할 수 없으므로 이 점에서는 모형이 적절하다",
    "예측값과 실제값의 차이가 유의하지 않다는 뜻이므로 예측이 정확하다"
   ],
   "answer": 2,
   "explanation": "융-박스 검정의 귀무가설은 잔차에 자기상관이 없다는 것이다. p = 0.64로 기각하지 못하므로 잔차가 백색잡음에 가깝다고 보고 다음 단계로 간다. 이 검정은 정상성 검정이 아니며, 예측의 정확도는 검증 구간의 RMSE나 MAPE로 따로 평가한다.",
   "difficulty": 1
  },
  {
   "id": "ap2-u02-c04-q3",
   "conceptId": "ap2-u02-c04",
   "type": "short",
   "stem": "실제값과 예측값이 다음과 같을 때 ① MAPE(%)와 ② RMSE를 쓰시오.",
   "code": "실제: 10  20  50  100\n예측: 11  19  45  103",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "7",
     "7%",
     "7.0",
     "7.0%"
    ],
    [
     "3",
     "3.0"
    ]
   ],
   "explanation": "비율 오차는 1/10 = 10%, 1/20 = 5%, 5/50 = 10%, 3/100 = 3%이므로 평균은 28/4 = 7%이다. 제곱 오차는 1, 1, 25, 9이므로 평균은 36/4 = 9이고 제곱근은 3이다. MAPE의 분모는 예측값이 아니라 실제값이다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u02-c04-q4",
   "conceptId": "ap2-u02-c04",
   "type": "short",
   "stem": "5년치 월별 매출 y(60개, 결측 없음)에 대해 다음 코드를 실행했다. 출력값을 쓰시오.",
   "code": "z = y.diff(12).diff(1).dropna()\nprint(len(z))",
   "answers": [
    [
     "47",
     "47개"
    ]
   ],
   "explanation": "12시점 계절차분을 하면 앞의 12개가 결측이 되고, 이어서 1차 차분을 하면 1개가 더 결측이 된다. 60 - 12 - 1 = 47이다.",
   "difficulty": 1
  },
  {
   "id": "ap2-u02-c04-q5",
   "conceptId": "ap2-u02-c04",
   "type": "mc",
   "stem": "시계열에 모형을 적합해 얻은 summary의 일부이다. 해석으로 옳은 것은? (유의수준 0.05)",
   "code": "ARIMA(1, 1, 1)\n             coef   std err       z    P>|z|   [0.025   0.975]\nar.L1      0.0746     0.207   0.361    0.718   -0.331    0.480\nma.L1     -0.6936     0.143  -4.850    0.000   -0.974   -0.413\nsigma2     3.4942     0.420   8.320    0.000    2.671    4.317",
   "choices": [
    "ar.L1은 유의하지 않고 ma.L1은 유의하므로, AR 항을 뺀 모형도 적합해 AIC를 비교해 볼 만하다",
    "ar.L1의 신뢰구간에 0이 들어 있으므로 ar.L1은 유의하다",
    "sigma2는 예측값의 평균이 3.49라는 뜻이다",
    "ma.L1이 음수이므로 모형이 잘못되었고 다시 차분해야 한다"
   ],
   "answer": 0,
   "explanation": "ar.L1은 p = 0.718이고 신뢰구간 (-0.33, 0.48)에 0이 들어 있어 유의하지 않다. ma.L1은 p값이 0.000으로 유의하다. 따라서 AR 항을 뺀 더 단순한 모형을 비교해 본다. sigma2는 오차의 분산이고, MA 계수가 음수인 것은 잘못이 아니다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u02-c04-q6",
   "conceptId": "ap2-u02-c04",
   "type": "short",
   "stem": "statsmodels의 ARIMA(1, 0, 0)을 적합했더니 const가 80, ar.L1이 0.5였고 마지막 관측값은 100이었다. ① 한 시점 뒤와 ② 두 시점 뒤의 예측값을 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "90",
     "90.0"
    ],
    [
     "85",
     "85.0"
    ]
   ],
   "explanation": "이 모형의 const는 절편이 아니라 평균이므로 예측은 80 + 0.5×(100-80) = 90, 그다음은 80 + 0.5×(90-80) = 85이다. const를 절편으로 보고 80 + 0.5×100 = 130으로 계산하면 틀린다.",
   "difficulty": 3
  },
  {
   "id": "ap2-u02-c05-q1",
   "conceptId": "ap2-u02-c05",
   "type": "short",
   "stem": "부품 10개의 수명 시험 결과이다. +는 그 시점까지 고장 나지 않고 관찰이 끝난 중도절단이다. 카플란-마이어 방법으로 ① 3개월 시점의 생존율 S(3)과 ② 3개월까지의 누적 불량률을 구하시오. (소수 셋째 자리까지 쓰시오)",
   "code": "기간(개월): 1, 2+, 3, 3, 4+, 5, 6+, 6+, 6+, 6+",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "0.675",
     ".675",
     "67.5%"
    ],
    [
     "0.325",
     ".325",
     "32.5%"
    ]
   ],
   "explanation": "1개월에는 10개 중 1개가 고장 나 9/10이다. 2개월에 1개가 절단되어 3개월의 위험집합은 8개이고, 여기서 2개가 고장 나 6/8을 곱한다. S(3) = 0.9 × 0.75 = 0.675이고 누적 불량률은 1 - 0.675 = 0.325이다. 절단된 부품을 빼지 않으면 0.9×7/9 = 0.7이 된다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u02-c05-q2",
   "conceptId": "ap2-u02-c05",
   "type": "short",
   "stem": "카플란-마이어 추정 결과가 다음과 같다. ① 중위생존시간(개월)과 ② 10개월 시점의 생존율을 쓰시오.",
   "code": "시점(개월)   S(t)\n3            0.90\n6            0.72\n9            0.55\n12           0.48\n15           0.31",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "12",
     "12개월"
    ],
    [
     "0.55",
     ".55",
     "55%"
    ]
   ],
   "explanation": "중위생존시간은 생존율이 처음 0.5 이하가 되는 시점이므로 0.48이 되는 12개월이다. 사건이 없는 구간에서는 값이 그대로이므로 10개월의 생존율은 9개월의 0.55와 같다. 9개월과 12개월 사이를 직선으로 이어 계산하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u02-c05-q3",
   "conceptId": "ap2-u02-c05",
   "type": "mc",
   "stem": "고객 이탈까지의 기간을 콕스 비례위험모형으로 분석했다. 장기 약정(contract, 1=있음, 0=없음)의 결과에 대한 해석으로 옳은 것은?",
   "code": "            coef   exp(coef)       p\ncontract   -0.51        0.60   0.002",
   "choices": [
    "약정 고객의 이탈 확률은 정확히 60%이다",
    "약정 고객의 평균 유지 기간이 0.6배로 짧다",
    "약정이 있으면 이탈 위험이 1.6배로 커진다",
    "다른 변수가 같을 때 약정 고객의 이탈 위험은 없는 고객의 0.6배이다"
   ],
   "answer": 3,
   "explanation": "exp(coef) = 0.60이 위험비이므로 이탈 위험이 40% 작다는 뜻이다. 계수가 음수이면 위험비가 1보다 작고 위험이 줄어든다. 위험비는 그 순간의 위험을 비교한 비율이지, 이탈 확률 자체나 유지 기간의 배수가 아니다.",
   "difficulty": 1
  },
  {
   "id": "ap2-u02-c05-q4",
   "conceptId": "ap2-u02-c05",
   "type": "short",
   "stem": "콕스 비례위험모형에서 나이(age, 단위: 세)의 계수가 0.05로 추정되었다. 다른 변수가 같을 때 나이가 10세 많은 사람의 위험은 몇 배인지 소수 둘째 자리까지 반올림하여 쓰시오. (e^0.05 = 1.0513, e^0.5 = 1.6487)",
   "answers": [
    [
     "1.65",
     "1.65배"
    ]
   ],
   "explanation": "k만큼 늘 때의 위험비는 exp(k×β)이므로 exp(10×0.05) = exp(0.5) ≈ 1.65배이다. 1.0513은 한 살 차이의 위험비이다. 여기에 10을 곱하거나 0.05×10 = 0.5배로 답하면 틀린다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u02-c05-q5",
   "conceptId": "ap2-u02-c05",
   "type": "mc",
   "stem": "두 치료법의 생존곡선을 로그 순위 검정으로 비교했더니 p = 0.03이었다. 유의수준 0.05에서 내릴 수 있는 결론은?",
   "choices": [
    "두 집단의 생존함수가 같다는 귀무가설을 기각하며, 생존곡선에 차이가 있다고 본다",
    "비례위험 가정이 깨졌으므로 콕스 모형을 쓸 수 없다",
    "중도절단된 환자가 너무 많아 결과를 믿을 수 없다",
    "두 집단의 중위생존시간이 3% 다르다"
   ],
   "answer": 0,
   "explanation": "로그 순위 검정의 귀무가설은 두 집단의 생존함수가 같다는 것이고 p값이 유의수준보다 작으므로 기각한다. 이 p값은 비례위험 가정을 검정한 것이 아니며, 중위생존시간의 차이나 중도절단의 비율을 뜻하지도 않는다.",
   "difficulty": 1
  },
  {
   "id": "ap2-u02-c05-q6",
   "conceptId": "ap2-u02-c05",
   "type": "short",
   "stem": "lifelines로 생존곡선을 추정하는 코드이다. 데이터프레임 df에는 관찰 기간 months와 이탈 여부 churn(1=이탈, 0=관찰 종료 때까지 유지)이 있다. 빈칸 ①, ②에 들어갈 말을 쓰시오.",
   "code": "from lifelines import ( ① )\nkmf = ( ① )()\nkmf.fit(durations=df['months'], ( ② )=df['churn'])\nprint(kmf.median_survival_time_)",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "KaplanMeierFitter"
    ],
    [
     "event_observed",
     "event_observed="
    ]
   ],
   "explanation": "카플란-마이어 추정은 KaplanMeierFitter로 하고, 사건 여부는 event_observed 인자로 넘긴다. 이 인자를 빠뜨리면 아직 유지 중인 고객도 이탈한 것으로 계산해 생존율이 낮게 나온다. CoxPHFitter는 변수의 효과를 추정하는 모형이라 인자가 다르다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u02-c06-q1",
   "conceptId": "ap2-u02-c06",
   "type": "short",
   "stem": "제품 A, B를 x, y개 만들 때의 이익 5x + 4y를 최대로 하려고 다음 코드를 실행했다. ① x, ② y, ③ 최대 이익을 쓰시오.",
   "code": "from scipy.optimize import linprog\n# 제약: 2x + y <= 8,  x + y <= 6,  x, y >= 0\nres = linprog(c=[-5, -4], A_ub=[[2, 1], [1, 1]], b_ub=[8, 6])\nprint(res.x, -res.fun)",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "2",
     "2.0"
    ],
    [
     "4",
     "4.0"
    ],
    [
     "26",
     "26.0"
    ]
   ],
   "explanation": "linprog는 최소화이므로 계수에 -1을 곱해 넣었고, 최대 이익은 -res.fun = 26이다. 실행 가능 영역의 꼭짓점은 (0, 0), (4, 0), (2, 4), (0, 6)이고 이익은 0, 20, 26, 24이다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u02-c06-q2",
   "conceptId": "ap2-u02-c06",
   "type": "mc",
   "stem": "비용을 최소화하는 문제에 '3x + 2y는 12 이상'이라는 제약이 있다. scipy.optimize.linprog에 넣는 방법으로 옳은 것은?",
   "choices": [
    "A_ub=[[3, 2]], b_ub=[12]",
    "A_ub=[[-3, -2]], b_ub=[-12]",
    "A_ub=[[-3, -2]], b_ub=[12]",
    "A_eq=[[3, 2]], b_eq=[12]"
   ],
   "answer": 1,
   "explanation": "A_ub는 ≤ 꼴만 받으므로 양변에 -1을 곱해 -3x - 2y ≤ -12로 바꾼다. 오른쪽 값의 부호까지 바꾸어야 한다. 그대로 넣으면 12 이하라는 반대 제약이 되고, A_eq에 넣으면 정확히 12여야 한다는 등식이 된다.",
   "difficulty": 1
  },
  {
   "id": "ap2-u02-c06-q3",
   "conceptId": "ap2-u02-c06",
   "type": "short",
   "stem": "예산 10억 원으로 투자할 사업을 고른다. 사업은 나누어 할 수 없고 한 번만 할 수 있다. 기대 수익의 합을 최대로 할 때 그 값(억 원)을 쓰시오.",
   "code": "사업    비용(억)   기대 수익(억)\nA           5           10\nB           4            7\nC           6           12\nD           3            5",
   "answers": [
    [
     "19",
     "19억",
     "19억원"
    ]
   ],
   "explanation": "예산 안에서 가능한 조합을 비교하면 B와 C가 비용 10, 수익 19로 가장 크다. A와 B는 비용 9에 수익 17, C와 D는 비용 9에 수익 17이고, A와 C는 비용이 11이라 예산을 넘는다. 비용 대비 수익이 좋은 것부터 담는 방법은 늘 최적을 보장하지 않으므로 조합을 비교하거나 정수계획으로 푼다.",
   "difficulty": 2
  },
  {
   "id": "ap2-u02-c06-q4",
   "conceptId": "ap2-u02-c06",
   "type": "short",
   "stem": "공장 2곳에서 매장 2곳으로 제품을 보낸다. 공급량은 공장 1이 20개, 공장 2가 30개이고, 수요량은 매장 1이 25개, 매장 2가 25개이다. 개당 운송비가 다음과 같을 때 ① 결정변수의 수와 ② 최소 총운송비를 쓰시오.",
   "code": "          매장 1   매장 2\n공장 1       1        6\n공장 2       4        3",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "4",
     "4개"
    ],
    [
     "115"
    ]
   ],
   "explanation": "결정변수는 공장 2곳 × 매장 2곳 = 4개이다. 총공급과 총수요가 50으로 같다. 공장 1의 20개를 모두 매장 1로 보내고, 매장 1에 모자란 5개와 매장 2의 25개는 공장 2가 보낸다. 비용은 20×1 + 5×4 + 25×3 = 20 + 20 + 75 = 115이다. 공장 1에서 매장 2로 1개를 돌리면 5가 늘고 공장 2에서도 1이 늘어 더 비싸진다.",
   "difficulty": 3
  },
  {
   "id": "ap2-u02-c06-q5",
   "conceptId": "ap2-u02-c06",
   "type": "mc",
   "stem": "scipy.optimize.milp로 사업 5개의 투자 여부(0 또는 1)를 정하려고 한다. 변수 설정으로 옳은 것은?",
   "choices": [
    "integrality=np.zeros(5), bounds=Bounds(0, 1)",
    "integrality=np.ones(5)만 주고 bounds는 생략한다",
    "integrality=np.ones(5), bounds=Bounds(0, 1)",
    "integrality=np.zeros(5)만 주고 결과를 반올림한다"
   ],
   "answer": 2,
   "explanation": "integrality가 1이면 정수이고, 범위를 0~1로 묶어야 0 또는 1만 남는다. bounds를 생략하면 기본이 0 이상이라 같은 사업을 2번, 3번 고르는 답이 나올 수 있다. integrality가 0이면 연속값이라 0.4 같은 답이 나오며, 반올림하면 예산을 넘거나 최적이 아닐 수 있다.",
   "difficulty": 2
  }
 ]
}
);
