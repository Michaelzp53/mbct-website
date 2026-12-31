#!/usr/bin/env python3
"""Website first-publish & bilingual parity gate (v3.1). Exit 0 pass, 1 block.

Updated 2026-12-13 per ORDER-TECH-20261213-02:
- Preserves all 14-gate metadata checks (required fields, sector, budget, H1,
  banned words, internalLinks 3-5, answer 40-60, toolTable 4-6 columns).
- Adds bilingual parity check (paragraph count + normalized key numbers + no TBD/CJK
  in English) across all 3 website JSON formats:
  1. knowledge: dict[slug -> {title, titleEn, content: list[str], contentEn: list[str]}]
  2. lean: list[{slug, titleZh, titleEn, contentZh: str, contentEn: str}]
  3. future-hotel: dict with zh.{title, content} and en.{title, content}
  4. gate-meta: optional bilingual fields checked if present
- Supports `--repo-changed` for `scripts/build-out.sh` pre-build hard blocking on
  added/modified article JSONs (skips untouched historical files).
"""
import json
import os
import re
import subprocess
import sys

REQUIRED = (
    "primaryKeyword",
    "answer",
    "faq",
    "cluster",
    "sector",
    "internalLinks",
    "toolTable",
)
SECTORS = {
    "hotel-investment",
    "hotel-opening",
    "hotel-diagnosis",
    "hotel-revenue",
    "hotel-cost",
    "hotel-digital",
    "hotel-marketing",
    "hotel-governance",
    "hotel-cultural-tourism",
    "hotel-silver-economy",
    "lean-invest",
    "lean-opening",
    "lean-diagnosis",
    "lean-revenue",
    "lean-cost",
    "lean-digital",
    "lean-marketing",
    "lean-governance",
}
BANNED = (
    "NDA",
    "24 小时",
    "资料包下载",
    "价目",
    "整理中",
    "解决方案",
    "案例成果",
    "智库文库",
    "精益实操",
    "赋能",
    "全面提升",
)
LINK_ROLES = {"stage", "case", "service", "cluster", "other"}
ANSWER_MIN, ANSWER_MAX = 40, 60

CN_DIG = {"零": 0, "〇": 0, "一": 1, "二": 2, "两": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9}
CN_UNIT = {"十": 10, "百": 100, "千": 1000}
URL_RE = re.compile(r"https?://\S+|/(?:zh|en)/[A-Za-z0-9/_-]+")
CJK_RE = re.compile(r"[\u4e00-\u9fff]")

REPO_ARTICLE_PATTERNS = (
    re.compile(r"^src/app/\[lang\]/knowledge/\[slug\]/articles-.*\.json$"),
    re.compile(r"^src/app/\[lang\]/lean/article/\[slug\]/articles-.*\.json$"),
    re.compile(r"^src/content/future-hotel/.*\.json$"),
)


def chars(value: str) -> int:
    """Count 字: non-whitespace characters (same rule for zh/en)."""
    return len("".join(value.split()))


def text_of(article: dict) -> str:
    parts = []
    for value in article.values():
        if isinstance(value, str):
            parts.append(value)
        elif isinstance(value, list):
            parts.extend(item for item in value if isinstance(item, str))
    return "\n".join(parts)


def check_internal_links(article: dict) -> list[str]:
    """Validate 3-5 internalLinks with >=1 stage, >=1 case|service, and unique URLs."""
    links = article.get("internalLinks")
    if links is None:
        return ["internalLinks:missing"]
    if not isinstance(links, list):
        return ["internalLinks:not-a-list"]
    found: list[str] = []
    if len(links) < 3 or len(links) > 5:
        found.append("internalLinks:count:" + str(len(links)))
    roles: list[str] = []
    seen_urls: set[str] = set()
    dup_reported = False
    for i, item in enumerate(links):
        if not isinstance(item, dict):
            found.append(f"internalLinks[{i}]:not-an-object")
            continue
        url = item.get("url")
        role = item.get("role")
        if not isinstance(url, str) or not url.strip():
            found.append(f"internalLinks[{i}]:url")
        else:
            norm = url.strip().rstrip("/") or "/"
            if norm in seen_urls and not dup_reported:
                found.append("internalLinks:duplicate-url")
                dup_reported = True
            seen_urls.add(norm)
        if role not in LINK_ROLES:
            found.append(f"internalLinks[{i}]:role")
        else:
            roles.append(role)
    if "stage" not in roles:
        found.append("internalLinks:need-stage")
    if not ({"case", "service"} & set(roles)):
        found.append("internalLinks:need-case-or-service")
    return found


