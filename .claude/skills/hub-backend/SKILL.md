---
name: hub-backend
description: Run and change the Mems Hub's back end on Cloudflare as Hub backend developer. Covers Pages Functions (auth middleware, /api/docs, /api/me, /api/claude), the D1 database and schema, local development with wrangler, adding collections, backups and exports, the auth test matrix, settings and secrets, and how agents read and write Hub data with a service token and scripts/hub.mjs. Use for anything about the Hub's API, database, login lock, data import/export, backups or agent access to Hub data.
---

# Hub backend: API, database and lock

Read `mems-core` first, then `head-of-digital` (accounts, switch day). Owner: **Khadeeja**.
The screen side lives in `hub-ui`. Fields per collection: `mems-core/references/data-model.md`.

## Shape of it
```
browser ──► Cloudflare Access (one-time PIN to contact@) ──► Pages
             functions/_middleware.js  (checks the Access token on EVERY request)
             public/*                  (the app, built from src/index.html)
             functions/api/docs.js           GET    all collections
             functions/api/docs/[col]/[id].js PUT / DELETE one record
             functions/api/me.js             GET    who is signed in
             functions/api/claude.js         POST   Claude (captions, reading screenshots)
             lib/shared.js                   COLLECTIONS list + json() helper
          ──► D1 database "mems-hub" (binding DB), table docs
```

## The lock: functions/_middleware.js
- Runs before every page, file and API call.
- Reads the Access token from the `cf-access-jwt-assertion` header or the `CF_Authorization` cookie.
- Verifies it: RS256 signature against `https://<ACCESS_TEAM_DOMAIN>/cdn-cgi/access/certs` (keys cached 1 h), `iss` = the team domain, `aud` includes `ACCESS_AUD`, not expired.
- The token's email must be in `ALLOWED_EMAILS` (comma-separated, case-insensitive). Then `ctx.data.email` is set and used as `updated_by`.
- Missing settings → 403 "not set up yet". Anything else wrong → 403 "private page".
- `DEV_NO_AUTH=1` (local `.dev.vars` only) skips the check as `dev@local`. **Never set it on Cloudflare.**

## The API
| Call | Does | Errors |
|---|---|---|
| `GET /api/docs` | `{ clients:[{id,data}], payments:[…], … }` every collection | — |
| `PUT /api/docs/:col/:id` body = record JSON | Upsert; strips `id` from the body; sets `updated_at`, `updated_by` | 400 unknown collection / bad JSON / not an object; 413 over 200 KB |
| `DELETE /api/docs/:col/:id` | Deletes | 400 unknown collection; 204 on success |
| `GET /api/me` | `{ email }` | — |
| `POST /api/claude` `{prompt, images?, json?}` | Calls the Claude API (`CLAUDE_MODEL`, default a Haiku model) | 501 if no `ANTHROPIC_API_KEY`; 400 prompt > 8000 chars or > 4 images; 502 upstream |
`hub-shim.js` turns these into the `window.claude.use('db')` the page expects, reloading every 30 s while visible.

## The database
`schema.sql`:
```sql
CREATE TABLE IF NOT EXISTS docs (col TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')), updated_by TEXT, PRIMARY KEY (col, id));
```
One table, every record a JSON document. Collections: `clients, payments, invoices, tasks, studio, posts, insights, ads, growth, collabs, topposts` (`lib/shared.js`).
Useful reads in the D1 console (owner runs them; changing real data is an outside action):
```sql
SELECT col, COUNT(*) FROM docs GROUP BY col;
SELECT id, json_extract(data,'$.name'), json_extract(data,'$.stage') FROM docs WHERE col='clients';
SELECT col, id, updated_at, updated_by FROM docs ORDER BY updated_at DESC LIMIT 20;
```

## Settings on the Worker
The Hub runs as one Cloudflare Worker: `worker/index.js` checks the login on every request, then routes `/api/*` to the handlers in `functions/` and everything else to the static files in `public/` (`run_worker_first`, so files are locked too). `wrangler.jsonc` (committed) holds the name, assets, D1 binding and `keep_vars: true` so dashboard variables survive deploys. Local dev uses `wrangler.local.jsonc` (gitignored).

| Name | Kind | Value |
|---|---|---|
| `DB` | D1 binding | `mems-hub` |
| `ALLOWED_EMAILS` | variable | `contact@memsmadeco.com` (add more comma-separated) |
| `ACCESS_TEAM_DOMAIN` | variable | `memsmadeco.cloudflareaccess.com` |
| `ACCESS_AUD` | variable | the Access application's Audience tag |
| `ALLOWED_SERVICE_TOKENS` | variable | Client IDs of the service tokens agents may use, comma-separated (see below) |
| `ANTHROPIC_API_KEY` | **secret** (encrypted) | optional, for captions/screenshots |
| `CLAUDE_MODEL` | variable | optional override |
Changing a setting needs a new deployment (Deployments → Retry) to take effect. Owners click; Claude gives the steps.

## Local development (no approval needed)
- `wrangler.jsonc` is committed (no secrets; the D1 id is not secret). Local dev runs with `wrangler.local.jsonc` (gitignored, database_id "local-only"): `npm run dev`.
  ```toml
  name = "mems-hub"
  pages_build_output_dir = "public"
  compatibility_date = "2025-01-01"
  [[d1_databases]]
  binding = "DB"
  database_name = "mems-hub"
  database_id = "local-only"
  ```
- `.dev.vars` (gitignored): `DEV_NO_AUTH=1`.
- First time: `npx wrangler d1 execute mems-hub --local --file schema.sql`, then load test data from `seed/` (gitignored, never commit it): `--file seed/seed.sql`.
- `npm run dev` → http://localhost:8788. Hit the API with `curl localhost:8788/api/docs`.
- Anything with `--remote`, `wrangler deploy` or `wrangler login` touches the real account: **ask first**.

