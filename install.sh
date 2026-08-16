#!/usr/bin/env sh
set -eu

RAW_BASE="https://raw.githubusercontent.com/xkai66/codex-routing-suite/main"
CODEX_HOME_SKILLS="${CODEX_HOME:-$HOME/.codex}/skills"
DEST="$CODEX_HOME_SKILLS/codex-routing-suite"

mkdir -p "$DEST"

if [ -f "SKILL.md" ] && [ -f "reference.md" ]; then
  cp SKILL.md reference.md "$DEST/"
  echo "Installed from local repo: $DEST"
else
  curl -fsSL "$RAW_BASE/SKILL.md" -o "$DEST/SKILL.md"
  curl -fsSL "$RAW_BASE/reference.md" -o "$DEST/reference.md"
  echo "Installed from GitHub: $DEST"
fi

echo ""
echo "Done. Start a new Codex session and mention @codex-routing-suite."
