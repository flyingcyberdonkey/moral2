#!/bin/sh
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
DIST="$ROOT/dist"
OUTPUT="$DIST/zwischen-uns.xdc"

mkdir -p "$DIST"
rm -f "$OUTPUT"

cd "$ROOT"
zip -q -X "$OUTPUT" manifest.toml index.html styles.css app.js
unzip -tq "$OUTPUT"

sha256sum "$OUTPUT" > "$DIST/zwischen-uns.xdc.sha256"
printf 'Built %s\n' "$OUTPUT"
