#!/usr/bin/env bash
# MarvelBros 静态产物上传脚本
# 正式站：ubuntu@119.28.189.36（腾讯云香港，Ubuntu，主机名 VM-0-11-ubuntu）
# 主席 2026-12-04 本机实测：SSH 免密直连成功；/var/www/mbct/out 存在；
# www.marvelbros.com 与裸域都解析到这台；Nginx 1.24.0 直接挂这个目录。
# 用法：
#   chmod +x deploy/deploy-vps.sh
#   ./deploy/deploy-vps.sh ubuntu@119.28.189.36
# 脚本先备份到 /var/www/mbct/backup-<时间戳>，再 rsync --delete 到 /var/www/mbct/out，
# 然后 chown www-data、nginx -t、reload。
# 上线判据：中英栏目页 curl 都是 200，且文章页能看到当期标题。Git 推送不算上线。
# 2026-12-04 主席确认：Vercel 已废止，网站已整体迁出。不要执行 npx vercel --prod。
# 生成 out/：npm run build:out。npm run build 只生成 .next。

set -euo pipefail

REMOTE="${1:?用法: ./deploy-vps.sh user@host}"
LOCAL_OUT="$(cd "$(dirname "$0")/.." && pwd)/out"
REMOTE_DIR="/var/www/mbct/out"

if [ ! -d "$LOCAL_OUT" ]; then
  echo "错误：没有 $LOCAL_OUT。先执行 npm run build:out。npm run build 只生成 .next。中止，未连接服务器。" >&2
  exit 1
fi
FILE_COUNT="$(find "$LOCAL_OUT" -type f | wc -l | tr -d ' ')"
if [ "$FILE_COUNT" -lt 20 ]; then
  echo "错误：out/ 只有 ${FILE_COUNT} 个文件，不像完整站点。中止，避免 rsync --delete 清掉正式站。" >&2
  exit 1
fi
if [ ! -f "$LOCAL_OUT/index.html" ] && [ ! -f "$LOCAL_OUT/zh/index.html" ]; then
  echo "错误：out/ 缺少首页 HTML。中止，避免 rsync --delete 清掉正式站。" >&2
  exit 1
fi
BACKUP_DIR="/var/www/mbct/backup-$(date +%Y%m%d-%H%M%S)"

echo "==> 本机产物目录: $LOCAL_OUT"
echo "==> 目标: $REMOTE:$REMOTE_DIR"

STAGE="/tmp/mbct-out-sync"

# 1. 远端备份当前产物。站点目录属 www-data，ubuntu 直写会 Permission denied，备份与落入用 sudo。
ssh "$REMOTE" "sudo bash -s" <<EOF
set -euo pipefail
if [ -d '$REMOTE_DIR' ] && [ -n "\$(ls -A '$REMOTE_DIR' 2>/dev/null)" ]; then
  cp -a '$REMOTE_DIR' '$BACKUP_DIR'
  echo 已备份到 $BACKUP_DIR
else
  echo 远端无旧产物，跳过备份
fi
EOF

# 2. 先同步到登录用户可写的暂存目录（不直接写 www-data 目录）
rsync -avz --delete \
  --exclude '.DS_Store' \
  "$LOCAL_OUT/" \
  "$REMOTE:$STAGE/"

# 3. sudo 落入站点目录、改属主、检查并重载 Nginx，然后清暂存
ssh "$REMOTE" "sudo rsync -a --delete '$STAGE/' '$REMOTE_DIR/' && sudo chown -R www-data:www-data '$REMOTE_DIR' && sudo nginx -t && sudo systemctl reload nginx && rm -rf '$STAGE'"

echo "==> 部署完成。请在浏览器抽查首页、列表页、文章页与中文 slug。"
