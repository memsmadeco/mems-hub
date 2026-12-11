# Mems Hub data model

All records are stored as documents in collections. In the Claude version they live in the artifact database. On Cloudflare they're rows in the D1 table `docs`:

| Column | Holds |
|---|---|
| `col` | collection |
| `id` | record id |
| `data` | JSON of the record |
| `updated_at` | last change time |
| `updated_by` | who made the change |

Dates are `YYYY-MM-DD` and money is plain numbers in US dollars.

## clients

These are inquiries and bookings, one per event.

| Field | Meaning / values |
|---|---|
| name | Client and event, e.g. "[First Last] — Wedding" |
| stage | New · Replied · Quoted · Confirming · Booked · Wrapped · Lost |
| owner | Rim · Nafisa · Khadeeja · Both · empty |
| date, time | Event date and start time |
| booth | The Marquee · The Heirloom · The Keepsake · Undecided |
| pkg | Prints · Digital only · Prints + digital · Keepsake Collection |
| type | Wedding, Corporate, Baby shower, Graduation, Other… |
| guests, venue | Guest count; venue / city (with Indoor/Outdoor if known) |
| phone, email | Contact details |
| source | Google Form · Instagram · Email · Phone / Text · Website · Referral · Event |
| received | Date the inquiry came in |
| next | Next follow-up date |
| total | Agreed price |
| inv, rate | Invoice number and rate, when imported from invoices |
| quoteLink | Link to the quote |
| prep | Checklist object (keys below) |
| lost | Why it was lost |
| notes | Free text |
| from | Where the record was imported from |

What each stage means:

| Stage | Meaning |
|---|---|
| New | Reply within 24 hours |
| Replied | Waiting on them |
| Quoted | Follow up in 3 days |
| Confirming | Pin down date, booth, package |
| Booked | Deposit in, prep the event |
| Wrapped | Event done |
| Lost | Closed |

Prep checklist keys:

| Key | Item |
|---|---|
| template | Print template designed |
| be | Event set up in Booth.Events |
| attract | Attract screen ready |
| drapes | Drapes sewn and pressed |
| stand | Contact paper / stand packed |
| dolly | Dolly wagon packed |
| confirm | Final details confirmed with client |
| staff | Attendant assigned |

## payments

| Field | Values |
|---|---|
| client | Client id |
| name | Display label |
| amount | Number |
| date | Date paid |
| method | Zelle · Card · Ramp · Not recorded |
| by | Who logged it |
| note | Free text |

## invoices

| Field | Values |
|---|---|
| num | e.g. #01016; the next is #01017 |
| client | Client id |
| name | Client name |
| event | Event date |
| total | Amount |
| method | Payment method |
| status | Paid in full · Deposit paid · Not booked |
| flag | A problem worth checking |

## tasks

| Field | Values |
|---|---|
| title | The task |
| who | Rim · Nafisa · Khadeeja · Everyone · Booth staff |
| area | HQ · Photo Booth · Marketing · Studio |
| due | Due date |
| done | true / false |
| doneOn | Date ticked off |

## studio

Mems Studio orders, moving through Idea → Designing → Printing → Ready → Delivered.

| Field | Values |
|---|---|
| item | What's being made |
| client | Who it's for |
| qty | Quantity |
| status | Idea · Designing · Printing · Ready · Delivered |
| due | Due date |
| price | Price |
| source | Studio 3D print · Outsourced (optional; which keepsake tier) |

There's no notes field on studio orders yet.

## posts (30-day plan)

| Field | Values |
|---|---|
| date | Post date |
| title | The idea |
| format | Reel · Carousel · Story |
| pillar | See below |
| hook | On-screen hook |
| shot | What to film |
| who | Rim · Nafisa · Khadeeja · Everyone |
| status | Idea · Filming · Editing · Scheduled · Posted |
| caption | The caption |
| time | Planned posting time (optional) |
| assets | Pictures and clips in order: [{file, where, permission}] (optional) |
| cover | Cover or first slide (optional) |
| onscreen | On-screen text (optional) |
| audio | Sound or music idea (optional) |
| tags | Hashtags and account tags (optional) |
| alt | Alt text (optional) |
| theme | Theme or background concept from the theme lab (optional) |

Content pillars: Strip reveal · Guest reactions · Event recap · Behind the scenes · Strip trends · Promo / offer · Educational · Client testimonial.

## insights (weekly social numbers)

| Field | Values |
|---|---|
| platform | Instagram · Facebook, always kept separate |
| week | Monday of the week |
| followers, reach, views, interactions, visits, clicks, dms | Numbers |
| src | Where the numbers came from (Windsor, screenshot, typed) |
| notes | What worked |

Ids are `ig<week>` for Instagram and `fb<week>` for Facebook.

## topposts

| Field | Values |
|---|---|
| platform | Instagram · Facebook |
| date | Post date |
| text | Post text |
| url | Link to the post |
| views, engagements | Numbers |

## ads

| Field | Values |
|---|---|
| name | Ad name |
| goal | Messages · Profile visits · Website clicks · Reach |
| audience | Who it targets |
| status | Planned · Running · Paused · Done |
| start, end | Dates |
| budget, spend | Dollars |
| reach, clicks | Numbers |
| inquiries, bookings | Results |
| notes | Free text |

## growth (follower growth checklist)

| Field | Values |
|---|---|
| title | The step |
| why | Reason for it |
| who | Rim · Nafisa · Khadeeja · Booth staff |
| phase | Which phase it belongs to |
| order | Sort order |
| done | true / false |

## collabs (Instagram Collab partners)

| Field | Values |
|---|---|
| name | Partner name |
| handle | @handle |
| kind | Host · Venue · Planner · Creator |
| stage | To ask · Asked · Collab posted · Partner |
