#!/usr/bin/env bash
# Builds StreamMe for LG (an .ipk file for webOS TVs).
#
#   tools/build.sh                      fetches the interface named in interface.ref
#   INTERFACE_FILE=Reelbox.html tools/build.sh   uses a local copy instead
#   BUILD=7 tools/build.sh              sets the build number (GitHub Actions uses its run number)
#
# Needs Node.js (for LG's packaging tool, @webos-tools/cli, and tools/legacy.mjs), Python 3 and curl.
set -euo pipefail
cd "$(dirname "$0")/.."

VER=$(tr -d ' \r\n' < version.txt)
REF=$(tr -d ' \r\n' < interface.ref)
BUILD=${BUILD:-0}
OUT=${OUT:-dist}

rm -rf build "$OUT"
mkdir -p build/app "$OUT"
cp app/icon.png app/largeIcon.png app/splash.png build/app/

if [ -n "${INTERFACE_FILE:-}" ]; then
  cp "$INTERFACE_FILE" build/interface.html
else
  curl -fsSL "https://raw.githubusercontent.com/Xebilon/reelbox-android/$REF/web/Reelbox.html" -o build/interface.html
fi
python3 tools/prepare.py build/interface.html build/app "$VER" "$BUILD"
# older LG TVs (webOS 4–6) have older web engines: the page is converted so it runs there too (tools/legacy.mjs)
npm --prefix tools ci --no-audit --no-fund --loglevel=error
node tools/legacy.mjs build/app/index.html

npx --yes -p @webos-tools/cli@3.2.6 ares-package --no-minify build/app service -o build/ipk
IPK=$(ls build/ipk/*.ipk)
cp "$IPK" "$OUT/StreamMe-$VER-lg.ipk"
echo "Built $OUT/StreamMe-$VER-lg.ipk"
