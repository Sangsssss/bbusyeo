window.BB_CONTENT.push(
{
 "file": "bw-g",
 "concepts": [
  {
   "id": "bp2-u01-c01",
   "summary": "예측 모델링은 '읽기 → 타깃 분리 → 전처리 → 검증용 분할 → 학습 → 평가 → 예측 → 저장'의 정해진 순서로 푼다. 변환 기준은 훈련 데이터로만 정하고(fit), 시험 데이터에는 적용만(transform) 하는 원칙과 두 데이터의 열을 맞추는 방법이 핵심이다.",
   "body": "## 문제의 모양\n정답(타깃, target)이 들어 있는 `train` 과 정답이 없는 `test` 두 파일을 받는다. `train` 으로 모형을 학습해 `test` 의 정답을 예측하고, 예측값을 파일로 저장한다.\n\n## 전체 흐름\n| 순서 | 할 일 | 대표 코드 |\n|---|---|---|\n| 1 | 읽고 살펴보기 | `pd.read_csv`, `info()`, `isnull().sum()` |\n| 2 | 타깃 분리, ID 열 제외 | `drop(columns=[...])` |\n| 3 | 전처리 (결측, 범주형, 스케일링) | `fillna`, `get_dummies`, `StandardScaler` |\n| 4 | 검증용 분할 | `train_test_split` |\n| 5 | 학습 | `model.fit(X_tr, y_tr)` |\n| 6 | 검증 데이터로 평가 | `model.predict(X_val)` 과 지표 함수 |\n| 7 | test 예측 후 저장 | `model.predict(X_test)`, `to_csv(index=False)` |\n\nID 열은 행을 구별하는 번호일 뿐 예측에 쓸 정보가 아니므로 특성에서 뺀다. 제출 파일에 ID가 필요하면 따로 보관한다.\n\n## 범주형을 숫자로 바꾸기\n| 도구 | 방식 | 주의 |\n|---|---|---|\n| `LabelEncoder` | 한 열을 0, 1, 2 … 로 바꾼다. 번호는 값을 정렬한 순서 | 원래 타깃용이다. 학습 때 없던 값을 `transform` 하면 오류 |\n| `OneHotEncoder` | 범주마다 0/1 열을 만든다 | `handle_unknown='ignore'` 로 하면 처음 보는 값을 모두 0으로 둔다 |\n| `pd.get_dummies` | 데이터프레임을 바로 0/1 열로 바꾼다 | train과 test에 따로 쓰면 열이 달라질 수 있다 |\n\n`get_dummies` 를 따로 적용했다면 `reindex` 로 test의 열을 train에 맞춘다. test에만 있는 열은 버려지고, 없는 열은 0으로 채워진다.\n\n```\nimport pandas as pd\ntrain = pd.DataFrame({'id': [1, 2, 3, 4], 'city': ['서울', '부산', '서울', '대구'],\n                      'area': [10, 20, 30, 50], 'y': [0, 1, 0, 1]})\ntest = pd.DataFrame({'id': [5, 6], 'city': ['부산', '제주'], 'area': [20, 60]})\n\ny = train['y']\nX = pd.get_dummies(train.drop(columns=['id', 'y']), dtype=int)\nX_test = pd.get_dummies(test.drop(columns=['id']), dtype=int)\nX_test = X_test.reindex(columns=X.columns, fill_value=0)\nprint(list(X.columns))\nprint(X_test.values.tolist())\n```\n실행 결과:\n\n```\n['area', 'city_대구', 'city_부산', 'city_서울']\n[[20, 0, 1, 0], [60, 0, 0, 0]]\n```\n'제주'는 train에 없던 값이라 도시 열이 모두 0이 되었다.\n\n## fit은 훈련에만, transform은 둘 다\n`fit` 은 평균, 최솟값 같은 **기준을 배우는 것**이고 `transform` 은 그 기준으로 **바꾸는 것**이다. test로 다시 `fit` 하면 같은 값이 두 데이터에서 다른 숫자가 된다.\n\n```\nfrom sklearn.preprocessing import MinMaxScaler\nsc = MinMaxScaler()\nsc.fit(X[['area']])                     # 최솟값 10, 최댓값 50 을 배운다\nprint(sc.transform(X_test[['area']]).ravel())\n```\n실행 결과:\n\n```\n[0.25 1.25]\n```\n손 계산: (20-10)/(50-10) = 0.25, (60-10)/(50-10) = 1.25. 훈련 데이터의 범위를 벗어난 값은 0~1 밖으로 나갈 수 있고, 이것이 정상이다.\n\n## 데이터 누수\n**데이터 누수(Data leakage)** 는 예측할 때 알 수 없는 정보가 학습에 섞이는 것이다. 검증 점수가 실제보다 좋게 나온다.\n- 분할하기 전에 전체 데이터로 스케일러나 결측값 평균을 `fit` 하는 경우\n- 타깃이나 타깃에서 계산한 열을 특성에 남긴 경우\n\n엄밀하게는 먼저 나눈 뒤 훈련 부분으로만 `fit` 한다.\n\n## train_test_split\n```\nfrom sklearn.model_selection import train_test_split\nX_tr, X_val, y_tr, y_val = train_test_split(\n    X, y, test_size=0.5, stratify=y, random_state=42)\n```\n- 반환 순서는 X 훈련, X 검증, y 훈련, y 검증이다.\n- `test_size=0.2` 는 20%를 검증용으로 뗀다.\n- `stratify=y` 는 타깃의 범주 비율을 양쪽에서 같게 유지한다. 분류에서 쓴다.\n- `random_state` 는 난수를 고정해 실행할 때마다 같은 결과를 얻게 한다.\n\n> 기억: train은 `fit_transform`, 검증과 test는 `transform` 만.",
   "keyPoints": [
    "훈련 데이터에는 fit_transform, 검증·시험 데이터에는 transform만 쓴다.",
    "ID 열과 타깃 열은 특성에서 제외하고, 타깃은 y로 따로 둔다.",
    "get_dummies를 따로 적용하면 X_test.reindex(columns=X.columns, fill_value=0)으로 열을 맞춘다.",
    "train_test_split은 X_tr, X_val, y_tr, y_val 순서로 돌려주며, stratify=y는 범주 비율을 유지하고 random_state는 결과를 고정한다.",
    "분할 전에 전체 데이터로 fit하거나 타깃 정보를 특성에 남기면 데이터 누수가 생겨 검증 점수가 부풀려진다."
   ],
   "sources": [
    {
     "title": "scikit-learn 문서 - Common pitfalls and recommended practices",
     "url": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
     "title": "scikit-learn 문서 - train_test_split",
     "url": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html"
    }
   ]
  },
  {
   "id": "bp2-u01-c02",
   "summary": "분류 모형은 종류가 달라도 만들기 → fit → predict의 사용법이 같다. 범주를 돌려주는 predict와 확률을 돌려주는 predict_proba의 차이, 그리고 오류 메시지를 보고 원인을 고치는 능력이 중요하다.",
   "body": "## 공통 사용법\n어떤 모형이든 객체를 만들고 `fit` 한 뒤 `predict` 한다. 모형 이름만 바꾸면 나머지 코드는 그대로 쓸 수 있다.\n\n| 모형 | 불러오기 | 특징 |\n|---|---|---|\n| 로지스틱 회귀 | `from sklearn.linear_model import LogisticRegression` | 선형 모형. 스케일링하면 학습이 안정적이다 |\n| 랜덤 포레스트 | `from sklearn.ensemble import RandomForestClassifier` | 나무 여러 개의 평균. 스케일링이 필요 없고 기본값으로도 무난하다 |\n| XGBoost | `from xgboost import XGBClassifier` | 부스팅. 타깃은 0부터 시작하는 정수여야 한다 |\n| LightGBM | `from lightgbm import LGBMClassifier` | 부스팅. 데이터가 커도 빠르다 |\n\n```\nimport pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nX = pd.DataFrame({'hours': [1, 2, 3, 4, 5, 6, 7, 8]})\ny = [0, 0, 0, 1, 0, 1, 1, 1]\nmodel = LogisticRegression()\nmodel.fit(X, y)\nnew = pd.DataFrame({'hours': [2, 5, 8]})\nprint(model.classes_)\nprint(model.predict(new))\nprint(model.predict_proba(new).round(3))\n```\n실행 결과:\n\n```\n[0 1]\n[0 1 1]\n[[0.897 0.103]\n [0.393 0.607]\n [0.046 0.954]]\n```\n\n## predict와 predict_proba\n| 메서드 | 돌려주는 것 | 쓰는 곳 |\n|---|---|---|\n| `predict(X)` | 예측한 범주 (1차원) | 정확도, F1, 정밀도, 재현율 |\n| `predict_proba(X)` | 범주별 확률 (행 × 범주 수). 한 행의 합은 1 | ROC-AUC, 확률 제출 |\n\n열의 순서는 `model.classes_` 와 같다. 타깃이 0과 1이면 `predict_proba(X)[:, 1]` 이 **1일 확률**이다. `[:, 0]` 을 쓰면 반대가 되므로 주의한다.\n\n이진 분류의 `predict` 는 1일 확률이 0.5보다 크면 1로 판정한 것과 같다. 다중 분류(범주 3개 이상)에서는 확률이 가장 큰 범주를 고른다. 코드는 이진 분류와 같다.\n\n## 불균형 데이터: class_weight\n한 범주가 아주 적으면 `class_weight='balanced'` 로 적은 범주에 큰 가중치를 준다. `LogisticRegression` 과 `RandomForestClassifier` 에서 쓸 수 있다.\n\n가중치 = 전체 행 수 / (범주 수 × 그 범주의 행 수)\n\n예: 100행에 0이 90개, 1이 10개이면 0의 가중치는 100/(2×90) ≈ 0.556, 1의 가중치는 100/(2×10) = 5이다.\n\n## 오류 메시지 보고 고치기\n| 메시지의 핵심 부분 | 원인 | 고치는 법 |\n|---|---|---|\n| `could not convert string to float: '서울'` | 문자열 열이 남아 있다 | 원-핫 인코딩 등으로 숫자로 바꾼다 |\n| `Input X contains NaN` | 결측값이 있다 | `fillna` 등으로 채운다 |\n| `The feature names should match those that were passed during fit` | 학습 때와 열 이름·개수·순서가 다르다 | `reindex(columns=X.columns, fill_value=0)` |\n| `Unknown label type: continuous` | 연속형 타깃에 분류 모형을 썼다 | 회귀 모형으로 바꾼다 |\n| `Invalid classes inferred from unique values of y` | XGBoost 타깃이 0부터 시작하는 정수가 아니다 | `LabelEncoder` 로 0, 1, 2 … 로 바꾼다 |\n\n결측값을 그대로 받는지는 모형마다 다르다. 로지스틱 회귀는 오류가 나지만 XGBoost와 LightGBM은 결측값을 스스로 처리한다. 미리 채워 두면 어떤 모형에도 쓸 수 있다.\n\n> 기억: AUC는 `predict_proba(X)[:, 1]`, 정확도와 F1은 `predict(X)`.",
   "keyPoints": [
    "predict는 범주를, predict_proba는 범주별 확률을 돌려주며 확률 열의 순서는 classes_와 같다.",
    "타깃이 0과 1일 때 1일 확률은 predict_proba(X)[:, 1]이다. ROC-AUC 평가와 확률 제출에 쓴다.",
    "class_weight='balanced'의 가중치는 전체 행 수 / (범주 수 × 그 범주의 행 수)이다.",
    "could not convert string to float는 문자열 열, Input X contains NaN은 결측값, feature names should match는 열 불일치가 원인이다.",
    "XGBClassifier의 타깃은 0부터 시작하는 정수여야 한다."
   ],
   "sources": [
    {
     "title": "scikit-learn 문서 - LogisticRegression",
     "url": "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html"
    },
    {
     "title": "LightGBM 문서 - LGBMClassifier",
     "url": "https://lightgbm.readthedocs.io/en/stable/pythonapi/lightgbm.LGBMClassifier.html"
    }
   ]
  },
  {
   "id": "bp2-u01-c03",
   "summary": "타깃이 가격·수량처럼 연속된 수이면 회귀 모형을 쓴다. 분류와 사용법은 같지만 이름이 Regressor로 끝나는 모형을 고르고, 로그 변환과 음수 예측 처리, 특성 중요도 읽기를 함께 익혀야 한다.",
   "body": "## 회귀인가 분류인가\n| 구분 | 분류 | 회귀 |\n|---|---|---|\n| 타깃 | 정해진 범주 (이탈 여부, 등급) | 연속된 수 (가격, 수요량, 시간) |\n| 모형 이름 | `…Classifier`, `LogisticRegression` | `…Regressor`, `LinearRegression` |\n| 지표 | 정확도, F1, ROC-AUC | RMSE, MAE, R² |\n| `predict` 결과 | 범주 | 실수 |\n\n타깃이 숫자라고 무조건 회귀는 아니다. 0과 1, 또는 1·2·3등급처럼 값이 몇 개뿐인 이름표라면 분류다. `y.nunique()` 로 서로 다른 값의 수를 세어 보고, 문제에서 제시한 평가 지표로 다시 확인한다. `LogisticRegression` 은 이름과 달리 분류 모형이다.\n\n## 대표 모형\n| 모형 | 불러오기 | 예측 방식 |\n|---|---|---|\n| 선형회귀 | `sklearn.linear_model.LinearRegression` | 절편 + 계수 × 값의 합 |\n| 랜덤 포레스트 | `sklearn.ensemble.RandomForestRegressor` | 나무들의 예측값을 평균 |\n| 부스팅 | `sklearn.ensemble.GradientBoostingRegressor`, `xgboost.XGBRegressor`, `lightgbm.LGBMRegressor` | 앞 모형의 오차를 줄이는 나무를 차례로 더함 |\n\n회귀 모형에는 `predict_proba` 가 없다. 회귀 모형의 `score` 는 R²를 돌려준다.\n\n```\nimport numpy as np, pandas as pd\nfrom sklearn.linear_model import LinearRegression\nX = pd.DataFrame({'x1': [1, 2, 3, 4], 'x2': [1, 0, 1, 0]})\ny = [6, 5, 10, 9]                       # y = 1 + 2*x1 + 3*x2\nlr = LinearRegression().fit(X, y)\nprint(lr.coef_.round(2), round(lr.intercept_, 2))\nprint(lr.predict(pd.DataFrame({'x1': [5], 'x2': [1]})).round(2))\n```\n실행 결과:\n\n```\n[2. 3.] 1.0\n[14.]\n```\n손 계산: 1 + 2×5 + 3×1 = 14. 기울기는 `coef_`, 절편은 `intercept_` 에 들어 있다.\n\n## 타깃 로그 변환\n가격처럼 오른쪽으로 길게 치우친 타깃은 로그를 씌워 학습하면 성능이 나아질 수 있다. `np.log1p(y)` 는 log(1+y)라서 y가 0이어도 계산되고, 되돌릴 때는 `np.expm1` 을 쓴다.\n\n```\ny = np.array([0, 9, 99])\nz = np.log1p(y)\nprint(z.round(3))\nprint(np.expm1(z).round(3))\n```\n실행 결과:\n\n```\n[0.    2.303 4.605]\n[ 0.  9. 99.]\n```\n로그로 학습했다면 예측값도 로그 단위이므로 **반드시 `np.expm1(pred)` 로 되돌린 뒤** 평가하고 제출한다.\n\n## 음수 예측 처리\n수요량이나 가격은 음수일 수 없다. 선형회귀나 부스팅은 음수를 예측할 수 있으므로 0보다 작은 값을 0으로 바꾼다.\n\n```\npred = np.array([-1.5, 3.0, 7.2])\nprint(np.clip(pred, 0, None))\nprint(np.maximum(pred, 0))\n```\n실행 결과:\n\n```\n[0.  3.  7.2]\n[0.  3.  7.2]\n```\n랜덤 포레스트 회귀는 훈련 타깃의 평균으로 예측하므로 훈련 타깃의 최솟값과 최댓값 사이를 벗어나지 않는다.\n\n## 특성 중요도\n나무 기반 모형은 `feature_importances_` 로 각 특성이 예측에 기여한 정도를 보여 준다.\n\n```\nfrom sklearn.ensemble import RandomForestRegressor\nX = pd.DataFrame({'area': range(1, 21), 'noise': [3, 1, 2, 5, 4] * 4})\ny = X['area'] * 10\nrf = RandomForestRegressor(random_state=0).fit(X, y)\nimp = pd.Series(rf.feature_importances_, index=X.columns)\nprint(imp.sort_values(ascending=False).round(2))\n```\n실행 결과:\n\n```\narea     0.98\nnoise    0.02\ndtype: float64\n```\n- 랜덤 포레스트의 중요도는 모두 0 이상이고 합은 1이다.\n- 크기만 알려 줄 뿐 **늘리는지 줄이는지 방향은 알 수 없다**. 방향은 선형회귀의 계수 부호처럼 다른 방법으로 본다.\n- 순서는 학습에 쓴 열 순서와 같으므로 `index=X.columns` 로 이름을 붙인다.\n\n> 기억: `log1p` 로 들어갔으면 `expm1` 로 나온다.",
   "keyPoints": [
    "타깃이 연속된 수이면 회귀(Regressor), 정해진 범주이면 분류(Classifier)이다. LogisticRegression은 분류 모형이다.",
    "타깃을 np.log1p로 바꿔 학습했으면 예측값은 np.expm1로 되돌린다.",
    "음수가 될 수 없는 타깃은 np.clip(pred, 0, None)이나 np.maximum(pred, 0)으로 처리한다.",
    "LinearRegression의 계수는 coef_, 절편은 intercept_이고, 예측값은 절편 + 계수 × 값의 합이다.",
    "랜덤 포레스트의 feature_importances_는 합이 1이며 크기만 알려 주고 영향의 방향은 알려 주지 않는다."
   ],
   "sources": [
    {
     "title": "scikit-learn 문서 - RandomForestRegressor",
     "url": "https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestRegressor.html"
    },
    {
     "title": "NumPy 문서 - expm1",
     "url": "https://numpy.org/doc/stable/reference/generated/numpy.expm1.html"
    }
   ]
  },
  {
   "id": "bp2-u01-c04",
   "summary": "평가 지표는 sklearn.metrics의 함수로 구한다. 인자는 정답이 먼저(y_true, y_pred)이고, ROC-AUC에는 확률을 넣으며, 지표마다 클수록 좋은지 작을수록 좋은지가 다르다. 작은 표로 직접 계산할 수 있어야 한다.",
   "body": "## 함수와 방향\n| 문제 | 지표 | 함수 | 넣는 값 | 좋은 방향 |\n|---|---|---|---|---|\n| 분류 | 정확도 | `accuracy_score` | 범주 | 클수록 |\n| 분류 | 정밀도 / 재현율 | `precision_score` / `recall_score` | 범주 | 클수록 |\n| 분류 | F1 | `f1_score` | 범주 | 클수록 |\n| 분류 | ROC-AUC | `roc_auc_score` | **확률** | 클수록 |\n| 회귀 | MSE, RMSE | `mean_squared_error` | 예측값 | 작을수록 |\n| 회귀 | MAE | `mean_absolute_error` | 예측값 | 작을수록 |\n| 회귀 | MAPE | `mean_absolute_percentage_error` | 예측값 | 작을수록 |\n| 회귀 | R² | `r2_score` | 예측값 | 클수록 |\n\n인자 순서는 모두 **(정답, 예측)** 이다. MSE나 정확도는 바꿔 넣어도 값이 같지만, 정밀도와 재현율은 서로 뒤바뀌고 R²와 MAPE도 다른 값이 된다.\n\n## 분류 지표\n```\nfrom sklearn.metrics import (confusion_matrix, accuracy_score, precision_score,\n                             recall_score, f1_score, roc_auc_score)\ny_true = [0, 0, 0, 0, 0, 1, 1, 1, 1, 1]\nprob   = [0.1, 0.2, 0.3, 0.6, 0.4, 0.9, 0.8, 0.7, 0.35, 0.55]\npred = [1 if p > 0.5 else 0 for p in prob]\nprint(confusion_matrix(y_true, pred))\nprint(accuracy_score(y_true, pred), precision_score(y_true, pred))\nprint(recall_score(y_true, pred), round(f1_score(y_true, pred), 3))\nprint(roc_auc_score(y_true, prob))\n```\n실행 결과:\n\n```\n[[4 1]\n [1 4]]\n0.8 0.8\n0.8 0.8\n0.88\n```\n`confusion_matrix` 는 **행이 정답, 열이 예측**이다. 0과 1이면 `[[TN, FP], [FN, TP]]` 로 읽는다.\n- 정밀도 = TP/(TP+FP) = 4/5 = 0.8, 재현율 = TP/(TP+FN) = 4/5 = 0.8\n- F1 = 2×정밀도×재현율/(정밀도+재현율)\n\n`roc_auc_score` 에 0/1로 바꾼 예측을 넣으면 오류는 나지 않지만 확률을 넣을 때와 다른 값이 나온다. 타깃이 문자열이면 `f1_score(y, pred, pos_label='yes')` 처럼 양성 범주를 알려 준다.\n\n## 다중 분류의 average\n| 값 | 계산 |\n|---|---|\n| `'macro'` | 범주별 점수를 단순 평균. 적은 범주도 똑같이 중요하게 본다 |\n| `'weighted'` | 범주별 점수를 정답의 개수로 가중평균 |\n| `'micro'` | 모든 범주의 TP, FP, FN을 합쳐 한 번에 계산. 범주를 하나만 고르는 다중 분류에서는 정확도와 같다 |\n\n예: 범주별 F1이 0.8, 0.5이고 정답 개수가 30, 10이면 macro는 (0.8+0.5)/2 = 0.65, weighted는 (0.8×30+0.5×10)/40 = 0.725이다.\n\n## 회귀 지표\nRMSE는 MSE의 제곱근이다. 라이브러리 버전에 따라 `root_mean_squared_error` 함수가 없거나 옛 인자 `squared=False` 가 없어졌으므로, **제곱근을 직접 씌우는 방법**이 어디서나 통한다.\n\n```\nimport numpy as np\nfrom sklearn.metrics import (mean_squared_error, mean_absolute_error,\n                             mean_absolute_percentage_error, r2_score)\ny_true = [10, 20, 30, 40]\ny_pred = [12, 18, 33, 36]\nprint(round(np.sqrt(mean_squared_error(y_true, y_pred)), 3))\nprint(mean_absolute_error(y_true, y_pred))\nprint(round(mean_absolute_percentage_error(y_true, y_pred), 3))\nprint(round(r2_score(y_true, y_pred), 3))\n```\n실행 결과:\n\n```\n2.872\n2.75\n0.125\n0.934\n```\n손 계산 (오차 2, 2, 3, 4):\n- RMSE = √((4+4+9+16)/4) = √8.25 ≈ 2.872\n- MAE = (2+2+3+4)/4 = 2.75\n- MAPE = (2/10 + 2/20 + 3/30 + 4/40)/4 = 0.125. 함수는 비율로 돌려주므로 12.5%이다.\n- R² = 1 - 오차제곱합/총제곱합 = 1 - 33/500 = 0.934. 총제곱합은 정답과 정답 평균(25)의 차이를 제곱해 더한 값이다.\n\nR²는 1이 최고이고, 평균으로만 예측한 것보다 못하면 음수도 된다.\n\n> 기억: 이름에 error가 있으면 작을수록, score가 있으면 클수록 좋다.",
   "keyPoints": [
    "sklearn.metrics 함수의 인자 순서는 (y_true, y_pred)이다.",
    "roc_auc_score에는 범주가 아니라 1일 확률을 넣는다.",
    "RMSE는 np.sqrt(mean_squared_error(y_true, y_pred))로 구하면 버전에 상관없이 통한다.",
    "confusion_matrix는 행이 정답, 열이 예측이며 이진이면 [[TN, FP], [FN, TP]]이다.",
    "macro는 범주별 점수의 단순 평균, weighted는 정답 개수로 가중한 평균이다.",
    "RMSE·MAE·MAPE는 작을수록, 정확도·F1·ROC-AUC·R²는 클수록 좋다."
   ],
   "sources": [
    {
     "title": "scikit-learn 문서 - Metrics and scoring",
     "url": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    }
   ]
  },
  {
   "id": "bp2-u01-c05",
   "summary": "여러 모형과 설정을 검증 점수로 비교해 하나를 고르고, 전체 훈련 데이터로 다시 학습해 예측 파일을 저장한다. 교차검증과 GridSearchCV의 결과 읽기, 과대적합 판단, to_csv(index=False)와 저장 파일 검사가 핵심이다.",
   "body": "## 검증 점수로 고르기\n훈련 점수가 아니라 **검증 점수**로 비교한다. 훈련 점수는 외운 것까지 좋게 나오기 때문이다.\n\n| 훈련 점수 | 검증 점수 | 판단 | 대응 |\n|---|---|---|---|\n| 높다 | 훨씬 낮다 | 과대적합(Overfitting) | `max_depth` 를 줄인다, 모형을 단순하게 한다 |\n| 낮다 | 낮다 | 과소적합(Underfitting) | `max_depth` 를 늘린다, 부스팅은 `n_estimators` 도 늘린다, 특성을 추가한다 |\n| 높다 | 비슷하게 높다 | 적절 | 그대로 쓴다 |\n\n## 주요 초매개변수\n| 이름 | 뜻 | 키우면 |\n|---|---|---|\n| `n_estimators` | 나무의 수 | 시간이 늘어난다. 랜덤 포레스트는 점수가 안정되고, 부스팅은 지나치면 과대적합될 수 있다 |\n| `max_depth` | 나무의 최대 깊이 | 복잡해져 과대적합 위험이 커진다 |\n| `learning_rate` | 부스팅에서 나무 하나의 반영 비율 | 빨리 배우지만 과대적합되기 쉽다. 작게 하면 나무 수를 늘려야 한다 |\n\n랜덤 포레스트에는 `learning_rate` 가 없다. `RandomForestClassifier` 의 기본값은 나무 100개, 깊이 제한 없음이다.\n\n## 교차검증: cross_val_score\n데이터를 cv개로 나누어 한 조각씩 돌아가며 검증하고, 점수 cv개를 배열로 돌려준다. 평균으로 비교한다.\n\n```\nimport numpy as np\nfrom sklearn.datasets import load_iris, load_diabetes\nfrom sklearn.model_selection import cross_val_score, GridSearchCV\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.linear_model import LinearRegression\n\nX, y = load_diabetes(return_X_y=True)\ns = cross_val_score(LinearRegression(), X, y, cv=5,\n                    scoring='neg_root_mean_squared_error')\nprint(s.round(2))\nprint(round(s.mean(), 2))\n```\n실행 결과:\n\n```\n[-52.72 -55.03 -56.9  -54.85 -53.95]\n-54.69\n```\n`scoring` 은 **언제나 클수록 좋게** 맞추어져 있다. 그래서 RMSE 같은 오차는 앞에 `neg_` 가 붙고 음수로 나온다. 0에 가까울수록 좋고, 부호를 떼면 RMSE이다.\n\n## 격자 탐색: GridSearchCV\n```\nX, y = load_iris(return_X_y=True)\ngrid = {'n_estimators': [10, 30], 'max_depth': [1, 2, 3]}\ngs = GridSearchCV(RandomForestClassifier(random_state=0), grid,\n                  cv=5, scoring='accuracy')\ngs.fit(X, y)\nprint(len(gs.cv_results_['params']))      # 시험한 조합의 수\nprint(sorted(gs.best_params_))\n```\n실행 결과:\n\n```\n6\n['max_depth', 'n_estimators']\n```\n- 조합 수 2×3 = 6, 조합마다 5번 검증하므로 6×5 = **30번 학습**한다. 마지막에 가장 좋은 조합으로 전체 데이터를 한 번 더 학습한다(`refit=True`).\n- `best_params_` 는 가장 좋은 조합, `best_score_` 는 그 조합의 평균 검증 점수, `best_estimator_` 는 다시 학습한 모형이다. `gs.predict(X_test)` 로 바로 예측할 수도 있다.\n\n## 실행 시간 제한이 있을 때\n조합 수와 나무 수가 시간을 결정한다. 나무 수를 100~300 정도로 시작하고, 격자는 값 2~3개씩만 두며, `cv=3` 으로 줄이고, 코어를 모두 쓰는 `n_jobs=-1` 을 준다. 먼저 기본 모형으로 저장 파일까지 만든 뒤 개선하는 순서가 안전하다.\n\n## 저장하고 다시 읽어 검사하기\n모형을 정했으면 검증용으로 떼어 둔 것까지 합친 전체 훈련 데이터로 다시 학습해 예측한다.\n\n```\nimport pandas as pd\npred = np.array([1, 0, 1])\npd.DataFrame({'pred': pred}).to_csv('result.csv', index=False)\ncheck = pd.read_csv('result.csv')\nprint(check.shape, list(check.columns), check['pred'].isnull().sum())\n```\n실행 결과:\n\n```\n(3, 1) ['pred'] 0\n```\n`index=False` 를 빼면 행 번호가 열로 저장되어, 다시 읽었을 때 `Unnamed: 0` 열이 하나 더 생긴다. 저장 뒤에는 행 수가 test와 같은지, 열 이름이 지정한 것과 같은지, 결측값이 없는지 확인한다. 예측값의 순서를 바꾸면 안 되므로 test를 정렬하거나 행을 지우지 않는다.\n\n> 기억: 비교는 검증 점수로, 저장은 `index=False` 로, 마지막은 다시 읽어 확인.",
   "keyPoints": [
    "모형은 훈련 점수가 아니라 검증 점수로 고른다. 훈련 점수만 높고 검증 점수가 낮으면 과대적합이다.",
    "GridSearchCV의 교차검증 학습 횟수는 조합 수 × cv이고, 끝나면 전체 데이터로 한 번 더 학습한다.",
    "scoring의 neg_ 점수는 음수로 나오며 0에 가까울수록(클수록) 좋다.",
    "best_params_는 최적 조합, best_score_는 평균 검증 점수, best_estimator_는 다시 학습한 모형이다.",
    "to_csv에 index=False를 주지 않으면 행 번호 열이 함께 저장된다.",
    "저장한 파일을 다시 읽어 행 수, 열 이름, 결측값을 확인한다."
   ],
   "sources": [
    {
     "title": "scikit-learn 문서 - GridSearchCV",
     "url": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GridSearchCV.html"
    },
    {
     "title": "scikit-learn 문서 - Metrics and scoring",
     "url": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    }
   ]
  },
  {
   "id": "bp3-u01-c01",
   "summary": "평균을 비교하는 t 검정은 자료의 모양에 따라 ttest_1samp, ttest_ind, ttest_rel 가운데 하나를 고른다. 대립가설의 방향을 alternative에 맞추고, 검정통계량과 p값을 읽어 기각·채택을 정하며, 합동분산 같은 중간값도 구할 수 있어야 한다.",
   "body": "## 어떤 함수를 쓰나\n| 상황 | 함수 | 예 |\n|---|---|---|\n| 한 집단의 평균을 정해진 값과 비교 | `stats.ttest_1samp(x, popmean)` | 평균 무게가 50g인가 |\n| 서로 다른 두 집단의 평균 비교 (독립표본) | `stats.ttest_ind(a, b)` | 두 반의 점수 |\n| 같은 대상을 두 번 잰 값 비교 (대응표본) | `stats.ttest_rel(after, before)` | 복용 전과 후의 혈압 |\n\n`ttest_ind` 의 기본값은 `equal_var=True` 로 두 집단의 분산이 같다고 본다. 분산이 다르면 `equal_var=False` 로 웰치(Welch)의 t 검정을 한다.\n\n## 판단 규칙\n**p값 < 유의수준(보통 0.05)이면 귀무가설 기각**, 아니면 기각하지 못한다(흔히 '채택'이라고 쓴다). 귀무가설은 '차이가 없다' 쪽이다.\n\n## alternative: 대립가설의 방향\n대립가설은 **첫째 인자**를 기준으로 쓴다.\n\n| 값 | 대립가설 |\n|---|---|\n| `'two-sided'` (기본값) | 첫째 평균 ≠ 둘째 평균 (또는 기준값) |\n| `'less'` | 첫째 평균 < 둘째 평균 |\n| `'greater'` | 첫째 평균 > 둘째 평균 |\n\n대응표본에서 '복용 뒤 혈압이 낮아졌다'를 보이려면 after - before 의 평균이 0보다 작다는 것이므로 `ttest_rel(after, before, alternative='less')` 이다. 인자 순서를 바꾸면 `'greater'` 로 써야 같은 검정이 된다.\n\n```\nfrom scipy import stats\nbefore = [150, 142, 160, 155, 148, 152]\nafter  = [146, 140, 152, 150, 149, 147]\nres = stats.ttest_rel(after, before, alternative='less')\nprint(round(res.statistic, 3), round(res.pvalue, 4))\ntwo = stats.ttest_rel(after, before)\nprint(round(two.statistic, 3), round(two.pvalue, 4))\n```\n실행 결과:\n\n```\n-3.068 0.0139\n-3.068 0.0278\n```\n0.0139 < 0.05 이므로 귀무가설을 기각한다. 즉 혈압이 낮아졌다고 볼 수 있다. 통계량은 방향을 바꿔도 그대로이고, 통계량의 부호가 대립가설의 방향과 맞으면 **단측 p값은 양측 p값의 절반**이다.\n\n## 합동분산 직접 구하기\n두 집단의 분산이 같다고 볼 때 쓰는 공통 분산이다.\n\n합동분산 = {(n1-1)×s1² + (n2-1)×s2²} / (n1+n2-2)\n\n```\nimport numpy as np\na = [23, 25, 28, 30, 27, 26, 24, 29]\nb = [20, 22, 25, 21, 24, 23, 19, 22]\nv1, v2 = np.var(a, ddof=1), np.var(b, ddof=1)\nn1, n2 = len(a), len(b)\nsp2 = ((n1 - 1) * v1 + (n2 - 1) * v2) / (n1 + n2 - 2)\nt = (np.mean(a) - np.mean(b)) / np.sqrt(sp2 * (1 / n1 + 1 / n2))\nprint(v1, v2, sp2)\nprint(round(t, 3), round(stats.ttest_ind(a, b).statistic, 3))\n```\n실행 결과:\n\n```\n6.0 4.0 5.0\n4.025 4.025\n```\n표본분산은 `ddof=1` 로 구한다. `np.var` 의 기본값은 `ddof=0` 이므로 꼭 적어야 한다. 손 계산: (7×6 + 7×4)/14 = 5, t = 4.5/√(5×(1/8+1/8)) ≈ 4.025.\n\n## 한 표본과 신뢰구간\n한 표본 t = (표본평균 - 기준값) / (s/√n)이고, 대응표본은 차이값에 대해 기준값 0으로 같은 계산을 한다. 모평균의 95% 신뢰구간은 표본평균 ± t값 × s/√n 이다.\n\n```\nx = [52, 48, 55, 51, 54, 49, 53, 50]\nres = stats.ttest_1samp(x, 50)\nci = res.confidence_interval(confidence_level=0.95)\nprint(round(res.statistic, 3), round(res.pvalue, 3), res.df)\nprint(round(ci.low, 3), round(ci.high, 3))\n```\n실행 결과:\n\n```\n1.732 0.127 7\n49.452 53.548\n```\np = 0.127 이므로 기각하지 못한다. 양측검정에서 기각하지 못하면 같은 수준의 신뢰구간 안에 기준값(50)이 들어 있다.\n\n> 기억: 한 집단 1samp, 남남 ind, 같은 대상 두 번 rel. 방향은 첫째 인자 기준.",
   "keyPoints": [
    "한 집단은 ttest_1samp, 독립된 두 집단은 ttest_ind, 같은 대상의 전후 비교는 ttest_rel을 쓴다.",
    "p값이 유의수준보다 작으면 귀무가설을 기각하고, 크면 기각하지 못한다.",
    "alternative의 less·greater는 첫째 인자의 평균이 둘째보다 작다·크다는 대립가설이다.",
    "분산이 다르면 ttest_ind에 equal_var=False를 준다(웰치 검정).",
    "합동분산은 {(n1-1)s1² + (n2-1)s2²}/(n1+n2-2)이고, 표본분산은 ddof=1로 구한다.",
    "한 표본 t 통계량은 (표본평균-기준값)/(s/√n)이며, 대응표본은 차이값으로 계산한다."
   ],
   "sources": [
    {
     "title": "SciPy 문서 - ttest_ind",
     "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ttest_ind.html"
    },
    {
     "title": "SciPy 문서 - ttest_rel",
     "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ttest_rel.html"
    }
   ]
  },
  {
   "id": "bp3-u01-c02",
   "summary": "평균 비교에 앞서 정규성(shapiro)과 등분산(levene, bartlett)을 확인하고, 정규성을 만족하지 않으면 순위를 이용한 비모수 검정으로 바꾼다. 각 검정의 귀무가설이 무엇인지 알아야 p값을 바르게 읽을 수 있다.",
   "body": "## 각 검정의 귀무가설\n| 함수 | 이름 | 귀무가설(H0) |\n|---|---|---|\n| `stats.shapiro(x)` | 샤피로-윌크 검정 | 자료가 정규분포를 따른다 |\n| `stats.levene(a, b)` | 레빈 검정 | 모든 집단의 분산이 같다 |\n| `stats.bartlett(a, b)` | 바틀릿 검정 | 모든 집단의 분산이 같다 |\n| `stats.wilcoxon(a, b)` | 윌콕슨 부호순위 검정 | 짝지은 차이의 분포가 0을 중심으로 대칭이다 |\n| `stats.mannwhitneyu(a, b)` | 맨-휘트니 U 검정 | 두 집단의 분포가 같다 |\n| `stats.kruskal(a, b, c)` | 크루스칼-왈리스 검정 | 모든 집단의 분포(중앙값)가 같다 |\n\n정규성과 등분산 검정은 **p값이 커야** '정규분포를 따른다', '분산이 같다'는 가정을 유지한다. 차이를 보이려는 검정과 바라는 방향이 반대라 헷갈리기 쉽다.\n\n등분산 검정에서 `bartlett` 은 자료가 정규분포일 때 알맞고, 정규분포에서 벗어나면 `levene` 이 낫다. `levene` 은 기본으로 중앙값을 기준으로 계산한다(`center='median'`).\n\n## 검정 고르기\n| 비교 | 정규성 만족 | 정규성 불만족 |\n|---|---|---|\n| 한 집단, 또는 같은 대상의 전후 | `ttest_1samp`, `ttest_rel` | `wilcoxon` |\n| 독립된 두 집단 | `ttest_ind` (등분산이 아니면 `equal_var=False`) | `mannwhitneyu` |\n| 독립된 세 집단 이상 | `f_oneway` | `kruskal` |\n\n전후 비교의 정규성은 두 자료 각각이 아니라 **차이값**으로 확인한다.\n\n```\nfrom scipy import stats\nimport numpy as np\na = np.array([23, 25, 28, 30, 27, 26, 24, 29.0])\nb = np.array([20, 22, 25, 21, 24, 23, 19, 22.0])\nprint(round(stats.shapiro(a).pvalue, 3), round(stats.shapiro(b).pvalue, 3))\nprint(round(stats.levene(a, b).pvalue, 3), round(stats.bartlett(a, b).pvalue, 3))\nprint(round(stats.ttest_ind(a, b).pvalue, 4))\n```\n실행 결과:\n\n```\n0.933 0.975\n0.417 0.606\n0.0013\n```\n정규성과 등분산의 p값이 모두 0.05보다 크므로 가정을 유지하고 독립표본 t 검정으로 간다. 마지막 p값 0.0013은 0.05보다 작으므로 두 평균은 다르다고 본다.\n\n## 분산비 F 값 직접 계산\n두 표본의 분산을 비교하는 F 검정은 보통 직접 계산한다. 표본분산끼리 나누며, 보통 **큰 분산을 분자**에 둔다. 자유도는 각각 (표본 수 - 1)이다.\n\n```\nv1, v2 = a.var(ddof=1), b.var(ddof=1)\nF = v1 / v2\np = 2 * stats.f.sf(F, len(a) - 1, len(b) - 1)     # 양측\nprint(v1, v2, F, round(p, 3))\n```\n실행 결과:\n\n```\n6.0 4.0 1.5 0.606\n```\n\n## 비모수 검정\n원래 값 대신 순위(rank)를 쓰므로 정규분포가 아니거나 이상값이 있어도 쓸 수 있다.\n\n```\nbefore = [10, 12, 9, 15, 11]\nafter  = [13, 11, 14, 17, 7]\nw = stats.wilcoxon(after, before)\nprint(w.statistic, w.pvalue)\nu = stats.mannwhitneyu([1, 3, 4], [2, 5, 6])\nprint(u.statistic, round(u.pvalue, 3))\nh = stats.kruskal([1, 2, 3], [4, 5, 6], [7, 8, 9])\nprint(round(h.statistic, 3), round(h.pvalue, 4))\n```\n실행 결과:\n\n```\n5.0 0.625\n2.0 0.4\n7.2 0.0273\n```\n- **윌콕슨 통계량** 손 계산: 차이는 3, -1, 5, 2, -4이다. 절댓값에 순위를 매기면 3, 1, 5, 2, 4위다. 양수의 순위합은 3+5+2 = 10, 음수의 순위합은 1+4 = 5이고, 양측검정의 통계량은 **둘 중 작은 값 5**이다. 단측검정에서는 양수의 순위합을 돌려준다. 차이가 0인 쌍은 빼고 계산한다.\n- **U 통계량** 손 계산: 첫째 집단의 값이 둘째 집단의 값보다 큰 짝의 수다. 3>2, 4>2의 2개이므로 U = 2이다. 같은 값은 0.5로 센다.\n\n> 기억: 짝은 wilcoxon, 남남 둘은 mannwhitneyu, 셋 이상은 kruskal.",
   "keyPoints": [
    "shapiro의 귀무가설은 '정규분포를 따른다'이고, p값이 0.05보다 크면 정규성 가정을 유지한다.",
    "levene과 bartlett의 귀무가설은 '모든 집단의 분산이 같다'이다. 정규분포에서 벗어난 자료에는 levene이 낫다.",
    "정규성을 만족하지 않으면 대응표본은 wilcoxon, 독립 두 집단은 mannwhitneyu, 세 집단 이상은 kruskal을 쓴다.",
    "두 표본의 분산비 F는 ddof=1인 표본분산끼리 나누고 자유도는 각각 n-1이다.",
    "양측 윌콕슨 부호순위 검정의 통계량은 양수 순위합과 음수 순위합 중 작은 값이다."
   ],
   "sources": [
    {
     "title": "SciPy 문서 - levene",
     "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.levene.html"
    },
    {
     "title": "SciPy 문서 - mannwhitneyu",
     "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.mannwhitneyu.html"
    },
    {
     "title": "SciPy 문서 - wilcoxon",
     "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.wilcoxon.html"
    }
   ]
  },
  {
   "id": "bp3-u01-c03",
   "summary": "범주형 자료는 카이제곱 검정으로 다룬다. 두 변수의 관련성은 교차표를 만들어 chi2_contingency에 넣고, 한 변수의 비율이 정해진 비율과 맞는지는 chisquare에 관측도수와 기대도수를 넣는다. 기대도수를 직접 만드는 것이 핵심이다.",
   "body": "## 두 가지 카이제곱 검정\n| 구분 | 독립성 검정 | 적합도 검정 |\n|---|---|---|\n| 질문 | 두 범주형 변수가 관련이 있는가 | 관측한 비율이 정해진 비율과 같은가 |\n| 귀무가설 | 두 변수는 서로 독립이다 (관련이 없다) | 관측한 분포가 기대한 분포와 같다 |\n| 함수 | `stats.chi2_contingency(표)` | `stats.chisquare(관측, 기대)` |\n| 입력 | 교차표(2차원) | 도수 목록(1차원) |\n| 자유도 | (행 수-1)×(열 수-1) | 범주 수-1 |\n\n통계량은 두 검정 모두 (관측도수-기대도수)²/기대도수를 모두 더한 값이다.\n\n## 독립성 검정: chi2_contingency\n한 행이 한 사람인 **원자료**라면 `pd.crosstab` 으로 먼저 교차표를 만든다. 이미 집계된 도수라면 표로 바로 넣는다.\n\n```\nimport pandas as pd\nfrom scipy import stats\ndf = pd.DataFrame({'group': ['A'] * 50 + ['B'] * 50,\n                   'buy': ['Y'] * 30 + ['N'] * 20 + ['Y'] * 10 + ['N'] * 40})\ntable = pd.crosstab(df['group'], df['buy'])\nprint(table)\nstat, p, dof, expected = stats.chi2_contingency(table, correction=False)\nprint(round(stat, 3), round(p, 5), dof)\nprint(expected)\n```\n실행 결과:\n\n```\nbuy     N   Y\ngroup        \nA      20  30\nB      40  10\n16.667 4e-05 1\n[[30. 20.]\n [30. 20.]]\n```\n돌려주는 순서는 **통계량, p값, 자유도, 기대도수**이다. 이름으로 꺼낼 때는 `res.statistic`, `res.pvalue`, `res.dof`, `res.expected_freq` 를 쓴다.\n\n손 계산: 기대도수 = 행 합계 × 열 합계 / 전체이다. A이면서 N인 칸은 50×60/100 = 30이다. 통계량은 (20-30)²/30 + (30-20)²/20 + (40-30)²/30 + (10-20)²/20 ≈ 16.667이다. p값이 0.05보다 작으므로 귀무가설을 기각하고, 집단과 구매는 관련이 있다고 본다.\n\n## correction 옵션\n기본값은 `correction=True` 이다. **자유도가 1일 때(2×2 표)만** 예이츠(Yates) 연속성 수정을 해서 통계량이 조금 작아진다. 문제에서 '연속성 수정을 하지 않는다'고 하면 `correction=False` 로 한다.\n\n```\nprint(round(stats.chi2_contingency(table).statistic, 3))\n```\n실행 결과:\n\n```\n15.042\n```\n\n## 적합도 검정: chisquare\n기대도수는 **비율 × 전체 도수**로 만든다. 관측도수의 합과 기대도수의 합이 같아야 하며, 비율을 그대로 넣으면 오류가 난다. `f_exp` 를 생략하면 모든 범주의 비율이 같다고 본다.\n\n```\nimport numpy as np\nobs = np.array([45, 35, 20])\nratio = np.array([0.5, 0.3, 0.2])\nexp = ratio * obs.sum()\nres = stats.chisquare(obs, f_exp=exp)\nprint(exp)\nprint(round(res.statistic, 3), round(res.pvalue, 3))\n```\n실행 결과:\n\n```\n[50. 30. 20.]\n1.333 0.513\n```\n손 계산: (45-50)²/50 + (35-30)²/30 + 0 = 0.5 + 0.833 ≈ 1.333. 자유도는 3-1 = 2이다. p값이 커서 기각하지 못하므로 정해진 비율과 다르다고 할 수 없다.\n\n## 기대도수가 작을 때: fisher_exact\n카이제곱 검정은 근사이므로 각 칸의 도수가 5 이상일 때 쓰는 것이 일반적인 기준이다. 2×2 표에서 기대도수가 5보다 작은 칸이 있으면 피셔의 정확검정을 쓴다.\n\n```\nres = stats.fisher_exact([[8, 2], [1, 5]])\nprint(round(res.statistic, 3), round(res.pvalue, 4))\n```\n실행 결과:\n\n```\n20.0 0.035\n```\n첫째 값은 오즈비(odds ratio)로 (8×5)/(2×1) = 20이다.\n\n> 기억: 관련성은 contingency에 표를, 비율은 chisquare에 관측과 기대를. 기대도수는 비율이 아니라 도수다.",
   "keyPoints": [
    "독립성 검정의 귀무가설은 '두 변수가 독립이다'이고, chi2_contingency에는 교차표를 넣는다.",
    "chi2_contingency는 통계량, p값, 자유도, 기대도수 순서로 돌려준다.",
    "기대도수는 행 합계 × 열 합계 / 전체이고, 자유도는 (행 수-1)×(열 수-1)이다.",
    "correction의 기본값은 True이며 자유도가 1일 때만 예이츠 연속성 수정을 한다.",
    "적합도 검정의 기대도수는 비율 × 전체 도수로 만들고, 관측도수와 합이 같아야 한다.",
    "2×2 표에서 기대도수가 5보다 작은 칸이 있으면 fisher_exact를 쓴다."
   ],
   "sources": [
    {
     "title": "SciPy 문서 - chi2_contingency",
     "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.chi2_contingency.html"
    },
    {
     "title": "SciPy 문서 - chisquare",
     "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.chisquare.html"
    }
   ]
  },
  {
   "id": "bp3-u01-c04",
   "summary": "세 집단 이상의 평균은 분산분석으로 비교한다. 빠르게 p값만 볼 때는 f_oneway, 제곱합까지 있는 분산분석표는 ols와 anova_lm으로 구한다. 어느 집단끼리 다른지는 pairwise_tukeyhsd의 reject 열로 확인한다.",
   "body": "## 일원분산분석\n귀무가설은 **'모든 집단의 평균이 같다'** 이고, 대립가설은 '적어도 한 집단의 평균이 다르다'이다. 기각했다고 해서 모든 집단이 서로 다르다는 뜻은 아니다.\n\n```\nimport pandas as pd\nfrom scipy import stats\nfrom statsmodels.formula.api import ols\nfrom statsmodels.stats.anova import anova_lm\ndf = pd.DataFrame({'method': ['A'] * 4 + ['B'] * 4 + ['C'] * 4,\n                   'score': [70, 72, 68, 74, 75, 79, 77, 81, 82, 80, 85, 81]})\ng = [df[df['method'] == m]['score'] for m in ['A', 'B', 'C']]\nres = stats.f_oneway(*g)\nprint(round(res.statistic, 3), round(res.pvalue, 4))\nmodel = ols('score ~ C(method)', data=df).fit()\nprint(anova_lm(model).round(4))\n```\n실행 결과:\n\n```\n20.667 0.0004\n            df  sum_sq  mean_sq        F  PR(>F)\nC(method)  2.0   248.0    124.0  20.6667  0.0004\nResidual   9.0    54.0      6.0      NaN     NaN\n```\n두 방법의 F와 p값은 같다. p = 0.0004 < 0.05 이므로 기각한다.\n\n## 분산분석표 읽기\n| 열 | 뜻 | 위 표의 값 |\n|---|---|---|\n| `df` | 자유도. 집단은 (집단 수-1), Residual(잔차)은 (전체 수-집단 수) | 2, 9 |\n| `sum_sq` | 제곱합 | 248, 54 |\n| `mean_sq` | 평균제곱 = `sum_sq` / `df` | 124, 6 |\n| `F` | 집단의 평균제곱 / 잔차의 평균제곱 | 124/6 ≈ 20.667 |\n| `PR(>F)` | p값 | 0.0004 |\n\n표에서 값을 꺼낼 때는 `anova_lm(model).loc['C(method)', 'F']` 처럼 쓴다.\n\n## C()를 붙이는 이유\n집단이 1, 2, 3처럼 **숫자로 적혀 있으면** `C(열이름)` 으로 범주라고 알려야 한다. 빠뜨리면 숫자의 크기를 가진 회귀 변수로 취급해 자유도가 1이 되고 F도 달라진다. 문자열이면 생략해도 범주로 처리한다.\n\n## 이원분산분석과 상호작용\n요인이 두 개일 때 쓴다. 한 요인의 효과가 다른 요인의 수준에 따라 달라지면 **상호작용(interaction)** 이 있다고 한다.\n\n| 기호 | 뜻 |\n|---|---|\n| `C(a) + C(b)` | 두 주효과만 |\n| `C(a):C(b)` | 상호작용만 |\n| `C(a) * C(b)` | `C(a) + C(b) + C(a):C(b)` 를 줄여 쓴 것 |\n\n```\nd2 = pd.DataFrame({'temp': ['low'] * 6 + ['high'] * 6,\n                   'line': (['x'] * 3 + ['y'] * 3) * 2,\n                   'out': [10, 11, 12, 20, 21, 22, 15, 16, 17, 17, 18, 19]})\nm2 = ols('out ~ C(temp) * C(line)', data=d2).fit()\nprint(anova_lm(m2, typ=2).round(4))\n```\n실행 결과:\n\n```\n                 sum_sq   df      F  PR(>F)\nC(temp)             3.0  1.0    3.0  0.1215\nC(line)           108.0  1.0  108.0  0.0000\nC(temp):C(line)    48.0  1.0   48.0  0.0001\nResidual            8.0  8.0    NaN     NaN\n```\ntemp의 주효과는 p = 0.1215로 유의하지 않지만, line의 주효과와 상호작용은 p가 0.05보다 작아 유의하다. 상호작용의 자유도는 두 요인 자유도의 곱이고, 잔차의 자유도는 전체 수 - (수준 수의 곱) = 12 - 4 = 8이다.\n\n`typ` 은 제곱합을 나누는 방식으로 기본값은 1이다. 1은 식에 적은 순서대로 계산하므로 집단 크기가 다르면 순서에 따라 값이 달라진다. 집단 크기가 모두 같으면 `typ=1` 과 `typ=2` 의 결과가 같다. `typ=2` 의 표에는 `mean_sq` 열이 없다.\n\n## 사후검정: 투키 HSD\n분산분석에서 기각했을 때 어느 짝이 다른지 찾는다.\n\n```\nfrom statsmodels.stats.multicomp import pairwise_tukeyhsd\nprint(pairwise_tukeyhsd(df['score'], df['method'], alpha=0.05))\n```\n실행 결과:\n\n```\nMultiple Comparison of Means - Tukey HSD, FWER=0.05 \n====================================================\ngroup1 group2 meandiff p-adj   lower   upper  reject\n----------------------------------------------------\n     A      B      7.0 0.0074  2.1641 11.8359   True\n     A      C     11.0 0.0003  6.1641 15.8359   True\n     B      C      4.0 0.1055 -0.8359  8.8359  False\n----------------------------------------------------\n```\n`meandiff` 는 group2 평균 - group1 평균, `p-adj` 는 여러 번 비교한 것을 보정한 p값이다. **`reject` 가 True인 짝이 유의하게 다르다.** 위에서는 A-B, A-C가 다르고 B-C는 다르다고 할 수 없다. 신뢰구간(`lower`~`upper`)에 0이 들어 있으면 `reject` 는 False이다.\n\n> 기억: 표의 순서는 제곱합 ÷ 자유도 = 평균제곱, 평균제곱끼리 나누면 F.",
   "keyPoints": [
    "분산분석의 귀무가설은 '모든 집단의 평균이 같다'이고, 기각하면 적어도 한 집단의 평균이 다르다는 뜻이다.",
    "평균제곱은 제곱합/자유도, F는 집단의 평균제곱/잔차의 평균제곱이다.",
    "숫자로 적힌 집단은 C()로 감싸야 범주로 처리된다.",
    "C(a) * C(b)는 C(a) + C(b) + C(a):C(b)와 같고, 콜론(:)이 상호작용을 뜻한다.",
    "pairwise_tukeyhsd에서 reject가 True인 짝이 유의하게 다르며, 이때 신뢰구간에 0이 들어 있지 않다.",
    "anova_lm의 PR(>F) 열이 p값이다."
   ],
   "sources": [
    {
     "title": "statsmodels 문서 - anova_lm",
     "url": "https://www.statsmodels.org/stable/generated/statsmodels.stats.anova.anova_lm.html"
    },
    {
     "title": "statsmodels 문서 - pairwise_tukeyhsd",
     "url": "https://www.statsmodels.org/stable/generated/statsmodels.stats.multicomp.pairwise_tukeyhsd.html"
    },
    {
     "title": "statsmodels 문서 - Fitting models using R-style formulas",
     "url": "https://www.statsmodels.org/stable/example_formulas.html"
    }
   ]
  },
  {
   "id": "bp3-u02-c01",
   "summary": "statsmodels의 ols로 회귀모형을 만들고 summary() 표에서 계수, p값, 결정계수를 찾아 답한다. 유의한 변수의 수, 새 값의 예측, 신뢰구간과 예측구간, 잔차 제곱합을 속성과 메서드로 꺼낼 수 있어야 한다.",
   "body": "## 상관계수와 검정\n`stats.pearsonr(x, y)` 는 피어슨 상관계수와 p값을 돌려준다. 귀무가설은 '모상관계수가 0이다'이다. 상관계수는 -1에서 1 사이이고, 부호는 방향, 절댓값은 직선 관계의 세기를 나타낸다. 상관이 크다고 원인과 결과라는 뜻은 아니다.\n\n## 다중 선형회귀 만들기\n```\nimport pandas as pd\nfrom scipy import stats\nimport statsmodels.formula.api as smf\ndf = pd.DataFrame({'ad':    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],\n                   'price': [9, 7, 8, 6, 7, 5, 6, 4, 5, 3],\n                   'rain':  [3, 1, 4, 1, 5, 9, 2, 6, 5, 3],\n                   'sales': [12, 17, 16, 22, 21, 28, 27, 33, 31, 37]})\nr = stats.pearsonr(df['ad'], df['sales'])\nprint(round(r.statistic, 3), r.pvalue < 0.05)\nmodel = smf.ols('sales ~ ad + price + rain', data=df).fit()\nprint(model.summary().tables[1])\n```\n실행 결과:\n\n```\n0.973 True\n==============================================================================\n                 coef    std err          t      P>|t|      [0.025      0.975]\n------------------------------------------------------------------------------\nIntercept     30.8907      2.267     13.627      0.000      25.344      36.438\nad             1.3063      0.151      8.638      0.000       0.936       1.676\nprice         -2.3378      0.247     -9.449      0.000      -2.943      -1.732\nrain           0.0903      0.083      1.091      0.317      -0.112       0.293\n==============================================================================\n```\n\n## 표에서 찾기\n| 표의 이름 | 뜻 | 꺼내는 코드 |\n|---|---|---|\n| `coef` | 회귀계수 | `model.params` |\n| `std err` | 계수의 표준오차 | `model.bse` |\n| `t` | 검정통계량 = coef / std err | `model.tvalues` |\n| `P>|t|` | 계수가 0이라는 귀무가설의 p값 | `model.pvalues` |\n| `[0.025  0.975]` | 계수의 95% 신뢰구간 | `model.conf_int()` |\n| `R-squared`, `Adj. R-squared` | 결정계수, 수정 결정계수 | `model.rsquared`, `model.rsquared_adj` |\n| `F-statistic`, `Prob (F-statistic)` | 모형 전체의 F와 p값 | `model.fvalue`, `model.f_pvalue` |\n\n- **계수 해석**: 다른 변수가 같을 때 ad가 1 늘면 sales가 평균 1.3063 늘어난다.\n- **유의한 변수**: p값이 0.05보다 작은 ad와 price의 2개이다. 변수의 수를 셀 때 `Intercept`(절편)는 뺀다. 코드로는 `(model.pvalues.drop('Intercept') < 0.05).sum()` 이다.\n- **신뢰구간과의 관계**: 계수의 95% 신뢰구간에 0이 들어 있으면 유의수준 0.05에서 유의하지 않다. rain의 구간 -0.112 ~ 0.293이 그렇다.\n- **모형 전체**: F 검정의 귀무가설은 '절편을 뺀 모든 회귀계수가 0이다'이다. Prob (F-statistic)이 0.05보다 작으면 적어도 한 변수는 쓸모가 있다고 본다.\n\n## 결정계수와 잔차 제곱합\n```\nprint(round(model.rsquared, 4), round(model.rsquared_adj, 4))\nprint(round(model.ssr, 3), round(model.ess, 3), round(model.centered_tss, 3))\nprint(round((model.resid ** 2).sum(), 3))\n```\n실행 결과:\n\n```\n0.9966 0.9949\n2.003 590.397 592.4\n2.003\n```\nstatsmodels의 이름은 헷갈리기 쉽다. **`ssr` 은 잔차 제곱합**(sum of squared residuals), `ess` 는 회귀로 설명된 제곱합, `centered_tss` 는 총제곱합이다.\n- R² = 1 - 잔차 제곱합/총제곱합 = ess/총제곱합\n- 수정 R² = 1 - (1-R²)×(n-1)/(n-k-1). n은 행 수, k는 설명변수의 수\n\n예: R² = 0.8, n = 21, k = 4이면 1 - 0.2×20/16 = 0.75이다.\n\n## 새 값의 예측\n```\nnew = pd.DataFrame({'ad': [6], 'price': [6], 'rain': [4]})\nprint(model.predict(new).round(3).tolist())\npr = model.get_prediction(new).summary_frame(alpha=0.05)\nprint(pr[['mean_ci_lower', 'mean_ci_upper']].round(3).values.tolist())\nprint(pr[['obs_ci_lower', 'obs_ci_upper']].round(3).values.tolist())\n```\n실행 결과:\n\n```\n[25.062]\n[[24.579, 25.545]]\n[[23.568, 26.556]]\n```\n| 구간 | 열 이름 | 대상 |\n|---|---|---|\n| 신뢰구간 | `mean_ci_lower`, `mean_ci_upper` | 그 조건에서의 **평균** |\n| 예측구간 | `obs_ci_lower`, `obs_ci_upper` | 새로 관측할 **값 하나** |\n\n값 하나에는 개별 오차가 더해지므로 예측구간이 항상 더 넓다. 예측값은 손으로도 구할 수 있다: 30.8907 + 1.3063×6 - 2.3378×6 + 0.0903×4 ≈ 25.06.\n\n## OLS를 쓸 때는 add_constant\n식을 쓰는 소문자 `ols` 는 절편을 자동으로 넣는다. 행렬을 넣는 대문자 `OLS(y, X)` 는 **절편을 넣지 않으므로** 직접 추가해야 한다.\n\n```\nimport statsmodels.api as sm\nX = sm.add_constant(df[['ad', 'price', 'rain']])\nm2 = sm.OLS(df['sales'], X).fit()\nprint(m2.params.round(4).to_dict())\n```\n실행 결과:\n\n```\n{'const': 30.8907, 'ad': 1.3063, 'price': -2.3378, 'rain': 0.0903}\n```\n인자 순서는 y가 먼저이고, 절편의 이름은 `const` 가 된다.\n\n> 기억: `ssr` 의 r은 residual(잔차). 평균은 mean_ci, 값 하나는 obs_ci.",
   "keyPoints": [
    "P>|t|가 0.05보다 작은 변수가 유의하며, 유의한 변수를 셀 때 Intercept는 뺀다.",
    "t = coef / std err이고, 예측값은 절편 + 계수 × 값의 합이다.",
    "statsmodels에서 ssr은 잔차 제곱합, ess는 설명된 제곱합, centered_tss는 총제곱합이다.",
    "R² = 1 - 잔차 제곱합/총제곱합, 수정 R² = 1 - (1-R²)(n-1)/(n-k-1)이다.",
    "get_prediction의 mean_ci는 평균에 대한 신뢰구간, obs_ci는 값 하나에 대한 예측구간이며 예측구간이 더 넓다.",
    "대문자 OLS(y, X)는 절편을 자동으로 넣지 않으므로 sm.add_constant(X)가 필요하다."
   ],
   "sources": [
    {
     "title": "statsmodels 문서 - OLSResults",
     "url": "https://www.statsmodels.org/stable/generated/statsmodels.regression.linear_model.OLSResults.html"
    },
    {
     "title": "statsmodels 문서 - Fitting models using R-style formulas",
     "url": "https://www.statsmodels.org/stable/example_formulas.html"
    }
   ]
  },
  {
   "id": "bp3-u02-c02",
   "summary": "statsmodels의 logit으로 이진 타깃의 회귀모형을 만들고, 계수에 지수함수를 씌워 오즈비로 해석한다. 로그우도(llf)에서 잔차이탈도와 가능도비 통계량을 구하고, 확률 0.5를 기준으로 분류해 오분류율을 계산하는 과정까지 다룬다.",
   "body": "## 모형과 오즈\n로지스틱 회귀는 1일 확률 p의 로그오즈를 직선으로 나타낸다.\n\nlog(p/(1-p)) = b0 + b1×x, 확률로 바꾸면 p = 1/(1+exp(-(b0+b1×x)))\n\n**오즈(odds)** 는 p/(1-p)로, 일어날 확률이 일어나지 않을 확률의 몇 배인지를 뜻한다.\n\n```\nimport numpy as np, pandas as pd\nimport statsmodels.formula.api as smf\ndf = pd.DataFrame({'hours':  [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10],\n                   'passed': [0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1]})\nmodel = smf.logit('passed ~ hours', data=df).fit(disp=0)\nprint(model.summary().tables[1])\nb = model.params['hours']\nprint(round(np.exp(b), 3), round(np.exp(2 * b), 3))\n```\n실행 결과:\n\n```\n==============================================================================\n                 coef    std err          z      P>|z|      [0.025      0.975]\n------------------------------------------------------------------------------\nIntercept     -3.7219      1.660     -2.242      0.025      -6.976      -0.468\nhours          0.6767      0.281      2.405      0.016       0.125       1.228\n==============================================================================\n1.967 3.871\n```\n타깃은 0과 1인 숫자여야 한다. 'Y', 'N' 같은 문자면 먼저 `(df['y'] == 'Y').astype(int)` 로 바꾼다. `fit(disp=0)` 은 진행 메시지를 감춘다.\n\n## 오즈비(Odds ratio)\n| 알고 싶은 것 | 계산 |\n|---|---|\n| x가 1 늘 때 오즈가 몇 배가 되나 | `np.exp(계수)` |\n| x가 n 늘 때 오즈가 몇 배가 되나 | `np.exp(n * 계수)` = (오즈비)의 n제곱 |\n\n위에서 공부 시간이 1 늘면 합격의 오즈가 약 2배가 된다. **확률이 2배가 된다는 뜻이 아니다.** 계수가 양수면 오즈비가 1보다 크고, 음수면 1보다 작으며, 0이면 1이다. 오즈비가 0.8이면 오즈가 20% 줄어든다.\n\n## 로그우도와 이탈도\n| 값 | 뜻 | 코드 |\n|---|---|---|\n| 로그우도 | 모형이 자료에 맞는 정도. 클수록 좋다 | `model.llf` |\n| 영모형의 로그우도 | 절편만 있는 모형 | `model.llnull` |\n| 잔차이탈도(residual deviance) | -2 × 로그우도. 작을수록 좋다 | `-2 * model.llf` |\n| 가능도비 통계량 | -2 × (영모형 로그우도 - 로그우도) | `model.llr` |\n| 가능도비 검정의 p값 | 모든 계수가 0이라는 귀무가설 | `model.llr_pvalue` |\n\n같은 모형을 `GLM` 으로 만들면 `deviance` 로 잔차이탈도를 바로 얻는다. 한 행이 0 또는 1인 자료에서는 -2×로그우도와 같다.\n\n```\nimport statsmodels.api as sm\nprint(round(model.llf, 3), round(model.llnull, 3))\nprint(round(-2 * model.llf, 3), round(model.llr, 3), round(model.llr_pvalue, 4))\nglm = smf.glm('passed ~ hours', data=df, family=sm.families.Binomial()).fit()\nprint(round(glm.deviance, 3), round(glm.params['hours'], 4))\n```\n실행 결과:\n\n```\n-8.67 -13.863\n17.34 10.385 0.0013\n17.34 0.6767\n```\n변수를 뺀 작은 모형과 큰 모형을 비교하는 가능도비 통계량도 -2×(작은 모형 로그우도 - 큰 모형 로그우도)이며, 자유도는 뺀 계수의 수이다.\n\n행렬을 넣는 대문자 `sm.Logit(y, X)` 는 절편을 넣지 않으므로 `sm.add_constant(X)` 가 필요하다.\n\n## 확률 예측과 오분류율\n`predict` 는 범주가 아니라 **1일 확률**을 돌려준다. 0.5를 기준으로 직접 나눈다.\n\n```\nprob = model.predict(df)\npred = (prob > 0.5).astype(int)\nprint((pred != df['passed']).sum(), round((pred != df['passed']).mean(), 3))\n```\n실행 결과:\n\n```\n4 0.2\n```\n20개 중 4개를 틀렸으므로 오분류율은 4/20 = 0.2, 정확도는 0.8이다.\n\n## scikit-learn과 값이 다른 이유\n`sklearn` 의 `LogisticRegression` 은 기본으로 **L2 규제**를 걸어 계수를 0 쪽으로 줄인다. 그래서 statsmodels와 계수가 다르고 오즈비도 달라진다.\n\n```\nfrom sklearn.linear_model import LogisticRegression\nsk = LogisticRegression(max_iter=1000).fit(df[['hours']], df['passed'])\nprint(round(sk.coef_[0][0], 3), round(b, 3))\n```\n실행 결과:\n\n```\n0.63 0.677\n```\n규제를 없애면 두 값이 같아진다. 끄는 방법은 버전에 따라 `penalty=None`, `C=np.inf`, `alpha=0` 등으로 다르므로 계수나 오즈비를 구하는 문제에는 statsmodels를 쓰는 편이 안전하다. sklearn의 `LogisticRegression` 은 p값도 알려 주지 않는다.\n\n> 기억: 오즈비는 exp(계수), n단위면 exp(n×계수). 이탈도는 -2×llf.",
   "keyPoints": [
    "오즈비는 np.exp(계수)이고, x가 n단위 늘 때의 오즈비는 np.exp(n × 계수)이다.",
    "오즈비는 확률이 아니라 오즈 p/(1-p)가 몇 배가 되는지를 나타낸다.",
    "잔차이탈도는 -2 × llf이며 GLM(Binomial)의 deviance와 같다.",
    "가능도비 통계량은 -2 × (llnull - llf)이고 model.llr로 얻는다.",
    "statsmodels logit의 predict는 1일 확률을 돌려주므로 0.5를 기준으로 직접 분류한다.",
    "sklearn의 LogisticRegression은 기본으로 L2 규제를 하므로 계수가 statsmodels와 다르다."
   ],
   "sources": [
    {
     "title": "statsmodels 문서 - LogitResults",
     "url": "https://www.statsmodels.org/stable/generated/statsmodels.discrete.discrete_model.LogitResults.html"
    },
    {
     "title": "scikit-learn 문서 - LogisticRegression",
     "url": "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html"
    }
   ]
  }
 ],
 "questions": [
  {
   "id": "bp2-u01-c01-q1",
   "conceptId": "bp2-u01-c01",
   "type": "short",
   "stem": "다음 코드의 출력값을 쓰시오.",
   "code": "import pandas as pd\nfrom sklearn.preprocessing import MinMaxScaler\ntrain = pd.DataFrame({'x': [20, 40, 60, 100]})\ntest = pd.DataFrame({'x': [120]})\nsc = MinMaxScaler()\nsc.fit(train)\nprint(sc.transform(test)[0][0])",
   "answers": [
    [
     "1.25"
    ]
   ],
   "explanation": "스케일러는 훈련 데이터에서 최솟값 20, 최댓값 100을 배운다. 시험 값 120은 (120-20)/(100-20) = 100/80 = 1.25가 된다. 시험 데이터로 다시 fit하지 않으므로 1보다 큰 값이 나올 수 있다.",
   "difficulty": 2
  },
  {
   "id": "bp2-u01-c01-q2",
   "conceptId": "bp2-u01-c01",
   "type": "mc",
   "stem": "훈련 데이터 X_tr과 검증 데이터 X_val을 표준화하려고 한다. 데이터 누수 없이 올바르게 처리한 코드는?",
   "code": "from sklearn.preprocessing import StandardScaler\nsc = StandardScaler()",
   "choices": [
    "X_tr = sc.fit_transform(X_tr); X_val = sc.fit_transform(X_val)",
    "X_tr = sc.transform(X_tr); X_val = sc.fit_transform(X_val)",
    "X_tr = sc.fit_transform(X_tr); X_val = sc.transform(X_val)",
    "sc.fit(pd.concat([X_tr, X_val])); X_tr = sc.transform(X_tr); X_val = sc.transform(X_val)"
   ],
   "answer": 2,
   "explanation": "평균과 표준편차는 훈련 데이터로만 배우고(fit_transform), 검증 데이터에는 그 기준을 적용만(transform) 해야 한다. 검증 데이터에 fit_transform을 쓰면 기준이 달라지고, 두 데이터를 합쳐 fit하면 검증 데이터의 정보가 학습에 섞인다.",
   "difficulty": 1
  },
  {
   "id": "bp2-u01-c01-q3",
   "conceptId": "bp2-u01-c01",
   "type": "short",
   "stem": "타깃 y의 범주 비율을 훈련·검증 데이터에서 같게 유지하고, 실행할 때마다 같은 분할이 나오게 하려고 한다. 빈칸 ①, ②에 들어갈 인자 이름을 쓰시오.",
   "code": "X_tr, X_val, y_tr, y_val = train_test_split(\n    X, y, test_size=0.2, ( ① )=y, ( ② )=42)",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "stratify"
    ],
    [
     "random_state"
    ]
   ],
   "explanation": "stratify에 타깃을 넘기면 범주 비율을 유지하는 층화 분할이 된다. random_state에 정수를 주면 섞는 순서가 고정되어 같은 결과가 반복된다.",
   "difficulty": 2
  },
  {
   "id": "bp2-u01-c01-q4",
   "conceptId": "bp2-u01-c01",
   "type": "short",
   "stem": "다음 코드의 출력값을 쓰시오.",
   "code": "import pandas as pd\ntrain = pd.DataFrame({'size': [1, 2, 3], 'color': ['red', 'blue', 'white']})\ntest = pd.DataFrame({'size': [4, 5], 'color': ['red', 'black']})\nA = pd.get_dummies(train)\nB = pd.get_dummies(test)\nB = B.reindex(columns=A.columns, fill_value=0)\nprint(B.shape[1])",
   "answers": [
    [
     "4",
     "4개"
    ]
   ],
   "explanation": "train을 바꾸면 size, color_blue, color_red, color_white의 4개 열이 생긴다. test에는 color_black, color_red만 생기지만 reindex가 train의 열에 맞추므로 결과는 4개 열이다. train에 없는 color_black은 버려지고 없는 열은 0으로 채워진다.",
   "difficulty": 2
  },
  {
   "id": "bp2-u01-c01-q5",
   "conceptId": "bp2-u01-c01",
   "type": "mc",
   "stem": "예측 모델링에서 다음 작업을 올바른 순서로 늘어놓은 것은?",
   "code": "(가) model.fit(X_tr, y_tr)\n(나) pred = model.predict(X_test) 후 to_csv로 저장\n(다) X = train.drop(columns=['id', 'y']); y = train['y']\n(라) model.predict(X_val)로 검증 점수 계산\n(마) train_test_split(X, y, test_size=0.2)",
   "choices": [
    "(다) → (마) → (가) → (라) → (나)",
    "(다) → (가) → (마) → (나) → (라)",
    "(마) → (다) → (라) → (가) → (나)",
    "(다) → (마) → (라) → (가) → (나)"
   ],
   "answer": 0,
   "explanation": "먼저 타깃과 ID를 떼어 특성을 만들고, 훈련용과 검증용으로 나눈 뒤 훈련용으로 학습한다. 검증 데이터로 성능을 확인한 다음에야 test를 예측해 저장한다. 평가는 학습한 모형이 있어야 할 수 있으므로 학습보다 앞에 올 수 없다.",
   "difficulty": 1
  },
  {
   "id": "bp2-u01-c01-q6",
   "conceptId": "bp2-u01-c01",
   "type": "short",
   "stem": "타깃 y는 0이 150개, 1이 50개인 200행 데이터이다. 다음과 같이 나누었을 때 ① 검증 데이터의 행 수와 ② 검증 데이터에 들어 있는 1의 개수를 쓰시오.",
   "code": "X_tr, X_val, y_tr, y_val = train_test_split(\n    X, y, test_size=0.2, stratify=y, random_state=0)",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "40",
     "40행",
     "40개"
    ],
    [
     "10",
     "10개"
    ]
   ],
   "explanation": "test_size=0.2이므로 검증 데이터는 200 × 0.2 = 40행이다. stratify=y가 1의 비율 25%를 유지하므로 1은 40 × 0.25 = 10개이다.",
   "difficulty": 2
  },
  {
   "id": "bp2-u01-c02-q1",
   "conceptId": "bp2-u01-c02",
   "type": "short",
   "stem": "타깃이 0과 1인 분류 모형의 predict_proba 결과가 다음과 같다. 1일 확률이 0.5보다 크면 1로 예측할 때, 1로 예측되는 행은 몇 개인지 쓰시오.",
   "code": "print(model.classes_)\n[0 1]\n\nprint(model.predict_proba(X_test))\n[[0.70 0.30]\n [0.15 0.85]\n [0.55 0.45]\n [0.38 0.62]\n [0.09 0.91]]",
   "answers": [
    [
     "3",
     "3개"
    ]
   ],
   "explanation": "classes_가 [0 1]이므로 둘째 열이 1일 확률이다. 둘째 열은 0.30, 0.85, 0.45, 0.62, 0.91이고 0.5보다 큰 것은 0.85, 0.62, 0.91의 3개이다.",
   "difficulty": 1
  },
  {
   "id": "bp2-u01-c02-q2",
   "conceptId": "bp2-u01-c02",
   "type": "mc",
   "stem": "타깃이 0(유지)과 1(이탈)인 문제에서 평가 지표가 ROC-AUC이다. 제출할 예측값을 만드는 코드로 가장 알맞은 것은?",
   "choices": [
    "model.predict(X_test)",
    "model.predict_proba(X_test)[:, 0]",
    "model.fit_predict(X_test)",
    "model.predict_proba(X_test)[:, 1]"
   ],
   "answer": 3,
   "explanation": "ROC-AUC는 1일 확률의 순위로 계산하므로 predict_proba의 둘째 열, 즉 [:, 1]을 낸다. predict는 0과 1만 돌려주어 순위 정보가 사라지고, [:, 0]은 0일 확률이라 순위가 거꾸로 된다. fit_predict는 분류 모형의 예측 메서드가 아니다.",
   "difficulty": 1
  },
  {
   "id": "bp2-u01-c02-q3",
   "conceptId": "bp2-u01-c02",
   "type": "mc",
   "stem": "RandomForestClassifier를 학습하다가 다음 오류가 났다. 원인과 해결 방법으로 가장 알맞은 것은?",
   "code": "ValueError: could not convert string to float: '서울'",
   "choices": [
    "결측값이 있으므로 fillna로 채운다",
    "문자열로 된 범주형 열이 있으므로 pd.get_dummies 등으로 숫자로 바꾼다",
    "train과 test의 열이 다르므로 reindex로 맞춘다",
    "타깃이 연속형이므로 회귀 모형으로 바꾼다"
   ],
   "answer": 1,
   "explanation": "문자열 '서울'을 숫자로 바꿀 수 없다는 뜻이므로 범주형 열이 그대로 남아 있는 것이다. get_dummies 등으로 숫자로 바꾸면 해결된다. 결측값이 원인이면 메시지에 NaN이 나오고, 열 이름이 다르면 feature names should match라는 메시지가 나온다.",
   "difficulty": 1
  },
  {
   "id": "bp2-u01-c02-q4",
   "conceptId": "bp2-u01-c02",
   "type": "short",
   "stem": "전체 200행 가운데 타깃이 1인 행이 40개, 0인 행이 160개이다. class_weight='balanced'로 학습할 때 ① 범주 1의 가중치와 ② 범주 0의 가중치를 쓰시오. (소수로 정확히)",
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
     "0.625",
     ".625"
    ]
   ],
   "explanation": "가중치는 전체 행 수 / (범주 수 × 그 범주의 행 수)이다. 범주 1은 200/(2×40) = 2.5, 범주 0은 200/(2×160) = 0.625이다. 적은 범주일수록 가중치가 크다.",
   "difficulty": 3
  },
  {
   "id": "bp2-u01-c02-q5",
   "conceptId": "bp2-u01-c02",
   "type": "short",
   "stem": "다음은 랜덤 포레스트로 1일 확률을 구하는 코드이다. 빈칸 ①, ②, ③에 들어갈 말을 쓰시오.",
   "code": "from sklearn.ensemble import ( ① )\nmodel = ( ① )(random_state=42)\nmodel.( ② )(X_tr, y_tr)\nprob = model.( ③ )(X_val)[:, 1]",
   "labels": [
    "①",
    "②",
    "③"
   ],
   "answers": [
    [
     "RandomForestClassifier"
    ],
    [
     "fit",
     "fit()"
    ],
    [
     "predict_proba",
     "predict_proba()"
    ]
   ],
   "explanation": "분류용 랜덤 포레스트는 RandomForestClassifier이고, 학습 메서드는 fit이다. 범주별 확률을 구하는 메서드는 predict_proba이며 둘째 열이 1일 확률이다.",
   "difficulty": 2
  },
  {
   "id": "bp2-u01-c02-q6",
   "conceptId": "bp2-u01-c02",
   "type": "short",
   "stem": "다중 분류 모형의 결과가 다음과 같다. model.predict(X_test)가 돌려주는 ① 첫째 행과 ② 둘째 행의 예측 범주를 쓰시오.",
   "code": "print(model.classes_)\n['basic' 'high' 'low']\n\nprint(model.predict_proba(X_test))\n[[0.20 0.30 0.50]\n [0.35 0.45 0.20]]",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "low",
     "'low'",
     "\"low\""
    ],
    [
     "high",
     "'high'",
     "\"high\""
    ]
   ],
   "explanation": "다중 분류의 predict는 확률이 가장 큰 범주를 고르고, 열의 순서는 classes_와 같다. 첫째 행은 셋째 열 0.5가 가장 크므로 low, 둘째 행은 둘째 열 0.45가 가장 크므로 high이다. 0.5를 넘지 않아도 가장 크면 선택된다.",
   "difficulty": 2
  },
  {
   "id": "bp2-u01-c03-q1",
   "conceptId": "bp2-u01-c03",
   "type": "short",
   "stem": "치우친 타깃에 log(1+y) 변환을 적용해 학습하고, 예측값을 원래 단위로 되돌리려고 한다. 빈칸 ①, ②에 들어갈 NumPy 함수 이름을 쓰시오.",
   "code": "model.fit(X_tr, np.( ① )(y_tr))\npred = np.( ② )(model.predict(X_val))",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "log1p",
     "np.log1p",
     "log1p()",
     "np.log1p()",
     "numpy.log1p"
    ],
    [
     "expm1",
     "np.expm1",
     "expm1()",
     "np.expm1()",
     "numpy.expm1"
    ]
   ],
   "explanation": "np.log1p(y)는 log(1+y)를 계산하고, 그 역변환은 exp(z)-1을 계산하는 np.expm1이다. 되돌리지 않으면 로그 단위의 예측값을 그대로 평가하게 된다. np.exp로 되돌리면 1만큼 크게 나온다.",
   "difficulty": 1
  },
  {
   "id": "bp2-u01-c03-q2",
   "conceptId": "bp2-u01-c03",
   "type": "short",
   "stem": "학습한 선형회귀 모형의 값이 다음과 같다. x1=4, x2=1인 새 자료의 예측값을 쓰시오.",
   "code": "print(lr.coef_)\n[ 2. -3.]        # x1, x2 순서\n\nprint(lr.intercept_)\n10.0",
   "answers": [
    [
     "15",
     "15.0"
    ]
   ],
   "explanation": "예측값은 절편 + 계수 × 값의 합이다. 10 + 2×4 + (-3)×1 = 15이다.",
   "difficulty": 1
  },
  {
   "id": "bp2-u01-c03-q3",
   "conceptId": "bp2-u01-c03",
   "type": "mc",
   "stem": "RandomForestRegressor의 feature_importances_에 대한 설명으로 옳은 것은?",
   "choices": [
    "값이 음수이면 그 특성이 커질수록 타깃이 작아진다는 뜻이다",
    "값이 0.05보다 작은 특성은 통계적으로 유의하다",
    "값의 크기는 기여 정도를 나타내지만 영향의 방향은 알려 주지 않는다",
    "언제나 중요도가 큰 특성부터 차례로 들어 있다"
   ],
   "answer": 2,
   "explanation": "나무 기반 중요도는 각 특성이 예측에 얼마나 기여했는지의 크기만 나타내며, 타깃을 늘리는지 줄이는지는 알 수 없다. 값은 0 이상이고 모두 더하면 1이므로 음수가 나오지 않는다. 유의확률도 아니고, 순서는 중요도순이 아니라 학습에 쓴 열의 순서이다.",
   "difficulty": 2
  },
  {
   "id": "bp2-u01-c03-q4",
   "conceptId": "bp2-u01-c03",
   "type": "short",
   "stem": "다음 코드의 출력값을 쓰시오.",
   "code": "import numpy as np\npred = np.array([-3.5, 5.0, 12.5, -1.0])\npred = np.clip(pred, 0, None)\nprint(pred.sum())",
   "answers": [
    [
     "17.5",
     "17.50"
    ]
   ],
   "explanation": "np.clip(pred, 0, None)은 0보다 작은 값만 0으로 바꾸고 위쪽은 제한하지 않는다. 결과는 0, 5, 12.5, 0이므로 합은 17.5이다.",
   "difficulty": 1
  },
  {
   "id": "bp2-u01-c03-q5",
   "conceptId": "bp2-u01-c03",
   "type": "mc",
   "stem": "다음 중 회귀 모형(Regressor)을 쓰는 것이 알맞은 문제는?",
   "choices": [
    "고객 등급(1, 2, 3)을 예측하고 macro F1으로 평가한다",
    "기온과 습도로 다음 날 자전거 대여량을 예측하고 RMSE로 평가한다",
    "이탈 여부(0, 1)를 예측하고 정확도로 평가한다",
    "제품의 불량 여부로 학습해 불량일 확률을 구하고 ROC-AUC로 평가한다"
   ],
   "answer": 1,
   "explanation": "다음 날 대여량은 연속된 수량이므로 회귀로 푼다. 고객 등급 1·2·3과 이탈 여부 0·1은 숫자로 적혀 있어도 범주의 이름표이므로 분류이다. 불량 확률을 구하는 문제도 타깃이 불량 여부이므로 분류 모형의 predict_proba를 쓴다.",
   "difficulty": 1
  },
  {
   "id": "bp2-u01-c03-q6",
   "conceptId": "bp2-u01-c03",
   "type": "short",
   "stem": "나무 4개로 이루어진 랜덤 포레스트 회귀 모형이 있다. 새 자료 하나에 대한 각 나무의 예측값이 다음과 같을 때, 모형의 최종 예측값을 쓰시오.",
   "code": "나무 1 : 12\n나무 2 : 15\n나무 3 : 18\n나무 4 : 11",
   "answers": [
    [
     "14",
     "14.0"
    ]
   ],
   "explanation": "랜덤 포레스트 회귀는 나무들의 예측값을 평균한다. (12 + 15 + 18 + 11) / 4 = 56 / 4 = 14이다.",
   "difficulty": 1
  },
  {
   "id": "bp2-u01-c04-q1",
   "conceptId": "bp2-u01-c04",
   "type": "short",
   "stem": "confusion_matrix(y_true, y_pred)의 출력이 다음과 같다. 범주 1을 양성으로 볼 때 ① 재현율과 ② 정밀도를 구하시오. (소수 셋째 자리까지 반올림)",
   "code": "[[50 10]\n [ 5 35]]",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "0.875",
     ".875"
    ],
    [
     "0.778",
     ".778"
    ]
   ],
   "explanation": "행이 정답, 열이 예측이므로 TN=50, FP=10, FN=5, TP=35이다. 재현율은 35/(35+5) = 0.875, 정밀도는 35/(35+10) = 0.7777… → 0.778이다.",
   "difficulty": 2
  },
  {
   "id": "bp2-u01-c04-q2",
   "conceptId": "bp2-u01-c04",
   "type": "short",
   "stem": "다음 예측의 RMSE를 구하시오. (소수 셋째 자리까지 반올림)",
   "code": "import numpy as np\nfrom sklearn.metrics import mean_squared_error\ny_true = [10, 20, 30, 40]\ny_pred = [12, 18, 33, 37]\nrmse = np.sqrt(mean_squared_error(y_true, y_pred))",
   "answers": [
    [
     "2.550",
     "2.55"
    ]
   ],
   "explanation": "오차는 2, 2, 3, 3이고 제곱의 합은 4+4+9+9 = 26이다. MSE는 26/4 = 6.5, RMSE는 √6.5 = 2.5495… → 2.550이다.",
   "difficulty": 2
  },
  {
   "id": "bp2-u01-c04-q3",
   "conceptId": "bp2-u01-c04",
   "type": "mc",
   "stem": "타깃이 0과 1인 이진 분류에서 지표를 구하는 코드로 옳은 것은? (pred는 0/1 예측, prob는 1일 확률)",
   "choices": [
    "f1_score(y_val, prob)",
    "roc_auc_score(y_val, prob)",
    "precision_score(pred, y_val)",
    "accuracy_score(y_val, prob)"
   ],
   "answer": 1,
   "explanation": "roc_auc_score는 정답을 먼저, 1일 확률을 나중에 받는다. F1과 정확도는 확률이 아니라 범주로 바꾼 예측을 넣어야 한다. precision_score에서 정답과 예측의 순서를 바꾸면 오류 없이 재현율 값이 나와 버린다.",
   "difficulty": 2
  },
  {
   "id": "bp2-u01-c04-q4",
   "conceptId": "bp2-u01-c04",
   "type": "short",
   "stem": "다중 분류의 범주별 F1과 정답 개수가 다음과 같다. ① average='macro'와 ② average='weighted'로 구한 F1을 쓰시오. (소수 둘째 자리까지)",
   "code": "범주   F1    정답 개수\nA     0.9      70\nB     0.6      20\nC     0.3      10",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "0.60",
     "0.6",
     ".6",
     ".60"
    ],
    [
     "0.78",
     ".78"
    ]
   ],
   "explanation": "macro는 단순 평균이므로 (0.9+0.6+0.3)/3 = 0.60이다. weighted는 정답 개수로 가중하므로 (0.9×70+0.6×20+0.3×10)/100 = 0.78이다. 많은 범주의 점수가 높아서 weighted가 더 크다.",
   "difficulty": 2
  },
  {
   "id": "bp2-u01-c04-q5",
   "conceptId": "bp2-u01-c04",
   "type": "mc",
   "stem": "다음은 세 모형을 같은 검증 데이터로 평가한 결과이다. 각 지표에서 가장 좋은 모형을 옳게 짝지은 것은?",
   "code": "모형   MAE   R2\nA      4.5   0.81\nB      3.8   0.86\nC      4.1   0.88",
   "choices": [
    "MAE는 A, R²는 C",
    "MAE는 A, R²는 A",
    "MAE는 B, R²는 A",
    "MAE는 B, R²는 C"
   ],
   "answer": 3,
   "explanation": "MAE는 오차이므로 가장 작은 B(3.8)가 가장 좋고, R²는 클수록 좋으므로 가장 큰 C(0.88)가 가장 좋다. 오차 지표를 클수록 좋다고 읽거나 R²를 작을수록 좋다고 읽으면 틀린 짝이 된다.",
   "difficulty": 1
  },
  {
   "id": "bp2-u01-c04-q6",
   "conceptId": "bp2-u01-c04",
   "type": "short",
   "stem": "정답이 [2, 4, 6, 8], 예측이 [3, 4, 6, 7]일 때 ① MAE와 ② R²를 구하시오. (소수로 정확히)",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "0.5",
     ".5",
     "0.50"
    ],
    [
     "0.9",
     ".9",
     "0.90"
    ]
   ],
   "explanation": "오차의 절댓값은 1, 0, 0, 1이므로 MAE는 2/4 = 0.5이다. 오차제곱합은 2이고, 정답 평균이 5이므로 총제곱합은 9+1+1+9 = 20이다. R²는 1 - 2/20 = 0.9이다.",
   "difficulty": 2
  },
  {
   "id": "bp2-u01-c05-q1",
   "conceptId": "bp2-u01-c05",
   "type": "short",
   "stem": "다음 격자 탐색에서 교차검증을 위해 모형을 학습하는 횟수를 쓰시오. (가장 좋은 조합으로 전체 데이터를 다시 학습하는 1회는 빼고 센다)",
   "code": "grid = {'n_estimators': [100, 200],\n        'max_depth': [2, 3, 4],\n        'learning_rate': [0.05, 0.1]}\ngs = GridSearchCV(GradientBoostingClassifier(), grid, cv=5)\ngs.fit(X, y)",
   "answers": [
    [
     "60",
     "60번",
     "60회"
    ]
   ],
   "explanation": "조합은 n_estimators 2개 × max_depth 3개 × learning_rate 2개 = 12개이다. 조합마다 cv=5번 학습하므로 12 × 5 = 60번이다.",
   "difficulty": 2
  },
  {
   "id": "bp2-u01-c05-q2",
   "conceptId": "bp2-u01-c05",
   "type": "mc",
   "stem": "max_depth를 바꾸어 가며 얻은 정확도가 다음과 같다. 해석으로 가장 알맞은 것은?",
   "code": "max_depth   훈련 정확도   검증 정확도\n    2          0.74          0.73\n    5          0.89          0.86\n   20          1.00          0.79",
   "choices": [
    "검증 정확도가 가장 높은 max_depth=5를 고른다",
    "훈련 정확도가 가장 높은 max_depth=20을 고른다",
    "훈련과 검증의 차이가 가장 작은 max_depth=2를 고른다",
    "max_depth=20은 과소적합이므로 더 깊게 만든다"
   ],
   "answer": 0,
   "explanation": "모형은 검증 점수로 고르므로 0.86으로 가장 높은 max_depth=5를 고른다. max_depth=20은 훈련 점수가 1.00이지만 검증 점수가 0.79로 떨어져 과대적합이다. max_depth=2는 두 점수가 모두 낮아 과소적합에 가깝다.",
   "difficulty": 1
  },
  {
   "id": "bp2-u01-c05-q3",
   "conceptId": "bp2-u01-c05",
   "type": "short",
   "stem": "예측값을 행 번호 없이 result.csv로 저장하려고 한다. 빈칸 ①, ②에 들어갈 말을 쓰시오.",
   "code": "out = pd.DataFrame({'pred': pred})\nout.( ① )('result.csv', index=( ② ))",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "to_csv",
     "to_csv()"
    ],
    [
     "False",
     "0"
    ]
   ],
   "explanation": "데이터프레임을 CSV로 저장하는 메서드는 to_csv이고, index=False를 주어야 행 번호가 저장되지 않는다. 기본값은 True라서 생략하면 행 번호가 첫 열로 들어간다.",
   "difficulty": 1
  },
  {
   "id": "bp2-u01-c05-q4",
   "conceptId": "bp2-u01-c05",
   "type": "mc",
   "stem": "cross_val_score에 scoring='neg_root_mean_squared_error'를 주어 얻은 평균이 다음과 같다. 성능이 가장 좋은 모형과 그 모형의 평균 RMSE로 옳은 것은?",
   "code": "모형 가 : -3.2\n모형 나 : -2.8\n모형 다 : -4.1",
   "choices": [
    "모형 다, 4.1",
    "모형 가, 3.2",
    "모형 나, 2.8",
    "모형 나, -2.8"
   ],
   "answer": 2,
   "explanation": "neg_가 붙은 점수는 오차에 음의 부호를 붙인 것이라 클수록, 즉 0에 가까울수록 좋다. 가장 큰 값은 모형 나의 -2.8이고 부호를 떼면 RMSE 2.8이다. 절댓값이 큰 것을 고르면 오차가 가장 큰 모형을 고르게 된다.",
   "difficulty": 2
  },
  {
   "id": "bp2-u01-c05-q5",
   "conceptId": "bp2-u01-c05",
   "type": "short",
   "stem": "cross_val_score(model, X, y, cv=5, scoring='accuracy')의 결과가 다음과 같다. 평균 교차검증 정확도를 쓰시오. (소수 둘째 자리까지)",
   "code": "[0.80 0.84 0.78 0.82 0.86]",
   "answers": [
    [
     "0.82",
     ".82"
    ]
   ],
   "explanation": "다섯 점수의 합은 0.80+0.84+0.78+0.82+0.86 = 4.10이고, 5로 나누면 0.82이다. cv=5이므로 점수가 5개 나온다.",
   "difficulty": 1
  },
  {
   "id": "bp2-u01-c05-q6",
   "conceptId": "bp2-u01-c05",
   "type": "short",
   "stem": "다음 코드에서 빠뜨린 인자 때문에 다시 읽은 파일의 열 수가 늘어났다. 출력되는 열의 개수를 쓰시오.",
   "code": "import pandas as pd\nout = pd.DataFrame({'pred': [1, 0, 1, 1, 0]})\nout.to_csv('r.csv')\ncheck = pd.read_csv('r.csv')\nprint(check.shape[1])",
   "answers": [
    [
     "2",
     "2개"
    ]
   ],
   "explanation": "index=False를 주지 않아 행 번호가 첫 열로 저장된다. 다시 읽으면 Unnamed: 0과 pred의 2개 열이 된다. to_csv('r.csv', index=False)로 저장하면 1개가 된다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u01-c01-q1",
   "conceptId": "bp3-u01-c01",
   "type": "mc",
   "stem": "새 공법(new)으로 만든 부품의 평균 강도가 기존 공법(old)보다 크다는 것을 보이려고 한다. 두 집단은 서로 독립이고 분산은 같다고 본다. 알맞은 코드는?",
   "choices": [
    "stats.ttest_ind(new, old, alternative='less')",
    "stats.ttest_ind(old, new, alternative='greater')",
    "stats.ttest_ind(new, old, alternative='greater')",
    "stats.ttest_rel(new, old, alternative='greater')"
   ],
   "answer": 2,
   "explanation": "대립가설은 'new의 평균 > old의 평균'이고, alternative는 첫째 인자를 기준으로 하므로 new를 먼저 쓰고 'greater'를 준다. new를 먼저 쓰고 'less'를 주거나, old를 먼저 쓰고 'greater'를 주면 반대 방향의 검정이 된다. ttest_rel은 같은 대상을 두 번 잰 자료에 쓴다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u01-c01-q2",
   "conceptId": "bp3-u01-c01",
   "type": "short",
   "stem": "stats.ttest_1samp(x, 100)의 결과가 다음과 같다. ① 대립가설이 '평균이 100보다 크다'일 때의 단측 p값을 쓰고, ② 이때 유의수준 0.05에서 귀무가설을 기각하는지 채택하는지 '기각' 또는 '채택'으로 쓰시오.",
   "code": "statistic = 1.89\npvalue    = 0.08",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "0.04",
     ".04",
     "0.040"
    ],
    [
     "기각",
     "기각한다",
     "기각함",
     "귀무가설 기각",
     "귀무가설을 기각한다"
    ]
   ],
   "explanation": "통계량이 양수라서 대립가설의 방향(크다)과 맞으므로 단측 p값은 양측 p값의 절반인 0.04이다. 0.04 < 0.05이므로 귀무가설을 기각한다. 양측검정이라면 0.08이어서 기각하지 못한다.",
   "difficulty": 3
  },
  {
   "id": "bp3-u01-c01-q3",
   "conceptId": "bp3-u01-c01",
   "type": "short",
   "stem": "두 집단의 표본 크기와 표본분산이 다음과 같다. 합동분산을 구하시오. (소수 첫째 자리까지)",
   "code": "집단 1 : n1 = 10, 표본분산 4\n집단 2 : n2 = 12, 표본분산 6",
   "answers": [
    [
     "5.1",
     "5.10"
    ]
   ],
   "explanation": "합동분산은 {(10-1)×4 + (12-1)×6}/(10+12-2) = (36+66)/20 = 5.1이다. 두 분산을 단순히 평균한 5가 아니라 자유도로 가중한 평균이다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u01-c01-q4",
   "conceptId": "bp3-u01-c01",
   "type": "short",
   "stem": "같은 사람 16명의 교육 전후 점수 차이(후 - 전)를 구했더니 평균이 3, 표본표준편차가 4였다. 대응표본 t 검정의 검정통계량을 구하시오.",
   "answers": [
    [
     "3",
     "3.0",
     "3.00"
    ]
   ],
   "explanation": "대응표본은 차이값의 평균이 0인지 검정한다. t = 3 / (4/√16) = 3 / 1 = 3이다. 표준편차를 √n으로 나누지 않으면 0.75라는 틀린 값이 나온다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u01-c01-q5",
   "conceptId": "bp3-u01-c01",
   "type": "mc",
   "stem": "다음 상황에 알맞은 검정 함수는?",
   "code": "환자 30명의 체중을 식이요법 시작 전과 8주 뒤에 각각 재어,\n평균 체중이 달라졌는지 검정한다. (차이값은 정규분포를 따른다고 본다)",
   "choices": [
    "stats.ttest_rel",
    "stats.ttest_ind",
    "stats.ttest_1samp",
    "stats.f_oneway"
   ],
   "answer": 0,
   "explanation": "같은 환자에게서 두 번 잰 값이므로 짝을 이룬 자료이고, 대응표본 t 검정인 ttest_rel을 쓴다. ttest_ind는 서로 다른 두 집단을 비교할 때, ttest_1samp는 한 집단을 정해진 값과 비교할 때 쓴다. f_oneway는 여러 독립 집단의 평균을 비교하는 분산분석이다.",
   "difficulty": 1
  },
  {
   "id": "bp3-u01-c01-q6",
   "conceptId": "bp3-u01-c01",
   "type": "short",
   "stem": "등분산 검정 결과 두 집단의 분산이 다르다고 판단했다. 분산이 같다는 가정을 하지 않는 독립표본 t 검정이 되도록 빈칸 ①, ②를 채우시오.",
   "code": "res = stats.ttest_ind(a, b, ( ① )=( ② ))\nprint(res.pvalue)",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "equal_var"
    ],
    [
     "False",
     "0"
    ]
   ],
   "explanation": "ttest_ind의 equal_var 기본값은 True로 등분산을 가정한다. False로 바꾸면 분산이 달라도 쓸 수 있는 웰치의 t 검정이 된다.",
   "difficulty": 1
  },
  {
   "id": "bp3-u01-c02-q1",
   "conceptId": "bp3-u01-c02",
   "type": "short",
   "stem": "stats.shapiro(x)의 p값이 0.21이었다. 유의수준 0.05에서 ① 귀무가설을 '기각'하는지 '채택'하는지 쓰고, ② 이 자료가 정규분포를 따른다고 볼 수 있으면 O, 없으면 X를 쓰시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "채택",
     "채택한다",
     "기각하지 못한다",
     "기각하지 않는다",
     "채택함",
     "귀무가설 채택",
     "귀무가설을 채택한다",
     "기각하지 못함",
     "기각하지 않음",
     "기각 못함",
     "기각할 수 없다",
     "귀무가설을 기각하지 못한다",
     "귀무가설을 기각하지 않는다"
    ],
    [
     "O",
     "ㅇ",
     "○",
     "◯",
     "〇",
     "0"
    ]
   ],
   "explanation": "샤피로-윌크 검정의 귀무가설은 '정규분포를 따른다'이다. 0.21은 0.05보다 크므로 기각하지 못하고(채택), 정규성 가정을 유지한다. p값이 크다고 가정이 깨졌다고 읽으면 반대로 해석한 것이다.",
   "difficulty": 1
  },
  {
   "id": "bp3-u01-c02-q2",
   "conceptId": "bp3-u01-c02",
   "type": "short",
   "stem": "두 표본의 표본분산이 다음과 같다. 큰 분산을 분자로 하여 ① F 값(소수 첫째 자리까지)과 ② 분자의 자유도를 구하시오.",
   "code": "집단 1 : n = 11, 표본분산 24.5\n집단 2 : n = 9,  표본분산 9.8",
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
     "10"
    ]
   ],
   "explanation": "F는 표본분산의 비이므로 24.5/9.8 = 2.5이다. 분자에 놓인 집단 1의 표본 수가 11이므로 분자의 자유도는 11-1 = 10이다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u01-c02-q3",
   "conceptId": "bp3-u01-c02",
   "type": "mc",
   "stem": "서로 독립인 두 집단의 대기 시간을 비교하려고 한다. 정규성 검정의 결과가 다음과 같을 때 가장 알맞은 검정은? (유의수준 0.05)",
   "code": "집단 A : shapiro p값 = 0.003\n집단 B : shapiro p값 = 0.120",
   "choices": [
    "stats.ttest_ind",
    "stats.wilcoxon",
    "stats.f_oneway",
    "stats.mannwhitneyu"
   ],
   "answer": 3,
   "explanation": "집단 A의 정규성 p값이 0.05보다 작아 정규성을 만족하지 않으므로, 독립된 두 집단의 비모수 검정인 mannwhitneyu를 쓴다. wilcoxon은 짝을 이룬 자료에 쓰고, ttest_ind와 f_oneway는 정규성을 가정한다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u01-c02-q4",
   "conceptId": "bp3-u01-c02",
   "type": "short",
   "stem": "정규분포를 따르지 않는 서로 독립인 세 지점의 매출을 비교하려고 한다. 빈칸에 들어갈 scipy.stats 함수 이름을 쓰시오.",
   "code": "res = stats.(      )(s1, s2, s3)\nprint(res.statistic, res.pvalue)",
   "answers": [
    [
     "kruskal",
     "stats.kruskal",
     "kruskal()"
    ]
   ],
   "explanation": "독립된 세 집단 이상을 비교하는 비모수 검정은 크루스칼-왈리스 검정이고 함수는 kruskal이다. 정규성을 만족하면 f_oneway로 일원분산분석을 한다.",
   "difficulty": 1
  },
  {
   "id": "bp3-u01-c02-q5",
   "conceptId": "bp3-u01-c02",
   "type": "mc",
   "stem": "다음은 세 집단의 등분산 검정 결과이다. 해석으로 옳은 것은? (유의수준 0.05)",
   "code": "res = stats.levene(g1, g2, g3)\nprint(round(res.pvalue, 3))\n0.018",
   "choices": [
    "귀무가설을 기각하므로 세 집단의 평균이 모두 다르다",
    "귀무가설을 기각하므로 분산이 같지 않은 집단이 있다",
    "귀무가설을 기각하지 못하므로 세 집단의 분산이 같다",
    "귀무가설을 기각하므로 자료가 정규분포를 따르지 않는다"
   ],
   "answer": 1,
   "explanation": "레빈 검정의 귀무가설은 '모든 집단의 분산이 같다'이다. p값 0.018이 0.05보다 작으므로 기각하고, 분산이 같지 않은 집단이 있다고 본다. 레빈 검정은 평균의 차이나 정규성을 알려 주지 않는다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u01-c02-q6",
   "conceptId": "bp3-u01-c02",
   "type": "short",
   "stem": "같은 대상의 전후 차이값이 다음과 같다. 양측 윌콕슨 부호순위 검정의 검정통계량(양수 순위합과 음수 순위합 중 작은 값)을 구하시오.",
   "code": "차이 = [6, -2, 7, 1, -4, 3]",
   "answers": [
    [
     "6",
     "6.0"
    ]
   ],
   "explanation": "절댓값 6, 2, 7, 1, 4, 3의 순위는 차례로 5, 2, 6, 1, 4, 3이다. 음수는 -2와 -4이므로 음수 순위합은 2+4 = 6, 양수 순위합은 5+6+1+3 = 15이다. 작은 값인 6이 통계량이다.",
   "difficulty": 3
  },
  {
   "id": "bp3-u01-c03-q1",
   "conceptId": "bp3-u01-c03",
   "type": "short",
   "stem": "다음 교차표로 독립성 검정을 한다. 남자이면서 '찬성'인 칸의 기대도수를 구하시오.",
   "code": "        찬성   반대   합계\n남자     50     30     80\n여자     40     80    120\n합계     90    110    200",
   "answers": [
    [
     "36",
     "36.0"
    ]
   ],
   "explanation": "기대도수는 행 합계 × 열 합계 / 전체이다. 남자의 합계는 80, 찬성의 합계는 90, 전체는 200이므로 80 × 90 / 200 = 36이다. 관측도수 50은 기대도수가 아니다.",
   "difficulty": 1
  },
  {
   "id": "bp3-u01-c03-q2",
   "conceptId": "bp3-u01-c03",
   "type": "short",
   "stem": "세 상품의 판매 비율이 5:3:2인지 검정하려고 한다. 200개의 판매 결과가 다음과 같을 때 ① 상품 B의 기대도수와 ② 카이제곱 통계량(소수 셋째 자리까지 반올림)을 구하시오.",
   "code": "상품      A    B    C\n판매량   90   70   40",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "60",
     "60.0"
    ],
    [
     "2.667"
    ]
   ],
   "explanation": "기대도수는 200 × 0.5 = 100, 200 × 0.3 = 60, 200 × 0.2 = 40이다. 통계량은 (90-100)²/100 + (70-60)²/60 + (40-40)²/40 = 1 + 1.6667 + 0 ≈ 2.667이다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u01-c03-q3",
   "conceptId": "bp3-u01-c03",
   "type": "mc",
   "stem": "한 행이 고객 한 명인 데이터프레임 df에 성별(gender)과 선호 매장(store) 열이 문자로 들어 있다. 두 변수가 관련이 있는지 검정하는 코드로 옳은 것은?",
   "choices": [
    "stats.chi2_contingency(pd.crosstab(df['gender'], df['store']))",
    "stats.chi2_contingency(df[['gender', 'store']])",
    "stats.chisquare(df['gender'], df['store'])",
    "stats.ttest_ind(df['gender'], df['store'])"
   ],
   "answer": 0,
   "explanation": "원자료이므로 pd.crosstab으로 교차표를 만든 다음 chi2_contingency에 넣는다. 문자 열을 그대로 넣으면 계산할 수 없고, chisquare는 한 변수의 도수가 정해진 비율과 맞는지 보는 적합도 검정이다. ttest_ind는 수치의 평균을 비교하는 검정이다.",
   "difficulty": 1
  },
  {
   "id": "bp3-u01-c03-q4",
   "conceptId": "bp3-u01-c03",
   "type": "short",
   "stem": "3행 4열인 교차표 table로 독립성 검정을 했다. ① 자유도(dof)와 ② 아래 출력에서 유의수준 0.05의 결론을 '기각' 또는 '채택'으로 쓰시오.",
   "code": "stat, p, dof, expected = stats.chi2_contingency(table)\nprint(round(stat, 3), round(p, 3))\n8.558 0.2",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "6"
    ],
    [
     "채택",
     "채택한다",
     "기각하지 못한다",
     "기각하지 않는다",
     "채택함",
     "귀무가설 채택",
     "귀무가설을 채택한다",
     "기각하지 못함",
     "기각하지 않음",
     "기각 못함",
     "기각할 수 없다",
     "귀무가설을 기각하지 못한다",
     "귀무가설을 기각하지 않는다"
    ]
   ],
   "explanation": "자유도는 (3-1)×(4-1) = 6이다. chi2_contingency의 둘째 값이 p값이므로 p = 0.2이고, 0.05보다 크므로 독립이라는 귀무가설을 기각하지 못한다(채택). 첫째 값 8.558은 p값이 아니라 통계량이다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u01-c03-q5",
   "conceptId": "bp3-u01-c03",
   "type": "mc",
   "stem": "2×2 교차표 table에 chi2_contingency를 썼더니 손으로 계산한 카이제곱 통계량보다 조금 작게 나왔다. 손 계산과 같은 값을 얻는 방법은?",
   "choices": [
    "table을 행과 열을 바꾸어 넣는다",
    "table을 전체 합으로 나눈 비율로 바꾸어 넣는다",
    "correction=False를 준다",
    "correction=True를 준다"
   ],
   "answer": 2,
   "explanation": "chi2_contingency는 기본값이 correction=True라서 자유도가 1인 표에 예이츠 연속성 수정을 적용해 통계량이 작아진다. correction=False를 주면 수정하지 않은 통계량이 나온다. 행과 열을 바꾸어도 통계량은 같고, 비율로 바꾸면 전체 도수가 달라져 통계량이 달라진다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u01-c03-q6",
   "conceptId": "bp3-u01-c03",
   "type": "short",
   "stem": "다음 2×2 표는 기대도수가 5보다 작은 칸이 있어 정확검정을 하려고 한다. ① 빈칸에 들어갈 함수 이름과 ② 이 함수가 첫째 값으로 돌려주는 오즈비를 쓰시오.",
   "code": "table = [[6, 2],\n         [3, 4]]\nres = stats.( ① )(table)\nprint(res.statistic)   # ②",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "fisher_exact",
     "stats.fisher_exact",
     "fisher_exact()"
    ],
    [
     "4",
     "4.0"
    ]
   ],
   "explanation": "2×2 표의 정확검정은 피셔의 정확검정이고 함수는 fisher_exact이다. 첫째 값은 오즈비로 (6×4)/(2×3) = 4이다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u01-c04-q1",
   "conceptId": "bp3-u01-c04",
   "type": "short",
   "stem": "일원분산분석표의 일부가 다음과 같다. ① 잔차(Residual)의 평균제곱과 ② F 값을 구하시오.",
   "code": "              df   sum_sq   mean_sq     F\nC(group)       3      120       ?      ( ② )\nResidual      20      200     ( ① )",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "10",
     "10.0"
    ],
    [
     "4",
     "4.0"
    ]
   ],
   "explanation": "잔차의 평균제곱은 200/20 = 10이고, 집단의 평균제곱은 120/3 = 40이다. F는 집단의 평균제곱을 잔차의 평균제곱으로 나눈 40/10 = 4이다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u01-c04-q2",
   "conceptId": "bp3-u01-c04",
   "type": "mc",
   "stem": "네 지역이 1, 2, 3, 4로 적힌 region 열로 일원분산분석을 하려고 ols('sales ~ region', data=df)를 썼더니 region의 자유도가 1로 나왔다. 원인과 해결로 알맞은 것은?",
   "choices": [
    "잔차의 자유도가 부족하므로 행을 더 모은다",
    "region이 숫자로 취급되었으므로 C(region)으로 쓴다",
    "제곱합 방식이 틀렸으므로 anova_lm에 typ=2를 준다",
    "집단이 4개이므로 이원분산분석으로 바꾼다"
   ],
   "answer": 1,
   "explanation": "숫자 열을 그대로 쓰면 회귀 변수로 취급되어 자유도가 1이 된다. C(region)으로 쓰면 범주로 처리되어 자유도가 4-1 = 3이 된다. typ은 제곱합을 나누는 방식일 뿐 변수의 종류를 바꾸지 않는다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u01-c04-q3",
   "conceptId": "bp3-u01-c04",
   "type": "short",
   "stem": "네 집단의 사후검정 결과가 다음과 같다. 유의수준 0.05에서 평균이 유의하게 다른 짝은 몇 개인지 쓰시오.",
   "code": "Multiple Comparison of Means - Tukey HSD, FWER=0.05 \n====================================================\ngroup1 group2 meandiff p-adj   lower   upper  reject\n----------------------------------------------------\n     A      B      1.0 0.6988 -1.7102  3.7102  False\n     A      C      8.0    0.0  5.2898 10.7102   True\n     A      D      9.0    0.0  6.2898 11.7102   True\n     B      C      7.0    0.0  4.2898  9.7102   True\n     B      D      8.0    0.0  5.2898 10.7102   True\n     C      D      1.0 0.6988 -1.7102  3.7102  False\n----------------------------------------------------",
   "answers": [
    [
     "4",
     "4개"
    ]
   ],
   "explanation": "reject가 True인 짝이 유의하게 다른 짝이다. A-C, A-D, B-C, B-D의 4개이다. A-B와 C-D는 reject가 False이고 신뢰구간에 0이 들어 있다.",
   "difficulty": 1
  },
  {
   "id": "bp3-u01-c04-q4",
   "conceptId": "bp3-u01-c04",
   "type": "short",
   "stem": "두 요인 a, b의 주효과와 상호작용을 모두 넣은 모형이다. 아래 두 식이 같은 모형이 되도록 빈칸에 들어갈 기호를 쓰시오. 단, ②에는 상호작용 항만 나타내는 기호를 쓴다.",
   "code": "ols('y ~ C(a) ( ① ) C(b)', data=df)\nols('y ~ C(a) + C(b) + C(a) ( ② ) C(b)', data=df)",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "*"
    ],
    [
     ":"
    ]
   ],
   "explanation": "별표(*)는 두 주효과와 상호작용을 한꺼번에 넣는 기호이고, 콜론(:)은 상호작용 항만 나타낸다. 따라서 C(a) * C(b)는 C(a) + C(b) + C(a):C(b)와 같다.",
   "difficulty": 1
  },
  {
   "id": "bp3-u01-c04-q5",
   "conceptId": "bp3-u01-c04",
   "type": "mc",
   "stem": "다음은 이원분산분석 결과이다. 유의수준 0.05에서 해석으로 옳은 것은?",
   "code": "                 sum_sq    df       F  PR(>F)\nC(ad)             180.0   1.0  9.0947  0.0060\nC(region)          20.0   1.0  1.0105  0.3248\nC(ad):C(region)    90.0   1.0  4.5474  0.0434\nResidual          475.0  24.0     NaN     NaN",
   "choices": [
    "광고(ad)의 효과는 지역(region)에 따라 달라진다",
    "지역(region)의 주효과가 유의하다",
    "광고(ad)의 주효과는 유의하지 않다",
    "잔차가 정규분포를 따르지 않는다"
   ],
   "answer": 0,
   "explanation": "PR(>F)가 0.05보다 작은 것은 C(ad)와 C(ad):C(region)이다. 따라서 광고의 주효과와 상호작용이 유의하고, 광고의 효과가 지역에 따라 달라진다고 본다. 지역의 주효과는 p = 0.3248으로 유의하지 않다. 분산분석은 평균을 비교할 뿐 정규성을 검정하지 않는다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u01-c04-q6",
   "conceptId": "bp3-u01-c04",
   "type": "short",
   "stem": "요인 a는 2수준, 요인 b는 3수준이고 조합마다 5번씩 실험했다. 상호작용을 포함한 이원분산분석에서 ① 상호작용의 자유도와 ② 잔차의 자유도를 구하시오.",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "2"
    ],
    [
     "24"
    ]
   ],
   "explanation": "상호작용의 자유도는 (2-1)×(3-1) = 2이다. 전체 실험은 2×3×5 = 30번이고 잔차의 자유도는 30 - 2×3 = 24이다.",
   "difficulty": 3
  },
  {
   "id": "bp3-u02-c01-q1",
   "conceptId": "bp3-u02-c01",
   "type": "short",
   "stem": "다중 선형회귀의 결과가 다음과 같다. 유의수준 0.05에서 유의한 설명변수는 몇 개인지 쓰시오. (절편은 세지 않는다)",
   "code": "                coef   std err        t    P>|t|\nIntercept    12.5000     3.100    4.032    0.000\narea          0.8400     0.070   12.000    0.000\nrooms         0.9500     0.620    1.532    0.132\nage          -0.3100     0.090   -3.444    0.001\nfloor         0.2200     0.100    2.200    0.033",
   "answers": [
    [
     "3",
     "3개"
    ]
   ],
   "explanation": "P>|t|가 0.05보다 작은 설명변수는 area, age, floor의 3개이다. rooms는 0.05보다 커서 유의하지 않다. Intercept는 설명변수가 아니므로 세지 않는다.",
   "difficulty": 1
  },
  {
   "id": "bp3-u02-c01-q2",
   "conceptId": "bp3-u02-c01",
   "type": "short",
   "stem": "회귀모형 y ~ x1 + x2의 계수가 다음과 같다. x1=10, x2=5일 때 y의 예측값을 구하시오.",
   "code": "print(model.params)\nIntercept    4.0\nx1           1.5\nx2          -0.8",
   "answers": [
    [
     "15",
     "15.0"
    ]
   ],
   "explanation": "예측값은 절편 + 계수 × 값의 합이다. 4.0 + 1.5×10 + (-0.8)×5 = 4 + 15 - 4 = 15이다.",
   "difficulty": 1
  },
  {
   "id": "bp3-u02-c01-q3",
   "conceptId": "bp3-u02-c01",
   "type": "short",
   "stem": "관측 수가 31, 설명변수가 5개인 다중회귀모형의 결정계수(R²)가 0.75이다. 수정 결정계수를 구하시오. (소수 둘째 자리까지)",
   "answers": [
    [
     "0.70",
     "0.7",
     ".7",
     ".70"
    ]
   ],
   "explanation": "수정 R² = 1 - (1-R²)(n-1)/(n-k-1) = 1 - 0.25×30/25 = 1 - 0.3 = 0.70이다. 설명변수가 늘면 벌점이 커지므로 수정 R²는 R²보다 작다.",
   "difficulty": 3
  },
  {
   "id": "bp3-u02-c01-q4",
   "conceptId": "bp3-u02-c01",
   "type": "mc",
   "stem": "다음 코드로 만든 회귀모형의 계수가 smf.ols('y ~ x1 + x2', data=df)의 결과와 다르게 나왔다. 가장 알맞은 수정은?",
   "code": "import statsmodels.api as sm\nX = df[['x1', 'x2']]\ny = df['y']\nmodel = sm.OLS(y, X).fit()",
   "choices": [
    "sm.OLS(X, y)로 인자의 순서를 바꾼다",
    "y에서 평균을 뺀 값을 넣는다",
    "fit()을 두 번 실행한다",
    "X = sm.add_constant(X)를 먼저 실행한다"
   ],
   "answer": 3,
   "explanation": "대문자 OLS는 절편을 자동으로 넣지 않으므로 절편 없는 모형이 만들어졌다. X = sm.add_constant(X)로 상수 열을 추가하면 식을 쓴 ols와 같은 결과가 된다. OLS는 y를 먼저 받으므로 인자 순서는 이미 맞다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u02-c01-q5",
   "conceptId": "bp3-u02-c01",
   "type": "short",
   "stem": "statsmodels로 적합한 회귀모형에서 잔차 제곱합이 40, 회귀로 설명된 제곱합이 160이다. ① 결정계수를 구하고, ② 잔차 제곱합을 꺼내는 속성 이름을 쓰시오. (model. 뒤에 올 이름)",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "0.8",
     ".8",
     "0.80"
    ],
    [
     "ssr",
     "model.ssr"
    ]
   ],
   "explanation": "총제곱합은 40+160 = 200이므로 R² = 1 - 40/200 = 0.8이다. statsmodels에서 잔차 제곱합은 ssr이고, 설명된 제곱합은 ess이다. ssr을 회귀 제곱합으로 읽으면 답이 뒤바뀐다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u02-c01-q6",
   "conceptId": "bp3-u02-c01",
   "type": "mc",
   "stem": "get_prediction(new).summary_frame(alpha=0.05)의 결과가 다음과 같다. 새로 관측할 값 하나에 대한 95% 예측구간은?",
   "code": "mean            50.0\nmean_ci_lower   47.5\nmean_ci_upper   52.5\nobs_ci_lower    41.2\nobs_ci_upper    58.8",
   "choices": [
    "47.5 ~ 52.5",
    "41.2 ~ 58.8",
    "41.2 ~ 52.5",
    "47.5 ~ 58.8"
   ],
   "answer": 1,
   "explanation": "값 하나에 대한 예측구간은 obs_ci_lower와 obs_ci_upper이므로 41.2 ~ 58.8이다. 47.5 ~ 52.5는 평균에 대한 신뢰구간(mean_ci)이다. 값 하나에는 개별 오차가 더해지므로 예측구간이 더 넓다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u02-c02-q1",
   "conceptId": "bp3-u02-c02",
   "type": "short",
   "stem": "로지스틱 회귀에서 변수 x의 계수가 0.5이다. 다음 값을 이용해 ① x가 1 늘 때의 오즈비와 ② x가 3 늘 때의 오즈비를 쓰시오.",
   "code": "np.exp(0.5) = 1.649\nnp.exp(1.0) = 2.718\nnp.exp(1.5) = 4.482\nnp.exp(3.0) = 20.086",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "1.649"
    ],
    [
     "4.482",
     "4.484"
    ]
   ],
   "explanation": "x가 1 늘 때의 오즈비는 exp(0.5) = 1.649이다. 3 늘 때는 exp(3×0.5) = exp(1.5) = 4.482이며, exp(0.5)의 세제곱과 같다 (반올림한 1.649를 세제곱하면 4.484로 조금 다르다). 1.649에 3을 곱하면 틀린다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u02-c02-q2",
   "conceptId": "bp3-u02-c02",
   "type": "short",
   "stem": "로지스틱 회귀모형의 로그우도가 다음과 같다. ① 잔차이탈도(-2 × 로그우도)와 ② 영모형에 대한 가능도비 통계량을 구하시오.",
   "code": "model.llf    = -45.2\nmodel.llnull = -60.2",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "90.4",
     "90.40"
    ],
    [
     "30",
     "30.0"
    ]
   ],
   "explanation": "잔차이탈도는 -2×(-45.2) = 90.4이다. 가능도비 통계량은 -2×(llnull - llf) = -2×(-60.2+45.2) = 30이다. 영모형의 이탈도 120.4에서 90.4를 뺀 값과 같다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u02-c02-q3",
   "conceptId": "bp3-u02-c02",
   "type": "short",
   "stem": "예측 확률과 실제값이 다음과 같다. 확률이 0.5보다 크면 1로 분류할 때 오분류율을 구하시오. (소수로 정확히)",
   "code": "예측 확률 : 0.2  0.9  0.7  0.1  0.6  0.4  0.3  0.8\n실제값    :  0    1    0    0    1    1    0    1",
   "answers": [
    [
     "0.25",
     ".25"
    ]
   ],
   "explanation": "확률이 0.5보다 큰 것을 1로 바꾸면 예측은 0, 1, 1, 0, 1, 0, 0, 1이다. 실제값과 다른 것은 셋째(0.7, 실제 0)와 여섯째(0.4, 실제 1)의 2개이므로 2/8 = 0.25이다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u02-c02-q4",
   "conceptId": "bp3-u02-c02",
   "type": "mc",
   "stem": "이탈 여부(1=이탈)를 예측하는 로지스틱 회귀에서 이용 개월 수의 오즈비가 0.7이었다. 해석으로 옳은 것은?",
   "choices": [
    "이용 개월이 1 늘면 이탈할 확률이 0.7이 된다",
    "이용 개월이 1 늘면 이탈할 확률이 정확히 0.7배가 된다",
    "이용 개월이 1 늘면 이탈의 오즈가 30% 줄어든다",
    "이용 개월의 회귀계수는 0.7이다"
   ],
   "answer": 2,
   "explanation": "오즈비 0.7은 이용 개월이 1 늘 때 이탈의 오즈가 0.7배, 즉 30% 줄어든다는 뜻이다. 오즈와 확률은 다르므로 확률이 0.7배가 된다고 하면 틀린다. 오즈비가 1보다 작으므로 계수 log(0.7)은 음수이다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u02-c02-q5",
   "conceptId": "bp3-u02-c02",
   "type": "mc",
   "stem": "같은 자료로 만든 로지스틱 회귀인데 sklearn의 LogisticRegression()과 statsmodels의 logit이 구한 계수가 다르다. 주된 이유는?",
   "choices": [
    "sklearn은 기본으로 L2 규제를 적용하기 때문이다",
    "sklearn은 절편을 넣지 않기 때문이다",
    "statsmodels는 최소제곱법으로 계수를 구하기 때문이다",
    "statsmodels는 오즈비를 계수로 돌려주기 때문이다"
   ],
   "answer": 0,
   "explanation": "sklearn의 LogisticRegression은 기본 설정에서 L2 규제를 걸어 계수를 0 쪽으로 줄인다. statsmodels의 logit은 규제 없이 최대가능도로 추정한다. sklearn도 절편을 기본으로 포함하며, 둘 다 1일 확률의 로그오즈를 직선으로 나타내는 같은 모형이다.",
   "difficulty": 2
  },
  {
   "id": "bp3-u02-c02-q6",
   "conceptId": "bp3-u02-c02",
   "type": "short",
   "stem": "로지스틱 회귀의 결과가 절편 -3, x의 계수 0.05이다. 1일 확률을 ① x=60일 때와 ② x=80일 때 구하시오. (①은 소수 첫째 자리까지, ②는 소수 셋째 자리까지 반올림. exp(-1) = 0.368)",
   "labels": [
    "①",
    "②"
   ],
   "answers": [
    [
     "0.5",
     ".5",
     "0.50"
    ],
    [
     "0.731",
     ".731"
    ]
   ],
   "explanation": "x=60이면 -3 + 0.05×60 = 0이므로 p = 1/(1+exp(0)) = 1/2 = 0.5이다. x=80이면 -3 + 4 = 1이므로 p = 1/(1+exp(-1)) = 1/1.368 ≈ 0.731이다.",
   "difficulty": 3
  }
 ]
}
);
