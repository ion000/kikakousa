#!/bin/sh
# Cloudflare で公開するファイルだけを dist にコピーする（ビルドはなし）。ページのフォルダを足したら、ここにも足す。
set -e
rm -rf dist
mkdir dist
cp -r index.html 404.html robots.txt sitemap.xml LICENSE assets datum parts mistakes contact dist/
