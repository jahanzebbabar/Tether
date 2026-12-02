---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["index.html"]
---

# Landing page (single-page MVP)

Scope: the whole Tether MVP page: navbar, hero, events + RSVP modal, students/companies split, partner modal, waitlist footer. Mode: **Persuade**.

Audience: Pakistani university students on phones from Instagram (primary, 375px first); company insiders/hiring teams (secondary). Action: Reserve Spot on a niche event; secondary: Partner With Us. Proof: none real yet: events, insiders and companies are fictional placeholders, never presented as real partners or metrics.

Memorable moment: submitting the RSVP prints the student's own lanyard pass with their name, event, track band and seat cell.

Unresolved: form backend destination, deploy target, real events.

## Direction contract

THESIS: The page is the event's badge table: insiders appear as speaker badges and an RSVP prints your pass. It refuses the category default of a centred hero over a grid of rounded event cards with gradient glow.

OWN-WORLD: Warm editorial community (user-pinned 2026-12-02, replacing the original lime/ink material): warm off-white paper (#FAF9F6) with white stock (#FFFFFF) for passes and dialogs, deep charcoal ink (#141414), warm-grey secondary text (#5E5A54), 1px warm hairlines (#E2DDD3, stronger #CBC4B6) and no drop shadows. One muted mustard ochre (#B08A2E) is the only colour: it fills primary actions, open seats on the next-event pass, the active filter and track marks, always under charcoal text, never as text. Archivo at normal width, semibold for headings and medium for labels; no wide or black weights. Passes and speaker badges stay as hairline paper objects; tracks are one ochre in three print treatments (solid, hairline stripe, dots). No dark sections, glows or gradients.

STORY: A student sees the gap (career fairs give you brochures, Tether gives you the person), finds their niche track, sees who is in the room and how many seats are left, and reserves in under a minute. A company sees pre-filtered, high-intent talent and partners.

FIRST VIEWPORT: Mobile: wordmark and menu; headline in semibold Archivo at about 40px across the full width; a one-line subhead; then the next event's hanging pass (lanyard strap from the top edge, track band, title, two insider badges, seat cells, full-width ochre Reserve Spot) starting above the fold. Desktop: headline in the left 7 columns, the hanging pass in the right 5; Explore/Partner CTAs under the headline; the proof strip ruled beneath.

FORM: Tech-meetup lanyard pass and badge system, position 5 of 7 on my grounded list (assigned by the roll); seed:db7fb6ad7ddc1b39. Signature interaction: RSVP confirmation prints the pass (it slides out of a slot), with name, event, band and seat. Motion grammar: a short ease-out settle for the pass (6px, no sway); nothing else performs.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Recorded adaptations

- Mobile headline renders at ~40px (clamp 2.5rem / 10.6vw), not ~44px: at 375×812, the primary Instagram viewport, 44px pushes Reserve Spot below the fold once both insider speaker badges are shown. Keeping the working action in the first screen wins.
- Mobile strap is a short stub above the clip rather than running from the header rule: on phones the thesis column stacks above the pass, so a full strap would cross the headline. Its printed TETHER lettering is shown only from `sm` up, where whole letters fit.
- Passes and dialogs sit on white stock (#FFFFFF) against the #FAF9F6 paper; no surface carries a shadow.
