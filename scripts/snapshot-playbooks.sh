#!/usr/bin/env bash
# Keep a local git history of the 5 Live Playbook folders, so radar output B edits can be diffed.
#   scripts/snapshot-playbooks.sh pre    before the radar window (08:45 PT): commit current state
#   scripts/snapshot-playbooks.sh post   after it (run by the review job): commit and log what changed
# History lives in ~/.local/share/therepodex/playbook-history (not synced, not in this repo).
# See changes:  git -C ~/.local/share/therepodex/playbook-history log --stat
set -euo pipefail
. "$(dirname "$0")/lib/radar-env.sh"
PHASE=${1:-pre}
H="$STATE_DIR/playbook-history"
K="$BEIBRAIN_VAULT/03-Knowledge"
FOLDERS=(AI-Tools/Game-Playbooks Design/Design-Playbooks Video-Content/Video-Playbooks Dev-and-Agent-Tools/Build-Playbooks GTM/GTM-Playbooks)
[ -d "$H/.git" ] || { mkdir -p "$H"; git -C "$H" init -q; }
for f in "${FOLDERS[@]}"; do
  [ -d "$K/$f" ] || { log "missing $K/$f"; continue; }
  mkdir -p "$H/$f"
  rsync -a --delete --exclude '.DS_Store' "$K/$f/" "$H/$f/"
done
git -C "$H" add -A
if git -C "$H" diff --cached --quiet; then log "$PHASE: no playbook changes"; exit 0; fi
STAT=$(git -C "$H" diff --cached --shortstat | sed 's/^ //')
FILES=$(git -C "$H" diff --cached --name-only | sed -E 's#^[^/]+/([^/]+)/#\1/#' | paste -sd, - | sed 's/,/, /g')
git -C "$H" -c user.name=therepodex -c user.email=therepodex@localhost commit -qm "$PHASE $(date '+%F %H:%M')"
log "$PHASE: $STAT"
# A 'pre' snapshot that finds changes means something edited playbooks outside the radar window; still worth a line.
radar_log "playbooks ($PHASE): $STAT — $FILES. Diff: git -C ~/.local/share/therepodex/playbook-history show"