## Adding a collection
1. `lib/shared.js` `COLLECTIONS` **and** `D` in `src/index.html` (hub-ui), same commit.
2. `data-model.md`: every field, values, id prefix.
3. No schema change needed (one docs table).
4. Test PUT/GET/DELETE locally; check an unknown name still gets 400.

## Backups and export
- **Monthly** (head-of-digital check) and **before every risky change**: export everything.
  - Hosted: the owner runs `wrangler d1 export mems-hub --remote --output mems-hub-YYYY-MM-DD.sql` (ask first) or an agent runs `node scripts/hub.mjs list <col>` per collection; store in the Mems Google Drive, **never in GitHub**.
  - Claude artifact: `db_list` per collection as files (ask first).
- D1 also has Time Travel (point-in-time restore, last 30 days on paid / 7 on free): D1 → mems-hub → Time Travel. Owner clicks.
- Restore: owner runs the export `.sql` in the D1 console or via `wrangler d1 execute --remote --file` (ask first). Check counts after.

## Switch day import
1. Export each collection from the Claude artifact (ask first).
2. Build SQL locally (`INSERT OR REPLACE INTO docs (col,id,data,updated_by) VALUES (…)`, JSON escaped, ids preserved) into the gitignored `seed/`.
3. Test locally: load into the local D1, open the Hub, counts match.
4. Owner runs it on the real D1 (console in parts, or wrangler `--remote` with approval).
5. Counts per collection must match the artifact exactly.

## Auth test matrix (run locally after any middleware change)
Sign test tokens with a local RSA key and serve a fake certs endpoint (see the scratchpad `authtest.mjs` pattern).
| Case | Expect |
|---|---|
| Allowed email, token in header | 200 |
| Allowed email, token in cookie | 200 |
| No token | 403 |
| Email not on the list | 403 |
| Expired | 403 |
| Wrong audience | 403 |
| Forged signature | 403 |
| Service token on the list | 200 |
| Service token not on the list | 403 |
| Service token tries to DELETE | 403 |
| Settings missing | 403 "not set up yet" |
Run them with `npm test`. All must pass before asking to push.

## Security headers
`scripts/build.mjs` writes `public/_headers` on every build: a strict Content-Security-Policy that pins each inline
script by its SHA-256 hash (so injected scripts can't run), HSTS, frame blocking, nosniff, Referrer-Policy,
Permissions-Policy and no caching of `/api`. If you add an inline script or a new outside source (font, image host),
rebuild and test every tab for "Refused to…" console errors before asking to push.

## Agent access to Hub data
Agents (Chief of Staff, Inquiries, Finance…) need to read and draft into the Hub without an email login.
**How:** a Cloudflare Access **service token**.
1. Owner creates it: Zero Trust → Access → Service credentials → Service tokens → Create, name e.g. `mems-agents`. Copy the **Client ID** and **Client Secret** once into the password manager. (Never paste them in chat.)
2. Owner adds a policy to the Hub's Access application: Action **Service Auth**, Include **Service Token** = `mems-agents`.
3. Worker variable `ALLOWED_SERVICE_TOKENS=<the token's Client ID>` and redeploy. The middleware (built and tested, `npm test`) lets a token through only when its `common_name` (the Client ID, in the Access JWT) is on that list. Agents can read and save; **DELETE is refused (403)**. Saves are logged as `updated_by = agent:<Client ID>`.
4. In a Claude session the secret is given through the environment's secure credential form for the Hub's host (headers `CF-Access-Client-Id` and `CF-Access-Client-Secret`), never typed into chat or a file.

**The CLI** `scripts/hub.mjs` (Node, no packages):
```
node scripts/hub.mjs list <col>                 # all records in a collection (JSON)
node scripts/hub.mjs get  <col> <id>            # one record
node scripts/hub.mjs put  <col> <id> <file.json> # create or replace
node scripts/hub.mjs del  <col> <id>            # delete
```
Env: `HUB_URL` (e.g. `https://mems-hub.memsmadeco.workers.dev`), `CF_ACCESS_CLIENT_ID`, `CF_ACCESS_CLIENT_SECRET`.
**Every run against the real Hub is an outside call: ask first, one yes per action** (a "list" is a read and still needs a yes). Against `http://localhost:8788` no approval is needed.
Rules for agents writing data:
- Drafts only: new records with draft statuses (Idea, New); never mark paid, booked, posted or sent.
- `put` replaces the whole record: always `get` first, change fields, then `put` the full record.
- Never delete; flag for an owner instead.
- Keep a list of every write in the reply to the owner.

## When something breaks
| Symptom | Look at |
|---|---|
| 403 for an owner | `ALLOWED_EMAILS`, `ACCESS_AUD`, redeployed after changing? Access logs |
| "not set up yet" | `ACCESS_TEAM_DOMAIN` / `ACCESS_AUD` missing on that environment (Production vs Preview) |
| Saves fail with 400 | Collection missing from `COLLECTIONS` |
| Saves fail with 500 | `DB` binding missing on that environment; table not created |
| Captions don't work | 501 → no `ANTHROPIC_API_KEY`; 502 → key or quota |
| Page loads, no data | `/api/docs` in the browser; Functions logs (Workers & Pages → mems-hub → Observability / Logs) |

## Limits
- Never runs anything against the real Cloudflare account, D1 or Hub without a yes. Owners click in the dashboard.
- Never commits `wrangler.toml`, `.dev.vars`, `seed/`, exports or secrets.

## For owner review
- The service-token design and the agent write rules are Claude's suggestions; confirm before switching them on.
