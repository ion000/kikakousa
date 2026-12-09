# 幾何公差ビジュアル図鑑

14種類の幾何公差（JIS B 0021 / ISO 1101）を、図を動かしながら理解するためのWebサイトです。

- 公差域（赤）と実際の形体（青）を重ねて表示し、スライダーで公差値と誤差を変えると合否が変わります
- 2D断面と3Dを切り替え可能。3Dはドラッグで回転、ホイール・ピンチで拡大
- 各公差の図面での指示例、公差記入枠の読み方、データム、最大実体公差方式（Ⓜ）の解説
- データムがない場合とある場合の部品の動き（6つの自由度）をアニメーションで解説
- 7つの部品（シャフト、ブラケット、アルミケース、板金カバー、インサート成形品など）で見る図面の指示例

## ファイル構成

```
index.html            トップ（14種類の図鑑）
parts/index.html      部品で見る図面の指示例
datum/index.html      なぜデータムが必要なのか（アニメーション）
mmc/index.html        最大実体公差方式（Ⓜ）
tol/<id>/index.html   14種類の公差ごとのページ（tools/gen-tol.js で作る）
mistakes/index.html   間違えやすい指示の例
contact/index.html    お問い合わせ（Formspree）
assets/
  css/style.css       全ページ共通のスタイル
  js/common.js        共通部品（記号、記入枠・データム・矢印・寸法、3D形状、Ⓜ表示）
  js/lab.js           トップページの図と操作
  js/parts.js         部品の例のデータと3D表示
  js/datum.js         データムのページのアニメーション
  js/mmc.js           最大実体公差方式のページの図
  js/mistakes.js      間違えやすい例の図
  js/contact.js       お問い合わせの送信
  img/favicon.svg     ファビコン
404.html              ページが見つからないとき
robots.txt / sitemap.xml   検索エンジン向け
```

ビルドは不要です。`common.js` を先に読み込み、その後に各ページのJSを読み込みます。

## ローカルで見る

```
python3 -m http.server
```

を実行して http://localhost:8000/ を開きます（`index.html` を直接開いても動きます）。

## 注意

学習用の解説です。図の誤差は見やすいよう大きく拡大しており、評価方法は簡略化しています。実務では最新の規格と社内基準を確認してください。

## 著作権

© 2026 Kazuki Suzawa. All rights reserved.
本リポジトリの文章・図・プログラムの無断転載・複製・改変・再配布を禁じます。詳しくは [LICENSE](LICENSE) を参照してください。
