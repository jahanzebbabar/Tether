---
name: Tether
description: Small, skill-specific rooms where university students in Pakistan learn from the people already doing the work.
colors:
  canvas: "#faf9f6"
  surface: "#ffffff"
  ink: "#111111"
  ink-hover: "#2a2a2a"
  body: "#3f3f46"
  meta: "#52525b"
  hairline: "#e4e4e7"
  hairline-strong: "#c4c4c9"
  cobalt: "#1d4ed8"
  cobalt-hover: "#1e40af"
  cobalt-soft: "#dbe4fb"
  amber: "#d97706"
  amber-soft: "#fef3c7"
  amber-ink: "#92400e"
  on-dark: "#faf9f6"
  on-dark-body: "#d4d4d8"
  on-dark-line: "#3f3f46"
  error: "#b42318"
typography:
  display-xl:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "72px"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  display:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "48px"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline-xl:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "56px"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline-lg:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "44px"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "42px"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline-md:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "40px"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline-sm:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "38px"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline-xs:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "36px"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  wordmark:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "30px"
    fontWeight: 400
    lineHeight: 1
  title-serif-lg:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1.15
  title-serif:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.15
  title-serif-sm:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.2
  title-lg:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.65
  lead-sm:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
  meta:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  gutter: "20px"
  gutter-sm: "32px"
  row: "32px"
  row-lg: "40px"
  section: "96px"
  container: "64rem"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-hover}"
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "48px"
  button-dark-hover:
    backgroundColor: "{colors.ink-hover}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.surface}"
  button-light:
    backgroundColor: "{colors.on-dark}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "48px"
  seats-scarce:
    backgroundColor: "{colors.amber-soft}"
    textColor: "{colors.amber-ink}"
    typography: "{typography.meta}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  speaker-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    size: "36px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "48px"
  agenda-row:
    backgroundColor: "transparent"
    padding: "32px 0"
  agenda-row-hover:
    backgroundColor: "{colors.surface}"
  dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "32px"
    width: "32rem"
  ticket:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px"
  panel-students:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "40px"
  panel-companies:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.xl}"
    padding: "40px"
---

# Design System: Tether

## Overview

**Creative North Star: "The Printed Programme"**

Tether reads like the programme of a small, well-run conference set by a careful publisher: an editorial statement in a large serif, then a hairline-ruled agenda of rooms, each naming what you leave with, who is in the room, and how many seats remain. Warm alabaster paper, charcoal ink, one cobalt for action. The page is calm and dense with fact rather than decoration.

Depth comes from paper against paper: white surfaces lifted off the alabaster canvas by a single 1px hairline, never by shadow. Display type is Instrument Serif with italics doing the rhythmic work a second colour would do elsewhere; everything functional is Plus Jakarta Sans. One block inverts to charcoal, the companies panel, so the two audiences read as two tones of the same sheet.

The system rejects the SaaS card grid and the three-column event-card layout: sessions are rows in a programme, not tiles.

