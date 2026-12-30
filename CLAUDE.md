# CLAUDE.md

幾何公差ビジュアル図鑑（JIS B 0021 / ISO 1101）の静的サイト。`https://vizmock.com/kikakousa/` で公開している（Cloudflare Workers）。古い GitHub Pages（`ion000.github.io/kikakousa/`）は各ページの head のスクリプトで vizmock.com へ転送する。著作権表示は「vizmock」（All rights reserved）。

## 構成

- `index.html` トップ（「幾何公差とは」の説明と4つの種類・14の記号、14種類の公差の図と操作、各公差のページへのリンク、記入枠、データム、寸法公差との違い、TED、公差の組み合わせ、Ⓜ のページへのリンク、一覧表）
- `tol/<id>/index.html` 14種類の公差ごとのページ（`tools/gen-tol.js` で作る。手で直さない）。説明は `lab.js` の `C`・`NT` から、似た公差との違いは `gen-tol.js` の `REL` から。動く図は図鑑トップの HTML を写して同じ `lab.js` を使い、`body` の `data-tol` で公差を決める。図面での指示例（2D 図面と 3D モデル）は図鑑トップには置かず、`gen-tol.js` の `DWG` に持つ。`gen-tol.js` は図鑑トップの「4つの種類と14の記号」と「14種類の一覧」の表も、`<!-- gen-tol:... -->` の印の間に書き込む（検索エンジンが読めるよう JS ではなく HTML に書く）。`lab.js` の `C`・`NT`・図鑑トップの動く図の HTML・`REL` を変えたら `node tools/gen-tol.js` を実行する
- `mmc/index.html` 最大実体公差方式（ゲージピンと穴の図、Ⓜ の意味と使用例、図面での指示例）
- `parts/index.html` 部品で見る図面の指示例（7部品）
- `datum/index.html` なぜデータムが必要なのか（6自由度、データムの順番、測定のばらつき、公差域の向き、軸・穴のデータム）
- `mistakes/index.html` 間違えやすい指示の例（間違いと正しい指示の図を並べる）
- お問い合わせは `ion000/vizmock` の共通のページ（`vizmock.com/contact/`）。各ページのフッターから `contact/index.html?site=kikakousa` へ相対パスでリンクする（図鑑トップなら `../contact/...`、`tol/<id>/` なら `../../../contact/...`）。`?site=kikakousa` で「どのサイトについて」が図鑑になる。古い `/kikakousa/contact/` は `_redirects` で転送する
- `assets/js/common.js` 共通の部品（SVG生成 `S`/`sv`、記入枠 `fcf`、データム `dat`、TED `ted`、矢印・寸法、3D形状 `pr`/`cx3`、Ⓜ表示 `fixM`）
- `assets/js/lab.js` / `parts.js` / `datum.js` / `mmc.js` / `mistakes.js` 各ページのJS（`datum.js`・`mmc.js`・`mistakes.js` は `{ }` ブロックで囲んでいる）
- `assets/css/style.css` 全ページ共通のスタイル
- `assets/img/og/*.jpg` SNS で共有したときの画像（1200×630）。`node tools/gen-og.js`（Playwright）で作る。題名や公差を変えたら作り直す（入り口・プロフィールの画像は `ion000/vizmock` の `public/og.jpg`）
- `tools/` 開発用のスクリプト（公開しない）：`gen-tol.js`・`gen-og.js`・`mkpreview.py`

## 決まりごと

- ビルドなし、ライブラリなし。classic script で `common.js` を先に読み込み、トップレベルの const を各ページで共有する。
- パスはすべて相対パス（GitHub Pages のサブパスで動かすため）。例外は `404.html` で、どの深さの URL でも表示されるため `<base href="/kikakousa/">` を使う。ページを足したら `sitemap.xml`・`build.sh`・各ページの `nav.gnav` を更新し、head に古い URL からの転送スクリプト、canonical（`https://vizmock.com/kikakousa/...`）、og:image、構造化データを入れる。
- 3D は自前の SVG 描画（正投影、画家のアルゴリズム、裏面カリング）。半透明の公差域は不透明な色のタイルを `<g opacity=".15">` にまとめて最後に描く（タイルごとの透明度は色ムラの原因）。
- Ⓜ は絵文字を使わない（iPhone で崩れる）。SVG は丸＋M、HTML は `fixM()` で `<span class="mm">M</span>` に置き換える。
- 図の表記は JIS B 0021 / B 0023 に合わせる。データム三角形が寸法線の延長上なら軸線、外形線上なら面。穴やボスの軸線をデータムにするときは、直径の寸法線を描いてその延長上に付ける（円の外形線に付けない）。
- 位置度・輪郭度の指示例には、記入枠にあるデータムから形体までの TED を必ず描く。TED はデータムの側から測る（反対側の面から測らない）。
- 離れた複数の面を1つの公差域でまとめるときは、公差値の後ろに CZ を付ける（例：コネクタの端子の先端「0.1 CZ」）。CZ がなければ1つずつの指示になる。
- 図・説明文・3D モデルの寸法をそろえる（`parts.js` は 2D が `d2`、3D が `build`、説明が `calls`）。寸法の数字は、描いた図の縮尺とも合わせる（例：幅 120 に対する円弧は R75）。
- キー溝などの規格品の寸法は、規格の表の値を使う（φ18 の軸のキー溝は幅 6・深さ 3.5）。
- 寸法線には寸法補助線を付ける。
- 文字と線が重ならないように配置する。番号の丸や記入枠は引き出し線を避ける。
- UI の文言はやさしい日本語で書く。
- SEO：ページの題名は「調べられる言葉｜サイト名」の形にする（例：「平行度とは｜記号・公差域・図面の指示例｜幾何公差ビジュアル図鑑」）。題名に Ⓜ などの記号は入れない（MMC と書く）。各ページに og:image（`summary_large_image`）と構造化データ（BreadcrumbList）を入れる。

