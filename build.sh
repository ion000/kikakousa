#!/bin/sh
# Cloudflare（vizmock.com）で公開するファイルを dist に並べる。ビルドはなし。
#   dist/            ← _root/ の中身（vizmock.com の入り口、404、robots.txt、sitemap.xml）
#   dist/kikakousa/  ← 幾何公差ビジュアル図鑑（ページのフォルダを足したら、ここにも足す）
#   dist/arasa/      ← 表面粗さの決め方（別のリポジトリ ion000/arasa の index.html を、公開のたびに取ってくる。版は arasa.ref）
set -e
rm -rf dist
mkdir -p dist/kikakousa dist/arasa
cp -r _root/. dist/
cp -r index.html 404.html robots.txt sitemap.xml LICENSE assets datum parts mistakes mmc contact tol dist/kikakousa/

# 表面粗さの決め方：取ってこられなければ公開をやめる（前の公開がそのまま残る）
rm -rf .arasa-src
git clone --depth 1 https://github.com/ion000/arasa .arasa-src
# arasa.ref（.github/workflows/sync-arasa.yml が書く）に版が記録されていれば、その版を使う
if [ -s arasa.ref ]; then
  ref=$(cat arasa.ref)
  if [ "$(git -C .arasa-src rev-parse HEAD)" != "$ref" ]; then
    git -C .arasa-src fetch --depth 1 origin "$ref" && git -C .arasa-src checkout -q FETCH_HEAD
  fi
fi
node tools/add-arasa.js .arasa-src/index.html dist/arasa/index.html
rm -rf .arasa-src
