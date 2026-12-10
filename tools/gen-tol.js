#!/usr/bin/env node
/* 幾何公差ビジュアル図鑑  © 2026 Kazuki Suzawa. All rights reserved. */
/* 14種類の公差ごとのページ（tol/<id>/index.html）を作る。
   説明の文章は assets/js/lab.js の C（公差のデータ）と NT（図面の指示の説明）から、記号は common.js の S から取る。
   C や NT を変えたら、もう一度 `node tools/gen-tol.js` を実行する。 */
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const lab = fs.readFileSync(path.join(R, 'assets/js/lab.js'), 'utf8');
const com = fs.readFileSync(path.join(R, 'assets/js/common.js'), 'utf8');
const grab = (src, start, end) => { const i = src.indexOf(start), j = src.indexOf(end, i); if (i < 0 || j < 0) throw new Error('not found: ' + start); return src.slice(i + start.length - 1, j + end.length - 1) };
const C = Function('return ' + grab(lab, 'const C=[', '\n];'))();
const NT = Function('return ' + grab(lab, 'const NT={', '};'))();
const S = Function('return ' + grab(com, 'const S={', '};'))();
const sv = id => `<svg class="sym" viewBox="0 0 24 24" aria-hidden="true"><path d="${S[id][0]}" fill="none" stroke="currentColor" stroke-width="1.8"/>${S[id][1] ? `<path d="${S[id][1]}" fill="currentColor"/>` : ''}</svg>`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const byId = Object.fromEntries(C.map(c => [c.id, c]));

/* 似た公差との違い（[相手の id, 違いの説明]） */
const REL = {
  straight: [['flat', '真直度は1本の線（表面の母線や軸線）を見ます。平面度は面全体の平らさを見ます。'], ['cyl', '円筒度は、真直度・真円度・テーパをまとめて、円筒面全体を規制します。']],
  flat: [['straight', '真直度は面の上の1本の線だけを見ます。平面度は面全体です。'], ['para', '平行度は、平らさに加えてデータムに対する向きも決めます。平行度に収まれば、平面度も同じ値以内に収まります。']],
  round: [['cyl', '真円度は1つの断面ごとに見ます。円筒度は円筒面全体を一度に見ます。'], ['crun', '円周振れは、データム軸まわりに回したときのぶれです。真円度の誤差に、軸のずれ（偏心）も加わります。']],
  cyl: [['round', '真円度は1つの断面の丸さだけを見ます。'], ['trun', '全振れはデータム軸を基準にするので、円筒度に加えて軸のずれも含めて規制します。']],
  lprof: [['sprof', '面の輪郭度は、奥行きも含めた面全体を一度に見ます。線の輪郭度は断面ごとの線だけです。'], ['straight', '真直度はまっすぐな線を見ます。線の輪郭度は、TED で決めた曲線に沿っているかを見ます。']],
  sprof: [['lprof', '線の輪郭度は、断面ごとの線だけを見ます。'], ['flat', '平面度は平らな面を見ます。面の輪郭度は、TED や CAD データで決めた曲面に沿っているかを見ます。']],
  para: [['flat', '平面度はデータムを使わず、平らさだけを見ます。'], ['perp', '直角度は、データムに対して 90° の向きを規制します。'], ['angle', '傾斜度は、TED で決めた 0°・90° 以外の角度を規制します。']],
  perp: [['para', '平行度は、データムに対して平行（0°）の向きを規制します。'], ['angle', '傾斜度は、TED で決めた 0°・90° 以外の角度を規制します。']],
  angle: [['para', '角度が 0°（平行）のときは平行度を使います。'], ['perp', '角度が 90° のときは直角度を使います。']],
  pos: [['coax', '同軸度は、軸線がデータム軸線と一直線上にあるかを見ます。'], ['sym', '対称度は、中心平面がデータムの中心平面と一致しているかを見ます。']],
  coax: [['pos', '位置度は、TED で決めた位置（真位置）からのずれを見ます。同軸度は、データム軸線と同じ位置からのずれです。'], ['crun', '円周振れは回したときのぶれなので、軸のずれに加えて真円度の誤差も含みます。']],
  sym: [['coax', '同軸度は軸線を、対称度は中心平面を対象にします。'], ['pos', '位置度でも、中心平面の位置を TED で規制できます。']],
  crun: [['trun', '全振れは、ゲージを軸方向にも動かして表面全体を見ます。円周振れは断面ごとです。'], ['round', '真円度はデータムを使わず、断面の丸さだけを見ます。']],
  trun: [['crun', '円周振れは、断面ごとに回したときのぶれを見ます。'], ['cyl', '円筒度はデータムを使わず、円筒面の形だけを見ます。']],
};

