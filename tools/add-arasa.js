#!/usr/bin/env node
/* 幾何公差ビジュアル図鑑  © 2026 Kazuki Suzawa. All rights reserved. */
/* 表面粗さの決め方（別のリポジトリ ion000/arasa の index.html）を、vizmock.com/arasa/ で公開するために整える。
   build.sh から呼ぶ：node tools/add-arasa.js <arasa の index.html> <出力先の index.html>
   arasa 側のファイルは変えず、公開する写しにだけ次を足す：
   - canonical・description・OGP・構造化データ（vizmock.com/arasa/ として検索や SNS に出すため）
   - いちばん下に、vizmock のトップへ戻るリンク */
const fs = require('fs');
const [src, out] = process.argv.slice(2);
let s = fs.readFileSync(src, 'utf8');
const URL = 'https://vizmock.com/arasa/';
const TITLE = '表面粗さの決め方｜Ra の選び方と図面の書き方｜vizmock';
const DESC = '図面に指定する表面粗さ（Ra）の決め方を、設計者向けにまとめた早見サイト。3つの質問や用途の一覧から推奨 Ra と加工方法の目安がわかり、粗さのものさし、Ra・Rz などの換算表、JIS B 0031 による図面への書き方も図で確かめられます。';
const esc = t => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'vizmock', item: 'https://vizmock.com/' },
  { '@type': 'ListItem', position: 2, name: '表面粗さの決め方', item: URL }] };
const head = [
  `<meta name="description" content="${esc(DESC)}">`,
  `<link rel="canonical" href="${URL}">`,
  `<meta property="og:type" content="website">`,
  `<meta property="og:title" content="${esc(TITLE)}">`,
  `<meta property="og:description" content="${esc(DESC)}">`,
  `<meta property="og:url" content="${URL}">`,
  `<meta property="og:image" content="https://vizmock.com/og.jpg">`,
  `<meta property="og:locale" content="ja_JP">`,
  `<meta name="twitter:card" content="summary_large_image">`,
  `<link rel="icon" href="/kikakousa/assets/img/favicon.svg" type="image/svg+xml">`,
  `<script type="application/ld+json">${JSON.stringify(ld)}</script>`,
].join('\n');
if (!/<title>[^<]*<\/title>/.test(s) || !s.includes('</head>') || !s.includes('</body>')) throw new Error('arasa の index.html の形が想定と違う');
s = s.replace(/<title>[^<]*<\/title>/, `<title>${TITLE}</title>`);
s = s.replace(/<meta name="description"[^>]*>\n?/g, '').replace(/<link rel="canonical"[^>]*>\n?/g, '');
s = s.replace('</head>', head + '\n</head>');
s = s.replace(/<\/body>(?![\s\S]*<\/body>)/, '<p style="margin:28px 0 36px;text-align:center;font-size:14px"><a href="/" style="color:inherit">vizmock のトップへ</a>　<a href="/kikakousa/contact/index.html" style="color:inherit">お問い合わせ</a></p>\n</body>');
fs.writeFileSync(out, s);
console.log('arasa →', out);