def check_answer(article: dict) -> list[str]:
    """Validate answer is non-empty and 40-60 non-whitespace chars."""
    answer = article.get("answer")
    if not isinstance(answer, str) or not answer.strip():
        return ["answer:missing"]
    size = chars(answer)
    if size < ANSWER_MIN or size > ANSWER_MAX:
        return [f"answer-length:{size}"]
    return []


def check_tool_table(article: dict) -> list[str]:
    """Validate toolTable has 4-6 columns, whyMoreThanFour when >4, and matching rows."""
    table = article.get("toolTable")
    if table is None:
        return ["toolTable:missing"]
    if not isinstance(table, dict):
        return ["toolTable:not-an-object"]
    columns = table.get("columns")
    if not isinstance(columns, list) or not columns:
        return ["toolTable:columns"]
    if any(not isinstance(c, str) or not c.strip() for c in columns):
        return ["toolTable:column-empty"]
    n = len(columns)
    if n < 4 or n > 6:
        return [f"toolTable:column-count:{n}"]
    found: list[str] = []
    if n > 4:
        note = table.get("whyMoreThanFour")
        if not isinstance(note, str) or not note.strip():
            found.append("toolTable:whyMoreThanFour")
    rows = table.get("rows")
    if rows is not None:
        if not isinstance(rows, list):
            found.append("toolTable:rows-not-a-list")
        else:
            for i, row in enumerate(rows):
                if isinstance(row, (list, dict)):
                    if len(row) != n:
                        found.append(f"toolTable:row[{i}]:column-mismatch")
                else:
                    found.append(f"toolTable:row[{i}]:invalid-type")
    return found


def cn_to_num(s: str) -> float | None:
    s = s.replace(",", "").strip()
    if not s:
        return None
    if re.fullmatch(r"\d+(?:\.\d+)?", s):
        return float(s)
    if "点" in s:
        int_p, frac_p = s.split("点", 1)
        iv = cn_to_num(int_p) if int_p else 0.0
        if iv is None:
            return None
        fv = "".join(str(CN_DIG.get(c, c)) for c in frac_p)
        if not re.fullmatch(r"\d+", fv):
            return None
        return float(f"{int(round(iv))}.{fv}")
    total = 0.0
    cur = 0
    has_unit = False
    for ch in s:
        if ch in CN_DIG:
            cur = CN_DIG[ch]
        elif ch in CN_UNIT:
            has_unit = True
            u = CN_UNIT[ch]
            if cur == 0:
                cur = 1
            total += cur * u
            cur = 0
        else:
            return None
    if not has_unit and len(s) > 1:
        # Handle digit-like strings without units, e.g. 二零二六
        digits = "".join(str(CN_DIG[c]) for c in s if c in CN_DIG)
        return float(digits) if len(digits) == len(s) else None
    return total + cur


def fmt_num(v: float) -> str:
    rounded = round(v, 6)
    if abs(rounded - round(rounded)) < 1e-6:
        return str(int(round(rounded)))
    return f"{rounded:.6f}".rstrip("0").rstrip(".")


