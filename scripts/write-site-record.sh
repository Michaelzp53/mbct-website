#!/usr/bin/env bash
# 把现行正式站记录写进 Obsidian。只在主席的 Mac 上执行。
# 云端没有这个库，也没有 SSH 私钥。不写密码、不写密钥。
set -euo pipefail
VAULT="${MBCT_VAULT:-/Users/michaelzhou/Documents/迈创兄弟C&T知识库}"
DEST="$VAULT/01-MBCT发布与运营/MBCT网络发布/MBCT网站资料-20261204"
if [ ! -d "$VAULT" ]; then
  echo "库不在这台机器：$VAULT" >&2
  exit 2
fi
mkdir -p "$DEST/源码"
cd "$(dirname "$0")/.."
SHA="$(git rev-parse --short HEAD)"
cat > "$DEST/00-索引.md" <<EOF
# MBCT 网站资料（2026-12-04）

正式站不在 Vercel。主机 \`ubuntu@119.28.189.36\`，腾讯云香港，主机名 \`VM-0-11-ubuntu\`。Nginx 1.24.0 挂 \`/var/www/mbct/out\`。

- 生成静态目录：\`npm run build:out\`
- 上传：\`./deploy/deploy-vps.sh ubuntu@119.28.189.36\`
- 上线：中英栏目页 curl 都是 200，文章页能看到当期标题
- 登录：主席 Mac 上 SSH 免密。没有单独的网站后台账号。不要把私钥放进这个库。
- 本记录对应提交：\`$SHA\`
EOF
cp .cursor/rules/mbct-production-server.mdc "$DEST/01-正式站.md"
git archive --format=tar.gz --prefix="mbct-website-$SHA/" HEAD > "$DEST/源码/mbct-website-$SHA.tar.gz"
echo "已写入 $DEST"
