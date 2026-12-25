**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# M-Robo 레거시 04 · 2017년 창업선도대학 — Money-Robo 투자비서

(주)M-Robo가 2017년 창업선도대학 육성사업(창업아이템 사업화)으로 만든 개인투자자용 투자비서 **Money-Robo**를 연구실 식구(박사 · 조수 하루 · 초파리 연구원 · 주판봇 · 인턴 시아·모아)가 소개하는 해설 페이지입니다. 두 페이지 모두 안에 들어 있는 실험이 **실제로 동작**합니다. 01편의 체험 화면은 당시 서비스의 처리 순서(원칙 거르기 → 사건 찾기 → 선별 → 기사 쓰기)를 브라우저에서 돌아가게 다시 구현한 것입니다.

사이트: https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/

글 · 안상선 ((주)M-Robo 대표)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `startup2017/01_money_robo/index.html` | [바로 보기](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.html) |
| English | `startup2017/01_money_robo/index.en.html` | [바로 보기](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.en.html) |
| 中文 | `startup2017/01_money_robo/index.zh.html` | [바로 보기](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.zh.html) |
| 日本語 | `startup2017/01_money_robo/index.ja.html` | [바로 보기](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.ja.html) |
| Oʻzbekcha | `startup2017/01_money_robo/index.uz.html` | [바로 보기](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.uz.html) |
| Русский | `startup2017/01_money_robo/index.ru.html` | [바로 보기](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.ru.html) |
| Tiếng Việt | `startup2017/01_money_robo/index.vi.html` | [바로 보기](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.vi.html) |
<!-- /i18n:langtable -->

## startup2017

| 편 | 내용 | 페이지에서 돌아가는 것 |
|---|---|---|
| [01 · 투자 원칙으로 거르고, 로봇이 써 준다 — Money-Robo 투자비서](startup2017/01_money_robo/) | 서비스 재구현 | 성장성·수익성·유동성 원칙 검사 → 이벤트 추출(흑자전환·급증·지분 변동) → 선별 점수 → 관점·언어(한·영·중)별 기사 메일, AI 판단 코너(음수로 나눈 증가율), 대결(큰 회사 순 vs 선별 점수) |
| [02 · 만들고, 돌리고, 바다 건너 팔아 본 9개월](startup2017/02_service_record/) | 사업 기록(2017.7~2018.3, 목표 달성도 100·100·70%) | 생산량 계산기, 로컬·클라우드 두 곳 운영 274일 흉내, 설문 오차범위, 광고형 vs B2B 사업 모델 계산기, 대결(서버 한 대 vs 두 곳) |

```
startup2017/
├─ index.html              두 편 목차
├─ assets/                 공용 스타일·말풍선 도우미, 캐릭터 그림, 표지
├─ 01_money_robo/          해설 + moneyrobo.js(원칙·사건·선별·기사) + page.js
└─ 02_service_record/      해설 + record.js(흉내·계산기) + page.js
kg/                        지식 색인·꾸러미(kgx.js)와 페이지별 꼬리표
tools/image_gen/           표지·장면 그림 생성(OpenAI 이미지 API)
```

## 그림 만들기

지금 표지 3장은 캐릭터 팩 그림으로 만든 임시 표지입니다. 표지·장면 그림은 OpenAI 이미지 API로 만듭니다. 방법은 [tools/image_gen/README.md](tools/image_gen/README.md) — GitHub Actions 버튼 또는 내 컴퓨터에서 한 줄 실행.

## 공개하지 않은 것

원래 사업 문서(사업계획서·최종보고서·1인 창조기업 마케팅 지원사업 계획서)에 있던 연락처, 사업장 주소, 구성원 이름·생년월일, 사업비·정부지원금, 매출·투자 금액, 고용 인원, 사업자·법인 등록번호, 특허·상표 출원 번호, 거래처·협약 상대 이름은 싣지 않았습니다. 체험 화면의 회사 이름과 숫자, 계산기의 금액은 교육용 가상 자료이며 투자 권유가 아닙니다.