def extract_key_numbers(text: str) -> set[str]:
    """Extract normalized quantitative numbers & percentages for bilingual parity checks."""
    clean = URL_RE.sub(" ", text)
    nums: set[str] = set()
    # 1) Chinese percentages: 百分之X
    for m in re.finditer(r"百分之([零〇一二两三四五六七八九十百千万点\d.,]+)", clean):
        v = cn_to_num(m.group(1))
        if v is not None:
            nums.add(fmt_num(v) + "%")
    # 2) Chinese X成 (excluding 成本/成为/成立/成交/成长/成果/成功/成员/成熟 and approximate ranges like 五六成)
    for m in re.finditer(r"(?<![一二两三四五六七八九])([一二两三四五六七八九])成(?!本|为|立|交|长|果|功|员|熟)", clean):
        v = CN_DIG.get(m.group(1))
        if v is not None:
            nums.add(f"{v * 10}%")
    # 3) Arabic percentages: 95% or 95 percent
    for m in re.finditer(r"(?<![A-Za-z0-9])(\d+(?:,\d{3})*(?:\.\d+)?)\s*(?:%|percent\b)", clean, re.I):
        v = float(m.group(1).replace(",", ""))
        nums.add(fmt_num(v) + "%")
    # 4) Chinese scaled quantities: 万 / 亿 (allow pangu space; skip purely vague phrases like 几十万/上百万/数百亿)
    for m in re.finditer(r"([零〇一二两三四五六七八九十百千\d.,]+)\s*(万|亿)", clean):
        raw_num = m.group(1)
        prev_ch = clean[m.start() - 1] if m.start() > 0 else ""
        if prev_ch in "几数上" and not re.search(r"\d", raw_num) and re.fullmatch(r"[十百千]+", raw_num):
            continue
        scale = 10000 if m.group(2) == "万" else 100000000
        v = cn_to_num(raw_num)
        if v is not None and v > 0:
            nums.add(fmt_num(v * scale))
    # 5) English scaled quantities: thousand / million / billion
    for m in re.finditer(r"(?<![A-Za-z0-9])(\d+(?:,\d{3})*(?:\.\d+)?)\s*(thousand|million|billion)\b", clean, re.I):
        v = float(m.group(1).replace(",", ""))
        mult = {"thousand": 1e3, "million": 1e6, "billion": 1e9}[m.group(2).lower()]
        nums.add(fmt_num(v * mult))
    # 5b) English month names (Oct/Nov/Dec) in date expressions matching Chinese 10/11/12 月
    en_months = {"october": "10", "november": "11", "december": "12"}
    for m in re.finditer(r"\b(october|november|december)\b(?=\s+\d{1,2}\b|\s+\d{4}\b)", clean, re.I):
        nums.add(en_months[m.group(1).lower()])
    # 6) Standalone Arabic numbers >= 10 or decimals (excluding already scaled/percentage tokens)
    for m in re.finditer(
        r"(?<![A-Za-z0-9.-])(\d+(?:,\d{3})*(?:\.\d+)?)(?![0-9])(?!\.[0-9])(?!,[0-9])(?!\s*(?:%|percent\b|万|亿|thousand\b|million\b|billion\b))",
        clean,
        re.I,
    ):
        v = float(m.group(1).replace(",", ""))
        if v >= 10 or "." in m.group(1):
            nums.add(fmt_num(v))
    return nums


def split_paragraphs(content) -> list[str]:
    if isinstance(content, list):
        return [str(p).strip() for p in content if isinstance(p, str) and str(p).strip()]
    if isinstance(content, str):
        return [b.strip() for b in re.split(r"\n\s*\n", content.strip()) if b.strip()]
    return []


