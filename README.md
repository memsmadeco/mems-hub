# Mems Hub

Private hub for the Mems Made Co owners, hosted on Cloudflare.

- `src/index.html`: the Hub page. It is the same page that runs inside Claude.
- `public/`: what gets served. `npm run build` makes `public/index.html` from `src/index.html` and adds the phone-app tags and `hub-shim.js`.
- `hub-shim.js`: points the page at this site's own database instead of Claude's.
- `worker/index.js`: the Cloudflare Worker. Every request passes the login check, then goes to the API or the files in `public/`.
- `wrangler.jsonc`: Worker settings (name, files, D1 binding). No secrets.
- `functions/`: the server-side handlers the Worker uses.
  - `_middleware.js` lets in only logins from Cloudflare Access whose email is in `ALLOWED_EMAILS`.
  - `api/docs` reads and saves records in D1.
  - `api/claude` reads Insights screenshots and writes captions.
- `schema.sql`: the database table. `seed/` holds the data import and is not committed.

## Settings on the Worker (Workers & Pages → mems-hub → Settings → Variables and Secrets)

| Name | What |
|---|---|
| `DB` | D1 binding to `mems-hub` (set in `wrangler.jsonc`) |
| `ALLOWED_SERVICE_TOKENS` | optional: Client IDs of Access service tokens for Claude agents |
| `ACCESS_TEAM_DOMAIN` | e.g. `memsmadeco.cloudflareaccess.com` |
| `ACCESS_AUD` | the Access application's Audience (AUD) tag |
| `ALLOWED_EMAILS` | comma-separated emails allowed in |
| `ANTHROPIC_API_KEY` | optional secret, for screenshot reading and captions |

Cloudflare Access must protect both the custom domain and `mems-hub.memsmadeco.workers.dev`.

## Local

```
npm install
npx wrangler d1 execute mems-hub --local --file=schema.sql -c wrangler.local.jsonc
echo DEV_NO_AUTH=1 > .dev.vars
npm run dev
```

## Cloudflare build settings (Workers & Pages → mems-hub → Settings → Build)

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Preview addresses are off (`preview_urls: false`).

Checks before every push: `npm test` and `npm run check`.