/* 図鑑トップの動く図の部分を、そのまま使う（選ぶボタン・説明のカード・リンク・注記は除く） */
const top = fs.readFileSync(path.join(R, 'index.html'), 'utf8');
/* 図面での指示例（2D の図面と 3D モデル）。図鑑トップには置かず、公差ごとのページだけに置く */
const DWG = '<h3 class="dh">図面での指示例</h3>\n<div class="dwg"><figure class="sheet"><svg id="d2" viewBox="0 0 400 260" role="img" aria-label="図面の指示例"></svg><figcaption>図面（2D）</figcaption></figure><figure class="sheet"><div class="fig" id="f3"><svg id="d3" role="img" aria-label="3Dモデルの指示例"></svg></div><figcaption>3Dモデル（ドラッグで回転）</figcaption></figure></div>\n';
const vEnd = top.indexOf('</div>\n</div></section>', top.indexOf('<div class="head">'));
let viewer = top.slice(top.indexOf('<div class="head">'), vEnd);
viewer = viewer.replace('<div class="ex" id="ex"></div>\n', '').replace(/<p style="margin:14px 0 0"><a id="more"[^\n]*\n/, '');
if (viewer.includes('id="ex"') || viewer.includes('id="more"') || viewer.includes('id="d2"')) throw new Error('viewer slice');
viewer += DWG;

const head = top.slice(0, top.indexOf('<title>'));
const gnav = top.slice(top.indexOf('<nav class="gnav"'), top.indexOf('</nav>', top.indexOf('<nav class="gnav"')) + 6)
  .replace(/ aria-current="page"/g, '').replace(/href="(?!https?:)([^"]*)"/g, 'href="../../$1"');
const footer = top.slice(top.indexOf('<footer'), top.indexOf('</footer>') + 9).replace(/href="(?!https?:)([^"]*)"/g, 'href="../../$1"');

