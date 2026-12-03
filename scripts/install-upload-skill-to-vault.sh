#!/usr/bin/env bash
# 把网站上传技能写进 Obsidian。只在主席的 Mac 上执行。
set -euo pipefail
VAULT="${MBCT_VAULT:-/Users/michaelzhou/Documents/迈创兄弟C&T知识库}"
if [ ! -d "$VAULT/04-AI系统与技能" ]; then
  echo "库里没有 04-AI系统与技能：$VAULT" >&2
  exit 2
fi
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/docs/skills/mbct-website-upload.md"
DEST="$VAULT/04-AI系统与技能/mbct-website-upload.md"
cp "$SRC" "$DEST"
wc -c "$DEST"
echo "已写入 $DEST"
