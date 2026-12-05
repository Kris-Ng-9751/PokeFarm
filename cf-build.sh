#!/bin/bash
# Cloudflare Pages 的建置脚本（Kris 2026-12-05）：把网站要用的文件放进 dist/。
# 单文件版「我的宝可梦牧场.html」有 46 MB，超过 Cloudflare Pages 每个文件 25 MB 的上限，所以不放进去（游戏用拆开的 game.html + js）。
set -e
rm -rf dist && mkdir dist
cp index.html game.html assets.js cries.js digi.js music.js music2.js dist/
cp -r bgm sfx dist/
echo "dist 准备好了："; du -sh dist
