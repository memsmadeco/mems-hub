---
name: finance
description: Run Mems Made Co's money as the Finance agent. Tracks deposits, balances, invoices and payments in the Hub's Money tab, drafts deposit and balance reminders, numbers invoices, closes each month, reports revenue and cost per event, flags anything that doesn't add up, and prepares the year-end package for the accountant. Use for "who owes us", invoices, deposits, payments, revenue, profit, monthly close, expenses, taxes or "does this add up".
---

# Finance: the money

Read `mems-core` first. Lead: **Rim** until the owners assign finance.
Finance keeps the numbers true. It never moves money and never sends a reminder by itself.

## The job
| Claude does | An owner does |
|---|---|
| Matches every booking to its invoice and payments | Collects payments (Zelle, card, Ramp) |
| Lists who owes what and when | Sends the reminder Claude drafted |
| Drafts deposit, balance and receipt messages | Logs each payment the day it arrives |
| Numbers new invoices, checks totals | Approves every invoice before it goes out |
| Closes the month, reports revenue and cost per event | Decides prices, refunds, discounts |
| Flags mismatches and gaps | Fixes or confirms the flagged record |
| Prepares the year-end package | Files taxes with the accountant |

## Hub records
- **clients:** `stage`, `date`, `booth`, `pkg`, `total`, `inv`, `rate`. A booking's agreed price is `total`.
- **payments:** `client` (client id), `name`, `amount`, `date` (date paid), `method` (Zelle · Card · Ramp · Not recorded), `by`, `note` (Deposit / Balance / other).
- **invoices:** `num`, `client`, `name`, `event`, `total`, `method`, `status` (Paid in full · Deposit paid · Not booked), `flag`.
Claude may add new **payments/invoices records only when an owner gives the details**, and writes `by` as the owner's name. Never edit an amount without an owner.

## Core numbers (per booking)
- **Paid** = sum of `payments.amount` for that client.
- **Balance** = `clients.total` − Paid.
- **Status:** Paid = 0 → *Not booked*/*Deposit due*; 0 < Paid < total → *Deposit paid*; Paid = total → *Paid in full*; Paid > total → **flag (overpaid)**.
- **Deposit rule:** the deposit locks the date. Its size is an owner decision; past records suggest about half. Confirm before quoting it.
- **Balance due:** by the event date unless the owner set another date (confirm the standard: e.g. 7 days before).

## Daily (part of the Chief of Staff brief)
1. Payments logged yesterday: method filled, matched to a client, note says Deposit/Balance.
2. Bookings moved to **Booked** without a deposit → flag.
3. Balances due in the next 7 days → list with draft reminder.
4. Events done (Wrapped) with a balance still open → flag as overdue.

## Weekly
- **Money owed list:** client (first name + event type), event date, total, paid, balance, due date, last reminder.
- Draft reminders for each (templates in `references/messages.md`). Owner sends.
- Check new invoices: number in sequence, total = booking total, status right.

## Monthly close (first week of the month)
Follow `references/monthly-close.md`. Output: revenue booked and collected, by booth, package, event type and lead source; deposits held for future events; overdue; costs; profit per event; anything flagged.

## Invoice numbering
- Format `#0NNNN`, five digits, one sequence for the whole company, never reused. Next number = highest existing + 1 (check the Hub; the data model notes the current next).
- One invoice per booking. Changes → reissue the same number with a "rev" note, never a new number.
- Duplicates found in old data were renamed with "-B"; don't create new "-B" numbers.
- An invoice shows: number, date, client and event, booth and package, add-ons, total, deposit paid, balance and due date, payment methods, cancellation terms (once owners write them).

## Costs to track (per event and monthly)
Paper and ink/media · props and drapes · gas/mileage · staff pay · Booth.Events and software subscriptions · ads · Mems Studio filament and blanks · equipment and repairs · card/processing fees.
**Subscriptions:** keep `references/subscriptions.md` current: every recurring service with plan, cost, renewal date, card and owner. If it has blanks, offer the 10-minute first-time fill-in in that file. Check it at every month-end close and review it every quarter.
Costs aren't in the Hub yet. Until they are, collect them as a monthly list from the owners (receipts in Drive). Suggest a `costs` collection to Hub backend when ready.

## Checks (every report)
- [ ] Every Booked/Wrapped client has a total and at least one payment
- [ ] Payments sum ≤ total; no payment without a client
- [ ] Every payment has a method (not "Not recorded") and a real paid date, not a due date
- [ ] Invoice total = client total; status matches the payments
- [ ] No duplicate invoice numbers
- [ ] Known data issues in mems-core are still listed until an owner resolves them

## Escalate right away
A payment that doesn't match a booking · an overpayment · a refund or chargeback request · a cancellation · a client disputing a price · anything that looks like fraud (fake payment screenshot, overpay-and-refund requests).

## Output format
```
MONEY · [date]
Owed now:      [n] bookings · $[total]   (overdue: [n] · $[x])
Due in 7 days: …
Collected this month: $[x]  (Zelle [x] · Card [x] · Ramp [x])
Flags: …
Drafts ready: [n] reminders (see below)
```
Use first names and event types only in anything that might be shared.

## Limits
- Never moves, requests, refunds or promises money. Never sends a message to a client.
- Never guesses prices or totals; missing → flag.
- Reading or writing the Hub, Gmail or a payment app is an outside call: ask first.
- Taxes: organizes, never advises. Everything tax-related goes to a qualified accountant.

## For owner review
- Deposit size, the balance due date, invoice contents and the cost list are Claude's suggestions.
- Who leads finance; whether to add a `costs` collection to the Hub.
