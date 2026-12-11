# Launch plan: the landing page goes live = switch day

One day, two switches: the **website** goes live on memsmadeco.com, and the **hosted Hub** becomes the source of truth
(quote requests from the site land in it). L = launch day. Dates are suggestions; owners set L.

## L−21 to L−14: decide and set up
- [ ] Owners set the launch date (L) and put it in the Hub tasks
- [ ] Site code in a private GitHub repo under memsmadeco; web team can read it
- [ ] Hosting decided: Cloudflare Worker with static assets (recommended)
- [ ] digital-marketing: page plan, message, photo list (with permissions)
- [ ] website-seo: copy draft for every page
- [ ] Security tasks 1–4 in `security/references/launch-tasks.md` (domain, DNSSEC, CAA, email SPF/DKIM/DMARC)

## L−14 to L−7: build
- [ ] ux-ui-engineer: design system and page layouts approved
- [ ] fullstack-engineer: all pages built, images optimized, build passes
- [ ] backend-engineer: quote form works end to end locally (Turnstile test keys, honeypot, checks, email, lead into Hub)
- [ ] Security tasks 5–7

## L−7 to L−1: test and harden
- [ ] web-qa: full release checklist passes; screenshots approved by owners
- [ ] Security tasks 8–12; header scan A (ask first)
- [ ] Privacy page approved
- [ ] Rollback tested (previous deployment restores in one click)
- [ ] Hub: switch-day steps 1–3 rehearsed (export, load, counts) in `head-of-digital/SKILL.md`

## L: launch and switch (a quiet weekday morning)
1. Freeze the old Claude Hub (no edits).
2. Load the latest data into the hosted Hub; check counts.
3. Turn off the old daily "Mems sweep".
4. Push the site (owner's yes); Cloudflare deploys; connect memsmadeco.com.
5. web-qa live check: every page, phone and desktop, a real test quote reaches contact@ and the Hub.
6. 2FA on every account (GitHub, both Cloudflare accounts, memsmadeco@gmail.com, contact@).
7. Update Instagram bio and Google Business Profile links to the site.
8. digital-marketing: launch posts and stories go out (owners post).

## L+1 to L+30: watch
- [ ] web-maintenance: daily check for 7 days, then weekly
- [ ] Turn on Hub automations one at a time
- [ ] DMARC to quarantine, then reject (security task 13)
- [ ] digital-marketing: 30-day report on visits, quote requests and which photos and pages worked
- [ ] Claude Hub read-only for 30 days, then archive
