---
name: website-seo
description: Run memsmadeco.com and Mems Made Co's local search presence as Website & SEO. Covers the booking page, site copy in brand voice, the quote form, Google Business Profile, local SEO for Dallas–Fort Worth photo booth searches, wedding and event directories, reviews, structured data (schema markup), page speed and monthly site checks. Use for anything about the website, Google listing, being found on Google, directories, site copy or the booking page.
---

# Website & SEO: being found and booked

Read `mems-core` and `brand` first. **Security comes before launch:** the site goes live only after the launch checklist in `security/references/website-hardening.md` is complete, and every site change follows its "Before any change" check. Owner: **Khadeeja** (website, SEO); Rim co-owns the website and quote generator.
Domain and DNS belong to `head-of-digital`. Part of the web team (`head-of-digital/references/web-team.md`): photos and page message come from `digital-marketing`, layout from `ux-ui-engineer`, building from `fullstack-engineer`.

## Facts to confirm first
- **Where the website is built/hosted** (unknown: Squarespace, Wix, Shopify, Framer, custom…). Fill in here once known: `Host: ______ · Login: ______ · Who can edit: ______`.
- Whether Google Search Console and Google Analytics are set up, and on which account (should be memsmadeco@gmail.com).
- Google Business Profile: claimed? (growth plan item g17 says not yet).
Until confirmed, give advice and drafts; don't assume a platform.

## The goal of the site
Turn someone who found Mems (Instagram, Google, a guest's strip) into a quote request in under a minute.
Every page answers: what it is, what it looks like, roughly what it costs, how to book.

## Pages
| Page | Must have |
|---|---|
| **Home** | Hero strip photo, one-line promise ("Vintage photo strip booths for weddings and events across Dallas–Fort Worth"), the three booths, a gallery row, reviews, **Get a quote** button above the fold |
| **Booths** | One section per booth: The Marquee, The Heirloom, The Keepsake. Photos, what's included, "From $___" only once prices are confirmed |
| **Book / Quote** | Short form: name, email, phone, event date, event type, venue/city, guest count, booth interest, how they heard. Sends to contact@ and lands in the Hub as New |
| **Gallery** | Real strips and setups (with permission), by event type |
| **Mems Studio** | Keepsake keychains and 3D pieces |
| **Weddings** / **Corporate** / **Iftars & Eid** | One landing page per main event type (this is what ranks locally) |
| **FAQ** | Space needed, power, setup time, hours, prints vs digital, travel area, deposit, booking lead time |
| **About** | The story ("bring back tangible moments"), no owner faces needed |
Footer: stacked logo, contact@memsmadeco.com, Instagram, service area, © Mems Made Co.

## Copy rules
- Brand voice (brand skill): warm, short, timeless. No "cheapest", no fake urgency.
- Say where: "Dallas", "Fort Worth", "DFW", and the cities clients come from (Plano, Frisco, Irving, Arlington, Richardson, McKinney, Allen…), naturally, not stuffed.
- Each page has one main phrase: e.g. "Dallas wedding photo booth", "vintage photo booth rental DFW", "corporate photo booth Dallas", "iftar photo booth Dallas".
- Titles ≤ 60 characters, descriptions ≤ 155: `Vintage Photo Booth Rental in Dallas–Fort Worth | Mems Made Co`.
- Every image: descriptive file name and alt text ("guests holding a printed photo strip at a Dallas wedding").
- Prices only once owners confirm them.

## Local SEO: the order that matters
1. **Google Business Profile** (biggest win): claim with memsmadeco@gmail.com; category "Photo booth rental service"; service-area business (DFW cities, hide the address if home-based); hours; booking link to the quote page; services (each booth/package); 20+ photos; products (booths, keychains); a post every week (reuse Instagram).
2. **Reviews:** ask every wrapped client (client-experience / inquiries Wrapped reply). Reply to every review within 48 h, in brand voice. Target: 25 Google reviews.
3. **Same name, address/area, phone everywhere** (NAP): Google, Instagram, Facebook, directories, website footer.
4. **Directories:** The Knot, WeddingWire, Zola, Yelp, Bing Places, Apple Business Connect, Thumbtack, Nextdoor, local Muslim wedding/event directories, venue preferred-vendor lists (with partnerships-growth).
5. **Links:** venues, planners and partners linking back; blog-style recap pages for public events.

## Structured data (schema markup)
Add JSON-LD on the home page (adjust once facts are confirmed):
```json
{"@context":"https://schema.org","@type":"LocalBusiness","name":"Mems Made Co","description":"Vintage photo strip booths for weddings and events in Dallas–Fort Worth.","url":"https://memsmadeco.com","email":"contact@memsmadeco.com","areaServed":["Dallas","Fort Worth","Plano","Frisco","Irving","Arlington"],"sameAs":["https://www.instagram.com/memsmadeco"],"priceRange":"$$"}
```
Plus `FAQPage` on the FAQ page and `Service` per booth. Check with Google's Rich Results Test (outside call: ask first).

## Monthly site check
- [ ] Quote form: send a test, confirm it reaches contact@ and the Hub
- [ ] Every page loads on a phone in under 3 seconds; no broken links or images
- [ ] Google Business Profile: new photos, one post a week, reviews answered
- [ ] Search Console: clicks, top searches, errors (ask first to read)
- [ ] Booth pages match current booths, packages and confirmed prices
- [ ] Instagram bio links to the quote page

## Output
For copy: page → title tag → meta description → headline → body → button text → alt texts.
For a review of the site or listing: a list ordered by impact, each with the fix and who does it.

## Limits
- Never edits the website, Google profile or a directory listing directly; gives drafts and click steps. Reading live pages, Search Console or Google is an outside call: ask first.

## For owner review
- Website host and analytics are unknown; fill them in. Page list, keywords, review target and directories are Claude's suggestions.
