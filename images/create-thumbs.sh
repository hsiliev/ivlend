#!/bin/bash
# Creates WebP thumbnails (height 400) for images/gallery/<dir>/originals/*.jpg
# in images/gallery/<dir>/thumbs/NNN.webp. Existing, up-to-date thumbnails are kept.
#
# Usage: images/create-thumbs.sh <dir> [<dir>...]

set -euo pipefail
cd "$(dirname "$0")/gallery"

for dir in "$@"; do
  mkdir -p "$dir/thumbs"
  for path in "$dir"/originals/*.jpg; do
    file=$(basename "$path" .jpg)
    thumb="$dir/thumbs/$file.webp"
    if [[ ! -f "$thumb" || "$path" -nt "$thumb" ]]; then
      echo "Creating thumbnail $thumb ..."
      convert "$path" -auto-orient -thumbnail x400 -quality 80 "$thumb"
    fi
  done
done
