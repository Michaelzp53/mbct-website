---
name: mbct-website-upload
description: 把已获主席批准的 MBCT 网站文章写入仓库、构建、部署到 www.marvelbros.com 并核验。《未来酒店》连载只能进该栏目，稿源只从母库抓取。Use when uploading an approved MarvelBros article, a Future Hotel episode, or verifying a production article page.
---

# MBCT网站文章上传

任何智能体都可以按本技能执行。没有主席的上传命令，不上传、不部署、不改正式站。旧职务名不再使用。

## 现行生产服务器（2026-12-04）

主机 `ubuntu@119.28.189.36`，腾讯云香港，主机名 `VM-0-11-ubuntu`。Nginx 1.24.0 挂 `/var/www/mbct/out`。`www.marvelbros.com` 与裸域都指向这台。云端没有 SSH 私钥，上传在主席的 Mac 上做。

2026-12-04 03:18（北京时间）整包静态站已换上。备份 `/var/www/mbct/backup-20261204-030448`。Vercel 已废止。不要执行 `npx vercel --prod`，不要用 Vercel 判断上线。

生成上传目录：在网站仓库执行 `npm run build:out`。`npm run build` 只生成 `.next`，不能拿去上传。没有完整 `out/` 不得连服务器。

部署脚本：`./deploy/deploy-vps.sh ubuntu@119.28.189.36`。它先备份，再逐文件 rsync。2026-12-04 逐文件传输曾中途断线，网站目录没有被半包写入。断线后改用单个压缩包，终端出现 `PROMOTE_OK` 才算写入网站目录。压缩包命令见仓库 `scripts/write-site-record.sh` 同日上线记录；未出现 `PROMOTE_OK` 不得称为已上传。

上线判据：正式站中文与英文两个地址都是 HTTP 200，且文章页标题等于当期批准标题。Git 推送、本地构建、预览地址都不算上线。

网站仓库根（2026-12-04 主席指定）：

`/Users/michaelzhou/Doubao/chats/2026-11-29/new-chat/mbct-website`

`/Users/michaelzhou/mbct-website` 与 `~/Desktop/My ChatGPT` 已废止。找不到上面这个仓库根就停。

## 何时使用

主席已批准这一版中外文并给出网站上传命令时使用。研究、选题、写作、自查不用本技能上传。朋友圈由主席手动发，本技能只把待发稿写进指定目录。

## 批准门

缺任何一项就停：

1. 主席确认的题目，以及上传命令。
2. 唯一完整中文稿，以及与之对齐的外文。
3. 这一版的内容复核已经通过。没有复核记录就停，不补造分数。
4. 各稿绝对路径。无附件写「不适用」。

公开正文不写入评分、提示词、路径或内部角色。改了题目、事实或公开表述，重新报批。只改技术载体且页面与批准稿一致时，记录比对，不另求内容批准。

## 栏目分界

- 知识稿进知识库栏目，路径 `/[lang]/knowledge/<slug>`。
- 管享精道进管享精道栏目，路径 `/[lang]/lean/article/<slug>`。
- 《未来酒店》连载只进《未来酒店》栏目，路径 `/[lang]/topics/future-hotel/<slug>`。不得写入知识稿 JSON、管享精道数组或其他栏目。

## 《未来酒店》

连载系列只能上传到《未来酒店》。中文站与英文站同一篇、同一天、同一 slug。`zh` 或 `en` 缺一不写入仓库、不上线。

### 稿源只认母库

母库根：`/Users/michaelzhou/Desktop/未来酒店专著项目/`

当天传哪一篇，只由这一份计划表的命中行决定：

`/Users/michaelzhou/Desktop/未来酒店专著项目/00-项目总控/未来酒店-MBCT网站发布计划-按日期-v1.md`

用北京时间的日期命中唯一行。没有命中行，或命中多于一行，就停。

中文纯净稿只从这里取：

`/Users/michaelzhou/Desktop/未来酒店专著项目/07-连载发布/`

文件名形如 `00-序-一把铜钥匙为什么让人记了三十年-待审-2026-12-04.md`。只取该目录根下的文件。`已上传备案/` 里的篇不再取。计划表点到的文件若已在 `已上传备案/`，停，并写明该篇已备案。

英文双语 JSON 只从这里取：

`/Users/michaelzhou/Desktop/未来酒店专著项目/08-英文译稿-网站双语/`

文件名形如 `000-why-a-brass-key-stays-in-memory.json`。网站要的中文、英文正文都在这一份 JSON 的 `zh` 和 `en` 字段里。同目录同名 `.md` 不是上传件，不要复制进网站仓库。

知识库镜像只供检索，不是取稿源：

`/Users/michaelzhou/Documents/迈创兄弟C&T知识库/02-业务与酒店资产/01-项目/未来酒店专著项目/`

不得从这份镜像复制中文稿、JSON 或计划表来上传。母库路径打不开就停，不得改用镜像顶上。

### 写入网站的唯一落点

取到中文纯净稿和双语 JSON 之后，才写入：

`/Users/michaelzhou/Doubao/chats/2026-11-29/new-chat/mbct-website/src/content/future-hotel/`

