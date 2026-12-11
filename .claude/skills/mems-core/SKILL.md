---
name: mems-core
description: Company facts, owners and roles, standing rules, and the map of where every kind of Mems Made Co information lives (the Mems Hub, its data, GitHub, Cloudflare, Booth.Events, Windsor, Drive, Notion). Load this first for any Mems Made Co, Mems Studio or Mems Hub task; every other Mems skill builds on it.
---

# Mems Core

The foundation for all Mems work. Read this before any other Mems skill.

## Standing rules (never break these)

1. **Ask before any outside call.** Before anything that reaches an outside service, say in one or two plain sentences what you will do and why, then wait for a yes. This covers reads as well as changes:
   - GitHub
   - Cloudflare
   - the Mems Hub artifact and its data
   - Gmail, Google Drive, Notion, Windsor.ai, Booth.Events
   - web searches, page fetches, browser actions

   One yes covers one action. Ask again for the next. Local file work needs no approval.
2. **Notion is read-only.** We moved off Notion. Never create, edit or delete anything there. Read it only as reference, and only with approval (rule 1).
3. **Automations stay off until switch day.** An older daily "Mems sweep" automation still sends briefs and logs payments. The Hub's own automations must never run at the same time as it: no double emails, no double logging. It is not yet known who set up the sweep.
4. **No client data in GitHub.** Names, phones, emails, payments and notes live only in the Hub's database.
5. **Never guess money or prices.** If an amount, price or date is missing or conflicting, flag it. Don't fill it in.
6. **Nothing is sent to clients without an owner's OK.** Draft replies; an owner sends them.

## The company

- **Mems Made Co**: vintage photo strip booths in Dallas–Fort Worth, Texas. Est. 2025. Tagline: **"For the Mems"** ("Mems" = memories).
- One umbrella with three parts:
  - **HQ**: admin, money, team.
  - **Photo Booth division**: booth rentals for events.
  - **Mems Studio**: 3D printing, including keychains, some made for The Keepsake package.
- **Booths:**
  - **The Marquee**: enclosed, DSLR, prints.
  - **The Heirloom**: vintage wood.
  - **The Keepsake**: comes with keepsakes (keychains today) for guests. **The name is still being decided:** it may become the name for any keepsake rather than a booth. Owners will confirm.
- **Keepsake / keychain bar, two tiers:**
  - **Classic (affordable):** keychains made by an outside supplier. Lower price, longer lead time, less custom.
  - **Studio-made (premium):** everything 3D printed in Mems Studio. Fully custom, made in-house.
  Prices for both: owners to confirm.

  "Undecided" is used while a client is still choosing.
- **Packages:** Prints · Digital only · Prints + digital · Keepsake Collection.
- **Prices: not confirmed.** Facebook listings showed The Marquee "From $950" and The Heirloom "From $499". Owners still need to confirm the full price list. Don't quote from these.
- **Event types seen:**
  - weddings, iftars, corporate events, birthdays, baby showers, graduations, anniversaries
  - community events and fall fests
  - "Other"
- **Positioning:**
  - Sophisticated nostalgia, timeless, "not tacky".
  - Playful but polished, with a mid-century modern retro flair.
  - Bring back tangible moments.
  - Social media sells the vibe; the owners don't show their faces.
  - Long-term goals: corporate events, wedding vendor lists (e.g. The Knot), planners and venues that fit the aesthetic.

## Owners and roles

| Person | Role | Owns |
|---|---|---|
| **Rim** | Product, tech and brand | The booths, printing, Booth.Events, the website, the quote generator, design and pricing. Inbox: email, the Google Form, the website |
| **Nafisa** | Marketing and growth | Instagram and Facebook (3 posts a week, daily stories), ads, partnerships, reviews. Inbox: Instagram/Facebook DMs, Google Voice texts |
| **Khadeeja** | Mems Studio lead | 3D design and printing, keychains for The Keepsake, the website, SEO, AI tools and automations |
| **Booth staff** | Event day | Arrive 60 minutes early, set up drapes and booth, test print and test share before guests arrive, keep paper and the printer stocked, tidy props, pack down, photograph the setup, text the owner on the way out |

Notes on names:
- Nafisa is spelled "Nafisa" in the roles document. Spellings vary in chats.
- The Hub's owner field also allows "Both" for shared clients.

Team norms:
- Reply to every inquiry within 24 hours.
- Leave a handoff note on every handover.
- Meet for 20 minutes each week.

## Contact channels

- **Email:**
  - **contact@memsmadeco.com** is the main business email.
  - memsmadeco@gmail.com is the business Google account. It's also the login for the Mems Cloudflare account and the GitHub account `memsmadeco`.