## 로컬에서 보기

```bash
python3 -m http.server 8000   # http://localhost:8000/startup2017/
```

## 라이선스

- 글·구성: CC BY-NC 4.0 (안상선)
- 캐릭터 그림: AHNBOAT 연구실 캐릭터 팩 (ahnboat_lab_explainer)

---

<a id="en"></a>

# M-Robo Legacy 04 · 2017 Startup University — Money-Robo Investment Assistant

This explainer page introduces **Money-Robo**, the investment assistant for individual investors that M-Robo Inc. built under the 2017 Startup University program (startup item commercialization), with the lab crew (the Doctor, assistant Haru, the Fruit Fly Researcher, AbaBot, and interns Sia and Moa). Both pages contain experiments that **actually run**. The demo in Part 01 re-implements the service's processing sequence of the time (principle screening → event detection → selection → article writing) in the browser.

Site: https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/

By Ahn Sangsun (CEO, M-Robo Inc.)

## Language

This series is available in the original Korean and six translations.

- To choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, it moves you to that language version. Translated URLs open as they are.
- Append something like `?lang=en` to the URL to open directly in that language.
- Language files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `startup2017/01_money_robo/index.html` | [View](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.html) |
| English | `startup2017/01_money_robo/index.en.html` | [View](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.en.html) |
| 中文 | `startup2017/01_money_robo/index.zh.html` | [View](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.zh.html) |
| 日本語 | `startup2017/01_money_robo/index.ja.html` | [View](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.ja.html) |
| Oʻzbekcha | `startup2017/01_money_robo/index.uz.html` | [View](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.uz.html) |
| Русский | `startup2017/01_money_robo/index.ru.html` | [View](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.ru.html) |
| Tiếng Việt | `startup2017/01_money_robo/index.vi.html` | [View](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.vi.html) |
<!-- /i18n:langtable -->

## startup2017

| Part | Content | What runs on the pages |
|---|---|---|
| [01 · Screen by investment principles, and the robot writes it up — Money-Robo Investment Assistant](startup2017/01_money_robo/) | Service re-implementation | Growth, profitability, and liquidity principle checks → event extraction (turn to profit, surges, stake changes) → selection scoring → article emails by perspective and language (Korean, English, Chinese), an AI judgment corner (growth rate divided by negative values), and a showdown (largest companies first vs. selection score) |
| [02 · Built, run, and sold overseas over nine months](startup2017/02_service_record/) | Business record (2017.7–2018.3, goal achievement 100·100·70%) | An output volume calculator, a simulation of 274 days of dual local/cloud operation, survey margins of error, a calculator comparing an advertising model with a B2B model, and a showdown (one server vs. two sites) |

```
startup2017/
├─ index.html              두 편 목차
├─ assets/                 공용 스타일·말풍선 도우미, 캐릭터 그림, 표지
├─ 01_money_robo/          해설 + moneyrobo.js(원칙·사건·선별·기사) + page.js
└─ 02_service_record/      해설 + record.js(흉내·계산기) + page.js
kg/                        지식 색인·꾸러미(kgx.js)와 페이지별 꼬리표
tools/image_gen/           표지·장면 그림 생성(OpenAI 이미지 API)
```

## Making the pictures

The three current covers are temporary covers made from character pack art. Covers and scene pictures are made with the OpenAI Image API. See [tools/image_gen/README.md](tools/image_gen/README.md): a GitHub Actions button, or one command on your own computer.

## What is not published

The contact details, business address, names and dates of birth of members, government grant and project amounts, revenue and investment figures, headcount, business and corporate registration numbers, patent and trademark application numbers, and names of clients and partners from the original project documents (business plan, final report, and the sole-proprietor marketing support plan) are not included. The company names and figures in the demo, and the amounts in the calculator, are fictional teaching material and not investment advice.

## View locally

```bash
python3 -m http.server 8000   # http://localhost:8000/startup2017/
```

## License

