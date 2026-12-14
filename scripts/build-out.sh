#!/usr/bin/env bash
# Static export for /var/www/mbct/out.
# Route handlers under src/app/api cannot be part of `output: 'export'`.
# Nginx on the production host serves files only, so the export build
# moves that directory aside and puts it back even if the build fails.
set -euo pipefail
cd "$(dirname "$0")/.."
python3 scripts/verify-website-publish-gate.py --repo-changed
hold="$(mktemp -d)"
restore_held() {
  if [ -d "$hold/api" ] && [ ! -d src/app/api ]; then
    mv "$hold/api" src/app/api
  fi
  if [ -d "$hold/admin" ] && [ ! -d "src/app/(site)/admin" ]; then
    mv "$hold/admin" "src/app/(site)/admin"
  fi
  rm -rf "$hold"
}
trap restore_held EXIT
if [ -d src/app/api ]; then
  mv src/app/api "$hold/api"
fi
if [ -d "src/app/(site)/admin" ]; then
  mv "src/app/(site)/admin" "$hold/admin"
fi
export MBCT_STATIC_EXPORT=1
export NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=8192}"
npx next build --webpack
