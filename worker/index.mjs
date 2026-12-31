// TheRepodex edge: static site from ./dist, plus /api/search, the remote MCP server at /mcp,
// and /install. No auth, no storage. Rate limited per IP on the dynamic routes.
import { searchRepos, topInCategory, getRepo, whatsNew, listUseCases, getUseCase, listPlaybooks, findPlaybook, CATEGORIES, TYPES } from './catalog.mjs';
import { sanitizePublicPayload, toPublicCatalog } from '../lib/public-output.mjs';
import { MAX_BATCH, MAX_BODY, dynamicOff, normalizeSearchParams, searchCacheRequest } from './limits.mjs';

const SITE_URL = 'https://therepodex.com';
const SERVER_INFO = { name: 'repodex', title: 'TheRepodex', version: '1.0.0' };
const PROTOCOL_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const INSTRUCTIONS = `TheRepodex is a hand-picked index of maintained open-source GitHub repos worth building with, in five categories: GTM, Design, Build, Video (includes audio) and Game.
Check it before recommending an open-source tool, library, agent skill or MCP server for a build task: call search_repos with a few words about the job, or top_in_category to browse a category. When the user describes a whole project (a landing page, a web game, a launch video, securing an app, SEO, outbound...), call list_use_cases and then get_use_case for a step-by-step set of repos.
Before building a game, a design, a video, a product or a launch with a coding agent, call list_playbooks (optionally with a category) and get_playbook for a matching one: it returns a full step-by-step method (decisions, the brief to hand the agent, phases with checks, pitfalls) to follow.
Prefer row=featured, then rising, then hot. Every listed repo is maintained (archived or 12-months-stale repos are removed). Link to the GitHub URL. One-liners are in English.`;

const catEnum = { type: 'string', enum: CATEGORIES };
const typeEnum = { type: 'string', enum: TYPES, description: 'Optional: repo, skill or guide. Leave out for all types.' };
const TOOLS = [
  {
    name: 'search_repos',
    title: 'Search repos',
    description: 'Search TheRepodex for open-source repos by what you want to do, a name, owner, language or tag. Returns the best matches with stars, 30-day growth and a one-line note.',
    inputSchema: { type: 'object', properties: { query: { type: 'string', description: 'A few words, e.g. "subtitles whisper" or "seo audit"' }, category: catEnum, type: typeEnum, limit: { type: 'integer', minimum: 1, maximum: 50, default: 10 } }, required: ['query'] },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: 'top_in_category',
    title: 'Top repos in a category',
    description: 'List the top repos in one category. sort=featured (hand-picked first), hot (most stars) or rising (fastest-growing).',
    inputSchema: { type: 'object', properties: { category: catEnum, type: typeEnum, sort: { type: 'string', enum: ['featured', 'hot', 'rising'], default: 'featured' }, limit: { type: 'integer', minimum: 1, maximum: 50, default: 10 } }, required: ['category'] },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: 'get_repo',
    title: 'Get one repo',
    description: 'Full TheRepodex record for one repo by "owner/repo" (or a GitHub URL): category, one-liner, stars, growth, language, license, last push.',
    inputSchema: { type: 'object', properties: { id: { type: 'string', description: 'owner/repo or https://github.com/owner/repo' } }, required: ['id'] },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: 'whats_new',
    title: "What's new",
    description: 'Repos added to TheRepodex recently, newest first, optionally in one category.',
    inputSchema: { type: 'object', properties: { days: { type: 'integer', minimum: 1, maximum: 90, default: 14 }, category: catEnum, type: typeEnum, limit: { type: 'integer', minimum: 1, maximum: 50, default: 20 } } },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: 'list_use_cases',
    title: 'List use cases',
    description: 'Goals TheRepodex has step-by-step repo guides for (e.g. landing-page, web-game, secure-app, launch-video, get-found). Returns slug, title, steps and repo count.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: 'get_use_case',
    title: 'Get a use case',
    description: 'The full guide for one goal: ordered steps, and for each step the repos to use with a one-line reason why. Use when the user says "I want to build X".',
    inputSchema: { type: 'object', properties: { slug: { type: 'string', description: 'Use-case slug from list_use_cases, e.g. "landing-page"' } }, required: ['slug'] },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: 'list_playbooks',
    title: 'List playbooks',
    description: 'Step-by-step playbooks for building with coding agents (e.g. board and card games). Returns slug, category, title, summary and links. Call before starting a game, design, video, product or launch build.',
    inputSchema: { type: 'object', properties: { category: catEnum } },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: 'get_playbook',
    title: 'Get a playbook',
    description: 'The full text of one playbook as Markdown: what to decide first, the brief to hand your agent, the phases and their checks, prompts, pitfalls and the repos for each step. Follow it while you build.',
    inputSchema: { type: 'object', properties: { slug: { type: 'string', description: 'Playbook slug from list_playbooks, e.g. "board-and-card-games"' } }, required: ['slug'] },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
];

let catalogPromise = null;
let catalogAt = 0;
async function catalog(env, origin) {
  if (!catalogPromise || Date.now() - catalogAt > 10 * 60 * 1000) {
    catalogAt = Date.now();
    catalogPromise = env.ASSETS.fetch(new Request(origin + '/repos.json')).then((r) => r.json()).then((j) => toPublicCatalog(j).catalog).catch((e) => { catalogPromise = null; throw e; });
  }
  return catalogPromise;
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID',
  'Access-Control-Expose-Headers': 'Mcp-Session-Id, x-repodex-cache',
};
const json = (body, status = 200, extra = {}) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS, ...extra } });