def check_bilingual_parity(zh_title, en_title, zh_content, en_content, prefix: str = "") -> list[str]:
    """Validate zh/en title, content presence, no TBD/CJK in English, paragraph count & key numbers."""
    tag = f"{prefix}:" if prefix else ""
    found: list[str] = []
    if not isinstance(zh_title, str) or not zh_title.strip():
        found.append(f"{tag}bilingual:missing-zh-title")
    if not isinstance(en_title, str) or not en_title.strip():
        found.append(f"{tag}bilingual:missing-en-title")
    zh_paras = split_paragraphs(zh_content)
    en_paras = split_paragraphs(en_content)
    if not zh_paras:
        found.append(f"{tag}bilingual:missing-zh-content")
    if not en_paras:
        found.append(f"{tag}bilingual:missing-en-content")
    if not zh_paras or not en_paras:
        return found
    en_blob = f"{en_title or ''}\n" + "\n".join(en_paras)
    if re.search(r"\bTBD\b", en_blob, re.I):
        found.append(f"{tag}bilingual:en-tbd")
    if len(CJK_RE.findall(en_blob)) >= 10:
        found.append(f"{tag}bilingual:en-has-chinese")
    if len(zh_paras) != len(en_paras):
        found.append(f"{tag}bilingual:paragraph-count:zh={len(zh_paras)},en={len(en_paras)}")
    zh_nums = extract_key_numbers(f"{zh_title or ''}\n" + "\n".join(zh_paras))
    en_nums = extract_key_numbers(f"{en_title or ''}\n" + "\n".join(en_paras))
    zh_only = sorted(zh_nums - en_nums)
    en_only = sorted(en_nums - zh_nums)
    if zh_only or en_only:
        found.append(
            f"{tag}bilingual:number-mismatch:zh_only={','.join(zh_only) or '-'},en_only={','.join(en_only) or '-'}"
        )
    return found


def blocks(article: dict) -> list[str]:
    found: list[str] = []
    missing = [key for key in REQUIRED if key not in article or article.get(key) in (None, "")]
    for key in ("internalLinks", "toolTable", "faq"):
        if key in article and article.get(key) in ([], {}):
            if key not in missing:
                missing.append(key)
    if missing:
        found.append("missing:" + ",".join(missing))
    sector = article.get("sector")
    if sector and sector not in SECTORS:
        found.append("sector:" + str(sector))
    block, _warn = budget_marks(article)
    if block:
        found.append(block)
    h1 = article.get("h1")
    keyword = article.get("primaryKeyword") or ""
    if isinstance(h1, str) and h1:
        size = chars(h1)
        if size < 22 or size > 30:
            found.append("h1-length:" + str(size))
        if keyword and keyword not in h1[:12]:
            found.append("h1-keyword")
    blob = text_of(article)
    hit = [word for word in BANNED if word in blob]
    if hit:
        found.append("banned:" + ",".join(hit))
    if "internalLinks" not in missing:
        found.extend(check_internal_links(article))
    if "answer" not in missing:
        found.extend(check_answer(article))
    if "toolTable" not in missing:
        found.extend(check_tool_table(article))
    if any(k in article for k in ("content", "contentEn", "contentZh", "zh", "en")):
        if isinstance(article.get("zh"), dict) and isinstance(article.get("en"), dict):
            found.extend(
                check_bilingual_parity(
                    article["zh"].get("title"),
                    article["en"].get("title"),
                    article["zh"].get("content"),
                    article["en"].get("content"),
                )
            )
        else:
            found.extend(
                check_bilingual_parity(
                    article.get("titleZh") or article.get("title") or article.get("h1"),
                    article.get("titleEn"),
                    article.get("contentZh") or article.get("content"),
                    article.get("contentEn"),
                )
            )
    return found


def budget_marks(article: dict) -> tuple[str | None, str | None]:
    budget = article.get("budget")
    if budget is None:
        return None, None
    if type(budget) is not int or budget > 3500 or budget < 2000:
        return "budget:" + str(budget), None
    if budget < 2500:
        return None, "budget:" + str(budget)
    return None, None


def warnings(article: dict) -> list[str]:
    _block, warn = budget_marks(article)
    return [warn] if warn else []


