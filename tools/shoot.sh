#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT_DIR="$ROOT_DIR/assets/covers"
mkdir -p "$OUT_DIR"

TARGETS=(
  "skorge|https://skorge.vercel.app"
  "dragit|https://drag-it-lilac.vercel.app"
  "photobooth|https://zhafr01.github.io/Photobooth-PCKV/"
  "pojok|https://zhafr01.github.io/pojokbacatlogosari/"
  "memories|https://zhafr01.github.io/MemoriesofUMBBM/"
  "koreo|https://zhafr01.github.io/koreoelektrofans/"
  "ebatik|https://zhafr01.github.io/WebBatik/"
  "ppdb|https://zhafr01.github.io/PPDB-V2/"
  "porto|https://zhafr01.github.io/PortoUIUX/"
  "bpa|https://zhafr01.github.io/recruitmentscreening/"
  "batu|https://zhafr01.github.io/PortofolioIndustri/"
  "pendidikan|https://zhafr01.github.io/PortofolioPendidikan/"
  "hmps|https://zhafr01.github.io/hmps_mpi/"
)

TMP_PNG="/tmp/dev-cv-shoot.png"

for entry in "${TARGETS[@]}"; do
  key="${entry%%|*}"
  url="${entry#*|}"
  echo "Capturing $key -> $url"
  rm -f "$TMP_PNG"
  if timeout 30 google-chrome \
    --headless=new \
    --disable-gpu \
    --no-sandbox \
    --hide-scrollbars \
    --window-size=1280,800 \
    --virtual-time-budget=8000 \
    --screenshot="$TMP_PNG" \
    "$url" >/dev/null 2>&1; then
    if [ -s "$TMP_PNG" ]; then
      magick "$TMP_PNG" -resize 640x400^ -gravity north -extent 640x400 -quality 78 "$OUT_DIR/${key}.jpg"
      echo "  saved $OUT_DIR/${key}.jpg"
    else
      echo "  warning: empty screenshot for $key"
    fi
  else
    echo "  warning: failed to capture $key"
  fi
done

rm -f "$TMP_PNG"
ls -lh "$OUT_DIR"
