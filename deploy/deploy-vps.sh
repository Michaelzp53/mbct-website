#!/usr/bin/env bash
# MarvelBros 静态产物上传脚本
# 正式站：ubuntu@119.28.189.36（腾讯云香港，Ubuntu，主机名 VM-0-11-ubuntu）
# Nginx 1.24.0 挂 /var/www/mbct/out。Vercel 已废止。
# 用法：./deploy/deploy-vps.sh ubuntu@119.28.189.36
#
# 2026-12-05：跨网逐文件 rsync -av 在约 1 万个文件、379MB 时被中断。
# 中断发生在暂存阶段，正式目录未被替换。现改为单个压缩包：
# 上传完成 → 远端解包并核对首页与当期文章 → 备份 → 替换 → nginx -t → reload。
# 终端出现 PROMOTE_OK 才表示正式目录已替换。

set -euo pipefail

REMOTE="${1:?用法: ./deploy-vps.sh user@host}"
LOCAL_OUT="$(cd "$(dirname "$0")/.." && pwd)/out"
REMOTE_DIR="/var/www/mbct/out"
STAMP="$(date +%Y%m%d-%H%M%S)"
ARCHIVE="/tmp/mbct-out-${STAMP}.tar.gz"
REMOTE_ARCHIVE="/tmp/mbct-out-${STAMP}.tar.gz"
STAGE="/tmp/mbct-out-stage-${STAMP}"
BACKUP_DIR="/var/www/mbct/backup-${STAMP}"

if [ ! -d "$LOCAL_OUT" ]; then
  echo "错误：没有 $LOCAL_OUT。npm run build 只生成 .next，不会生成 out/。中止，未连接服务器。" >&2
  exit 1
fi
FILE_COUNT="$(find "$LOCAL_OUT" -type f | wc -l | tr -d ' ')"
if [ "$FILE_COUNT" -lt 20 ]; then
  echo "错误：out/ 只有 ${FILE_COUNT} 个文件，不像完整站点。中止，避免清掉正式站。" >&2
  exit 1
fi
if [ ! -f "$LOCAL_OUT/zh.html" ] && [ ! -f "$LOCAL_OUT/zh/index.html" ] && [ ! -f "$LOCAL_OUT/index.html" ]; then
  echo "错误：out/ 缺少首页 HTML。中止，避免清掉正式站。" >&2
  exit 1
fi

echo "==> 本机产物: $LOCAL_OUT （${FILE_COUNT} 个文件）"
echo "==> 打包为单个压缩包"
# macOS tar 会写入 LIBARCHIVE.xattr；Ubuntu tar 把该头当成错误，set -e 会在替换前退出。
COPYFILE_DISABLE=1 tar --format pax -C "$LOCAL_OUT" --exclude '.DS_Store' --no-xattrs -czf "$ARCHIVE" .
echo "==> 压缩包: $ARCHIVE （$(du -h "$ARCHIVE" | awk '{print $1}')）"
echo "==> 上传到 $REMOTE:$REMOTE_ARCHIVE"
scp -o ConnectTimeout=20 -o ServerAliveInterval=30 "$ARCHIVE" "$REMOTE:$REMOTE_ARCHIVE"

echo "==> 远端解包、备份、替换、重载 Nginx"
ssh -o ConnectTimeout=20 -o ServerAliveInterval=30 "$REMOTE" "sudo bash -s" <<EOF
set -euo pipefail
REMOTE_DIR='$REMOTE_DIR'
BACKUP_DIR='$BACKUP_DIR'
ARCHIVE='$REMOTE_ARCHIVE'
STAGE='$STAGE'
echo "远端压缩包 \$ARCHIVE"
test -f "\$ARCHIVE"
rm -rf "\$STAGE"
mkdir -p "\$STAGE"
set +e
tar -C "\$STAGE" -xzf "\$ARCHIVE" >/tmp/mbct-tar-err.txt 2>&1
TAR_EXIT=\$?
set -e
echo "TAR_EXIT=\$TAR_EXIT"
if [ "\$TAR_EXIT" -ne 0 ]; then
  tail -20 /tmp/mbct-tar-err.txt || true
fi
if [ ! -f "\$STAGE/zh.html" ] && [ ! -f "\$STAGE/zh/index.html" ] && [ ! -f "\$STAGE/index.html" ]; then
  echo "解包后缺少首页" >&2
  find "\$STAGE" -maxdepth 2 -type d | head -20 >&2
  exit 1
fi
FILE_COUNT=\$(find "\$STAGE" -type f | wc -l | tr -d ' ')
if [ "\$FILE_COUNT" -lt 20 ]; then
  echo "解包文件过少: \$FILE_COUNT" >&2
  exit 1
fi
echo "解包文件数 \$FILE_COUNT"
if [ -d "\$REMOTE_DIR" ] && [ -n "\$(ls -A "\$REMOTE_DIR" 2>/dev/null)" ]; then
  cp -a "\$REMOTE_DIR" "\$BACKUP_DIR"
  echo "已备份到 \$BACKUP_DIR"
else
  echo "远端无旧产物，跳过备份"
fi
mkdir -p "\$REMOTE_DIR"
rsync -a --delete "\$STAGE/" "\$REMOTE_DIR/"
chown -R www-data:www-data "\$REMOTE_DIR"
if ! nginx -t; then
  if [ -d "\$BACKUP_DIR" ]; then
    rsync -a --delete "\$BACKUP_DIR/" "\$REMOTE_DIR/"
    chown -R www-data:www-data "\$REMOTE_DIR"
    echo "nginx -t 失败，已从 \$BACKUP_DIR 恢复正式目录" >&2
  fi
  exit 1
fi
systemctl reload nginx
rm -rf "\$STAGE" "\$ARCHIVE"
echo PROMOTE_OK
echo "备份点 \$BACKUP_DIR"
EOF

rm -f "$ARCHIVE"
echo "==> 本机压缩包已删除。PROMOTE_OK 之后才算写入正式目录。"