## 確認

- `node --check assets/js/*.js` で構文チェック。
- `python3 -m http.server` で開き、Playwright で PC（幅1200）とスマホ（幅390）のスクリーンショットを撮って確認する。
- 文字と線の重なりは `getPointAtLength` で線をたどり、`<text>` の範囲に入る点を検出する。
- ページを変更したら、言われなくてもプレビューのページ（claude.ai のアーティファクト、slug `3f479aa1-74fa-445a-8053-09adc28f8118`、題名「vizmock（プレビュー）」）も更新する。`python3 tools/mkpreview.py <出力フォルダ>` で本番の vizmock.com と同じ並び（一番上に入り口とプロフィール、`kikakousa/` に図鑑、`arasa/` に表面粗さNAVI、`machining/` に機械加工ビジュアル図鑑）のファイルを作り、変わったファイルを上げる（並びを変えたときは mode replace で全部）。入り口などは `ion000/vizmock`・`ion000/arasa`・`ion000/machining` のファイルを使うので、このリポジトリと同じフォルダに `vizmock`・`arasa`・`machining` として clone しておく（別の場所なら引数で渡す）。図鑑以外の絶対パスは、このスクリプトが相対パスに置き換える。LICENSE・robots.txt・sitemap.xml は上げない。

## 独自ドメイン（vizmock.com）

- ドメインは `vizmock.com`（Cloudflare で取得）。サイトごとにリポジトリと Worker を分けている：`vizmock.com/` の入り口・プロフィール・共通のお問い合わせ・404・sitemap.xml は `ion000/vizmock`（Worker「vizmock」、カスタムドメイン `vizmock.com`）、`vizmock.com/kikakousa/` がこの図鑑。分け方の表は `ion000/vizmock` の CLAUDE.md にある。
- 表面粗さNAVIは別のリポジトリ `ion000/arasa`（Worker「arasa」、ルート `vizmock.com/arasa*`）で公開している。このリポジトリでは扱わない。
- 公開は Cloudflare Workers（静的アセット、GitHub と連携して `main` へのプッシュで自動公開）。設定は `wrangler.jsonc`。Worker（名前 `kikakousa`）には、ダッシュボードでルート `vizmock.com/kikakousa*` をつないでいる（ルートは同じホスト名のカスタムドメインより優先される）。
- 公開するファイルは `build.sh` で `dist/kikakousa/` に並べる（Worker は URL のパスをそのまま受け取るため）。`_redirects` は `dist/` に置く（古い URL の転送）。CLAUDE.md などは公開しない。ページのフォルダを足したら `build.sh` にも足す。
- 図鑑の `404.html` は `<base href="/kikakousa/">`。GitHub Pages でも vizmock.com でも同じパスなので、そのまま動く。
- canonical と og:url は `https://vizmock.com/kikakousa/...`。検索エンジンに出す sitemap は `https://vizmock.com/sitemap.xml`（`ion000/vizmock` が持つ索引）で、図鑑のページはこのリポジトリの `sitemap.xml`（`https://vizmock.com/kikakousa/sitemap.xml`）に書く。
- 古い `ion000.github.io/kikakousa/` からは、各ページの head で `https://vizmock.com` ＋ 同じパスへ転送する（パスとハッシュを引き継ぐ）。

## まだ直していないもの（2026-12-30 の点検）

直したら、ここから消す。

- 段付きシャフト（`parts/`）：断面「A–A」がデータム A と同じ文字。「C–C」などに変え、見る向きの矢印とハッチングを足す。
- 位置度の指示例（`tol/pos/`）：記入枠が板の外形線に重なっている。板の外へ出す。
- TED と位置度の面積の説明：トップは「約 1.5 倍」、位置度のページは「約57%広く」。書き方をそろえる。
- `parts/`：幅1000前後でも図が横スクロールになるのに、案内（`.mh`）がスマホの幅でしか出ない。
- トップの題名の終わりに「｜vizmock」がない（ほかのサイトにはある）。
- 規格の状態の確認：JIS B 0021（1998年版）は改正の準備中、JIS B 0023 は廃止に着手する方針とされている。日本規格協会のサイト（2027年1月4日9時まで休止）で、いまの状態を確かめる。

## 載せないこと

- 会社が副業禁止なので、仕事の依頼の案内・料金・収益化に関する文言は載せない（お問い合わせの種類にも入れない）。広告を入れる話が出たら、就業規則の確認を先にすすめる。
- プロフィールには、本人から聞いたこと（機械設計、経験10年）とサイトから分かることだけを書く。経歴や気持ちを作って書かない。

## Git

- プッシュはユーザーが頼んだときだけ。
- コミットの名前は `Kazuki` / `ion000@users.noreply.github.com`。
