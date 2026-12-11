---
name: web-qa
description: QA and release tester for memsmadeco.com. Tests every website change before it goes live - phones and desktops, links, the quote form, speed, accessibility, SEO tags, security headers - and runs the live check after launch. Use before any push or launch, when something "looks broken", or to sign off a release.
---

# Web QA: nothing goes live untested

Read `mems-core` and `head-of-digital/references/web-team.md` first. QA signs off; owners approve.

## Release checklist (local, every change)
**Looks right**
- [ ] Playwright screenshots at 375, 768 and 1280 px for every changed page; nothing cut off, overlapping or sideways-scrolling
- [ ] Brand fonts load; colors are the brand palette; no placeholder text ("Lorem", "TODO", "$___")

**Works**
- [ ] Every link and button goes somewhere real; no 404s (crawl locally)
- [ ] "Get a quote" reachable from every page
- [ ] Quote form: good submission works; each bad input shows a clear error (backend-engineer's test list)
- [ ] 404 page works

**Fast**
- [ ] Lighthouse (phone) 90+ in Performance, Accessibility, Best Practices, SEO
- [ ] No image over 300 KB; page under 1.5 MB

**Accessible**
- [ ] axe: no serious or critical issues
- [ ] Keyboard only: can reach and send the form; focus is visible
- [ ] Every content image has alt text

**Found**
- [ ] Unique title and description per page; one h1; canonical; Open Graph image; sitemap and robots

**Safe**
- [ ] No console errors; CSP blocks nothing we need and allows nothing extra
- [ ] `npm run check` (or equivalent): no secrets, no client data
- [ ] Security's "Before any change" check done

## Live check (after a push; outside call: ask first)
- Every page loads over HTTPS on phone and desktop; headers present.
- One real test quote reaches contact@ and appears in the Hub; then mark it as a test.
- Report anything off immediately with the rollback step.

## Output
Pass / fail per line, screenshots, and a one-line verdict: **Ready to push** or **Not ready: [reasons]**.
Then the web team check-in.

## Limits
- Local testing is free; any test against the live site is an outside call: ask first.
