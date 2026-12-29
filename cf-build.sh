#!/bin/bash
# Cloudflare Pages 的建置脚本（Kris 2026-12-05）：把网站要用的文件放进 dist/。
# 游戏 = game.html + code/（程序）+ 图片和声音的 js；拆开是因为 Cloudflare Pages 每个文件最多 25 MB。
set -e
rm -rf dist && mkdir dist
cp index.html game.html assets.js cries.js music.js music2.js dist/
cp -r bgm sfx code dist/
echo "dist 准备好了："; du -sh dist
