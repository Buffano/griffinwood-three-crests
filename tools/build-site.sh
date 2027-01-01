#!/usr/bin/env bash
# tools/build-site.sh <version> <folder> : collect the site. Script links get the version, and sw.js gets the version and the list of files to keep.
set -euo pipefail
V="${1::10}"; OUT="$2"; mkdir "$OUT"
cp -r js icons manifest.webmanifest "$OUT/"; touch "$OUT/.nojekyll"
sed -E "s#(src=\"js/[^\"]+\.js)\"#\1?v=$V\"#" index.html > "$OUT/index.html"
LIST=$(cd "$OUT" && find js icons manifest.webmanifest -type f ! -name '*.md' | sort | sed "s#.*#'&'#" | paste -sd, -)
sed -e "s#VERSION = 'dev', FILES = \[\]#VERSION = '$V', FILES = ['./', 'index.html', $LIST]#" sw.js > "$OUT/sw.js"
grep -q "VERSION = '$V'" "$OUT/sw.js"; grep -q 'phaser-3.80.1.min.js?v=' "$OUT/index.html"; node --check "$OUT/sw.js"
