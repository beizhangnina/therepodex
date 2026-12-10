#!/usr/bin/env bash
# Alert (macOS notification + line in Candidates/radar-log.md) when the live site is stale or the MCP is down.
# Runs after the daily update and after each candidate review. Silent when healthy.
set -uo pipefail
. "$(dirname "$0")/lib/radar-env.sh"
MAX_AGE_H=${MAX_AGE_H:-36}
problems=()

gen=$(curl -fsS --max-time 30 https://therepodex.com/repos.json | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{console.log(JSON.parse(s).generated_at)}catch{}})' 2>/dev/null)
if [ -z "$gen" ]; then
  problems+=("repos.json unreachable")
else
  age=$(node -e 'console.log(Math.floor((Date.now()-Date.parse(process.argv[1]))/3600000))' "$gen")
  [ "$age" -gt "$MAX_AGE_H" ] && problems+=("site data is ${age}h old (daily update not running)")
fi

tools=$(curl -fsS --max-time 30 -X POST https://therepodex.com/mcp \
  -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' 2>/dev/null \
  | sed -n 's/^data: //p;/^{/p' | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{console.log(JSON.parse(s.trim().split("\n").pop()).result.tools.length)}catch{console.log(0)}})')
[ "${tools:-0}" -ge 6 ] || problems+=("MCP tools/list returned ${tools:-0} tools")

if [ ${#problems[@]} -gt 0 ]; then
  msg=$(IFS='; '; echo "${problems[*]}")
  alert "Health: $msg"; log "UNHEALTHY: $msg"; exit 1
fi
log "healthy: data ${age}h old, $tools MCP tools"
