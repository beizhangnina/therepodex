#!/usr/bin/env bash
# Review new radar candidates, Mon/Wed/Fri ~10:00 PT (radar runs ~09:00 PT; spec: Candidates/RADAR-SPEC.md).
# The radar appends to one ISO-week file 3x a week, so this reviews only lines it has not seen before
# (state: ~/.local/share/therepodex/reviewed-candidates.txt). Uses `claude -p` and `gh api`; edits only that file.
#   scripts/review-candidates.sh          wait up to 2h for Obsidian Sync to bring new lines
#   scripts/review-candidates.sh --now    don't wait
set -euo pipefail
. "$(dirname "$0")/lib/radar-env.sh"
SEEN="$STATE_DIR/reviewed-candidates.txt"; touch "$SEEN"

# A radar run that still used the pre-rename folder: fold its lines into the new folder.
if [ -d "$OLD_CAND" ]; then
  for f in "$OLD_CAND"/[0-9][0-9][0-9][0-9]-W*.md; do
    [ -f "$f" ] || continue
    dest="$CAND/$(basename "$f")"
    if [ -f "$dest" ]; then
      { grep -E '^[[:space:]]*- \[[ xX]\] https://github\.com/' "$f" || true; } | while IFS= read -r line; do
        url=$(grep -oiE 'https://github\.com/[^/ ]+/[^/ )]+' <<<"$line" | head -1)
        grep -qiF "$url" "$dest" || printf '%s\n' "$line" >> "$dest"
      done
      rm "$f"
    else
      mv "$f" "$dest"
    fi
    log "folded $(basename "$f") from the old Repo-Directory folder"
  done
fi

urls() { { grep -oiE '^[[:space:]]*- \[[ xX]\] https://github\.com/[^/ ]+/[^/ )]+' "$1" | sed -E 's#.*https://github\.com/#https://github.com/#; s#\.git$##; s#/$##' | tr 'A-Z' 'a-z' | sort -u; } || true; }

FILE=""; NEW=""
for _ in $(seq 1 13); do
  FILE=$(ls "$CAND"/[0-9][0-9][0-9][0-9]-W*.md 2>/dev/null | sort | tail -1 || true)
  if [ -n "$FILE" ]; then NEW=$(urls "$FILE" | comm -23 - <(sort -u "$SEEN") || true); fi
  [ -n "$NEW" ] && break
  [ "${1:-}" = "--now" ] && break
  sleep 600
done
[ -z "$NEW" ] && { log "no new candidate lines"; radar_log "review: no new lines${FILE:+ in $(basename "$FILE")}"; exit 0; }
N_NEW=$(wc -l <<<"$NEW" | tr -d ' ')
log "reviewing $N_NEW new lines in $FILE"

# Deterministic scan of GitHub author text (description, topics, homepage). README is not fetched.
# Hits are logged; catalog publish hold-back is applied later by enrich + the public allowlist.
while IFS= read -r u; do
  [ -z "$u" ] && continue
  id=${u#https://github.com/}
  payload=$(gh api "repos/$id" --jq '{description:.description,topics:.topics,homepage:.homepage}' 2>/dev/null || echo '{}')
  reason=$(printf '%s' "$payload" | node --input-type=module -e '
    import { scanRepoAuthorText } from "./lib/public-output.mjs";
    let s = "";
    process.stdin.on("data", (d) => { s += d; });
    process.stdin.on("end", () => {
      let j = {};
      try { j = JSON.parse(s || "{}"); } catch {}
      const reasons = scanRepoAuthorText({ description: j.description, topics: j.topics || [], homepage: j.homepage });
      if (reasons.length) process.stdout.write(reasons.join(","));
    });
  ')
  if [ -n "$reason" ]; then
    log "flagged candidate $id: $reason"
    radar_log "review scan flagged $id: $reason"
  fi
done <<<"$NEW"

LISTED=$(curl -fsS https://therepodex.com/repos.json | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).repos.map(r=>r.id.toLowerCase()).join(" ")))')
sed -i '' -E 's/^review: *.*/review: pending-claude-code/' "$FILE"

PROMPT="You are reviewing TheRepodex candidate file: $FILE
TheRepodex (https://therepodex.com) lists open-source GitHub repos that people building software products actually use. Categories: GTM, Design, Build, Video (includes audio), Game.

The radar appends to this file several times a week. Review ONLY the lines for these repos (they are new since the last review):
$NEW
Leave every other line exactly as it is, including ticked [x] lines and the Dropped section.

For each new line:
1. Run \`gh api repos/<owner>/<repo>\`. It must be public, not archived, not a fork, pushed within 90 days, and have at least 200 stars. Check a README exists with \`gh api repos/<owner>/<repo>/readme --jq .name\`. Do not use or estimate 30-day star gain; the only metrics are total stars and last commit date (pushed_at).
2. It must not already be listed. Already listed ids: $LISTED
   If the same repo appears twice in the file, keep one line.
3. It must sit under one of the headings GTM, Design, Build, Video, Game, by its main use. New lines may have been appended at the end of the file or below \`## Dropped by review\`: move kept ones under the right heading.
4. Judge whether a serious solo builder would actually reach for it this month. Skip job or place lists, personal-life tools, finance/trading, medical, dating/companions, adult content, crypto tokens, and repos with no clear purpose. Be strict: fewer and better.
5. Fix wrong star counts and one-liners in place. Keep the line format: \`- [ ] https://github.com/owner/repo — one line. <stars> stars. Source: <url>\`.
6. Move lines that fail or are weak into the final \`## Dropped by review\` section (create it if missing), each with a short reason after the line.

Rules: edit only $FILE. Never tick a box. Never delete a repo's line: keep it or move it to Dropped. Never create, move or delete files. When done, set the front matter to \`review: done-claude-code\` and keep one summary line under the title of the form \`Claude Code kept <total kept>, dropped <total dropped>.\` (replace the previous summary line).
Reply with one line: kept N, dropped M (for the new lines only)."

OUT=$(claude -p --model sonnet --output-format text \
  --add-dir "$CAND" \
  --allowedTools "Read" "Edit(/$FILE)" "Bash(gh api:*)" \
  --disallowedTools "Write" "WebFetch" "WebSearch" \
  <<<"$PROMPT")
log "claude: $OUT"

if ! grep -q '^review: *done-claude-code' "$FILE"; then
  alert "Candidate review did not finish: $(basename "$FILE") still pending"; exit 1
fi
# Count kept / dropped among the new lines by where each URL now sits.
DROP_AT=$(grep -n '^## Dropped by review' "$FILE" | head -1 | cut -d: -f1); DROP_AT=${DROP_AT:-999999}
K=0; D=0; M=0
while IFS= read -r u; do
  ln=$(grep -niE "${u//./\\.}([ )/]|$)" "$FILE" | head -1 | cut -d: -f1 || true)
  if [ -z "$ln" ]; then M=$((M+1)); elif [ "$ln" -gt "$DROP_AT" ]; then D=$((D+1)); else K=$((K+1)); fi
done <<<"$NEW"
printf '%s\n' "$NEW" >> "$SEEN"
radar_log "review $(basename "$FILE"): $N_NEW new, kept $K, dropped $D$([ $M -gt 0 ] && echo ", $M missing after review")"
log "done: new $N_NEW, kept $K, dropped $D"