- Text and structure: CC BY-NC 4.0 (Ahn Sangsun)
- Character art: AHNBOAT Lab character pack (ahnboat_lab_explainer)

---

<a id="zh"></a>

# M-Robo 遗产04 · 2017年创业先导大学 — Money-Robo 投资秘书

由(株)M-Robo借2017年创业先导大学培育项目（创业项目产业化）开发的个人投资者用投资秘书 **Money-Robo**，由研究室全体成员（博士、助手哈鲁、果蝇研究员、算盘宝、实习生西娅与茉雅）介绍的解说页面。两页中的实验均**真实可运行**。第01篇的体验界面，是在浏览器中重新实现的当时服务处理流程（原则过滤→事件提取→筛选→撰写稿件）。

网站：https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/

撰文 · 安相善（(株)M-Robo 社长）

## 语言

本系列提供韩语原版及六种外语版本。

- 选择方法：可在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言为支持的语言，则会切换至该语言版本。通过译文地址进入则直接打开。
- 在网址末尾加上 `?lang=en` 等形式，即可直接以该语言打开。
- 语言版文件为 `名称.语言代码.html` 形式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `startup2017/01_money_robo/index.html` | [直接查看](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.html) |
| English | `startup2017/01_money_robo/index.en.html` | [直接查看](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.en.html) |
| 中文 | `startup2017/01_money_robo/index.zh.html` | [直接查看](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.zh.html) |
| 日本語 | `startup2017/01_money_robo/index.ja.html` | [直接查看](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.ja.html) |
| Oʻzbekcha | `startup2017/01_money_robo/index.uz.html` | [直接查看](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.uz.html) |
| Русский | `startup2017/01_money_robo/index.ru.html` | [直接查看](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.ru.html) |
| Tiếng Việt | `startup2017/01_money_robo/index.vi.html` | [直接查看](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.vi.html) |
<!-- /i18n:langtable -->

## startup2017

| 篇 | 内容 | 页面中可运行的内容 |
|---|---|---|
| [01 · 以投资原则过滤，由机器人代写 — Money-Robo 投资秘书](startup2017/01_money_robo/) | 服务重新实现 | 成长性·盈利性·流动性原则检验 → 事件提取（扭亏为盈·激增·股权变动）→ 筛选评分 → 按视角与语言（韩·英·中）生成稿件邮件，AI判断角落（用负数相除的增长率），对决（按公司规模排序 vs 筛选评分） |
| [02 · 制作、运行，并漂洋过海销售的9个月](startup2017/02_service_record/) | 项目记录（2017.7~2018.3，目标达成度 100·100·70%） | 产量计算器、本地与云端两处运行274天的模拟、问卷误差范围、广告型 vs B2B 商业模式计算器，对决（一台服务器 vs 两处） |

```
startup2017/
├─ index.html              두 편 목차
├─ assets/                 공용 스타일·말풍선 도우미, 캐릭터 그림, 표지
├─ 01_money_robo/          해설 + moneyrobo.js(원칙·사건·선별·기사) + page.js
└─ 02_service_record/      해설 + record.js(흉내·계산기) + page.js
kg/                        지식 색인·꾸러미(kgx.js)와 페이지별 꼬리표
tools/image_gen/           표지·장면 그림 생성(OpenAI 이미지 API)
```

## 制作插图

当前三张封面为使用角色素材包制作的临时封面。封面与场景插图使用 OpenAI 图像 API 生成。方法见 [tools/image_gen/README.md](tools/image_gen/README.md) — 可通过 GitHub Actions 按钮或在自己电脑上执行一行命令。

## 未公开的内容

原始项目文件（商业计划书·结项报告·一人创造企业营销支持项目计划书）中的联系方式、营业地址、成员姓名与出生日期、项目经费与政府资助、营收与投资金额、雇佣人数、经营者及法人注册号、专利与商标申请号、客户及合作方名称均未收录。体验界面中的公司名称与数字、计算器中的金额均为教育用虚构资料，不构成投资建议。

## 本地查看

