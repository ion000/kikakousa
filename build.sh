#!/bin/sh
# Cloudflare（Worker「kikakousa」）で公開するファイルを dist に並べる。ビルドはなし。
#   dist/kikakousa/  ← 幾何公差ビジュアル図鑑（ページのフォルダを足したら、ここにも足す）
# vizmock.com/kikakousa* だけがこの Worker に届く（ルート）。入り口・プロフィールなどは ion000/vizmock が公開する。
set -e
rm -rf dist
mkdir -p dist/kikakousa
cp -r index.html 404.html robots.txt sitemap.xml LICENSE assets datum parts mistakes mmc tol dist/kikakousa/
cp _redirects dist/   # 古い URL からの転送（Workers の静的アセットが読む。図鑑のお問い合わせ → /contact/）