文件名：`NNN-<english-kebab-slug>.json`。`NNN` 是三位期数，与 `episode` 一致。slug 用英文 JSON 文件名里的短横线部分，全小写，不把中文文件名当作 slug。

页面和 `sitemap.ts` 会自己读这个目录。不要改 `src/app/**/future-hotel/**` 的 TSX，不要为了这一篇改 `sitemap.ts`。

JSON 至少包含：

```json
{
  "episode": 0,
  "slug": "why-a-brass-key-stays-in-memory",
  "date": "2026-12-04",
  "wechatDate": "2026-12-04",
  "author": "迈创兄弟C&T",
  "readTimeMinutes": 8,
  "tags": ["未来酒店"],
  "zh": { "title": "", "summary": "", "content": "" },
  "en": { "title": "", "summary": "", "content": "" }
}
```

`zh` 与 `en` 都必须有非空 `title`、`summary`、`content`。`content` 是 Markdown 字符串。`en` 里不得填中文或 `"TBD"`。写入前核对：中文纯净稿的标题和正文与 JSON 的 `zh` 是同一篇。对不上就停，不在网站仓库里改稿。

`date` 用计划表该行的发布日期，格式 `YYYY-MM-DD`。

### 上传完成后的两件移动

正式站中英文文章地址都核验为 200，且标题分别等于 `zh.title` 与 `en.title` 之后，才做下面两件。核验没过，文件留在原处。

1. 把本期中文纯净稿用 `mv -n` 移到同目录的 `已上传备案/`。目标已存在则停，不覆盖。英文 JSON 留在 `08-英文译稿-网站双语/`，不移动。
2. 朋友圈文案先写母库，再同名复制到知识库。文案不进 `已发布/`。主席发出后自行移走，本技能不移。

母库工作源：

`/Users/michaelzhou/Desktop/未来酒店专著项目/朋友圈文案/当日发布/`

知识库取稿位（主席手动发的入口）：

`/Users/michaelzhou/Documents/迈创兄弟C&T知识库/01-MBCT发布与运营/MBCT网络发布/05 微信朋友圈/当日发布文章/`

文件名：`<发布日期>-朋友圈-<两位篇号>.md`，例如 `2026-12-04-朋友圈-00.md`。两位篇号与中文文件名前缀一致，序篇是 `00`。先写母库，确认字节写上之后，再复制到知识库取稿位。复制用 `cp -n`，目标已存在则停。

文案 100 到 150 字，不超过 150 字。只取一个判断，不增加稿件里没有的事实。不代发。

## 其他栏目

仓库根同上。只改本篇所需文件。

知识稿：

1. 新建 `src/app/[lang]/knowledge/[slug]/articles-YYYY-MM-DD.json`。键是 slug。字段：`id`、`title`、`titleEn`、`description`、`descriptionEn`、`author`、`date`、`readTime`、`tag`、`content`、`contentEn`。`content` 与 `contentEn` 是段落数组。
2. 在 `src/app/[lang]/knowledge/[slug]/page.tsx` 顶部 import，并放进 `articlesData` 展开的最前。
3. 把 slug 写入 `src/lib/knowledge-index-supplements.ts` 的 `supplementalKnowledgeSlugs`。
4. 栏目归类用 `getPrimaryTopic`。标题会被关键词分错时，在 `src/lib/knowledge-topics.ts` 为该标题写明主题。
5. 有下载表时，文件放 `public/downloads/`，并在该 slug 的详情处加链接。

管享精道：

1. 日期 JSON 是文章数组。字段用 `slug`、`titleZh`、`titleEn`、`summaryZh`、`summaryEn`、`contentZh`、`contentEn`、`category`、`tags`、`author`、`date`、`readTime`。
2. 在 `src/app/[lang]/lean/article/[slug]/articles-data.ts` 顶部 import，并放进 `allArticlesData` 导出数组前部。不要套知识稿的对象展开法。

作者用迈创兄弟C&T（MarvelBros C&T）。slug 不得与现有条目冲突。中英文标题、日期、摘要、分类和正文对应同一批准稿。

## 构建、发布、核验

```sh
cd /Users/michaelzhou/Doubao/chats/2026-11-29/new-chat/mbct-website
git diff --check
npm run build:out
```

只暂存本篇文件，看过 diff 再提交。不 `git add .`，不 `reset --hard`，不 force push。

《未来酒店》核验：

- `https://www.marvelbros.com/zh/topics/future-hotel/<slug>`
- `https://www.marvelbros.com/en/topics/future-hotel/<slug>`

知识稿核验 `/zh/knowledge/<slug>` 与 `/en/knowledge/<slug>`。管享精道核验 `/zh/lean/article/<slug>` 与英文。每一语种要有 HTTP 200，且页面标题等于批准标题。

核验通过后，其他栏目的网站源稿从当日发布目录移入同平台既有 `已发布文章备份/`。《未来酒店》按上面的 `已上传备案` 与朋友圈两处落点处理，不挪进其他栏目的备份。其他平台不因网站上线而视为已发。

向主席报告正式 URL、提交、核验结果、归档路径、朋友圈文件路径和缺项。失败留可恢复的提交，不用旧目录覆盖正式站。

本机若仍有公开正文清洁脚本再跑。脚本路径不存在就在报告里写明没跑，不换一个来历不明的脚本充数。
