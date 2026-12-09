#!/usr/bin/env node
/* 幾何公差ビジュアル図鑑  © 2026 Kazuki Suzawa. All rights reserved. */
/* SNS で共有したときの画像（OGP 画像、1200×630）を Playwright で作る。
   出力：assets/img/og/*.png（図鑑のページ）と _root/og.jpg（vizmock.com の入り口・プロフィール）
   使い方：node tools/gen-og.js（Playwright が使える環境で） */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const R = path.join(__dirname, '..');
const lab = fs.readFileSync(path.join(R, 'assets/js/lab.js'), 'utf8');
const com = fs.readFileSync(path.join(R, 'assets/js/common.js'), 'utf8');
const grab = (src, start, end) => { const i = src.indexOf(start), j = src.indexOf(end, i); return src.slice(i + start.length - 1, j + end.length - 1) };
const C = Function('return ' + grab(lab, 'const C=[', '\n];'))();
const S = Function('return ' + grab(com, 'const S={', '};'))();
const sym = (id, c = '#15181c') => `<svg viewBox="0 0 24 24" width="230" height="230"><path d="${S[id][0]}" fill="none" stroke="${c}" stroke-width="1.6"/>${S[id][1] ? `<path d="${S[id][1]}" fill="${c}"/>` : ''}</svg>`;
const zone = `<svg viewBox="0 0 64 64" width="250" height="250"><path d="M12 32H52V51H12Z" fill="#e9ecf0" stroke="#15181c" stroke-width="2.4"/><rect x="9" y="23" width="46" height="12" fill="#e2401c" fill-opacity=".18" stroke="#e2401c" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M12 30C18 25 21 34 28 29S39 25 45 30 51 32 52 28" fill="none" stroke="#1450d8" stroke-width="3.4" stroke-linecap="round"/><path d="M46 9V20M46 38V49" stroke="#e2401c" stroke-width="1.8"/><path d="M46 22L43 16H49ZM46 36L43 42H49Z" fill="#e2401c"/></svg>`;
const datum = `<svg viewBox="0 0 64 64" width="250" height="250"><path d="M6 22H58" stroke="#15181c" stroke-width="3"/><path d="M20 22H44L32 36Z" fill="#15181c"/><path d="M32 36V42" stroke="#15181c" stroke-width="2.4"/><rect x="20" y="42" width="24" height="18" fill="#fff" stroke="#15181c" stroke-width="2.4"/><text x="32" y="56" text-anchor="middle" font-size="14" font-weight="900" fill="#15181c" font-family="Zen Kaku Gothic New">A</text></svg>`;
const mmc = `<svg viewBox="0 0 64 64" width="250" height="250"><circle cx="32" cy="32" r="24" fill="none" stroke="#15181c" stroke-width="3"/><text x="32" y="43" text-anchor="middle" font-size="30" font-weight="900" fill="#15181c" font-family="Zen Kaku Gothic New">M</text></svg>`;
const frame = `<svg viewBox="0 0 64 64" width="250" height="250"><g fill="#fff" stroke="#15181c" stroke-width="2"><rect x="4" y="24" width="16" height="16"/><rect x="20" y="24" width="24" height="16"/><rect x="44" y="24" width="16" height="16"/></g><path d="M7 32a5 5 0 1 0 10 0a5 5 0 1 0-10 0M12 26V38M6 32H18" fill="none" stroke="#15181c" stroke-width="1.6"/><text x="32" y="36" text-anchor="middle" font-size="9" font-weight="900" fill="#15181c" font-family="Zen Kaku Gothic New">φ0.1</text><text x="52" y="36" text-anchor="middle" font-size="9" font-weight="900" fill="#15181c" font-family="Zen Kaku Gothic New">A</text></svg>`;
const ng = `<svg viewBox="0 0 64 64" width="250" height="250"><circle cx="22" cy="32" r="16" fill="none" stroke="#e2401c" stroke-width="4"/><path d="M14 24L30 40M30 24L14 40" stroke="#e2401c" stroke-width="0"/><path d="M40 32L46 38L58 24" fill="none" stroke="#1450d8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 25L29 39M29 25L15 39" stroke="#e2401c" stroke-width="4" stroke-linecap="round"/></svg>`;

const page = ({ kicker, title, sub, art, small = false }) => `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@500;700;900&display=block" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;font-family:"Zen Kaku Gothic New",sans-serif;background:linear-gradient(135deg,#1c58e6,#0b2c86);color:#fff;display:grid;grid-template-columns:minmax(0,1fr) 360px;align-items:center;gap:40px;padding:72px}
.k{font-size:28px;font-weight:700;opacity:.8;margin-bottom:22px}.t{font-size:${small ? 64 : 84}px;font-weight:900;line-height:1.12;letter-spacing:-.01em}.s{font-size:30px;font-weight:500;margin-top:26px;opacity:.92;line-height:1.5;max-width:15em}
.u{position:absolute;left:72px;bottom:46px;font-size:24px;font-weight:700;opacity:.75}.a{width:360px;height:360px;border-radius:64px;background:#fff;display:grid;place-items:center;box-shadow:0 20px 50px rgba(0,0,0,.3)}</style></head>
<body><div><div class="k">${kicker}</div><div class="t">${title}</div><div class="s">${sub}</div></div><div class="a">${art}</div><div class="u">vizmock.com</div></body></html>`;

const K = '幾何公差ビジュアル図鑑';
const jobs = [
  ['_root/og.jpg', { kicker: 'vizmock', title: '機械設計を、<br>動く図で。', sub: '図面の記号や設計の考え方を、<br>動かせる図で確かめられるサイト', art: zone }],
  ['assets/img/og/top.jpg', { kicker: 'vizmock ｜ 図鑑', title: K, sub: '14種類の幾何公差を、公差域と<br>実際の形を重ねた図で解説', art: zone, small: true }],
  ['assets/img/og/datum.jpg', { kicker: K, title: 'データムとは', sub: 'なぜ必要か、順番の意味を<br>動く図で解説', art: datum }],
  ['assets/img/og/mmc.jpg', { kicker: K, title: '最大実体公差<br>方式とは', sub: '穴が大きいほど位置ずれを<br>許せるしくみを図で解説', art: mmc, small: true }],
  ['assets/img/og/parts.jpg', { kicker: K, title: '部品で見る<br>図面の指示例', sub: 'シャフト、ブラケット、ケースなど<br>7つの部品で解説', art: frame, small: true }],
  ['assets/img/og/mistakes.jpg', { kicker: K, title: '間違えやすい<br>幾何公差の指示', sub: '間違いと正しい指示を<br>10の例で見比べる', art: ng, small: true }],
  ...C.map(c => [`assets/img/og/tol-${c.id}.jpg`, { kicker: `${K} ｜ ${c.cat}`, title: `${c.nm}とは`, sub: `${c.what.split('。')[0]}。`, art: sym(c.id) }]),
];

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  fs.mkdirSync(path.join(R, 'assets/img/og'), { recursive: true });
  for (const [out, o] of jobs) {
    await p.setContent(page(o), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(R, out), type: 'jpeg', quality: 88 }); console.log(out);
  }
  await b.close();
})();
