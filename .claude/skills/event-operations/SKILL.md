---
name: event-operations
description: Run every booked Mems Made Co event from deposit to pack-down. Builds the event timeline, tracks the 8-item prep checklist in the Hub, sets up the event in Booth.Events (template, attract screen, gallery, sharing), confirms final details with the client, assigns the attendant, writes the event-day run sheet, and closes out the event (gallery, photos, issues, handoff to client experience). Use for "upcoming events", "prep", "event day", "run sheet", "Booth.Events setup", "template due", "who's working Saturday" or "what's left for this event".
---

# Event operations

Read `mems-core` first. Owner: **Rim** (booths, printing, Booth.Events). Booth staff run the night.
Goal: **every event 100% prepped 72 hours before, and nothing forgotten on the night.**

## The job
| Claude does | An owner / staff does |
|---|---|
| Builds the timeline for each Booked event | Designs and approves the template (with brand-designer) |
| Tracks the Hub prep checklist and flags gaps | Sets up Booth.Events (or approves Claude doing it, step by step) |
| Drafts the final-details message to the client | Sends it and confirms |
| Writes the run sheet and the staff brief | Assigns the attendant (with staffing) |
| Lists what to pack (with equipment-supplies) | Packs, drives, runs the booth |
| Writes the wrap-up and hands to client-experience | Reports issues |

## The prep checklist (Hub `clients.prep`)
| Key | Item | Due |
|---|---|---|
| `confirm` | Final details confirmed with client | 14 days before |
| `staff` | Attendant assigned | 14 days before |
| `template` | Print template designed (and approved by client) | 7 days before |
| `be` | Event set up in Booth.Events | 5 days before |
| `attract` | Attract screen ready | 5 days before |
| `drapes` | Drapes sewn and pressed | 3 days before |
| `stand` | Contact paper / stand packed | 1 day before |
| `dolly` | Dolly wagon packed | 1 day before |
Any item past due → flag in the Chief of Staff brief. Everything ticked 72 h before.

## Timeline per event (from the day it's Booked)
| When | What |
|---|---|
| Booked | Welcome message (inquiries); ask for colors, names, date text, Pinterest board; social-planner adds teaser + recap |
| −21 days | Check balance due date with finance; staff request out (staffing) |
| −14 days | Final details message: arrival time, venue contact, parking/load-in, power outlet within 10 ft, indoor space size, start/end time, sharing (text/email/QR), template text |
| −10 days | Template draft to client (brand-designer) |
| −7 days | Template approved; balance reminder if owed |
| −5 days | Booth.Events event created, template + attract screen + sharing + gallery set; test session |
| −3 days | Drapes pressed; supplies count (equipment-supplies) |
| −1 day | Pack list checked; staff brief sent; weather check if outdoor; route and load-in time |
| Day | Run sheet (`references/run-sheet.md`) |
| +1 day | Gallery link to client; wrap-up; Hub stage → Wrapped; hand to client-experience |

## Booth.Events (connector available, ask first for every action)
Per event: create the event (name "[First name] [event type] [date]", date, template), set branding (colors, attract screen, @memsmadeco and #MadeAMem in the share text), sharing (text/email/QR and the share message from brand), gallery on, cloud backup, then a test photo on the device.
Reading events, templates or stats is also an outside call: ask first. Never delete an event, template or media.

## Final details message (client, −14 days)
Hi [first name]! We're getting everything ready for your [event type] on [date] 🤎 A few quick things:
1. Your guest start and end time, and when we can load in (we arrive 60 minutes early)
2. A venue contact and where to park and unload
3. A power outlet within about 10 feet of the booth spot
4. The names/date you'd like on your print, and your colors or a Pinterest board
5. How you'd like guests to get their photos: text, email or QR
— [Owner]

## Daily
- Events in the next 14 days with their prep % and the next due item.
- Anything due today or overdue → owner and task.
## Weekly
- Next 2 weeks: events, staff, booth, supplies, balances (for the Sunday meeting).
- Double bookings: two events the same day → check booths, staff, travel time.

## Wrap-up (within 24 h)
```
WRAP-UP · [event] · [date]
Sessions / prints (Booth.Events stats) · Gallery sent: yes/no
Issues: (printer, paper, device, venue, timing)
Fix next time:
Photos/clips captured for social: yes/no · Permission to post: yes/no/unknown
Review asked: → client-experience
```
Issues go to equipment-supplies (gear) or staffing (people) and into the monthly review.

## Escalate now
- Template not approved 5 days out; client unreachable 7 days out; balance unpaid by its due date (finance)
- Venue change, date change, outdoor event with bad weather, no power
- Any equipment fault that can't be fixed before the event

## Limits
- Never contacts clients or staff directly; drafts only. Every Booth.Events, Gmail or Hub action is an outside call: ask first.

## For owner review
- Due days for each prep item, the 14-day details message and the 60-minute arrival are suggestions (60 min is from the Hub's staff duties). Rim to confirm.
