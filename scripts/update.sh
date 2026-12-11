#!/bin/bash
# Daily catalog update: vault -> data/ -> dist/ -> live site.
#   scripts/update.sh          rebuild locally, no deploy
#   scripts/update.sh --push   also deploy to Cloudflare and commit (and push, if a remote exists)
# Reads BEIBRAIN_VAULT (required) and GITHUB_TOKEN (optional: falls back to `gh auth token`). Never writes .env.
set -uo pipefail
cd "$(dirname "$0")/.."
export PATH="$HOME/.local/bin:$HOME/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
[ -f .env ] && set -a && . ./.env && set +a
PUSH=0; [ "${1:-}" = "--push" ] && PUSH=1
# --push commits and deploys this checkout, so it must be main with no uncommitted changes to tracked
# code (data/ and README.md are this script's own output, left behind if a previous run failed);
# otherwise someone's work-in-progress (or another branch) would be shipped. Refuse and say so.
if [ $PUSH = 1 ]; then
  BR=$(git symbolic-ref --short -q HEAD || echo detached)
  if [ "$BR" != main ] || [ -n "$(git status --porcelain --untracked-files=no -- . ":!data" ":!README.md")" ]; then
    MSG="Daily update skipped: checkout is on '$BR'$( [ -n "$(git status --porcelain --untracked-files=no -- . ":!data" ":!README.md")" ] && echo ' with uncommitted changes')"
    osascript -e "display notification \"$MSG\" with title \"TheRepodex\"" >/dev/null 2>&1 || true
    printf '[%s] %s\n' "$(date '+%H:%M:%S')" "$MSG"; exit 1
  fi
fi
TODAY=$(TZ=America/Los_Angeles date +%F)
log() { printf '[%s] %s\n' "$(date '+%H:%M:%S')" "$*"; }
fail() {
  log "FAILED: $*"
  node -e "require('fs').writeFileSync('data/last-run.json', JSON.stringify({ran_at:new Date().toISOString(),ok:false,error:process.argv[1],repo_count:null,git_sha:null},null,2)+'\n')" "$*"
  exit 1
}

[ -n "${BEIBRAIN_VAULT:-}" ] || fail "BEIBRAIN_VAULT is not set"
[ -d "$BEIBRAIN_VAULT" ] || fail "vault not found at $BEIBRAIN_VAULT"

log "parse";   node scripts/parse-vault.mjs        || fail "parser"
log "enrich";  node scripts/enrich-github.mjs      || fail "GitHub enrich"
if command -v claude >/dev/null 2>&1; then
  log "categories (new repos only)"; node scripts/classify-categories.mjs || log "classifier failed; new repos keep their vault category"
fi
log "rows";    node scripts/assign-rows.mjs        || fail "rows"
if command -v claude >/dev/null 2>&1; then
  log "one-liners (new repos only)"; node scripts/generate-oneliners.mjs || log "one-liner generator failed; falling back to descriptions"
  log "covers (new repos only)"; node scripts/generate-covers.mjs || log "cover generator failed; new repos get the default cover"
fi
log "build";   node scripts/build.mjs              || fail "build"
log "test";    npm test --silent >/dev/null 2>&1   || fail "tests"

COUNT=$(node -e "console.log(require('./dist/repos.json').counts.total)")
if [ $PUSH = 1 ]; then
  log "deploy"; npx --yes wrangler deploy >/dev/null 2>&1 || fail "wrangler deploy"
  git add data scripts site worker test plugin .claude-plugin package.json package-lock.json wrangler.jsonc README.md .gitignore 2>/dev/null
  git diff --cached --quiet || git commit -qm "chore: daily catalog $TODAY"
fi
SHA=$(git rev-parse --short HEAD 2>/dev/null || echo null)
node -e "require('fs').writeFileSync('data/last-run.json', JSON.stringify({ran_at:new Date().toISOString(),ok:true,repo_count:+process.argv[1],git_sha:process.argv[2],deployed:process.argv[3]==='1'},null,2)+'\n')" "$COUNT" "$SHA" "$PUSH"
if [ $PUSH = 1 ]; then
  git add data/last-run.json && git commit -qm "chore: last run $TODAY" 2>/dev/null
  if git remote get-url origin >/dev/null 2>&1; then
    for i in 1 2 3 4; do git push -q origin main && break; sleep $((i * 5)); done
  fi
fi
log "done: $COUNT repos"