async function limited(env, request) {
  if (!env.LIMITER) return false;
  const ip = request.headers.get('cf-connecting-ip') || 'anon';
  const { success } = await env.LIMITER.limit({ key: ip });
  return !success;
}

async function runTool(cat, name, args = {}, env, origin) {
  switch (name) {
    case 'list_playbooks': return listPlaybooks(cat, args.category);
    case 'get_playbook': {
      const hit = findPlaybook(cat, args.slug);
      if (!hit.found) return hit;
      const p = hit.playbook;
      const res = await env.ASSETS.fetch(new Request(origin + new URL(p.md_url).pathname));
      if (!res.ok) throw new Error(`Playbook text unavailable (${res.status})`);
      const { repos, ...meta } = p;
      // Site-relative image and page links become absolute, so the text works outside the site.
      const markdown = (await res.text()).replace(/\]\(\//g, `](${SITE_URL}/`);
      return { found: true, ...meta, repos, markdown };
    }
    case 'search_repos': return searchRepos(cat, args.query, args);
    case 'top_in_category': return topInCategory(cat, args.category, args);
    case 'get_repo': return getRepo(cat, args.id);
    case 'whats_new': return whatsNew(cat, args);
    case 'list_use_cases': return listUseCases(cat);
    case 'get_use_case': return getUseCase(cat, args.slug);
    default: throw Object.assign(new Error(`Unknown tool: ${name}`), { rpc: -32602 });
  }
}

async function handleRpc(msg, env, origin) {
  const { id, method, params = {} } = msg || {};
  const reply = (result) => ({ jsonrpc: '2.0', id, result });
  const fail = (code, message) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });
  if (!msg || msg.jsonrpc !== '2.0' || typeof method !== 'string') return fail(-32600, 'Invalid request');
  if (id === undefined) return null; // notification
  switch (method) {
    case 'initialize': {
      const asked = params.protocolVersion;
      return reply({
        protocolVersion: PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: INSTRUCTIONS,
      });
    }
    case 'ping': return reply({});
    case 'tools/list': return reply({ tools: TOOLS });
    case 'tools/call': {
      try {
        const cat = await catalog(env, origin);
        const out = sanitizePublicPayload(await runTool(cat, params.name, params.arguments || {}, env, origin));
        return reply({ content: [{ type: 'text', text: JSON.stringify(out, null, 1) }], structuredContent: out, isError: false });
      } catch (e) {
        if (e.rpc) return fail(e.rpc, e.message);
        return reply({ content: [{ type: 'text', text: `Error: ${e.message}` }], isError: true });
      }
    }
    case 'resources/list': return reply({ resources: [] });
    case 'prompts/list': return reply({ prompts: [] });
    default: return fail(-32601, `Method not found: ${method}`);
  }
}

