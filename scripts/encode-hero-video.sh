#!/usr/bin/env bash
# Encodes the 4K restaurant film into small, web-ready hero videos.
#
#   bash scripts/encode-hero-video.sh            # uses ffmpeg from PATH
#   FFMPEG=/path/to/ffmpeg bash scripts/encode-hero-video.sh
#
# Output (public/assets/video/):
#   hero-1920.mp4           1920 wide, large desktop screens
#   hero-1280.mp4           1280 wide, default
#   hero-portrait-720.mp4   720x1280 centre crop for phones held upright
# All are H.264, silent, 25 fps, with the index at the front (+faststart) so they
# start playing before the whole file has downloaded.
set -euo pipefail

FFMPEG="${FFMPEG:-ffmpeg}"
SRC="public/assets/video/restaurant-montage.mov"
OUT="public/assets/video"

common=(-hide_banner -loglevel warning -y -i "$SRC" -an -c:v libx264 -preset slow -profile:v high -pix_fmt yuv420p -movflags +faststart -r 25)

"$FFMPEG" "${common[@]}" -vf "scale=1920:-2:flags=lanczos" -crf 28 -maxrate 4M -bufsize 8M "$OUT/hero-1920.mp4"
"$FFMPEG" "${common[@]}" -vf "scale=1280:-2:flags=lanczos" -crf 27 -maxrate 2.5M -bufsize 5M "$OUT/hero-1280.mp4"
"$FFMPEG" "${common[@]}" -vf "crop=ih*9/16:ih,scale=720:1280:flags=lanczos" -crf 28 -maxrate 2M -bufsize 4M "$OUT/hero-portrait-720.mp4"

ls -la "$OUT"/hero-*.mp4
