#!/usr/bin/env bash
# MarvelBros 静态产物上传脚本
# 正式站：腾讯云香港 119.28.189.36，Ubuntu，Nginx 1.24.0。
# 2026-12-04 01:28（北京时间）实测 www.marvelbros.com 指向该 IP。
# SSH 登录用户未记录，调用时传入 user@119.28.189.36，同步前再核一次 DNS。
# 用法：
#   chmod +x deploy/deploy-vps.sh
#   ./deploy/deploy-vps.sh user@119.28.189.36
# 前提：本机可 SSH 到目标机；目标机已装 Nginx，/var/www/mbct/out 目录已建。
# 说明：本脚本只做产物同步，不在目标机执行付费购买、域名解析或 SSL 签发。
# Vercel 不是当前正式站。仓库 workflow 里的 vercel --prod 不要当成这台机器。

set -euo pipefail

REMOTE="${1:?用法: ./deploy-vps.sh user@host}"
LOCAL_OUT="$(cd "$(dirname "$0")/../out" && pwd)"
REMOTE_DIR="/var/www/mbct/out"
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