def detect_schema_and_check(data) -> tuple[list[str], list[str]]:
    """Auto-detect gate-meta, knowledge, lean, or future-hotel JSON and validate."""
    # 1) lean: list of article objects
    if isinstance(data, list):
        if not data:
            return ["lean:empty-list"], []
        found: list[str] = []
        for idx, item in enumerate(data):
            if not isinstance(item, dict):
                found.append(f"lean[{idx}]:not-an-object")
                continue
            slug = item.get("slug") or f"item-{idx}"
            found.extend(
                check_bilingual_parity(
                    item.get("titleZh") or item.get("title"),
                    item.get("titleEn"),
                    item.get("contentZh") or item.get("content"),
                    item.get("contentEn"),
                    prefix=f"lean[{slug}]",
                )
            )
        return found, []

    if not isinstance(data, dict):
        return ["not-an-object"], []

    # 2) future-hotel: dict with zh and en sub-dicts
    if isinstance(data.get("zh"), dict) and isinstance(data.get("en"), dict) and "primaryKeyword" not in data:
        slug = data.get("slug") or "future-hotel"
        found = check_bilingual_parity(
            data["zh"].get("title"),
            data["en"].get("title"),
            data["zh"].get("content"),
            data["en"].get("content"),
            prefix=f"future-hotel[{slug}]",
        )
        return found, []

    # 3) knowledge: dict mapping slug -> {title, titleEn, content, contentEn} (without gate-meta keys)
    is_gate_meta = any(k in data for k in ("primaryKeyword", "internalLinks", "toolTable", "answer", "h1"))
    if not is_gate_meta and data and all(isinstance(v, dict) for v in data.values()):
        first_val = next(iter(data.values()))
        if any(k in first_val for k in ("content", "contentEn", "title", "titleEn")):
            found = []
            for slug, item in data.items():
                found.extend(
                    check_bilingual_parity(
                        item.get("title"),
                        item.get("titleEn"),
                        item.get("content"),
                        item.get("contentEn"),
                        prefix=f"knowledge[{slug}]",
                    )
                )
            return found, []

    # 4) default: gate-meta single article object
    return blocks(data), warnings(data)


def repo_changed_article_files() -> list[str]:
    """Collect added/modified website article JSONs in current git working tree."""
    cmds = (
        ["git", "diff", "--name-only", "HEAD"],
        ["git", "diff", "--cached", "--name-only"],
        ["git", "ls-files", "--others", "--exclude-standard"],
    )
    candidates: set[str] = set()
    for cmd in cmds:
        proc = subprocess.run(cmd, capture_output=True, text=True)
        if proc.returncode == 0:
            for line in proc.stdout.splitlines():
                rel = line.strip()
                if rel and any(pat.match(rel) for pat in REPO_ARTICLE_PATTERNS) and os.path.isfile(rel):
                    candidates.add(rel)
    return sorted(candidates)


def main() -> int:
    if len(sys.argv) != 2:
        print("usage: verify-website-publish-gate.py <article.json | --repo-changed>", file=sys.stderr)
        return 2

    arg = sys.argv[1]
    if arg == "--repo-changed":
        files = repo_changed_article_files()
        if not files:
            print("PASS repo-changed: 0 modified/added article JSON files")
            return 0
        all_blocks: list[str] = []
        for fpath in files:
            with open(fpath, encoding="utf-8") as handle:
                data = json.load(handle)
            found, _ = detect_schema_and_check(data)
            if found:
                all_blocks.append(f"{fpath}: " + "; ".join(found))
        if all_blocks:
            print("BLOCK " + " | ".join(all_blocks))
            return 1
        print(f"PASS repo-changed: {len(files)} file(s) verified ({', '.join(files)})")
        return 0

    with open(arg, encoding="utf-8") as handle:
        data = json.load(handle)
    found, warned = detect_schema_and_check(data)
    if found:
        print("BLOCK " + "; ".join(found))
        return 1
    if warned:
        print("WARNING " + "; ".join(warned))
        return 0
    print("PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
