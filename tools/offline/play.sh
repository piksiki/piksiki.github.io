#!/bin/sh
# Пиксики без интернета. Сохранения лежат в домашней папке, поэтому игру можно обновлять и переносить.
here=$(cd "$(dirname "$0")" && pwd)
page=$here/game/pixies.html
[ -f "$page" ] || page=$here/../Resources/pixies.html
[ -f "$page" ] || { echo "Сначала распакуйте весь архив" >&2; exit 1; }

# где лежит браузер с таким именем
find_it() {
  if [ "$sys" = Darwin ]; then
    for a in "${PIXIES_APPS:-/Applications}" "$HOME/Applications"; do
      [ -x "$a/$1.app/Contents/MacOS/$1" ] && { printf '%s\n' "$a/$1.app/Contents/MacOS/$1"; return 0; }
    done; return 1
  fi
  command -v "$1"
}
put() { mkdir -p "$1" && cp "$page" "$1/pixies.html" || { echo "Не получилось записать в $1" >&2; exit 1; }; }

sys=$(uname)
if [ "$sys" = Darwin ]; then
  data="$HOME/Library/Application Support/Pixies"
  list='Google Chrome|Microsoft Edge|Brave Browser|Chromium'; plain=Safari
else
  data=${XDG_DATA_HOME:-$HOME/.local/share}/pixies
  list='google-chrome|google-chrome-stable|chromium|chromium-browser|microsoft-edge|brave-browser|brave'; plain=firefox
fi
mkdir -p "$data" || exit 1

# питомцы живут в том браузере, где игра открылась впервые: его и помним
was=$(cat "$data/browser" 2>/dev/null)
b=; exe=
if [ "$was" = "$plain" ]; then b=$plain
elif [ -n "$was" ] && exe=$(find_it "$was"); then b=$was
else
  oldIFS=$IFS; IFS='|'
  for n in $list; do exe=$(find_it "$n") && { b=$n; break; }; done
  IFS=$oldIFS; [ -n "$b" ] || b=$plain
fi
printf '%s\n' "$b" > "$data/browser"

# браузер из snap не видит скрытых папок, ему нужна своя
s=${b%-browser}
if [ "$sys" != Darwin ] && [ -d "${PIXIES_SNAP:-/snap}/$s" ]; then data=$HOME/snap/$s/common/pixies; fi
put "$data"

if [ "$b" = "$plain" ]; then
  [ "$sys" = Darwin ] && exec open -a Safari "$data/pixies.html"
  command -v firefox >/dev/null && exec firefox "$data/pixies.html"
  exec xdg-open "$data/pixies.html"
fi
url=file://$(printf %s "$data" | sed 's/%/%25/g; s/ /%20/g; s/#/%23/g; s/?/%3F/g')/pixies.html
exec "$exe" "--app=$url" "--user-data-dir=$data/saves" --no-first-run --no-default-browser-check --window-size=1180,880
