#!/usr/bin/env python3
"""把 next.config.ts 里的旧地址写成 out/ 刷新页，并写出 Nginx 301 片段。"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "out"
CONF = ROOT / "deploy" / "nginx-legacy-redirects.conf"

# 路径相对站点根，不含查询。查询跳转只能由 Nginx 处理。
REDIRECTS = [
    ("hangye", "/zh/knowledge"),
    ("zh/hangye", "/zh/knowledge"),
    ("en/hangye", "/en/knowledge"),
    ("gxjzd", "/zh/lean"),
    ("zh/gxjzd", "/zh/lean"),
    ("en/gxjzd", "/en/lean"),
    ("lean", "/zh/lean"),
    ("zh/knowledge/hotel-ramp-up-sequence-2026-05-23", "/zh/lean/article/new-hotel-ramp-up-sequence-2026-05-23"),
    ("en/knowledge/hotel-ramp-up-sequence-2026-05-23", "/en/lean/article/new-hotel-ramp-up-sequence-2026-05-23"),
    ("solutions", "/zh/services"),
    ("zh/solutions", "/zh/services"),
    ("en/solutions", "/en/services"),
    ("zh/contact-us", "/zh/contact"),
    ("en/contact-us", "/en/contact"),
    ("zh/get-plan", "/zh/contact?type=plan"),
    ("en/get-plan", "/en/contact?type=plan"),
    ("zh/insights", "/zh/knowledge"),
    ("en/insights", "/en/knowledge"),
    ("zh/industry", "/zh/knowledge"),
    ("en/industry", "/en/knowledge"),
    ("zh/case-studies", "/zh/cases"),
    ("en/case-studies", "/en/cases"),
    ("articles/hotel-renovation", "/zh/hotel-renovation"),
    ("zh/hotel-revenue", "/zh/hotel-operation-improvement"),
    ("en/hotel-revenue", "/en/hotel-operation-improvement"),
    ("zh/hotel-preopening", "/zh/hotel-opening"),
    ("en/hotel-preopening", "/en/hotel-opening"),
]


def page(target: str) -> str:
    return f"""<!DOCTYPE html>
<html lang="zh">
<head>
<meta charset="utf-8">
<meta http-equiv="refresh" content="0; url={target}">
<link rel="canonical" href="https://www.marvelbros.com{target}">
<title>Redirect</title>
</head>
<body>
<p><a href="{target}">继续</a></p>
</body>
</html>
"""


def main() -> None:
    lines = [
        "# 旧地址。静态导出不会执行 next.config.ts 的 redirects。",
        "# 放入 Nginx server 后这些地址返回 301。",
        "# 未放入之前，npm run build:out 会在 out/ 写入刷新页。",
        "",
    ]
    if OUT.is_dir():
        for source, target in REDIRECTS:
            path = OUT / f"{source}.html"
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(page(target), encoding="utf-8")
    for source, target in REDIRECTS:
        lines.append(f"location = /{source} {{ return 301 {target}; }}")
    lines.append("")
    CONF.write_text("\n".join(lines), encoding="utf-8")
    print(f"redirects {len(REDIRECTS)}")


if __name__ == "__main__":
    main()