```bash
python3 -m http.server 8000   # http://localhost:8000/startup2017/
```

## 许可协议

- 文字·结构：CC BY-NC 4.0（安相善）
- 角色插图：AHNBOAT 研究室角色素材包 (ahnboat_lab_explainer)

---

<a id="ja"></a>

# M-Robo レガシー04 · 2017年創業先導大学 — Money-Robo 投資秘書

(株)M-Roboが2017年創業先導大学育成事業（創業アイテム事業化）で作った個人投資家向けの投資秘書 **Money-Robo** を、研究室の仲間（博士・助手のハル・ショウジョウバエ研究員・アバボット・インターンのシアとモア）が紹介する解説ページです。両ページとも、中の実験は**実際に動きます**。01話の体験画面は、当時のサービスの処理順序（原則で除外 → イベント抽出 → 選別 → 記事作成）をブラウザで動くように再現したものです。

サイト: https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/

文・安相宣（(株)M-Robo 代表）

## 言語

このシリーズは韓国語の原本と外国語版6言語で読めます。

- 選び方: 画面最上部のメニューにある 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語ページに初めて来ると、ブラウザの言語が対応言語の場合、その言語版に切り替わります。翻訳版のアドレスで開いた場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐに開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 見る |
|---|---|---|
| 한국어 | `startup2017/01_money_robo/index.html` | [見る](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.html) |
| English | `startup2017/01_money_robo/index.en.html` | [見る](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.en.html) |
| 中文 | `startup2017/01_money_robo/index.zh.html` | [見る](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.zh.html) |
| 日本語 | `startup2017/01_money_robo/index.ja.html` | [見る](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.ja.html) |
| Oʻzbekcha | `startup2017/01_money_robo/index.uz.html` | [見る](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.uz.html) |
| Русский | `startup2017/01_money_robo/index.ru.html` | [見る](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.ru.html) |
| Tiếng Việt | `startup2017/01_money_robo/index.vi.html` | [見る](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.vi.html) |
<!-- /i18n:langtable -->

## startup2017

| 話 | 内容 | ページで動くもの |
|---|---|---|
| [01 · 投資の原則でふるい分け、ロボットが書いてくれる — Money-Robo 投資秘書](startup2017/01_money_robo/) | サービスの再現 | 成長性・収益性・流動性の原則チェック → イベント抽出（黒字転換・急増・株式の変動）→ 選別スコア → 視点・言語（韓・英・中）別の記事メール、AI判断コーナー（負の数で割った増加率）、対決（大企業順 vs 選別スコア） |
| [02 · 作って、動かして、海を越えて売ってみた9か月](startup2017/02_service_record/) | 事業の記録（2017.7〜2018.3、目標達成度 100・100・70%） | 生産量の計算機、ローカルとクラウドの2か所運用274日の模擬、アンケートの誤差範囲、広告型 vs B2Bの事業モデル計算機、対決（サーバー1台 vs 2か所） |

```
startup2017/
├─ index.html              두 편 목차
├─ assets/                 공용 스타일·말풍선 도우미, 캐릭터 그림, 표지
├─ 01_money_robo/          해설 + moneyrobo.js(원칙·사건·선별·기사) + page.js
└─ 02_service_record/      해설 + record.js(흉내·계산기) + page.js
kg/                        지식 색인·꾸러미(kgx.js)와 페이지별 꼬리표
tools/image_gen/           표지·장면 그림 생성(OpenAI 이미지 API)
```

## 絵の作成

今の表紙3枚はキャラクターパックの絵で作った仮の表紙です。表紙・場面の絵はOpenAI画像APIで作ります。方法は [tools/image_gen/README.md](tools/image_gen/README.md) を参照 — GitHub Actionsのボタン、または自分のパソコンで1行実行。

## 公開していないもの

