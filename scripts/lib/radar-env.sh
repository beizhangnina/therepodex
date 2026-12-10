# Shared setup for the radar-side jobs (review, health check, playbook snapshots). Source it.
cd "$(dirname "${BASH_SOURCE[0]}")/../.."
export PATH="$HOME/.local/bin:$HOME/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
if [ -z "${BEIBRAIN_VAULT:-}" ] && [ -f .env ]; then set -a; . ./.env; set +a; fi
: "${BEIBRAIN_VAULT:?set BEIBRAIN_VAULT in .env}"
CAND="$BEIBRAIN_VAULT/01-Projects/Repodex/Candidates"
OLD_CAND="$BEIBRAIN_VAULT/01-Projects/Repo-Directory/Candidates"   # pre-rename path; a radar run may still write here
RADAR_LOG="$CAND/radar-log.md"                                      # review counts, playbook changes, health alerts
STATE_DIR="${THEREPODEX_STATE:-$HOME/.local/share/therepodex}"      # local only, not synced, not in git
mkdir -p "$STATE_DIR"
log() { echo "[$(date '+%F %T')] $*"; }

# Append one row to the radar log (creates the file with a header on first use).
radar_log() {
  [ -f "$RADAR_LOG" ] || printf '# Radar log\n\nWritten by the Mac jobs (review, playbook snapshots, health check). Newest at the bottom.\n\n' > "$RADAR_LOG"
  echo "- $(TZ=America/Los_Angeles date '+%F %a %H:%M') PT · $*" >> "$RADAR_LOG"
}

# Visible alert: macOS notification + radar log line.
alert() {
  osascript -e "display notification \"$1\" with title \"TheRepodex\" sound name \"Basso\"" >/dev/null 2>&1 || true
  radar_log "⚠️ $1"
}

# Current ISO-week candidates file name, e.g. 2026-W50.md
iso_week_file() { echo "$(date +%G)-W$(date +%V).md"; }