const first = s => s.split('。')[0];
for (const [i, c] of C.entries()) {
  const url = `https://vizmock.com/kikakousa/tol/${c.id}/`;
  const title = `${c.nm}とは｜記号・公差域・図面の指示例｜幾何公差ビジュアル図鑑`;
  const desc = `${c.nm}（${c.cat}）は、${first(c.what)}を決める幾何公差です。公差域は${c.zs}。記号、データム、図面での指示例、よく使う場所を、動かせる図で解説します。`;
  const og = `https://vizmock.com/kikakousa/assets/img/og/tol-${c.id}.jpg`;
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'vizmock', item: 'https://vizmock.com/' },
    { '@type': 'ListItem', position: 2, name: '幾何公差ビジュアル図鑑', item: 'https://vizmock.com/kikakousa/' },
    { '@type': 'ListItem', position: 3, name: c.nm, item: url }] };
  const prev = C[(i + C.length - 1) % C.length], next = C[(i + 1) % C.length];
  const frame = `<div class="bigframe" aria-label="${esc(c.nm)}の記入枠の例"><span>${sv(c.id)}</span><span>${c.phi ? 'φ' : ''}t</span>${c.dat.map(d => `<span>${d}</span>`).join('')}</div>`;
  const rel = (REL[c.id] || []).map(([o, t]) => `<li><a href="../${o}/index.html"><b>${byId[o].nm}</b></a>${sv(o)}<span>${t}</span></li>`).join('');
  const all = C.map(x => `<a href="../${x.id}/index.html"${x.id == c.id ? ' aria-current="page"' : ''}>${sv(x.id)}${x.nm}</a>`).join('');
  const html = `${head.replace('</title>', '')}<title>${title}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:locale" content="ja_JP">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../../assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;500;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../../assets/css/style.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body data-tol="${c.id}">
${gnav}
<header class="band"><div class="in">
<nav class="crumb" aria-label="現在の場所"><a href="../../../index.html">vizmock</a><span>›</span><a href="../../index.html">幾何公差ビジュアル図鑑</a><span>›</span><span>${c.nm}</span></nav>
<h1>${c.nm}とは</h1>
<p>${c.cat}（データム：${c.ds}）。${c.what}</p>
<div class="tol-hf">${frame}</div>
</div></header>
<main>
<section class="band" id="lab"><div class="in">
${viewer}</div></section>

<section class="band alt" id="about"><div class="in">
<h2>${c.nm}の基本</h2>
<dl class="tol-dl">
<div><dt>規制するもの</dt><dd>${c.what}</dd></div>
<div><dt>公差域</dt><dd>${c.zone}</dd></div>
<div><dt>データム</dt><dd>${c.ds}</dd></div>
<div><dt>測る値</dt><dd>${c.err}</dd></div>
<div><dt>よく使う場所</dt><dd>${c.use}</dd></div>
<div><dt>ポイント</dt><dd>${c.tip}</dd></div>
</dl>
<h3 class="dh">図面での指示のしかた</h3>
<p style="max-width:46em;margin:0">${NT[c.id]}</p>
</div></section>

<section class="band" id="related"><div class="in">
<h2>似た公差との違い</h2>
<ul class="tol-rel">${rel}</ul>
<h3 class="dh">14種類の幾何公差</h3>
<nav class="tol-all" aria-label="14種類の幾何公差">${all}</nav>
<p class="tol-pn"><a href="../${prev.id}/index.html">← ${prev.nm}</a><a href="../../index.html#list">一覧表へ</a><a href="../${next.id}/index.html">${next.nm} →</a></p>
</div></section>
</main>
${footer}
<script src="../../assets/js/common.js"></script>
<script src="../../assets/js/lab.js"></script>
</body>
</html>
`;
  const dir = path.join(R, 'tol', c.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log('tol/' + c.id + '/index.html', title.length);
}

/* 図鑑トップ（index.html）の「4つの種類と14の記号」と「14種類の一覧」を、C から作って書き込む */
{
  const CATD = {
    '形状公差': 'データムを使わず、形そのもの（まっすぐ・平ら・丸い など）を決めます。輪郭度はデータムを付けると、向きや位置も決めます。',
    '姿勢公差': 'データムに対する向き（平行・直角・決めた角度）を決めます。',
    '位置公差': 'データムに対する位置（決めた位置・同じ軸・左右対称）を決めます。',
    '振れ公差': 'データム軸のまわりに回したときの、ぶれの大きさを決めます。',
  };
  const cats = [...new Set(C.map(c => c.cat))];
  const catsHtml = '<div class="kc">' + cats.map(g => `<div class="kc-g"><b>${g}</b><p>${CATD[g]}</p><ul>` +
    C.filter(c => c.cat == g).map(c => `<li><a href="tol/${c.id}/index.html">${sv(c.id)}${c.nm}</a></li>`).join('') + '</ul></div>').join('') + '</div>';
  const table = C.map(c => `<tr><td data-l="分類">${c.cat}</td><td data-l="記号">${sv(c.id)}</td><td data-l="名称"><b><a href="tol/${c.id}/index.html">${c.nm}</a></b></td><td data-l="データム">${c.ds}</td><td data-l="公差域">${c.zs}</td></tr>`).join('\n');
  const put = (src, key, body) => {
    const a = `<!-- gen-tol:${key}:start -->`, b = `<!-- gen-tol:${key}:end -->`, i = src.indexOf(a), j = src.indexOf(b);
    if (i < 0 || j < 0) throw new Error('marker ' + key);
    return src.slice(0, i + a.length) + '\n' + body + '\n' + src.slice(j);
  };
  let t = fs.readFileSync(path.join(R, 'index.html'), 'utf8');
  t = put(put(t, 'cats', catsHtml), 'table', table);
  fs.writeFileSync(path.join(R, 'index.html'), t);
  console.log('index.html（種類ごとの記号、一覧表）');
}