**Key Characteristics:**
- Alabaster canvas, white raised surfaces, charcoal type, a single cobalt action colour.
- Hairlines (1px #E4E4E7) are the only structure; no shadows anywhere.
- Serif display with italic phrases for rhythm; sans for all UI and body.
- Amber appears only when seats are scarce.
- A publication column (64rem) with 96px between sections.
- Motion is limited to short colour and edge transitions and one dialog rise.

## Colors

A warm-neutral paper palette with one saturated blue for action and one warning amber held in reserve.

### Primary
- **Deep Cobalt** (cobalt): every primary action (Reserve Spot, Browse Upcoming Sessions, form submits), the agenda row's 3px hover edge, the wordmark dot, focus rings, checked checkboxes and the selected interest card border. Darkens to **Night Cobalt** (cobalt-hover) on hover. **Cobalt Mist** (cobalt-soft) is selection highlight and the tint behind a selected interest card.

### Secondary
- **Scarcity Amber** (amber): the dot and 50% border of the seats chip, nothing else. **Amber Wash** (amber-soft) is the chip's fill and **Amber Ink** (amber-ink) is its text and the hero margin note's scarce-seat line.

### Neutral
- **Warm Alabaster** (canvas): page background, top bar, ticket body, and the on-dark text colour.
- **Paper White** (surface): raised surfaces: dialogs, the students panel, inputs, chips, hovered agenda rows.
- **Deep Charcoal** (ink): headings, primary labels, the dark button, the companies panel. **Lifted Charcoal** (ink-hover) is the dark button's hover.
- **Slate Charcoal** (body): running text.
- **Warm Graphite** (meta): dates, track names, counts, hints, secondary labels.
- **Hairline Grey** (hairline): every border and rule. **Pencil Grey** (hairline-strong) is the hovered input/card border, the ticket's dashed perforation and the scrollbar thumb.
- **On-dark set** (on-dark, on-dark-body, on-dark-line): text, body and rules inside the charcoal companies panel.
- **Brick Red** (error): field errors and invalid input borders.

### Named Rules
**The Scarcity-Only Amber Rule.** Amber means "few seats left" (5 or fewer) and nothing else. The amber hue marks only the dot and border; text on the amber wash is always Amber Ink (#92400E), because #D97706 on #FEF3C7 fails contrast (about 2.9:1).

**The One Blue Rule.** Cobalt is the only chromatic action colour. Secondary actions are charcoal, outline or underlined text links, never a second hue.

**The 6.3 Floor Rule.** Measured text contrast never drops below 6.3:1 (the amber chip, the lowest pair, is 6.4:1; white on cobalt 6.7:1; graphite meta on canvas about 7.3:1). Placeholder hints (#71717A, about 4.8:1) are the only exception and never carry required information.

## Typography

**Display Font:** Instrument Serif, regular and italic (with ui-serif, Georgia)
**Body Font:** Plus Jakarta Sans 400, 500, 600, 700 (with ui-sans-serif, system-ui)

**Character:** A literary, single-weight serif for statements and numerals against a clean, slightly rounded grotesque for everything you read in order to act.

### Hierarchy
- **Display** (serif 400, 48px mobile / 72px from md, 1.05, -0.03em): the hero statement only.
- **Headline** (serif 400, 36 to 56px, 1.05 to 1.08, -0.02em): section titles (44 to 56px), split panels (36 to 42px), footer waitlist (40 to 48px), dialog titles (36px) and confirmations (38px).
- **Serif titles** (serif 400, 22 to 30px): wordmark (30px), empty state (28px), mobile menu links and ticket event title (24px), hero margin note and list numerals (22px). Agenda day numerals and the ticket seat number use 40px and 36px with tabular figures.
- **Title** (sans 600, 20px, 22px from sm, 1.3, -0.01em): agenda session titles.
- **Lead** (sans 400, 17px, 18px from sm, 1.65): the hero sub-paragraph, max 36rem.
- **Body** (sans 400, 16px / 15px, 1.6 to 1.65): section intros at 16px; takeaways, list copy and buttons at 15px. Takeaways cap at 38rem.
- **UI / Meta / Label** (sans, 14 / 13 / 12px): nav, field labels and metadata at 14px; counts, hints, errors and the scarce chip at 13px; format pills, speaker initials and ticket field labels at 12px. All sentence case.

### Named Rules
**The Italic Rhythm Rule.** Display and headline lines italicise one phrase ("career fairs", "in the room", "Students", "cohorts") to give cadence. Never italicise a whole headline, and never fake a bold serif: Instrument Serif ships one weight.

**The No Eyebrow Rule.** No small uppercase labels above headings. A heading stands alone; context goes in the sentence beneath it.

## Layout

A single publication column: max width 64rem (max-w-5xl), side padding 20px, 32px from sm. Sections are separated by 96px (py-24); the hero uses 56/80/96px top padding stepping at sm and md. Section heads sit on a 12-column grid from md (headline 7 columns, intro 5). Agenda rows stack on mobile and become a 12-column grid at lg: when-and-where 3, content 6, seats-and-action 3, with 32px vertical padding (40px at lg). The hero headline spans 9 columns with a 3-column margin note aligned to its baseline. The students/companies split is two columns from md, stacked with a 16px gap below. Breakpoints are Tailwind defaults (sm 640, md 768, lg 1024). Touch targets are at least 44px; buttons are 48px tall.

## Elevation & Depth

Flat. There are no box shadows in the system. Depth is conveyed by surface tone (white on alabaster, charcoal inverted block) and 1px hairlines. The only atmospheric effect is the modal backdrop: charcoal at 32% with a 6px blur.

### Named Rules
**The Hairline Only Rule.** Structure is drawn with 1px #E4E4E7 rules and borders. If something needs to feel raised, make it white and give it a hairline; never add a shadow.

## Shapes

Two shape families. Actions and small tokens are full pills (buttons, seat chips, format pills, speaker initials circles, icon buttons). Containers are softly rounded rectangles: inputs and option cards 8px, the ticket 12px, dialogs and split panels 16px (the dialog is a bottom sheet with only top corners rounded below sm). Agenda rows and section rules are square-edged full-width hairlines. The ticket's perforation is a dashed Pencil Grey rule with two half-circle notches.

## Components

### Buttons
- **Shape:** full pill (9999px), 48px tall, 24px horizontal padding, 15px semibold, 8px icon gap.
- **Primary:** Deep Cobalt with white text; hover Night Cobalt.
- **Dark:** Deep Charcoal with alabaster text; used for Partner With Us (40px tall in the top bar), Done and Join the waitlist.
- **Outline:** 1px charcoal at 80% on transparent; hover fills white. Quiet secondary actions (empty-state reset).
- **Light:** alabaster on the charcoal panel; hover white.
- **Hover / Focus:** 200ms colour transition on ease-out-quart; focus is a 2px cobalt outline offset 3px (alabaster inside the dark panel). Disabled at 50% opacity.
- **Text link:** 15px semibold charcoal with a 1px underline at 40% opacity, offset 0.3em, darkening to full on hover; cobalt variant for "Reserve a spot". Trailing arrows use the icon set.

### Chips
- **Seats left:** plain 14px meta text with the count in semibold ink while more than 5 remain; at 5 or fewer it becomes the amber pill (Amber Wash fill, amber border at 50%, 6px amber dot, Amber Ink 13px semibold). "Fully booked" is semibold meta.
- **Format pill:** white, hairline border, 12px medium body text with a 14px line icon (in-person pin or live radio).
- **Speaker chip:** 36px white initials circle with hairline border, then name in semibold ink over role and company in meta.

### Cards / Containers
- **Split panels:** students panel is white with a hairline border; companies panel is solid Deep Charcoal with on-dark rules. 16px radius, inner corners squared where they meet from md. Numbered lists use serif numerals and hairline top rules.
- **Shadow Strategy:** none (see Elevation & Depth).

### Inputs / Fields
- **Style:** white, 1px hairline, 8px radius, 48px tall, 14px padding, 16px text. Label above in 14px semibold ink, optional hint right-aligned in 13px meta.
- **Hover / Focus:** border to Pencil Grey on hover; focus turns the border and a 1px ring charcoal.
- **Error:** border and ring Brick Red, 13px medium error text below, first invalid field focused on submit.
- **Option cards (checkbox):** 8px-radius hairline cards; selected shows cobalt border and Cobalt Mist tint with a filled cobalt box.

### Navigation
Sticky alabaster top bar, 64px tall, hairline bottom. Serif wordmark with a 7px cobalt dot on the left, 14px medium body-coloured links that darken to ink on hover, the dark Partner With Us pill on the right. Below md the links collapse into a menu button that opens a hairline-ruled list of 24px serif links with trailing arrows.

### Track Tabs
Underlined text tabs on a hairline baseline: 15px, active is semibold ink with a 2px ink underline, inactive is medium meta darkening on hover. Below sm they show short labels (All, Eng & AI, Product, Business) with full labels kept for screen readers. A polite live count sits beneath.

### Agenda Row (signature)
A hairline-ruled programme row: serif day numeral and month, time, format pill and track; then the session title, takeaway and speaker chips; then seats and a full-width Reserve Spot. On hover the row turns white and a 3px cobalt edge appears on its left (200ms background, 150ms edge).

### Dialog and Ticket
Native dialog on white with a hairline border, 32px padding, 32rem wide from sm (bottom sheet below), close button top right. It rises 12px and fades in over 280ms on ease-out-quart. The RSVP confirmation is a ticket: alabaster card, serif event title, dashed perforation with notches, attendee and serif seat number, and a 12px tabular ticket number line.

## Do's and Don'ts

### Do:
- **Do** separate everything with 1px #E4E4E7 hairlines and white-on-alabaster surfaces.
- **Do** keep cobalt for primary actions and focus; use charcoal, outline or text links for everything secondary.
- **Do** switch the seats display to the amber pill at 5 or fewer seats, with #92400E text.
- **Do** italicise one phrase per serif headline for rhythm.
- **Do** keep sections 96px apart inside the 64rem column.
- **Do** keep transitions to 150–200ms colour, opacity and edge changes; the dialog rise is the only movement, and reduced-motion collapses all of it.
- **Do** measure every new text pair at 6.3:1 or better.

### Don't:
- **Don't** use box shadows, glows or offset shadows.
- **Don't** use amber for anything except seat scarcity, and don't set text in #D97706.
- **Don't** put eyebrow or kicker labels above headings.
- **Don't** lay sessions out as a card grid; they are hairline agenda rows.
- **Don't** introduce a second action hue, or faux-bold the serif.
- **Don't** animate layout, scroll-reveal sections or add entrance choreography.
