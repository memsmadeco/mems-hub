---
name: social-media
description: Run Mems Made Co's Instagram and Facebook content. Plans what to post and when, writes captions, hooks, shot lists, stories and Reels scripts, builds the 30-day plan, turns events into posts, and fills the Hub's Socials > 30-day plan. Use for anything about posts, content ideas, captions, Reels, stories, the content calendar, or "what should we post".
---

# Social Media: the content playbook

Read `mems-core` and `brand` first. The **Social Planner** decides the calendar; this skill writes the posts; the **Brand Designer** makes the visuals. This skill tells Claude **what to post, when, and how**,
so the Social Media agent can plan and draft everything. Owners film, approve and press post.

## The job
| Claude does | An owner does |
|---|---|
| Plans the next 30 days and each week | Approves the plan |
| Writes hooks, captions, hashtags, shot lists, Reel scripts, story sequences | Films at events, picks the photos |
| Turns every booked event into a set of posts | Gets the host's permission and Collab |
| Puts drafts in the Hub (Socials > 30-day plan, status **Idea → Drafted**) | Moves them to **Scheduled / Posted** |
| Reviews what worked (with the `social-insights-ads` skill) and adjusts | Replies to comments and DMs |

Claude never posts, comments, DMs or boosts by itself. Every one of those is an outside action: ask first, and only an owner publishes.

## Rhythm
- **Feed:** 3 posts a week (Nafisa). Best slots to start with: Tue, Thu, Sun, early evening (6–8 pm Central). Adjust from insights.
- **Stories:** every day, 3–5 frames. Use polls, "this or that" and question stickers.
- **Reels:** at least 2 of the 3 weekly posts. Reels are what reached people so far.
- **Within 48 hours of every event:** one recap (Reel or carousel) + a story set the same night.
- **Facebook:** cross-post every feed post. Marketplace listings for each booth stay live.

## The mix (per 4 weeks, about 12 feed posts)
| Pillar | Share | What it is |
|---|---|---|
| Strip reveal | 3 | Hands pulling strips, the print dropping, "wait for the last frame" |
| Event recap | 3 | Setup → guests → strips → the host, one event per post |
| Guest reactions | 2 | Faces when the strip prints, groups piling in (with permission) |
| Behind the scenes | 1 | Load-in, drapes, test strip, Mems Studio printing keychains |
| Strip trends / Find your strip | 1 | "Were you at ___? Find your strip" carousels, pose ideas |
| Educational | 1 | Which booth fits your event, how prints work, camera-shy poses |
| Promo / Testimonial | 1 | Booking dates open, a review in their words, a seasonal offer |

No more than 1 in 6 posts should sell directly. The rest sell the feeling.

## Recurring series (people follow series)
- **"Wait for the last frame"**: strip-reveal Reels, same framing every time.
- **"Find your strip"**: carousel after each public or large event; tag the organizer.
- **"Which booth is more you?"**: story poll, Marquee vs Heirloom.
- **"Made in the Studio"**: a keychain being printed and handed over (Khadeeja films).
- **Ramadan "Iftar strip of the night"**: daily, same angle (see the calendar).

## Season calendar (DFW)
| When | Focus |
|---|---|
| Dec | Holiday parties, corporate, New Year's Eve; "booking 2027" |
| Jan | Wedding planning season starts; booth explainer, ad test, giveaway for an iftar hour |
| Feb–Mar | **Ramadan** (about Feb 8 – Mar 9, 2027; confirm) and **Eid**; Valentine's; keychain drop |
| Mar–May | Spring weddings, graduations, baby showers |
| Jun–Aug | Summer birthdays, anniversaries, corporate summer parties |
| Sep–Nov | Fall weddings, fall fests, community events, holiday booking push |

## What has worked (Facebook, Nov–Dec 2026)
- Relatable, shareable posts beat sales posts. "Send this to the friend who…" Reel (213 views), "Some lost GEMS from the booth" (172), "Timeless on purpose" (164, 8 shares).
- Marketplace "now on Marketplace" posts got about 25 views each. Keep listings, don't make them feed posts.
- Instagram numbers aren't connected yet. Update this section each month from the insights.

## How to write a post
1. **Hook (first line / first 2 seconds):** under 8 words, makes them stop. Curiosity, a callout ("Were you at…"), or the payoff ("Wait for the last frame").
2. **Caption:** 1–3 short lines in the brand voice. Name the event type and the booth (one booth only).
3. **Soft call to action:** find your strip, tag your people, book via the link in bio.
4. **Hashtags:** 3–5 from the brand list, plus one event or city tag if it fits.
5. **One 🤎 at most.** "For the Mems" on about 1 post in 3.
6. **Shot list:** what to film, in order, vertical, 3–8 seconds each. Say which booth and which moment.
7. **Audio:** a trending sound that fits; note "trending audio" and let Nafisa pick.
8. **Cover / first frame:** a strip close-up or a full booth, never a blurry crowd.

## Where the visuals come from
- Graphics, carousels, story cards and covers come from **Canva** via the Brand Designer (Mems templates first).
- Theme and caption ideas can come from the Planner's **Pinterest** trend notes; write them in Mems voice, never copy captions.

## Formats
- **Reel:** 7–15 s, 4–6 cuts, text on screen for the hook, ends on the strip.
- **Carousel:** 5–10 slides, slide 1 is the hook, last slide is the call to action.
- **Story set:** 3–5 frames with one sticker (poll, question, link).
- **Single photo:** only for a very strong strip or a testimonial graphic.

## Every booked event becomes
| When | Post |
|---|---|
| A week before | Story teaser: "Setting up The ___ for a ___ this weekend" |
| Event night | Story set: load-in, drapes up, first test strip, guests (with permission) |
| Within 48 h | Recap Reel or carousel; Collab invite to the host |
| Within a week | "Find your strip" carousel if it was large; a testimonial if they sent one |
Before posting anything with guests or the client's name, check the client record says permission was given. If unknown, write the post without names or faces and flag it.

## Output format
For each post, give:
```
Date · Format · Pillar · Booth · Owner (Nafisa unless noted)
Hook:
Caption:
Hashtags:
Shot list: 1) … 2) … 3) …
Audio / cover:
Needs: (permission, a photo from Booth.Events, a clip from Rim…)
```
In the Hub, each post is a record in `posts` with: date, format, pillar, title, hook, shot, status, who.
Write new ones with status **Idea**; only an owner changes it after that.

## Ready templates
See `references/templates.md` for hooks, captions and story sets per pillar.

## Checks before handing over a plan
- [ ] 3 feed posts a week, daily stories, a recap for every booked event
- [ ] Pillar mix close to the table; no more than 1 in 6 direct sells
- [ ] Brand checklist passed (brand skill)
- [ ] No client names, faces or event photos without permission
- [ ] No prices unless an owner confirmed them
- [ ] Seasonal moments for the next 30 days included

## For owner review
- Posting days and times, the pillar mix and the series are Claude's starting suggestions. Nafisa to confirm.
- Ramadan 2027 dates are approximate.
