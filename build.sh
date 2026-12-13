#!/bin/sh
# Cloudflare（vizmock.com）で公開するファイルを dist に並べる。ビルドはなし。
#   dist/            ← _root/ の中身（vizmock.com の入り口、404、robots.txt、sitemap.xml）
#   dist/kikakousa/  ← 幾何公差ビジュアル図鑑（ページのフォルダを足したら、ここにも足す）
#   dist/arasa/      ← 表面粗さの決め方（別のリポジトリ ion000/arasa の index.html を、公開のたびに取ってくる）
set -e
rm -rf dist
mkdir -p dist/kikakousa dist/arasa
cp -r _root/. dist/
cp -r index.html 404.html robots.txt sitemap.xml LICENSE assets datum parts mistakes mmc contact tol dist/kikakousa/

# 表面粗さの決め方：取ってこられなければ公開をやめる（前の公開がそのまま残る）
rm -rf .arasa-src
git clone --depth 1 https://github.com/ion000/arasa .arasa-src
node tools/add-arasa.js .arasa-src/index.html dist/arasa/index.html
rm -rf .arasa-src
