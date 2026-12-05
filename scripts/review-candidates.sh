#!/usr/bin/env bash
# Weekly review of Grok Bot's candidate file, Mondays ~03:00 PT (after Grok Bot's 02:00 scout).
# Finds the newest Candidates/*.md marked `review: pending-claude-code` and has this Mac's
# logged-in Claude Code CLI check every line against GitHub. It may edit only that one file.
# No paid API: it uses `claude -p` and `gh api` (your logged-in gh).
set -euo pipefail
cd "$(dirname "$0")/.."
if [ -z "${BEIBRAIN_VAULT:-}" ] && [ -f .env ]; then set -a; . ./.env; set +a; fi
: "${BEIBRAIN_VAULT:?set BEIBRAIN_VAULT in .env}"
DIR="$BEIBRAIN_VAULT/01-Projects/Repo-Directory/Candidates"
log() { echo "[$(date '+%F %T')] $*"; }

# Obsidian Sync may lag behind Grok Bot: wait up to 2 hours for a pending file.
FILE=""
for _ in $(seq 1 13); do
  FILE=$(grep -l '^review: *pending-claude-code' "$DIR"/[0-9][0-9][0-9][0-9]-W*.md 2>/dev/null | sort | tail -1 || true)
  [ -n "$FILE" ] && break
  [ "${1:-}" = "--now" ] && break
  sleep 600
done
[ -z "$FILE" ] && { log "no candidate file pending review"; exit 0; }
log "reviewing $FILE"

LISTED=$(curl -fsS https://therepodex.com/repos.json | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).repos.map(r=>r.id.toLowerCase()).join(" ")))')

PROMPT="You are reviewing TheRepodex weekly candidate file: $FILE
TheRepodex (https://therepodex.com) lists open-source GitHub repos that people building software products actually use. Categories: GTM, Design, Build, Video (includes audio), Game.

For each \`- [ ] https://github.com/owner/repo ...\` line:
1. Run \`gh api repos/<owner>/<repo>\`. It must be public, not archived, not a fork, pushed within 90 days, and have at least 200 stars. Check a README exists with \`gh api repos/<owner>/<repo>/readme --jq .name\`. A repo under 200 stars may stay only if the line claims +100 stars in 30 days and that looks plausible; say \"30-day gain not verified\" on the line.
2. It must not already be listed. Already listed ids: $LISTED
3. It must sit under one of the headings GTM, Design, Build, Video, Game, by its main use. Move it to the right heading if wrong.
4. Judge whether a serious solo builder would actually reach for it this month. Skip job or place lists, personal-life tools, finance/trading, medical, dating/companions, adult content, crypto tokens, and repos with no clear purpose. Be strict: fewer and better.
5. Fix wrong star counts and one-liners in place. Keep the line format: \`- [ ] https://github.com/owner/repo — one line. <stars> stars, +<n> in 30 days. Source: <url>\`.
6. Move lines that fail or are weak into a final \`## Dropped by review\` section, each with a short reason after the line.

Rules: edit only $FILE. Never tick a box. Never create, move or delete files. When done, change the front matter to \`review: done-claude-code\` and add one line under the title, like \`Claude Code kept 14, dropped 3.\`
Reply with one line: kept N, dropped M."

claude -p --model sonnet --output-format text \
  --add-dir "$DIR" \
  --allowedTools "Read" "Edit(/$FILE)" "Bash(gh api:*)" \
  --disallowedTools "Write" "WebFetch" "WebSearch" \
  <<<"$PROMPT"

grep -q '^review: *done-claude-code' "$FILE" && log "done" || { log "review did not finish; file still pending"; exit 1; }