- **Instagram:** @memsmadeco. There's also a Facebook Page, "Mems Made Co."
- **Leads also come in through:**
  - the Google Form ("Mems Made co Photo Booth Rental Request")
  - Google Voice texts
  - Facebook Marketplace listings
  - referrals and events

## Where everything lives

| What | Where | Notes |
|---|---|---|
| **Mems Hub (live today)** | https://claude.ai/artifact/JsCEDaKr4JGhtqoPCZzZZR (artifact slug `90ad7713-b08b-49e3-bcff-3e693406e120`) | Private. The main version until switch day. Data is in the artifact's database |
| **Hub code** | GitHub `memsmadeco/mems-hub`, branch `main` | `src/index.html` is the Hub page. It's also built for Cloudflare. No client data |
| **Hosted Hub (in progress)** | Mems Cloudflare account (memsmadeco@gmail.com) | Address `mems-hub.pages.dev` now, `hub.memsmadeco.com` after the domain move. Data in the D1 database `mems-hub`; login lock via Zero Trust Access |
| **Domain memsmadeco.com** | Cloudflare Registrar, still on an owner's **personal** Cloudflare account | Being moved to the Mems account. The website and contact@ email depend on it, and nothing may go offline |
| **Booth events** | Booth.Events | Templates, galleries, devices |
| **Social numbers** | Windsor.ai | Facebook Page (`facebook_organic`) is connected. Instagram is not connected yet. The free plan only reads the last 30 days |
| **Designs** | Canva | Brand kit, templates, past posts and print pieces. Main design home |
| **Inspiration** | Pinterest | Themes, trends, client mood boards. Look, never copy |
| **Brand files** | Google Drive | Brand Guide.jpg, the logo folder, sprat-main.zip, necto-mono-main.zip |
| **Old records** | Notion | Read-only reference (rule 2) |

The Hub's data model, its record types and fields, is in `references/data-model.md`.

## The Hub's tabs

**Today**, **Pipeline**, **Calendar**, **Money**, **Mems Studio**, **Socials** and **Team & tasks**.

Socials has six sub-tabs: Instagram insights, Facebook Page insights, 30-day plan, Ads, Growth plan and Brand kit.

The "Viewing as" picker offers Rim, Nafisa, Khadeeja or Booth staff. Booth staff only see Today, Calendar and Team. The hosted version will be owners-only.

## Known data issues (flag, don't silently fix)
The Finance agent finds the exact records in the Hub (never write client names in skills).

- **One client marked paid in full with no deposit recorded.**
- **One client with two payments that exceed the original total.** The total was raised to match; confirm with the owners.
- **Duplicate invoice numbers:** #01010 and #01012 appeared twice. The second copies were renamed "-B".
- **Two clients with no price set.**
- **One client's notes were copied from another client's** in Notion. They've been rewritten and flagged.
- **Payment dates:** some are due dates, not paid dates.
- **Missing method:** about $3,000 of payments have their method marked "Not recorded".

## Open items

- Confirm the full price list (see Prices).
- Connect Instagram in Windsor.
- Find who runs the daily "Mems sweep", and plan switch day.
- Move memsmadeco.com to the Mems Cloudflare account.
- Decide booth staff access to the hosted Hub.
- On switch day, turn on two-step verification for:
  - GitHub
  - Cloudflare
  - the Mems Gmail
  - the contact@ inbox

## The Mems agents (org chart)
Each area has a skill (its playbook) and an agent that runs it. The **Chief of Staff**
routes work and keeps the full org chart and scale plan (see `chief-of-staff`).
| Department | Agents |
|---|---|
| Office of the owners | chief-of-staff |
| Foundation (read by all) | mems-core · brand |
| Sales | inquiries · pricing-quotes |
| Operations | event-operations · equipment-supplies · staffing |
| Mems Studio | studio-orders |
| Marketing | social-planner · social-media · insights-ads · partnerships-growth · client-experience |
| Creative | brand-designer |
| Finance | finance |
| Digital | head-of-digital · security · website-seo · hub-ui · hub-backend |
| People | team-tasks |
All of these are built. Each has `.claude/skills/<name>/SKILL.md` and an agent in `.claude/agents/<name>.md`; owner shortcuts are in `.claude/commands/` (see MEMS-OS.md).

## For owner review

- Roles are copied from the Hub's Team tab. Check they're still current.
- Rules 5 and 6 (never guess money; nothing sent to clients without an owner's OK) are Claude's suggestions. Confirm them.
- The event-type list and positioning come from the client records, the Brand braindump slides and the November captions doc. Add anything missing.
