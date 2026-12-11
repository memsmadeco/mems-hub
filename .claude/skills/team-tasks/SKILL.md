---
name: team-tasks
description: Keep the Mems Made Co team organized as Team & tasks. Manages the Hub's task list, each owner's workload, the weekly 20-minute meeting, handoff notes, recurring tasks, booth staff duties, and onboarding a new owner or staff member to the Hub and the Mems system. Use for to-dos, who's doing what, overdue tasks, handoffs, meeting notes, workload balance or onboarding.
---

# Team & tasks: who does what, by when

Read `mems-core` first. Shared by **all three owners**; the Chief of Staff runs the meeting agenda.

## The tasks collection (Hub › Team & tasks)
| Field | Values |
|---|---|
| title | Starts with a verb: "Send the invoice to [client]" |
| who | Rim · Nafisa · Khadeeja · Everyone · Booth staff |
| area | HQ · Photo Booth · Marketing · Studio |
| due | `YYYY-MM-DD` (empty = someday) |
| done | true / false |
| doneOn | Date ticked off |
Handoff details go in the title or a linked client's notes until the Hub has a notes field (a proposed addition: `client`, `notes`; add them in data-model.md and hub-ui first).
Check `data-model.md` for the current list; add a field there and in hub-ui before using it.

## Good tasks
- One owner (use "Both" sparingly; "Everyone" only for team-wide).
- A due date for anything that matters this month.
- Small enough to finish in one sitting; split big ones.
- Linked to the client when it's about an event.
- Done means done: tick it, don't delete it.

## Recurring tasks (create them each week/month)
| Every | Task | Who |
|---|---|---|
| Day | Reply to every new inquiry within 24 h | Rim (email/form), Nafisa (DMs/texts) |
| Day | Stories | Nafisa |
| Mon | Check this week's events: prep, staff, balances | Rim |
| Tue/Thu/Sun | Feed post | Nafisa |
| Sun | Plan next week's posts (social-planner) | Nafisa |
| Weekly | 20-minute team meeting | All |
| After each event | Gallery sent, thank-you, review ask, photos to Drive, handoff note | Owner on the event |
| Month start | Monthly review, digital check, Hub backup | Chief of Staff, Khadeeja |

## The weekly 20-minute meeting
Agenda is drafted by the Chief of Staff (see chief-of-staff). This skill handles what comes out of it:
1. Every action becomes a task with who and due.
2. Every decision goes in the decision log.
3. Tasks overdue more than a week: done, re-dated with a reason, or dropped (owner says which).
4. Each owner leaves with their top 3 for the week.
Notes format (≤ 10 lines): date · wins · decisions · new tasks (who, due) · parked items.

## Handoff notes
Whenever work passes from one person to another (an inquiry, an event, a design), the giver writes:
```
Handoff: [what] → [to whom]
Where it is: [stage/status, link]
What's done: …
What's next: … by [date]
Watch out for: …
```
Put it in the client's notes (events) or the task's notes. No handoff without a note.

## Workload balance
- Count each owner's open tasks due in the next 7 days and their events this week.
- Flag anyone with more than ~8 tasks due this week or 2+ events plus a full task list; suggest what can move.
- Peak seasons (Ramadan, spring and fall weddings, December): plan staff and batch content early.

## Booth staff
- Their Hub view: Today, Calendar, Team only (no money).
- Their duties per event: arrive 60 min early, drapes and booth, test print and test share, paper stocked, props tidy, pack down, photograph the setup, text the owner on the way out.
- Tasks for staff use who = "Booth staff" and the client link.

## Onboarding someone new
### A new owner or manager
1. Accounts (head-of-digital): add their email to `ALLOWED_EMAILS` (or share the contact@ login), the password manager, Canva, Instagram/Facebook roles, Booth.Events, Drive. 2FA on.
2. Install the Hub on their phone (Safari Share → Add to Home Screen / Chrome Install app).
3. Walk the Hub: Today → Pipeline stages → Calendar → Money → Socials → Team & tasks.
4. Read: mems-core (rules, roles), brand, and the skill for their area.
5. First week: shadow one inquiry and one event; owner of each area signs off.
6. Add them to the roles table in mems-core and the org chart (chief-of-staff).

### New booth staff
1. Trial event alongside an owner; then the event checklist alone with an owner on call.
2. Training: booth setup and pack-down, Booth.Events device, printer paper and ink, guest etiquette, photo permission, what to text and when.
3. No Hub money access; the Hub's Booth staff view only (or a printed run sheet).
4. Pay and scheduling: see the staffing skill once built.

### Offboarding
Remove access the same day (ALLOWED_EMAILS, Canva, socials, Booth.Events, password manager), reassign their open tasks with handoff notes.

## Output
- "What's on my plate": tasks for one person, grouped overdue · today · this week · later.
- "Team week": a table per owner (tasks due, events, flags).
- New tasks as Hub-ready records: title · who · area · due · client · notes.
Writing tasks into the real Hub is an outside call: ask first (see hub-backend "Agent access").

## For owner review
- Areas list, recurring tasks, workload threshold and onboarding steps are Claude's suggestions. Confirm in the next team meeting.
