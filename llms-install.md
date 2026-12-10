# Installing TheRepodex MCP server

TheRepodex is a **remote** MCP server. There is nothing to download, build or run locally, and no API key.

- URL: `https://therepodex.com/mcp`
- Transport: streamable HTTP (JSON responses; no session required)
- Auth: none
- Tools (read-only): `search_repos`, `top_in_category`, `get_repo`, `whats_new`, `list_use_cases`, `get_use_case`, `list_playbooks`, `get_playbook`

## Steps

1. Add the URL above as a remote / HTTP MCP server named `repodex` in the client's MCP settings. Examples:

   Cline, Cursor, Claude Desktop config files and most clients that use `mcpServers`:

   ```json
   {
     "mcpServers": {
       "repodex": {
         "url": "https://therepodex.com/mcp"
       }
     }
   }
   ```

   If the client needs an explicit transport type, use `"type": "streamableHttp"` (Cline) or `"type": "http"` (VS Code, Claude Code).

   Claude Code: `claude mcp add --transport http --scope user repodex https://therepodex.com/mcp`
   Codex: `codex mcp add repodex --url https://therepodex.com/mcp`

2. Reload the client so it picks up the server.

3. Check it works: call `search_repos` with `{"query": "seo audit"}`. You should get a short list of GitHub repos with stars and an English one-line note.

## Troubleshooting

- A plain browser GET on `/mcp` returns a short text hint; MCP traffic uses POST. That is expected.
- HTTP 429 means the 120 requests/minute/IP limit was hit; wait a minute.
- No MCP support? Read `https://therepodex.com/llms.txt` or call `https://therepodex.com/api/search?q=<words>`.
