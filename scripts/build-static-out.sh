#!/usr/bin/env bash
# 生成 Nginx 可上传的 out/。npm run build 只生成 .next。
# 接口 route.ts 在静态导出时先移开，构建结束再放回。store 等模块留在原处。
set -euo pipefail
cd "$(dirname "$0")/.."

STASH="$(mktemp -d)"
MANIFEST="$STASH/manifest"
: > "$MANIFEST"

restore() {
  if [ -f "$MANIFEST" ]; then
    while IFS= read -r saved; do
      [ -n "$saved" ] || continue
      rel="${saved#"$STASH/"}"
      mkdir -p "$(dirname "$rel")"
      mv "$saved" "$rel"
    done < "$MANIFEST"
  fi
  rm -rf "$STASH"
}
trap restore EXIT

while IFS= read -r -d '' file; do
  mkdir -p "$STASH/$(dirname "$file")"
  mv "$file" "$STASH/$file"
  echo "$STASH/$file" >> "$MANIFEST"
done < <(find src/app/api -name 'route.ts' -print0)

export MBCT_STATIC_EXPORT=1
npx next build
python3 scripts/write-legacy-redirects.py
echo "out/ 已生成"