元の事業書類（事業計画書・最終報告書・一人創造企業マーケティング支援事業の計画書）にあった連絡先、事業所の住所、構成員の氏名・生年月日、事業費・政府支援金、売上・投資額、雇用人数、事業者・法人の登録番号、特許・商標の出願番号、取引先・協約相手の名前は掲載していません。体験画面の会社名と数字、計算機の金額は教育用の架空のデータであり、投資の勧誘ではありません。

## ローカルで見る

```bash
python3 -m http.server 8000   # http://localhost:8000/startup2017/
```

## ライセンス

- 文・構成: CC BY-NC 4.0（安相宣）
- キャラクター絵: AHNBOAT研究室キャラクターパック (ahnboat_lab_explainer)

---

<a id="uz"></a>

# M-Robo legacy 04 · 2017 yil Startap oliy maktabi — Money-Robo investitsiya yordamchisi

(주)M-Robo 2017 yilgi Startap oliy maktabi o‘quv dasturi (startap g‘oyasini tijoratlashtirish) doirasida yaratgan, jismoniy investorlar uchun investitsiya yordamchisi **Money-Robo** haqida tadqiqot xonasi a’zolari (Doktor · yordamchi Haru · Meva pashshasi tadqiqotchisi · AbaBot · stajyorlar Sia va Moa) tomonidan yozilgan sharh sahifasi. Ikkala sahifadagi tajribalar **haqiqatda ishlaydi**. 01-qismdagi tajriba ekrani o‘sha paytdagi xizmatning ishlov berish tartibini (tamoyillarni filtrlash → voqealarni topish → saralash → maqola yozish) brauzerda ishlaydigan qilib qayta yaratgan.

Sayt: https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/

Muallif · Ahn Sangsun ((주)M-Robo rahbari)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet el tilidagi nashrda ko‘rish mumkin.