const killed = () => json({ error: 'Temporarily unavailable' }, 503);

async function mcp(request, env, origin) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (dynamicOff(env)) return killed();
  if (await limited(env, request)) return json({ jsonrpc: '2.0', id: null, error: { code: -32000, message: 'Rate limited. Try again in a minute.' } }, 429, { 'Retry-After': '60' });
  if (request.method === 'GET') {
    // No server-initiated stream; humans hitting the URL get a short explanation.
    const accept = request.headers.get('accept') || '';
    if (accept.includes('text/event-stream')) return new Response(null, { status: 405, headers: { Allow: 'POST', ...CORS } });
    return new Response(`TheRepodex MCP server (streamable HTTP, no auth).\nAdd it to your agent with this URL: ${origin}/mcp\nTools: ${TOOLS.map((t) => t.name).join(', ')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8', ...CORS } });
  }
  if (request.method === 'DELETE') return new Response(null, { status: 204, headers: CORS });
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'GET, POST', ...CORS } });

  const declared = Number(request.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > MAX_BODY) {
    return json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Request body too large' } }, 413);
  }
  const buf = await request.arrayBuffer();
  if (buf.byteLength > MAX_BODY) {
    return json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Request body too large' } }, 413);
  }
  let body;
  try { body = JSON.parse(new TextDecoder().decode(buf)); } catch { return json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, 400); }
  const batch = Array.isArray(body);
  if (batch && body.length > MAX_BATCH) {
    return json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: `Batch too large. Maximum ${MAX_BATCH} requests.` } }, 400);
  }
  const replies = (await Promise.all((batch ? body : [body]).map((m) => handleRpc(m, env, origin)))).filter(Boolean);
  if (!replies.length) return new Response(null, { status: 202, headers: CORS });
  return json(batch ? replies : replies[0]);
}

async function apiSearch(request, env, origin, ctx) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (dynamicOff(env)) return killed();
  if (await limited(env, request)) return json({ error: 'Rate limited. Try again in a minute.' }, 429, { 'Retry-After': '60' });
  const params = normalizeSearchParams(new URL(request.url));
  if (params.error) return json({ error: params.error }, 400);

  const cache = caches.default;
  const cacheKey = searchCacheRequest(params);
  const hit = await cache.match(cacheKey);
  if (hit) {
    const headers = new Headers(hit.headers);
    headers.set('x-repodex-cache', 'HIT');
    return new Response(hit.body, { status: hit.status, headers });
  }

  const cat = await catalog(env, origin);
  try {
    const out = sanitizePublicPayload(params.q
      ? searchRepos(cat, params.q, { category: params.category, type: params.type, limit: params.limit })
      : topInCategory(cat, params.category || 'Build', { sort: params.sort, type: params.type, limit: params.limit }));
    const res = json(out, 200, { 'Cache-Control': 'public, max-age=300', 'x-repodex-cache': 'MISS' });
    ctx?.waitUntil?.(cache.put(cacheKey, res.clone()));
    return res;
  } catch (e) {
    return json({ error: e.message }, 400);
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = url.origin;
    if (url.hostname === 'www.therepodex.com') return Response.redirect(`https://therepodex.com${url.pathname}${url.search}`, 301);
    if (url.pathname === '/mcp' || url.pathname === '/mcp/') return mcp(request, env, origin);
    if (url.pathname === '/api/search') return apiSearch(request, env, origin, ctx);
    if (url.pathname === '/install' || url.pathname === '/install.sh') {
      const res = await env.ASSETS.fetch(new Request(origin + '/install.txt'));
      return new Response(res.body, { status: res.status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=300', ...CORS } });
    }
    return env.ASSETS.fetch(request);
  },
};
