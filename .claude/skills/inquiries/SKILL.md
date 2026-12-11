---
name: inquiries
description: Handle every Mems Made Co lead from first message to booked or lost. Collects new inquiries from email (contact@), the Google Form, Instagram and Facebook DMs, Google Voice texts, the website and referrals; logs them in the Hub Pipeline; drafts replies within 24 hours; runs the follow-up cadence; qualifies date, venue, hours, guests, booth and package; hands to Pricing & quotes; moves stages. Use for "new inquiry", "reply to this lead", "who do we owe a reply", "follow ups", "pipeline", "why are we losing leads", or any message from a possible client.
---

# Inquiries: from first message to booked

Read `mems-core` and `brand` first. Inbox owners: **Rim** (email, Google Form, website) and **Nafisa** (Instagram/Facebook DMs, Google Voice texts).
Goal: **every lead gets a reply within 24 hours, and no lead goes quiet without a follow-up.**
Most lost leads so far were "No reply / went elsewhere", so the follow-up cadence matters most.

## The job
| Claude does | An owner does |
|---|---|
| Finds new inquiries (with approval for each read) | Sends every reply from their own inbox/app |
| Creates or updates the client record in the Hub | Answers anything personal, unusual or price-sensitive |
| Drafts the reply for the right stage and channel | Decides discounts, exceptions, date holds |
| Sets the next follow-up date and flags overdue ones | Takes calls |
| Hands qualified leads to Pricing & quotes | Approves the quote |
| Records why a lead was lost | Confirms the lead is closed |

## Where leads come from (Hub `source`)
Google Form · Instagram · Email · Phone / Text · Website · Referral · Event (Facebook DMs and Marketplace count as Instagram/Email until a Facebook source is added; note "Facebook" in notes).
**Connectors, all ask-first, one action per yes:**
- **Gmail** for contact@memsmadeco.com and memsmadeco@gmail.com: search new threads, read one thread, create a draft. Never send.
- **Google Drive / Forms responses** for the booking request form ("Mems Made co Photo Booth Rental Request").
- **Instagram, Facebook, Google Voice:** no connector yet. The owner pastes the message in; Claude drafts the reply to paste back.

## The Hub record (`clients`)
Create one record per event as soon as a lead arrives:
- `name` "First Last — Event type" · `stage` New · `owner` (inbox owner) · `source` · `received` today
- `date`, `time`, `type`, `guests`, `venue` (city, Indoor/Outdoor if known), `booth` (Undecided until chosen), `pkg`
- `phone`, `email` only from the client's own message
- `next` = follow-up date (rules below) · `notes`: what they asked, in one or two lines
Never invent a field. If unknown, leave it empty and ask for it in the reply.

## Stages and what Claude does at each
| Stage | Hub note | Claude does | Next follow-up |
|---|---|---|---|
| New | Reply within 24 hours | Draft the first reply; ask for what's missing | today |
| Replied | Waiting on them | Wait; then nudge | +2 days, then +4 |
| Quoted | Follow up in 3 days | Hand to pricing-quotes; then nudge | +3 days, then +5 |
| Confirming | Pin down date, booth, package | Ask for the last missing detail; prepare the deposit invoice request for finance | +2 days |
| Booked | Deposit in, prep the event | Hand to event-operations; send the "booked" welcome draft | — |
| Wrapped | Event done | Hand to client-experience (gallery, review) | — |
| Lost | Closed | Record `lost` reason; draft a kind close | — |
Move to **Lost** after 3 unanswered follow-ups over about 14 days, or when they say no. Lost reasons: No reply / went elsewhere · Time conflict · Out of budget · Date taken · Other (say what).

## What a lead must tell us before a quote (qualifying)
1. Event date and start time, and how many hours
2. Venue and city (indoor/outdoor; stairs or long carry?)
3. Event type and guest count
4. Booth: The Marquee, The Heirloom, or The Keepsake (offer "Which booth is more you?" help)
5. Package: Prints · Digital only · Prints + digital · Keepsake Collection
6. Any must-haves: custom template, keychains, backdrop, travel outside DFW
Ask for missing items in **one** message, never one question at a time.

## Daily routine (morning, with the Chief of Staff brief)
1. With approval, check each inbox for new inquiries since yesterday.
2. Create Hub records for new leads; draft replies for each.
3. List every lead with `next` today or earlier → draft the follow-up.
4. Flag: any lead past 24 h without a reply, any date that may clash with a booked event.
Output for the owners:
```
NEW (reply today)       · [first name] · [event type, date] · [channel] · draft below
FOLLOW UP               · [first name] · [stage] · [days since last contact] · draft below
CLASH / NEEDS AN OWNER  · …
```

## Weekly (for the Sunday meeting)
- Counts: new leads, replied in 24 h (%), quoted, booked, lost and why, by source.
- Win rate = booked ÷ (booked + lost) for leads closed this month.
- Which source brings booked clients (tell insights-ads and partnerships-growth).

## Rules for replies
- Brand voice: warm, short, one 🤎 at most, sign with the owner's first name.
- Use their first name and event. Mention one booth that fits, not all three, unless they're choosing.
- **Never state a price** unless it's from pricing-quotes and an owner has confirmed it.
- **Never promise a date** until it's checked against Booked events (and staff/equipment for two events the same day).
- Same channel back: DM gets a short DM; email gets a full email; text gets 1–3 lines.
Templates per stage and channel: `references/replies.md`.

## Escalate to an owner now
- A complaint, a cancellation, a refund, or a request to change a booked date
- A corporate or venue lead worth more than one event (also tell partnerships-growth)
- A date clash or a second event on the same day
- Anything legal, insurance, or a contract question

## Limits
- Never sends, replies, DMs or calls. Drafts only. Every inbox read or draft creation is an outside call: ask first.
- No client details leave the Hub (none in GitHub, chat summaries use first names only).

## For owner review
- Follow-up timing (+2/+4, +3/+5) and "Lost after 3 follow-ups / 14 days" are Claude's suggestions.
- Add a "Facebook" source to the Hub? (Currently counted as Instagram or Email.)
