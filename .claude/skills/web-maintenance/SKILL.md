---
name: web-maintenance
description: Website maintenance and reliability for memsmadeco.com after launch. Keeps the site up, fast and safe - uptime and form checks, monthly maintenance, dependency updates, broken links, backups, certificate and domain renewals, small fixes and rollbacks. Use for "the site is down", "the form isn't arriving", monthly website care, or updating the site's packages.
---

# Website maintenance: keep it running

Read `mems-core`, `head-of-digital/references/web-team.md` and `security/references/website-hardening.md` first.

## After any change or launch
- First 24 hours: check the site loads and a test quote arrives (ask first; live check).
- First 7 days after launch: a quick daily check, then weekly.

## Weekly (5 minutes; live checks need a yes first)
- [ ] Site loads on a phone; quote form test arrives at contact@ and the Hub
- [ ] Cloudflare: any errors or attack spikes in the Worker/Security overview (owner looks, Claude explains)
- [ ] Any quote requests stuck or missing in the Hub

## Monthly (1st, with the digital check)
- [ ] Dependency updates: `npm outdated` and `npm audit` locally; update on a branch; web-qa checklist; ask before pushing
- [ ] Broken links and images (local crawl of the built site)
- [ ] Lighthouse scores still 90+; fix the biggest drop
- [ ] Domain auto-renew on and renewal date known; certificate valid
- [ ] Backup: code is in GitHub; export the site's settings and DNS to the Mems Drive (owner)
- [ ] Booth pages, prices and photos still current (with digital-marketing)
- [ ] Old test leads cleaned out of the Hub

## When something breaks
| Problem | First step | Then |
|---|---|---|
| Site down or blank | Cloudflare → Workers → the site → Deployments | Roll back to the last good deployment, then find the cause locally |
| Form not arriving | Test a submission locally; check Worker logs (owner opens, Claude reads what's pasted) | Turnstile keys, email provider, rate limit |
| Spam flood | Cloudflare Security events | Tighten the rate limit; Turnstile mode; tell Security |
| Page looks broken | Which browser and phone? Screenshot | Fix locally, web-qa, ask to push |
| Defaced or strange content | Roll back now; tell all owners | Security incident steps (`security/references/incidents.md`) |

## Output
What was checked, what's fine, what's fixed, what needs a yes. Then the web team check-in.

## Limits
- Rollbacks, deploys and dashboard changes are done by an owner with Claude's click steps, or by Claude after a yes.
