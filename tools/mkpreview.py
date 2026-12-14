#!/usr/bin/env python3
"""プレビュー（claude.ai のアーティファクト）に上げるファイルを、本番の vizmock.com と同じ並びで作る。

使い方: python3 tools/mkpreview.py <出力フォルダ> [<ion000/vizmock の public>] [<ion000/arasa のフォルダ>] [<ion000/machining のフォルダ>]

- 一番上に入り口とプロフィール（ion000/vizmock の public/。省略時は、このリポジトリと並べて置いた ../vizmock/public）、
  kikakousa/ に図鑑（build.sh で作った dist/kikakousa/）、arasa/ に表面粗さNAVI（ion000/arasa の build.sh で作った dist/arasa/。
  省略時は ../arasa。見つからなければ入れない）、machining/ に機械加工ビジュアル図鑑（ion000/machining の build.sh で作った dist/machining/。
  省略時は ../machining。見つからなければ入れない）を並べる。
- 図鑑以外のページは `/kikakousa/...` のような絶対パスなので、プレビューの中で開けるよう相対パスに置き換える。
  フォルダで終わるリンクには index.html を付ける。
- 一番上の index.html の <title> の直後に <meta name="claude:search"> を足す（プレビューだけ。リポジトリには入れない）。
- 404.html はプレビューでは使わないので入れない。
"""
import os, re, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.abspath(sys.argv[1])
TOP = os.path.abspath(sys.argv[2]) if len(sys.argv) > 2 else os.path.join(os.path.dirname(ROOT), 'vizmock', 'public')
ARASA = os.path.abspath(sys.argv[3]) if len(sys.argv) > 3 else os.path.join(os.path.dirname(ROOT), 'arasa')
MACH = os.path.abspath(sys.argv[4]) if len(sys.argv) > 4 else os.path.join(os.path.dirname(ROOT), 'machining')
SEARCH = ('<meta name="claude:search" content="機械設計の考え方を動く図で学べるサイト vizmock のプレビュー。'
          '幾何公差ビジュアル図鑑（14種類の公差、データム、TED、最大実体公差方式、部品の図面例、間違えやすい指示の例）と、'
          'プロフィールのページを見られる。公差域と実際の形を重ねた図を、スライダーやドラッグで動かして確かめられる。">')

if not os.path.isfile(os.path.join(TOP, 'index.html')):
    sys.exit('入り口のファイルが見つからない: %s（ion000/vizmock の public/ を2つめの引数で渡す）' % TOP)

subprocess.run(['sh', 'build.sh'], cwd=ROOT, check=True)
if os.path.isdir(OUT):
    shutil.rmtree(OUT)
shutil.copytree(TOP, OUT)
shutil.copytree(os.path.join(ROOT, 'dist', 'kikakousa'), os.path.join(OUT, 'kikakousa'))
if os.path.isfile(os.path.join(ARASA, 'build.sh')):
    subprocess.run(['sh', 'build.sh'], cwd=ARASA, check=True)
    shutil.copytree(os.path.join(ARASA, 'dist', 'arasa'), os.path.join(OUT, 'arasa'))
if os.path.isfile(os.path.join(MACH, 'build.sh')):
    subprocess.run(['sh', 'build.sh'], cwd=MACH, check=True)
    shutil.copytree(os.path.join(MACH, 'dist', 'machining'), os.path.join(OUT, 'machining'))
for f in ['404.html', os.path.join('kikakousa', '404.html')]:
    p = os.path.join(OUT, f)
    if os.path.exists(p):
        os.remove(p)


def conv(s, up):
    """絶対パスのリンクを、プレビューの一番上から up だけ上がる相対パスに置き換える。"""
    def fix(m):
        attr, url = m.group(1), m.group(2)
        if not url.startswith('/') or url.startswith('//'):
            return m.group(0)
        path, sep, frag = url.partition('#')
        path, qs, query = path.partition('?')
        rel = up + path.lstrip('/')
        if rel == '' or rel.endswith('/'):
            rel += 'index.html'
        return '%s="%s%s%s%s%s"' % (attr, rel, qs, query, sep, frag)
    return re.sub(r'(href|src)="([^"]*)"', fix, s)


# 図鑑以外のページ（入り口・プロフィール・お問い合わせ・表面粗さ・機械加工ビジュアル図鑑）
for dp, dn, fn in os.walk(OUT):
    if os.path.relpath(dp, OUT).split(os.sep)[0] == 'kikakousa':
        continue
    for name in fn:
        if not name.endswith('.html'):
            continue
        p = os.path.join(dp, name)
        depth = 0 if os.path.relpath(dp, OUT) == '.' else len(os.path.relpath(dp, OUT).split(os.sep))
        s = open(p, encoding='utf-8').read()
        s = conv(s, '../' * depth)
        if p == os.path.join(OUT, 'index.html'):
            s = s.replace('</title>', '</title>\n' + SEARCH, 1)
        open(p, 'w', encoding='utf-8').write(s)

for dp, dn, fn in sorted(os.walk(OUT)):
    for name in sorted(fn):
        print(os.path.relpath(os.path.join(dp, name), OUT))
