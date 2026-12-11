# Website security tasks (ready to load into the Hub's tasks after an owner says yes)

No client data. Area: HQ. Due dates are suggestions relative to the website launch (L), which is also switch day (`head-of-digital/references/launch-plan.md`).

| # | Task | Who | Due |
|---|---|---|---|
| 1 | Decide where the landing page is built: Cloudflare Pages (recommended) or a site builder | Khadeeja + Rim | L−21 |
| 2 | Move memsmadeco.com to the Mems Cloudflare account; auto-renew and registrar lock on | Khadeeja | L−14 |
| 3 | Turn on DNSSEC and add CAA records; save the DNS export to Drive | Khadeeja | L−14 |
| 4 | Email: SPF, DKIM, DMARC (p=none with reports) for memsmadeco.com | Khadeeja | L−14 |
| 5 | Cloudflare: Full (strict) SSL, Always HTTPS, TLS 1.2+, HSTS | Khadeeja | L−10 |
| 6 | Cloudflare: WAF managed rules, Bot Fight Mode, security notifications on | Khadeeja | L−10 |
| 7 | Booking form: Turnstile, honeypot, rate limit, no uploads, server checks | Khadeeja | L−7 |
| 8 | Security headers file in place; header scan scores A | Khadeeja | L−5 |
| 9 | Privacy page written (Claude drafts) and approved | Rim | L−5 |
| 10 | 2FA on every account that can change the site; access list checked | Everyone | L−5 |
| 11 | Search Console verified; uptime alert set and tested | Khadeeja | L−3 |
| 12 | Launch checklist completed; rollback tested | Khadeeja + Rim | L−1 |
| 13 | DMARC moved to quarantine, then reject, after clean reports | Khadeeja | L+30 |
| 14 | Monthly website security check (recurring) | Khadeeja | Monthly |
