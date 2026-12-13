#!/bin/sh
# Cloudflare（vizmock.com）で公開するファイルを dist に並べる。ビルドはなし。
#   dist/            ← _root/ の中身（vizmock.com の入り口、404、robots.txt、sitemap.xml）
#   dist/kikakousa/  ← 幾何公差ビジュアル図鑑（ページのフォルダを足したら、ここにも足す）
set -e
rm -rf dist
mkdir -p dist/kikakousa
cp -r _root/. dist/
cp -r index.html 404.html robots.txt sitemap.xml LICENSE assets datum parts mistakes mmc contact tol dist/kikakousa/
