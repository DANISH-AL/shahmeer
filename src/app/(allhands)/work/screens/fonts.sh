#!/bin/sh
# One-time setup for offline HTML captures. Font files are not needed by the site.
set -eu
cd "$(dirname "$0")"
mkdir -p fonts
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
for face in archivo fraunces dm-sans space-grotesk manrope dynapuff anton space-mono; do
  scope=@fontsource-variable
  weight=wght
  case "$face" in
    anton|space-mono) scope=@fontsource; weight=400;;
  esac
  file=$(npm pack --silent --pack-destination "$tmp" "$scope/$face@6.0.0")
  tar -xOf "$tmp/$file" "package/files/$face-latin-$weight-normal.woff2" > "fonts/$face.woff2"
done
