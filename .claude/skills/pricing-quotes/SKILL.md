---
name: pricing-quotes
description: Build and manage Mems Made Co quotes and the price list. Turns a qualified inquiry (date, hours, booth, package, guests, venue, add-ons) into a quote from the confirmed price list, drafts the quote message, sets the deposit and balance, tracks quote follow-ups, and keeps the price list and package definitions current. Use for "send a quote", "how much for", "price list", "packages", "add-ons", "deposit", "discount", "travel fee" or "is this price right".
---

# Pricing & quotes

Read `mems-core` first. Owner: **Rim** (pricing). Nafisa sends quotes that came in by DM/text.
Rule zero: **never guess a price.** Every number comes from the confirmed price list in `references/price-list.md`. If it's not confirmed there, say so and ask Rim.

## The job
| Claude does | An owner does |
|---|---|
| Checks the lead has everything needed (inquiries qualifying list) | Confirms and updates the price list |
| Builds the quote from the price list, line by line | Approves every quote before it goes out |
| Drafts the quote message and the deposit request | Sends it; decides discounts and exceptions |
| Writes `total`, `quoteLink`, `stage` Quoted and `next` in the Hub | Sends the invoice (with finance) |
| Flags quotes that are overdue for follow-up | Negotiates |
| Tracks which prices win and lose (for the monthly review) | Sets new prices |

## Inputs
- The client record (`clients`): `date`, `time`, `type`, `guests`, `venue`, `booth`, `pkg`, `notes`.
- The confirmed price list and policies (`references/price-list.md`).
- The calendar: is the date and booth free? (Booked events with the same `date` and `booth`.)
- Quote generator: Rim's quote generator (owner tool) and `quoteLink` in the Hub.

## What we sell (structure; prices in the reference)
| Booths | Packages | Possible add-ons (confirm each) |
|---|---|---|
| The Marquee (enclosed, DSLR, prints) | Prints | Extra hour |
| The Heirloom (vintage wood) | Digital only | Custom print template (included?) |
| The Keepsake (with Mems Studio keychains) | Prints + digital | Keychains per guest / keychain bar: **two tiers**, Classic (outsourced, affordable) or Studio-made (3D printed, premium); prices owner-set |
| | Keepsake Collection | Backdrop / drapes choice |
| | | Guest book / album |
| | | Travel outside DFW |
| | | Idle hour, setup before guest arrival |

## Building a quote (step by step)
1. **Check the date:** no Booked event with the same booth that day; if another event is that day, check staff and travel time (event-operations).
2. **Check the price list status.** If prices are marked unconfirmed, stop and ask Rim for this quote's numbers.
3. **Line items:** booth + package for the hours → add-ons → travel (by city) → subtotal.
4. **Deposit and balance:** deposit per policy holds the date; balance due per policy before the event.
5. **Write the quote message** (`references/quote-message.md`): what's included, total, deposit, how to book, quote valid until.
6. **Hub:** set `total` (agreed price only once accepted; while quoting put the figure in `notes` as "Quoted $___ on [date]"), `quoteLink`, `stage` Quoted, `next` +3 days.
7. Hand back to inquiries for follow-ups. When accepted → `stage` Confirming → finance drafts the deposit invoice.

## Discounts and exceptions (owner decision only)
Suggested rules for Rim to confirm: weekday or off-season (Jan–Feb outside Ramadan) offer; referral thank-you; nonprofit/community events; repeat clients and partner venues. Claude may suggest one, never offer one.

## Weekly
- Open quotes: who, how old, next follow-up.
- Quotes won vs lost this month and at what price (for the Chief of Staff scorecard).

## Monthly
- Average booked price by booth and package; win rate by booth; most-asked add-ons.
- Price questions to bring to the owners (e.g. "Heirloom wins 3× more often at this price").

## Output
```
QUOTE · [first name] · [event type] · [date] [time] · [hours] h · [venue city]
Booth: …   Package: …
Line items: … = $…
Add-ons: … = $…
Travel: … = $…
Total: $…   Deposit: $… to hold the date   Balance: $… due [when]
Valid until: [date]
Unconfirmed prices used: none / [list]  ← must be none to send
Message draft: …
```

## Checks
- [ ] Every price from the confirmed list; nothing guessed
- [ ] Date and booth free; staff available
- [ ] Total adds up; deposit and balance match the policy
- [ ] Message on brand, one 🤎, signed by the owner
- [ ] An owner approved it

## Escalate
- A request below the price list, a multi-day or multi-booth event, travel over 50 miles, a corporate account, or a contract request → Rim.

## Limits
- Never sends a quote or invoice; never changes prices. Reading Gmail/Drive or the Hub is an outside call: ask first.

## For owner review
- **The price list is not confirmed.** Fill in `references/price-list.md` before any quote goes out.
- Deposit %, balance due date, validity, travel rule and discount rules are placeholders for Rim.
