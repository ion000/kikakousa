#!/bin/sh
# Cloudflare（Worker「kikakousa」）で公開するファイルを dist に並べる。ビルドはなし。
#   dist/kikakousa/  ← 幾何公差ビジュアル図鑑（ページのフォルダを足したら、ここにも足す）
# vizmock.com/kikakousa* だけがこの Worker に届く（ルート）。入り口・プロフィールなどは ion000/vizmock が公開する。
set -e
rm -rf dist
mkdir -p dist/kikakousa
cp -r index.html 404.html robots.txt sitemap.xml LICENSE assets datum parts mistakes mmc contact tol dist/kikakousa/
