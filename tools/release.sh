#!/usr/bin/env bash
# tools/release.sh <message file> : run every check, and only if all of them pass, commit and push.
set -euo pipefail
cd "$(dirname "$0")/.."
for t in tests/*.js; do grep -q "$t" .github/workflows/pages.yml || { echo "$t is not run by pages.yml"; exit 1; }; node "$t" > /dev/null || { echo "STOPPED: $t fails"; exit 1; }; done
D=$(mktemp -d); bash tools/build-site.sh checkonly "$D/site"; rm -rf "$D"
git add -A; git commit -qF "$1"; git push -q origin velmarrow:main velmarrow; git log --oneline -1
