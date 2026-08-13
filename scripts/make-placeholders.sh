#!/usr/bin/env bash
# Generuje placeholderowe media (cover / preview.mp4 / gallery) w public/media,
# zeby layout dzialal zanim wrzucisz prawdziwe pliki.
# Wymaga: ffmpeg w PATH.  Uruchom:  bash scripts/make-placeholders.sh
set -euo pipefail
cd "$(dirname "$0")/.."

FF="ffmpeg -hide_banner -loglevel error -y"

# slug|kolor-1|kolor-2  (kolory w tonacji strony: fiolet / pomarancz / czern)
GAMES=(
  "shadow-tycoon|0x1A0F24|0x3A1848"
  "neon-parkour|0x14121F|0x2B1640"
  "blade-legends|0x1E1208|0x4A2110"
)

UGC=(
  "void-crown|0x1A0F24|0x3A1848"
  "ember-wings|0x1E1208|0x4A2110"
  "halo-spike|0x121218|0x2A2A34"
  "violet-visor|0x160B1C|0x44207F"
  "rift-blade|0x0F1420|0x1B3352"
  "sparkle-aura|0x1C1408|0x53331A"
)

still() { # $1=out $2=w $3=h $4=c0 $5=c1  (jpg: ziarno ok, kompresuje sie dobrze)
  $FF -f lavfi -i "gradients=s=$2x$3:c0=$4:c1=$5:nb_colors=2:x0=0:y0=0:x1=$2:y1=$3" \
      -vf "noise=alls=8:allf=t+u,vignette=PI/5" -frames:v 1 -q:v 6 "$1"
}

still_png() { # $1=out $2=w $3=h $4=tlo $5=akcent
  # Plaskie, dwutonowe - PNG z gradientem/ziarnem wazy megabajty, plaskie ~5 kB.
  local m=$(( $2 / 5 ))
  local t=$(( $2 / 100 + 1 ))
  $FF -f lavfi -i "color=c=$4:s=$2x$3" \
      -vf "drawbox=x=$m:y=$m:w=$(( $2 - 2*m )):h=$(( $3 - 2*m )):color=$5:t=$t,format=rgb24" \
      -frames:v 1 -compression_level 100 "$1"
}

clip() { # $1=out $2=w $3=h $4=dur $5=c0 $6=c1
  $FF -f lavfi -i "gradients=s=$2x$3:c0=$5:c1=$6:c2=0x08080A:nb_colors=3:speed=0.035:d=$4" \
      -vf "noise=alls=6:allf=t,vignette=PI/5,format=yuv420p" \
      -c:v libx264 -preset slow -crf 30 -movflags +faststart -an -r 24 "$1"
}

echo "==> games"
for row in "${GAMES[@]}"; do
  IFS='|' read -r slug c0 c1 <<<"$row"
  d="public/media/games/$slug"
  mkdir -p "$d/gallery"
  still "$d/cover.jpg" 1280 720 "$c0" "$c1"
  clip  "$d/preview.mp4" 960 540 5 "$c0" "$c1"
  for i in 1 2 3; do still "$d/gallery/$i.jpg" 1600 900 "$c1" "$c0"; done
  echo "    $slug"
done

echo "==> ugc"
for row in "${UGC[@]}"; do
  IFS='|' read -r slug c0 c1 <<<"$row"
  d="public/media/ugc/$slug"
  mkdir -p "$d/gallery"
  still_png "$d/cover.png" 800 800 "$c0" "$c1"
  still_png "$d/gallery/1.png" 1200 1200 "$c1" "$c0"
  echo "    $slug"
done

echo "==> showreel"
mkdir -p public/media/showreel
clip  "public/media/showreel/showreel.mp4" 1280 720 10 0x1A0F24 0x3A1848
still "public/media/showreel/poster.jpg" 1920 1080 0x0E0E12 0x1A0F24

echo "Gotowe."
