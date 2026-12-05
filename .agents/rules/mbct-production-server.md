---
trigger: always_on
description: MBCT 网站正式站生产服务器、构建部署、无缓存验收与交接安全红线（Antigravity 专职科技部长）
---

# MBCT Website Production & Tech Minister Rules (2026-12-05)

1. **生产唯一事实源**：
   - 正式站托管在**腾讯云香港**轻量服务器 `VM-0-11-ubuntu`（Ubuntu），登录 `ubuntu@119.28.189.36`（本机 `~/.ssh/id_rsa` 免密）。
   - Web 服务为 **Nginx 1.24.0**，静态目录 `/var/www/mbct/out`。
   - **Vercel 已废止**：严禁执行 `npx vercel --prod`，不用 Vercel 判断上线。
2. **授权开关**：
   - **无主席书面上传命令，不构建推线上、不执行 `deploy-vps.sh`、不改生产 Nginx/SSL/`/opt/mbct-api`**。
3. **构建与部署**：
   - 静态导出必须执行 `npm run build:out`（不能只跑 `npm run build`）。
   - 部署必须执行 `./deploy/deploy-vps.sh ubuntu@119.28.189.36`（单压缩包上传，先备份 `/var/www/mbct/backup-<时间戳>`，终端出现 `PROMOTE_OK` 才算写入）。
4. **线上无缓存验收口径**：
   - 页面验收：`curl -sS -H "Cache-Control: no-cache" -H "Pragma: no-cache" "https://www.marvelbros.com/<path>?nocache=$(date +%s)"` 验 HTTP 200 与 `<title>`/H1。
   - 表单健康检查：`curl -sS -H "Cache-Control: no-cache" -H "Pragma: no-cache" https://www.marvelbros.com/api/health`（**不加 `?nocache=` 查询串**，加查询串会被 `server.js` 精确匹配拦成 405），预期 `{"ok":true,"db":true,"smtp":true}`。
5. **仓库与隐私红线**：
   - 严禁提交 `db-backup/`（含个人咨询线索）、`archived-backend/`、`out.prev*` 或任何 `.env`/私钥/令牌。
   - 严禁在 Obsidian 只读对照目录 `04-网站与技术/网站源代码/` 直接修改业务代码。
6. **交付规范**：
   - 写入类交付附绝对路径、字节数、命令、退出码；每项工作结束向主席交四行小结 + 1–3 条后续建议 + 需要谁配合。
