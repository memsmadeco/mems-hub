# Website hardening: memsmadeco.com and the landing page

Goal: the website can't be defaced, hijacked, used to steal visitors' details, or used to send fake email as Mems.
Owners: **Khadeeja** (website, Security) with **Rim** (website co-owner). Head of Digital owns the accounts.
Claude gives click-by-click steps and checks; owners click. Every dashboard or live-site check is an outside call: ask first.

## 1. Choose a setup that's hard to hack
Most small-business sites get hacked through an **admin login** or **plugins** (WordPress especially).
| Option | Risk | Verdict |
|---|---|---|
| **Static site on Cloudflare Pages** (same Mems account as the Hub, built from a private GitHub repo) | No server, no admin panel, no plugins, nothing to log in to on the site itself | **Recommended** |
| Squarespace / Wix / Framer / Shopify | Host handles servers and patches; risk is the account login | Good, if the account is locked down (section 6) |
| Self-hosted WordPress | Plugins, themes and the admin page are the #1 way small sites get hacked | Avoid |
If the site stays on a builder, sections 2, 3, 5, 6, 7 and 8 still apply.

## 2. Domain and DNS (the keys to everything)
- [ ] Domain in the **Mems** Cloudflare account (after the move), **auto-renew on**, renewal date in the Hub tasks.
- [ ] **Registrar lock** (transfer lock) on.
- [ ] **DNSSEC** on (Cloudflare → DNS → Settings → DNSSEC). Stops DNS spoofing.
- [ ] **CAA records**: only the certificate authorities Cloudflare/your host uses may issue certificates for memsmadeco.com.
- [ ] DNS export saved in the Mems Drive after every change; compare monthly.
- [ ] Only the owners are members of the Cloudflare account; 2FA (passkey or app) on each.

## 3. Email can't be faked (stops "contact@memsmadeco.com" scam emails to clients)
- [ ] **SPF** record lists only the services that really send as @memsmadeco.com.
- [ ] **DKIM** turned on for the email provider.
- [ ] **DMARC**: start `p=none` with reports to an owner inbox for 2–4 weeks, then `p=quarantine`, then `p=reject`.
- [ ] If the domain sends no email from some subdomain, publish SPF `-all` there.
- [ ] Check with a DMARC report (owners read; Claude summarizes what's pasted).

## 4. HTTPS and security headers (Cloudflare Pages: a `_headers` file; builders: their settings)
- [ ] SSL/TLS mode **Full (strict)**; **Always Use HTTPS** on; minimum TLS **1.2**; **HSTS** on (start 6 months, then 1 year).
- [ ] Headers (template below): Content-Security-Policy, X-Frame-Options DENY / frame-ancestors 'none', X-Content-Type-Options nosniff, Referrer-Policy, Permissions-Policy, HSTS.
- [ ] No inline `onclick=` handlers or scripts copied from random sites; every third-party script needs a reason and goes in the CSP list by name.
- [ ] Test with an online header scanner (outside call: ask first). Aim for an A.

## 5. The booking / quote form (the only door in)
- [ ] **Cloudflare Turnstile** (free, no puzzles) or the builder's spam protection on the form.
- [ ] A hidden "honeypot" field; reject if filled.
- [ ] **Rate limit** the form endpoint (Cloudflare WAF → Rate limiting rule: e.g. 5 submissions per minute per visitor).
- [ ] Validate every field on the server: length limits, email format, date format; strip HTML.
- [ ] **No file uploads.** Ask clients to send inspiration by Pinterest link or email instead.
- [ ] Ask only for what a quote needs: name, email/phone, date, venue/city, hours, guests, booth, package, event type.
- [ ] Submissions go to the Hub (or contact@) only; never to a spreadsheet shared "anyone with the link".
- [ ] Auto-reply never echoes what the visitor typed (stops it being used to send spam).
- [ ] Payment links only to the real processor's page; never collect card details on the site.

## 6. Accounts that can change the site
- [ ] Site lives in the Mems accounts (GitHub `memsmadeco`, Cloudflare Mems, or the builder on memsmadeco@gmail.com), never a personal one.
- [ ] 2FA (passkey/app) on every one; backup codes in the password manager.
- [ ] Only people who need to edit have access; removed the day they stop.
- [ ] GitHub: repo private, branch protection on `main` (no force-push), only Cloudflare Pages app installed.
- [ ] Any preview/staging address locked behind Cloudflare Access like the Hub.

## 7. Cloudflare protection (free plan)
- [ ] **WAF managed rules** (Cloudflare Free Managed Ruleset) on.
- [ ] **Bot Fight Mode** on.
- [ ] **Security level**: Medium; **Browser Integrity Check** on.
- [ ] **Under Attack mode**: know where the switch is (Security → Settings) for emergencies.
- [ ] **Notifications**: turn on alerts for DDoS attacks, SSL certificate problems, domain expiry and Pages build failures, sent to contact@ and memsmadeco@gmail.com.
- [ ] Block countries only if attacks come from them and you never get clients there (optional).

## 8. Watch, back up, recover
- [ ] **Uptime monitor** on the homepage and the form (Cloudflare notifications, or a free uptime service; outside account: decide with owners).
- [ ] **Google Search Console** verified: shows hacked-content and malware warnings.
- [ ] **Backups**: the site's code is in GitHub (private); builder sites: export/duplicate monthly. Form submissions are in the Hub (backed up monthly).
- [ ] **Rollback**: Cloudflare Pages keeps every deployment; know how to roll back in 2 clicks.
- [ ] If defaced or hacked: incidents.md → "Cloudflare or GitHub compromised" and "Domain or email stopped working"; switch on Under Attack mode; roll back.

## 9. Privacy and trust
- [ ] Privacy page: what the form collects, why, how long it's kept, how to ask for deletion.
- [ ] No tracking pixels or analytics without an owner's decision; if used, list them in the privacy page and the CSP.
- [ ] Cookie banner only if tracking/ads cookies are used.
- [ ] Guest photos on the site only with permission.

## Launch checklist (nothing goes live until all are ticked)
1. Sections 2–7 done and screenshots saved to the Mems Drive.
2. Header scan: A or better. HTTPS everywhere, no mixed content.
3. Form test: real submission arrives; spam test blocked; 6 fast submissions blocked by the rate limit.
4. `npm run check` passes on the site repo (no secrets, no client data).
5. DMARC at least `p=none` with reports arriving.
6. Search Console verified; uptime alert tested.
7. Rollback tested once.
8. All three owners can log in to the site's accounts with 2FA.

## Ongoing (added to Security's routines)
| When | Check |
|---|---|
| Weekly | Uptime alerts? Form spam getting through? Cloudflare Security → Events spikes? |
| Monthly | Header scan; DNS vs saved export; DMARC report; who has access; domain renewal; builder/plugins updated |
| Quarterly | Restore/rollback test; review the CSP list of third-party scripts; rotate any API keys the site uses |
| Before any change to the site | Preview on a locked preview address, header scan, form test, then publish |

## `_headers` template for a static landing page on Cloudflare Pages
Adjust the CSP lists only for services the site really uses (e.g. Turnstile needs challenges.cloudflare.com).
```
/*
  Content-Security-Policy: default-src 'self'; script-src 'self' https://challenges.cloudflare.com; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-src https://challenges.cloudflare.com; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin
```
The Mems Hub already uses this approach: `scripts/build.mjs` writes its `_headers`, pinning each inline script by hash.
