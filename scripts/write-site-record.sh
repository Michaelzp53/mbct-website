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

## 2026-12-04 03:18（北京时间）已上线

- 构建：Mac 上 \`npm run build:out\`，10421 个文件。中文《未来酒店》新句子 10 次，旧句 0 次。
- 上传：逐文件 rsync 中途断线，没有写入网站目录。随后改成单个压缩包，终端出现 \`PROMOTE_OK\`。
- 备份：\`/var/www/mbct/backup-20261204-030448\`
- 核对：首页、中英文《未来酒店》、中文知识库、中英文联系页都是 200。文件时间 2026-12-04 03:04（北京时间）。空 \`POST /api/contact\` 返回 400，接口仍在，没有写入咨询。
- 解压警告 \`LIBARCHIVE.xattr.com.apple.provenance\` 是 Mac 来源标记，服务器已跳过。
- 登录：主席 Mac 上 SSH 免密。没有单独的网站后台账号。不要把私钥放进这个库。
- 本记录对应提交：\`$SHA\`。源码包是这份提交，线上文件来自当天这次构建。

\`deploy/deploy-vps.sh\` 仍是逐文件同步。这次走完的是单压缩包，不是该脚本。
EOF
cp .cursor/rules/mbct-production-server.mdc "$DEST/01-正式站.md"
cat > "$DEST/02-本次上线-20261204.md" <<'EOF'
# 2026-12-04 上线核对

时间：2026-12-04 03:18（北京时间）终端出现 PROMOTE_OK。Nginx 配置测试通过。

| 地址 | 状态 | 结果 |
| --- | --- | --- |
| https://www.marvelbros.com/ | 200 | 已换成新包 |
| https://www.marvelbros.com/zh/topics/future-hotel | 200 | 新句子 10 次，旧句 0 次 |
| https://www.marvelbros.com/en/topics/future-hotel | 200 | Beyond four walls and a bed 10 次 |
| https://www.marvelbros.com/zh/knowledge | 200 | 文章列表在 |
| https://www.marvelbros.com/zh/contact | 200 | 表单在 |
| https://www.marvelbros.com/en/contact | 200 | 表单在 |
| POST /api/contact 空提交 | 400 | 接口仍在，没有写入咨询 |

文件时间 2026-12-04 03:04（北京时间），是构建时写进压缩包的时间。回滚目录：`/var/www/mbct/backup-20261204-030448`。
EOF
cat > "$DEST/03-朋友圈待发-20261204.md" <<'EOF'
# 朋友圈待发（2026-12-04）

主席手动发。本文件不代发。

今天迈创官网整包换上了自己的香港服务器，不再走原来的托管。《未来酒店》中英文页面已经改成同一句：酒店要越过一间房的边界。我打开正式站核对过，首页、这篇专题、知识库和联系页都是新文件。以后改页面，以这台服务器上的文件为准。
EOF
git archive --format=tar.gz --prefix="mbct-website-$SHA/" HEAD > "$DEST/源码/mbct-website-$SHA.tar.gz"
echo "已写入 $DEST"
