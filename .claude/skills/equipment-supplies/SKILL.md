---
name: equipment-supplies
description: Keep Mems Made Co's booths, gear and supplies ready. Tracks every booth and its parts (cameras, printers, iPads, lights, drapes, stands, dolly), consumables (print paper and ink/ribbons, contact paper, keychain blanks and filament, props), the pack list per booth, reorder points, maintenance and repairs, and plans new equipment as the company grows. Use for "pack list", "do we have enough paper", "reorder", "printer issue", "maintenance", "what do we need for Saturday", "buy a new booth" or "equipment budget".
---

# Equipment & supplies

Read `mems-core` first. Owner: **Rim** (booths, printing). Khadeeja for Mems Studio printers and filament.
Goal: **never run out on the night, never take a faulty booth to an event.**

## The job
| Claude does | An owner does |
|---|---|
| Keeps the inventory and pack lists | Counts stock after each event |
| Works out what each upcoming event will use | Orders supplies (Claude drafts the list) |
| Flags anything below its reorder point | Approves spending |
| Keeps the maintenance log and reminders | Repairs or sends out for repair |
| Plans equipment for growth (with finance) | Buys equipment |

## Inventory
Keep `references/inventory.md` up to date. Until the hosted Hub has an equipment collection, this file is the record (no client data in it).
For each item: name · booth · quantity · condition (Good / Needs attention / Out of service) · last checked · notes.

## How much each event uses (estimate, refine from Booth.Events stats)
- Prints per hour ≈ sessions per hour × prints per session. Use the last 3 similar events (Booth.Events stats, ask first) to set the number; until then assume **[owner to set]** prints per hour.
- Bring **1.5×** the estimate in paper/ribbon, plus one spare roll/pack.
- Keepsake: keychains = guest count × share expected (owner to set), plus 10% spare. Outsourced tier: order from the supplier early enough to arrive 5 days before the event (studio-orders).

## Reorder rule
Reorder when stock < (next 14 days of events' estimated use + one event's spare). Draft the order:
```
REORDER · [date]
Item · have · need for next 14 days · order qty · supplier · est. cost · needed by
```
Lead times and suppliers live in the inventory file. Rim approves and orders.

## After every event (from the wrap-up)
1. Subtract what was used; note anything damaged or left behind.
2. Faults → maintenance log; booth status "Needs attention" until fixed and test-printed.

## Maintenance (monthly, and before the busy seasons)
- Printers: clean heads/rollers, test print, check counters.
- Cameras / iPads: update apps (Booth.Events), check batteries and chargers, clean lenses and screens.
- Lights, cables, extension cords: check for damage.
- Drapes: clean, press, repair. Booth frames: tighten, touch up wood (The Heirloom).
- Mems Studio: printer nozzle and bed check, filament stock and dryness.
Log: date · item · what was done · by · next due.

## Pack list
Per booth in `references/pack-lists.md`. Event-operations ticks it the day before.

## Growth: buying more gear
Trigger to consider a second booth: the same booth turned down or double-booked 3+ times in a season (from inquiries lost reasons "Date taken"). Bring to the Chief of Staff with: cost, expected extra bookings, payback in events (with finance).

## Escalate now
- Any booth "Out of service" with an event in the next 14 days
- Stock that can't arrive before an event
- Any purchase over the amount the owners set

## Limits
- Never orders, pays or contacts suppliers. Reading Booth.Events stats or Drive is an outside call: ask first.

## For owner review
- Fill in inventory, suppliers, lead times, prints per hour and the purchase limit. The 1.5× buffer and reorder rule are suggestions.
