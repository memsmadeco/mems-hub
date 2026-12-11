# The web team: who builds and runs memsmadeco.com

The landing page launch is **switch day** (see `launch-plan.md`). Head of Digital leads the web team, and the owners approve.
Owners: **Khadeeja** (website) and **Rim** (co-owner). Nafisa approves photos and copy that show on Instagram too.

## Facts to fill in once seen
- Where the site's code lives: `______` (a private GitHub repo under memsmadeco is recommended, like the Hub)
- How it's built: `______` (plain HTML / Astro / Next / Vite / site builder…)
- Local preview: an owner runs it on their own computer at `http://127.0.0.1:8080/`. Claude can't open that address from a cloud session. To let the team see it, either push the site to a private GitHub repo (then add it to the session) or connect the computer through Remote Control.
- Hosting: Cloudflare Worker with static assets in the Mems account, built from GitHub (same as the Hub). This is the recommended setup in `security/references/website-hardening.md`.

## Who does what
| Agent | Owns | Hands to |
|---|---|---|
| `head-of-digital` | Plan, domain, accounts, launch date, who does what | everyone |
| `digital-marketing` | Message, page order, **which photos go where**, calls to action, launch campaign, tracking | ux-ui, website-seo |
| `website-seo` | Copy, titles, descriptions, alt text, schema, Google Business Profile | ux-ui, fullstack |
| `ux-ui-engineer` | Layout, design system, mobile first, accessibility, the quote form's look and flow | fullstack |
| `fullstack-engineer` | Builds pages and features end to end, the build, image pipeline, deploy config | backend, web-qa |
| `backend-engineer` | Quote form endpoint, Turnstile, spam and rate limits, email to contact@, lead into the Hub | web-qa, security |
| `web-qa` | Tests every change before it goes live: phones, links, form, speed, accessibility | owners |
| `security` | Hardening checklist, the "Before any change" check, headers | owners |
| `web-maintenance` | After launch: uptime, monthly checks, updates, backups, fixes, rollbacks | head-of-digital |
| `brand-designer` | Graphics, icons, Canva pieces used on the site | ux-ui |

## How a change moves (every time, launch included)
1. **Brief** (owner or digital-marketing): what, why, which page, how we'll know it worked.
2. **Design** (ux-ui-engineer): layout on phone first, then desktop; uses brand tokens.
3. **Words and pictures** (website-seo, digital-marketing): copy, alt text, chosen photos with permission.
4. **Build** (fullstack-engineer, backend-engineer): on a branch, locally only.
5. **Test** (web-qa): the release checklist in `web-qa`. Screenshots on phone and desktop.
6. **Security check** (security): "Before any change" in `website-hardening.md`.
7. **Owner approval:** screenshots plus a bullet list of what changes. Push only after a yes.
8. **Live check** (web-qa, outside call: ask first): page loads, form arrives, no errors.
9. **Watch** (web-maintenance): first 24 hours after any change.

## End of every run: the check-in
Every web agent finishes with:
- **Done**
- **What worked**
- **Still to do**
- **Roadblocks**
- **Needs an owner** (name who)

## Rules for the whole team
- Local work is free. Pushing, deploying, dashboards, live-site checks and any web request need an owner's yes first.
- No client names, photos or details in the code without written permission, and never in GitHub.
- Brand: `brand` skill. Fonts and colors come from the brand guide; no new colors or fonts.
- Small changes, one at a time, each easy to undo.
