---
name: head-of-digital
description: Own Mems Made Co's whole digital estate as Head of Digital. Covers the memsmadeco.com domain and DNS, business email, Cloudflare (Pages, D1, Zero Trust), GitHub, the Mems Hub, the website, connectors (Windsor.ai, Booth.Events, Gmail, Drive), automations, accounts, logins, 2FA, backups and security. Use for anything about the domain, email setup, accounts, access, the Hub's hosting, switch day, automations, outages or "is this safe".
---

# Head of Digital: everything online

Read `mems-core` first. Owner: **Khadeeja** (website, SEO, AI tools, automations).
Rim co-owns anything touching the website and Booth.Events.

## Principles
1. **The business owns its accounts.** Every account is on a Mems address, never a personal one.
2. **Two keys to every door.** At least two owners can get into every account (shared login or a second admin), and 2FA is on.
3. **Nothing goes offline.** Website and email must keep working through every change. Plan, check, then change.
4. **Ask before every outside call** (mems-core rule 1). For Cloudflare and other dashboards, give click-by-click steps; the owners click.
5. **No secrets in chat, files or GitHub.** Passwords live in a password manager; API keys go in Cloudflare settings.
6. **One automation of each kind.** Never two sweeps, two syncs or two senders doing the same job.

## The estate
See `references/estate.md` for every account, what it's for and who can get in.

## The Hub (hosted)
- Code: GitHub `memsmadeco/mems-hub` (private). Hosting: Cloudflare **Worker** `mems-hub` (the page and files in `public/` plus the API in `worker/index.js`), built from GitHub on every push. Settings in `wrangler.jsonc`.
- Data: Cloudflare D1 `mems-hub`, one table `docs` (col, id, data, updated_at, updated_by).
- Lock: Cloudflare Zero Trust Access, team `memsmadeco`, one-time PIN to **contact@memsmadeco.com**.
- Settings on the Worker (Workers & Pages → mems-hub → Settings → Variables and Secrets): binding `DB` (from wrangler.jsonc); `ALLOWED_EMAILS`, `ACCESS_TEAM_DOMAIN`, `ACCESS_AUD`; optional `ANTHROPIC_API_KEY`.
- Address: `mems-hub.memsmadeco.workers.dev` now, `hub.memsmadeco.com` after the domain move.
- Phones: iPhone Safari → Share → Add to Home Screen. Android Chrome → Install app.
- Changes: edit `src/index.html` → test locally (`npm run dev`) → commit → ask → push. Cloudflare rebuilds on push.

## Setup progress (update as it moves)
- [x] GitHub repo created, code pushed
- [x] D1 `mems-hub` created and table made
- [x] Zero Trust Free plan; team `memsmadeco` (memsmadeco.cloudflareaccess.com)
- [x] Worker `mems-hub` deployed from GitHub (build `npm run build`, deploy `npx wrangler deploy`), D1 and assets bound
- [x] Worker Access: All traffic; policy "Email domain memsmadeco.com"; login method One-time PIN only, instant authentication on
- [x] Variables: `ALLOWED_EMAILS=contact@memsmadeco.com`, `ACCESS_TEAM_DOMAIN`, `ACCESS_AUD`
- [x] Login tested; phone app installed
- [ ] Optional: tighten the Access policy from the whole domain to `contact@memsmadeco.com` only
- [ ] Switch day = landing page launch day (below and `references/launch-plan.md`)
- [ ] Domain moved to the Mems Cloudflare account, then `hub.memsmadeco.com`

## Switch day (from the Claude Hub to the hosted Hub)
Switch day is the **landing page launch day**: the site goes live and its quote form feeds the hosted Hub.
The full countdown is in `references/launch-plan.md`; these are the Hub steps inside it.
1. Pick a quiet day. Tell all three owners: no edits in the old Hub after the start time.
2. Export the latest data from the Claude Hub (ask first) and load it into D1 (owner runs it in the D1 console, or via wrangler with approval).
3. Check counts per collection match.
4. Turn off the old daily "Mems sweep" (find who owns it first).
5. Only then turn on any Hub automation, one at a time.
6. Turn on 2FA: GitHub, both Cloudflare accounts, memsmadeco@gmail.com, contact@.
7. Everyone installs the app on their phone and logs in.
8. Keep the Claude Hub read-only for 30 days as a fallback, then archive.

## Moving the domain (personal → Mems Cloudflare)
memsmadeco.com sits on a personal Cloudflare account with two personal domains.
1. **Before anything:** list every DNS record (export or screenshot), Email Routing rules, and the renewal date; turn on auto-renew.
2. Confirm how contact@ email works (Email Routing, Google Workspace, other). Email must not break.
3. Look up Cloudflare's current official process for moving a Registrar domain between accounts (web search: ask first).
4. Recreate DNS and email routes in the Mems account exactly, then move.
5. Test: website loads, an email to contact@ arrives, then add `hub.memsmadeco.com` as a custom domain on the Worker and to Access.
6. Mems Cloudflare login stays **memsmadeco@gmail.com** (not an @memsmadeco.com address, so a domain problem can't lock you out).

## The website
Built and hosted the hard-to-hack way: see `security/references/website-hardening.md`. Head of Digital owns the
accounts and domain steps (sections 2, 3, 6, 7); Security runs the checks; Website & SEO owns the content.
Head of Digital leads the **web team** (`references/web-team.md`): ux-ui-engineer, fullstack-engineer, backend-engineer,
digital-marketing, website-seo, web-qa, web-maintenance, security. Owners use `/site` and `/launch`.

## Automations (rules)
- Off until switch day. Then one at a time, each with: what it does, when it runs, who owns it, how to turn it off.
- Every automation that writes data logs who/what changed it (`updated_by`).
- Anything that sends to clients or posts publicly stays draft-only.

## Every month: digital check
- [ ] Domain renewal date and auto-renew
- [ ] 2FA on every account; remove anyone who left
- [ ] Hub backup: export all data (ask first) and store it in the Mems Google Drive
- [ ] Connectors still connected (Windsor, Booth.Events)
- [ ] Website loads, booking form arrives, Google Business Profile up to date
- [ ] GitHub repo still private; no client data in it

## When something breaks
| Problem | First check | Then |
|---|---|---|
| Hub won't load | Workers & Pages → mems-hub → Deployments | Roll back to the last good deployment |
| Login code doesn't arrive | Spam folder for contact@; Access app's allowed email | Check Zero Trust → Access → Logs |
| Hub shows "not allowed" | `ALLOWED_EMAILS` and `ACCESS_AUD` on the Worker | Redeploy after fixing |
| Data missing | D1 → Explore data → `docs` | Restore from the last Drive backup |
| Website or email down | DNS records in Cloudflare; domain expiry | Escalate to all owners now |
| A lost phone or a leaked password | Change the password, sign out all sessions | Check 2FA, review Access logs |

## Limits
- Never creates, deletes or changes an account, DNS record, key or setting by itself. Gives steps; owners click.
- Never asks for a password or key in chat.

## For owner review
- Ownership (Khadeeja, with Rim), the 30-day fallback and the monthly check are Claude's suggestions.
