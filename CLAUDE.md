# Mems Hub: rules for Claude

## Ask before any outside call

Before any action that reaches an outside service, say in one or two plain sentences what you are about to do and why, then wait for the owner to say yes. This covers reads as well as changes:

- Pushing to GitHub, or any other GitHub action
- Cloudflare (dashboard, API, wrangler against the real account)
- Publishing or changing the Mems Hub artifact on Claude, or reading/writing its data
- Connectors: Gmail, Google Drive, Notion, Windsor.ai, Booth.Events, and any added later
- Web searches, page fetches and any other network request to another service

Local work needs no approval: editing files, building, and testing on the local copy (for example `npm run dev` with the local database).

One yes covers only the action described. Ask again for the next one.

## Other standing rules

- Notion is read-only reference. Never create, edit or delete anything in Notion.
- Keep Hub automations off until switch day. Only one daily sweep may run at a time.
- No client data in this repo. Records live in the Cloudflare D1 database only.
- Brand: Bodoni Moda + Jost in the app. Brand guide fonts (Sprat, Pinyon Script, Necto Mono) only in the header and footer. Colors from the brand guide: Burgundy #431215, Chestnut #5D2A15, Sage #838667, Stone #CEC8B2, Linen #EAE4D8, Cream #F9F3E7.