- Tanlash usuli: sahifaning yuqori menyusidagi 🌐 til tanlash oynasidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi marta kirilganda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nashrga o‘tiladi. Tarjima manzili orqali kirilsa, o‘sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til nashri fayllari `nom.til_kodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `startup2017/01_money_robo/index.html` | [Ochish](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.html) |
| English | `startup2017/01_money_robo/index.en.html` | [Ochish](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.en.html) |
| 中文 | `startup2017/01_money_robo/index.zh.html` | [Ochish](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.zh.html) |
| 日本語 | `startup2017/01_money_robo/index.ja.html` | [Ochish](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.ja.html) |
| Oʻzbekcha | `startup2017/01_money_robo/index.uz.html` | [Ochish](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.uz.html) |
| Русский | `startup2017/01_money_robo/index.ru.html` | [Ochish](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.ru.html) |
| Tiếng Việt | `startup2017/01_money_robo/index.vi.html` | [Ochish](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.vi.html) |
<!-- /i18n:langtable -->

## startup2017

| -qism | Mazmun | Sahifada ishlaydigan narsalar |
|---|---|---|
| [01 · Investitsiya tamoyillari bilan filtrlaydi, robot yozib beradi — Money-Robo investitsiya yordamchisi](startup2017/01_money_robo/) | Xizmatni qayta yaratish | O‘sish, rentabellik va likvidlik tamoyillarini tekshirish → voqealarni ajratish (zarardan foydaga o‘tish, keskin o‘sish, ulush o‘zgarishi) → saralash ballari → nuqtai nazar va tillar (o‘zbek, ingliz, xitoy) bo‘yicha maqola xabarnomalari, AI hukm bo‘limi (manfiy songa bo‘lingan o‘sish sur’ati), bellashuv (eng yirik kompaniya tartibi va saralash bali) |
| [02 · Yaratdik, ishga tushirdik, dengiz orqali sotib ko‘rdik — 9 oylik tajriba](startup2017/02_service_record/) | Ish yozuvlari (2017.7–2018.3, maqsadga erishish darajasi 100·100·70%) | Ishlab chiqarish hisoblagichi, mahalliy va bulutda ikki joyda 274 kunlik ishlashni simulyatsiya qilish, so‘rov ishonch oralig‘i, reklama va B2B biznes modeli hisoblagichi, bellashuv (bitta server va ikki joy) |

```
startup2017/
├─ index.html              두 편 목차
├─ assets/                 공용 스타일·말풍선 도우미, 캐릭터 그림, 표지
├─ 01_money_robo/          해설 + moneyrobo.js(원칙·사건·선별·기사) + page.js
└─ 02_service_record/      해설 + record.js(흉내·계산기) + page.js
kg/                        지식 색인·꾸러미(kgx.js)와 페이지별 꼬리표
tools/image_gen/           표지·장면 그림 생성(OpenAI 이미지 API)
```

## Rasm yaratish

Hozirgi 3 ta muqova rasmi personaj to‘plami rasmlari bilan yaratilgan vaqtinchalik muqovalar. Muqova va sahna rasmlari OpenAI Image API orqali yaratiladi. Usul: [tools/image_gen/README.md](tools/image_gen/README.md) — GitHub Actions tugmasi yoki kompyuteringizda bir qatorli buyruq.

## Ochiq qilinmagan ma’lumotlar

Asl loyiha hujjatlarida (biznes-reja, yakuniy hisobot, yakka tadbirkor marketing qo‘llab-quvvatlash rejasi) bo‘lgan aloqa ma’lumotlari, ish joyi manzili, a’zolarning ismi va tug‘ilgan sanasi, loyiha xarajatlari va davlat grantlari, savdo va investitsiya summalari, xodimlar soni, tadbirkor va yuridik shaxs ro‘yxat raqamlari, patent va brend arizasi raqamlari, hamkor va shartnoma tomonlari nomlari kiritilmagan. Tajriba ekranidagi kompaniya nomlari va raqamlari hamda hisoblagichdagi summalar o‘quv uchun uydirma ma’lumotlar bo‘lib, investitsiya tavsiyasi emas.

## Mahalliy ko‘rish

```bash
python3 -m http.server 8000   # http://localhost:8000/startup2017/
```

## Litsenziya

- Matn va tuzilma: CC BY-NC 4.0 (Ahn Sangsun)
- Personaj rasmlari: AHNBOAT tadqiqot xonasi personaj to‘plami (ahnboat_lab_explainer)

---

<a id="ru"></a>

# Лаборатория M-Robo, выпуск 04 · Вуз-стартапов 2017 — Money-Robo, инвест-ассистент

Это справочные страницы, где сотрудники лаборатории (Доктор, ассистент Хару, Исследователь-дрозофила, АбаБот, стажёрки Сия и Моа) рассказывают о **Money-Robo** — инвест-ассистенте для частных инвесторов, созданном компанией (ООО) M-Robo в рамках программы поддержки вузов-стартапов 2017 года (коммерциализация идеи). Эксперименты внутри обеих страниц **работают в браузере**. Демонстрация в выпуске 01 повторяет порядок обработки сервиса того времени (фильтр принципов → поиск событий → отбор → написание статьи) и запускается прямо в браузере.

Сайт: https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/

Текст — Ан Сансун (генеральный директор M-Robo)

## Язык

Этот цикл доступен на корейском языке (оригинал) и на шести иностранных языках.

- Выбор языка: в верхнем меню выберите поле 🌐 или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, открывается версия на нём. Если вы пришли по адресу перевода, страница открывается сразу.
- Чтобы открыть сразу на нужном языке, добавьте к адресу `?lang=en` (или другой код).
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `startup2017/01_money_robo/index.html` | [Открыть](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.html) |
| English | `startup2017/01_money_robo/index.en.html` | [Открыть](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.en.html) |
| 中文 | `startup2017/01_money_robo/index.zh.html` | [Открыть](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.zh.html) |
| 日本語 | `startup2017/01_money_robo/index.ja.html` | [Открыть](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.ja.html) |
| Oʻzbekcha | `startup2017/01_money_robo/index.uz.html` | [Открыть](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.uz.html) |
| Русский | `startup2017/01_money_robo/index.ru.html` | [Открыть](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.ru.html) |
| Tiếng Việt | `startup2017/01_money_robo/index.vi.html` | [Открыть](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.vi.html) |
<!-- /i18n:langtable -->

## startup2017

| выпуск | Содержание | Что работает на страницах |
|---|---|---|
| [01 · Фильтр по инвестиционным принципам, и робот пишет статьи — Money-Robo, инвест-ассистент](startup2017/01_money_robo/) | Переосмысленный сервис | Проверка принципов роста, прибыльности и ликвидности → выявление событий (переход к прибыли, резкий рост, изменение долей) → балл отбора → письма со статьями по точкам зрения и языкам (ко/ан/кит.), раздел «Решение ИИ» (рост, делённый на отрицательное число), поединок (по размеру компании vs по баллу отбора) |
| [02 · Создали, запустили, продали за океаном: девять месяцев](startup2017/02_service_record/) | Записи проекта (2017.7–2018.3, степень достижения целей 100·100·70%) | Калькулятор объёма производства, имитация работы в двух местах за 274 дня, погрешность опроса, калькулятор бизнес-моделей рекламной и B2B, поединок (один сервер vs два места) |

```
startup2017/
├─ index.html              두 편 목차
├─ assets/                 공용 스타일·말풍선 도우미, 캐릭터 그림, 표지
├─ 01_money_robo/          해설 + moneyrobo.js(원칙·사건·선별·기사) + page.js
└─ 02_service_record/      해설 + record.js(흉내·계산기) + page.js
kg/                        지식 색인·꾸러미(kgx.js)와 페이지별 꼬리표
tools/image_gen/           표지·장면 그림 생성(OpenAI 이미지 API)
```

## Создание картинок

Сейчас три обложки — временные, сделаны из набора персонажей. Обложки и сценические картинки создаются через OpenAI Image API. Способ описан в [tools/image_gen/README.md](tools/image_gen/README.md): кнопка GitHub Actions или запуск одной командой на своём компьютере.

## Что не публикуется

Контакты, адрес офиса, имена и даты рождения участников, суммы грантов и финансирования, выручка и инвестиции, численность сотрудников, регистрационные номера ИП и юрлица, номера патентных и товарных заявок, имена контрагентов и партнёров из исходных документов (бизнес-план, итоговый отчёт, план программы поддержки одиночных предпринимателей) не включены. Компании и цифры в демонстрациях вымышлены для обучения и не являются инвестиционной рекомендацией.

## Просмотр локально

```bash
python3 -m http.server 8000   # http://localhost:8000/startup2017/
```

## Лицензия

- Текст и структура: CC BY-NC 4.0 (Ан Сансун)
- Картинки персонажей: набор персонажей лаборатории AHNBOAT (ahnboat_lab_explainer)

---

<a id="vi"></a>

# M-Robo Di sản 04 · Đại học tiên phong khởi nghiệp 2017 — Money-Robo trợ lý đầu tư

Đây là trang giải thích **Money-Robo**, trợ lý đầu tư dành cho nhà đầu tư cá nhân do (주)M-Robo phát triển trong dự án Đại học tiên phong khởi nghiệp 2017 (thương mại hóa ý tưởng khởi nghiệp). Các thành viên phòng thí nghiệm (Tiến sĩ · trợ lý Haru · Nhà nghiên cứu Ruồi giấm · AbaBot · thực tập sinh Sia và Moa) giới thiệu. Cả hai trang đều có thí nghiệm **chạy thật**. Màn hình trải nghiệm ở phần 01 tái hiện trên trình duyệt trình tự xử lý của dịch vụ thời đó (lọc theo nguyên tắc → tìm sự kiện → chọn lọc → viết bài).

Trang web: https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/

Viết bởi Ahn Sangsun (Giám đốc điều hành (주)M-Robo)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên menu đầu trang hoặc biểu tượng 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `startup2017/01_money_robo/index.html` | [Xem ngay](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.html) |
| English | `startup2017/01_money_robo/index.en.html` | [Xem ngay](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.en.html) |
| 中文 | `startup2017/01_money_robo/index.zh.html` | [Xem ngay](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.zh.html) |
| 日本語 | `startup2017/01_money_robo/index.ja.html` | [Xem ngay](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.ja.html) |
| Oʻzbekcha | `startup2017/01_money_robo/index.uz.html` | [Xem ngay](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.uz.html) |
| Русский | `startup2017/01_money_robo/index.ru.html` | [Xem ngay](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.ru.html) |
| Tiếng Việt | `startup2017/01_money_robo/index.vi.html` | [Xem ngay](https://adminmrobo.github.io/mrobo_legacy_04_startup/startup2017/01_money_robo/index.vi.html) |
<!-- /i18n:langtable -->

## startup2017

| phần | Nội dung | Những gì chạy trên trang |
|---|---|---|
| [01 · Lọc bằng nguyên tắc đầu tư, robot viết giúp — Money-Robo trợ lý đầu tư](startup2017/01_money_robo/) | Tái hiện dịch vụ | Kiểm tra nguyên tắc tăng trưởng·lợi nhuận·thanh khoản → trích xuất sự kiện (chuyển sang lãi, tăng đột biến, thay đổi cổ phần) → điểm chọn lọc → email bài báo theo góc nhìn và ngôn ngữ (Hàn·Anh·Trung), góc phán đoán AI (tỷ lệ tăng chia cho số âm), đối đầu (theo công ty lớn vs theo điểm chọn lọc) |
| [02 · Làm, vận hành, và bán ra nước ngoài trong 9 tháng](startup2017/02_service_record/) | Ghi chép kinh doanh (2017.7~2018.3, mức đạt mục tiêu 100·100·70%) | Máy tính sản lượng, mô phỏng vận hành 274 ngày ở hai nơi (cục bộ và đám mây), sai số khảo sát, máy tính so sánh mô hình kinh doanh quảng cáo vs B2B, đối đầu (một máy chủ vs hai nơi) |

```
startup2017/
├─ index.html              두 편 목차
├─ assets/                 공용 스타일·말풍선 도우미, 캐릭터 그림, 표지
├─ 01_money_robo/          해설 + moneyrobo.js(원칙·사건·선별·기사) + page.js
└─ 02_service_record/      해설 + record.js(흉내·계산기) + page.js
kg/                        지식 색인·꾸러미(kgx.js)와 페이지별 꼬리표
tools/image_gen/           표지·장면 그림 생성(OpenAI 이미지 API)
```

## Tạo hình ảnh

Ba ảnh bìa hiện tại là ảnh bìa tạm làm từ bộ nhân vật. Ảnh bìa và ảnh cảnh được tạo bằng OpenAI Image API. Cách làm xem [tools/image_gen/README.md](tools/image_gen/README.md) — nút GitHub Actions hoặc chạy một dòng trên máy của bạn.

## Những gì không công khai

Không đăng thông tin liên hệ, địa chỉ cơ sở kinh doanh, họ tên và ngày sinh thành viên, kinh phí dự án và tiền hỗ trợ của chính phủ, doanh thu và số tiền đầu tư, số nhân sự, mã số đăng ký doanh nghiệp/người kinh doanh, số đơn sáng chế và nhãn hiệu, tên khách hàng và đối tác hợp tác trong tài liệu dự án gốc (kế hoạch kinh doanh, báo cáo cuối, kế hoạch hỗ trợ marketing doanh nghiệp sáng tạo một người). Tên công ty và số liệu trong màn hình trải nghiệm, số tiền trong máy tính là dữ liệu giả cho mục đích giáo dục, không phải khuyến nghị đầu tư.

## Xem trên máy cục bộ

```bash
python3 -m http.server 8000   # http://localhost:8000/startup2017/
```

## Giấy phép

- Bài viết·cấu trúc: CC BY-NC 4.0 (Ahn Sangsun)
- Ảnh nhân vật: Bộ nhân vật phòng thí nghiệm AHNBOAT (ahnboat_lab_explainer)
