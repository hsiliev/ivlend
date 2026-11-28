#!/bin/bash
# Creates the lightbox images: images/gallery/<dir>/originals/NNN.jpg ->
# images/gallery/<dir>/fulls/NNN.webp (at most 2000px on the long edge, never upscaled).
# Existing, up-to-date files are kept. Originals are never modified.
#
# Usage: images/create-fulls.sh <dir> [<dir>...]
set -euo pipefail
cd "$(dirname "$0")/gallery"

for dir in "$@"; do
  mkdir -p "$dir/fulls"
  for path in "$dir"/originals/*.jpg; do
    out="$dir/fulls/$(basename "$path" .jpg).webp"
    if [[ ! -f "$out" || "$path" -nt "$out" ]]; then
      echo "Creating $out ..."
      convert "$path" -auto-orient -resize '2000x2000>' -quality 82 "$out"
    fi
  done
done
